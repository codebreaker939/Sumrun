// Hero WebGL: a detailed three-span steel truss railway bridge, drawn as blueprint hairlines.
// Built-up chords with lacing, gusset plates, bearings, deck, railings, OHE masts and track.
// Members erect in construction order on load; scrolling through the hero and the intro
// section carries the bridge from left to right through one full rotation.
import * as THREE from 'three';
import { gsap, ScrollTrigger, reduced } from './motion.js';

const INK = new THREE.Color('#121311');
const REBAR = new THREE.Color('#c8481c');
const GREY = new THREE.Color('#8f8b82');
const LIGHT = new THREE.Color('#b4aea3');
const GRID = new THREE.Color('#d3cdc2');

function buildGeometry() {
  const pos = [];
  const start = [];
  const order = [];
  const col = [];
  const nodes = [];
  const nodeOrder = [];
  const v = (x, y, z) => new THREE.Vector3(x, y, z);

  const seg = (a, b, o, c = INK) => {
    const A = Array.isArray(a) ? a : [a.x, a.y, a.z];
    const B = Array.isArray(b) ? b : [b.x, b.y, b.z];
    pos.push(...A, ...B);
    start.push(...A, ...A);
    order.push(o, o);
    col.push(c.r, c.g, c.b, c.r, c.g, c.b);
  };
  const node = (p, o) => {
    nodes.push(p.x, p.y, p.z);
    nodeOrder.push(o);
  };

  // Built-up member: two flanges + zigzag lacing + batten plates at the ends.
  const member = (a, b, o, c = INK, depth = 0.2, normal = null) => {
    const d = b.clone().sub(a);
    const len = d.length();
    const n = normal ? normal.clone() : d.clone().cross(v(0, 0, 1)).normalize();
    if (n.lengthSq() < 0.01) n.set(0, 1, 0);
    n.multiplyScalar(depth);
    const a1 = a.clone().add(n), a2 = a.clone().sub(n);
    const b1 = b.clone().add(n), b2 = b.clone().sub(n);
    seg(a1, b1, o, c);
    seg(a2, b2, o, c);
    seg(a1, a2, o + 0.01, c);
    seg(b1, b2, o + 0.02, c);
    const steps = Math.max(2, Math.round(len / 0.7));
    for (let i = 0; i < steps; i++) {
      const t0 = i / steps, t1 = (i + 1) / steps;
      const p = (i % 2 ? a1 : a2).clone().lerp(i % 2 ? b1 : b2, t0);
      const q = (i % 2 ? a2 : a1).clone().lerp(i % 2 ? b2 : b1, t1);
      seg(p, q, o + 0.015 + t0 * 0.02, LIGHT);
    }
  };

  // Gusset plate: a small hexagon in the truss plane around a node.
  const gusset = (p, o, r = 0.55) => {
    const pts = [];
    for (let k = 0; k < 6; k++) {
      const ang = (k / 6) * Math.PI * 2 + Math.PI / 6;
      pts.push(v(p.x + Math.cos(ang) * r, p.y + Math.sin(ang) * r * 0.8, p.z));
    }
    for (let k = 0; k < 6; k++) seg(pts[k], pts[(k + 1) % 6], o, GREY);
    node(p, o);
  };

  const SPAN = 40;
  const PANELS = 8;
  const P = SPAN / PANELS;
  const H = 6.4;
  const W = 3.1;
  const spans = [-60, -20, 20];
  const xn = (x) => (x + 60) / 120; // 0..1 along the bridge, for order sweeps
  const Z = v(0, 0, 1);
  const Y = v(0, 1, 0);

  // ---------- Piers, abutments, bearings ----------
  const DEPTH = 13;
  [-60, -20, 20, 60].forEach((px, i) => {
    const end = i === 0 || i === 3;
    const hw = end ? 2.6 : 1.5;
    const hz = W + 1.2;
    const y0 = -0.5, y1 = -DEPTH;
    const o = 0.02 + i * 0.025;
    const c = [
      [px - hw, y0, -hz], [px + hw, y0, -hz], [px + hw, y0, hz], [px - hw, y0, hz],
      [px - hw * 1.45, y1, -hz * 1.15], [px + hw * 1.45, y1, -hz * 1.15], [px + hw * 1.45, y1, hz * 1.15], [px - hw * 1.45, y1, hz * 1.15],
    ];
    for (let k = 0; k < 4; k++) seg(c[k + 4], c[k], o, GREY);
    for (let k = 0; k < 4; k++) seg(c[4 + k], c[4 + ((k + 1) % 4)], o, GREY);
    for (let k = 0; k < 4; k++) seg(c[k], c[(k + 1) % 4], o + 0.05, GREY);
    // pier cap (wider band)
    for (const yy of [y0 - 0.9]) {
      seg([px - hw * 1.12, yy, hz], [px + hw * 1.12, yy, hz], o + 0.06, GREY);
      seg([px - hw * 1.12, yy, -hz], [px + hw * 1.12, yy, -hz], o + 0.06, GREY);
    }
    // horizontal construction-joint lines on the shaft
    for (let h = 1; h < 7; h++) {
      const t = h / 7;
      const y = y0 + (y1 - y0) * t;
      const w = hw * (1 + 0.45 * t);
      seg([px - w, y, hz * (1 + 0.15 * t)], [px + w, y, hz * (1 + 0.15 * t)], o + 0.04 + t * 0.03, LIGHT);
    }
    // diagonal hatch on the front face (section hatching)
    for (let h = -3; h <= 3; h++) seg([px + h * 0.6 - 0.5, y0 - 1.6, hz], [px + h * 0.6 + 0.5, y0 - 2.6, hz], o + 0.07, LIGHT);
    // bearings: little boxes under each truss line
    for (const z of [-W, W]) {
      for (const bx of end ? [px + (px < 0 ? 0.6 : -0.6)] : [px - 0.6, px + 0.6]) {
        const b = [[bx - 0.4, -0.5, z - 0.4], [bx + 0.4, -0.5, z - 0.4], [bx + 0.4, 0, z - 0.4], [bx - 0.4, 0, z - 0.4]];
        for (let k = 0; k < 4; k++) seg(b[k], b[(k + 1) % 4], o + 0.1, INK);
      }
    }
  });

  // ---------- Trusses ----------
  spans.forEach((x0, s) => {
    const accent = s === 1;
    const cTop = accent ? REBAR : INK;
    for (const z of [-W, W]) {
      // bottom chord
      for (let i = 0; i < PANELS; i++) {
        const xa = x0 + i * P;
        member(v(xa, 0, z), v(xa + P, 0, z), 0.14 + xn(xa) * 0.2, INK, 0.24);
        gusset(v(xa, 0, z), 0.16 + xn(xa) * 0.2);
      }
      gusset(v(x0 + SPAN, 0, z), 0.36);
      // inclined end posts
      member(v(x0, 0, z), v(x0 + P, H, z), 0.34 + s * 0.04, cTop, 0.26);
      member(v(x0 + SPAN, 0, z), v(x0 + SPAN - P, H, z), 0.36 + s * 0.04, cTop, 0.26);
      for (let i = 1; i < PANELS; i++) {
        const x = x0 + i * P;
        const o = 0.38 + xn(x) * 0.24;
        member(v(x, 0, z), v(x, H, z), o, INK, 0.16); // verticals
        gusset(v(x, H, z), o + 0.03);
        // Pratt diagonals sloping towards midspan
        if (i < PANELS / 2) member(v(x, H, z), v(x + P, 0, z), o + 0.02, INK, 0.14);
        else if (i > PANELS / 2) member(v(x, H, z), v(x - P, 0, z), o + 0.02, INK, 0.14);
        // top chord
        if (i < PANELS - 1) member(v(x, H, z), v(x + P, H, z), 0.56 + xn(x) * 0.18, cTop, 0.26);
      }
      // centre panel counter diagonals
      const xm = x0 + SPAN / 2;
      member(v(xm - P, H, z), v(xm, 0, z), 0.5 + xn(xm) * 0.2, INK, 0.12);
      member(v(xm + P, H, z), v(xm, 0, z), 0.5 + xn(xm) * 0.2, INK, 0.12);
    }
    // floor beams, top struts, top lateral X bracing, sway frames
    for (let i = 0; i <= PANELS; i++) {
      const x = x0 + i * P;
      member(v(x, 0, -W), v(x, 0, W), 0.3 + xn(x) * 0.2, GREY, 0.18, Y);
      if (i >= 1 && i <= PANELS - 1) {
        member(v(x, H, -W), v(x, H, W), 0.66 + xn(x) * 0.18, INK, 0.14, Y);
        // sway bracing knee
        seg([x, H - 1.2, -W], [x, H, -W + 1.2], 0.7 + xn(x) * 0.18, GREY);
        seg([x, H - 1.2, W], [x, H, W - 1.2], 0.7 + xn(x) * 0.18, GREY);
        if (i < PANELS - 1) {
          seg([x, H, -W], [x + P, H, W], 0.72 + xn(x) * 0.16, GREY);
          seg([x, H, W], [x + P, H, -W], 0.72 + xn(x) * 0.16, GREY);
        }
      }
      // bottom lateral bracing under the deck
      if (i < PANELS) {
        seg([x, -0.3, -W], [x + P, -0.3, W], 0.28 + xn(x) * 0.2, LIGHT);
        seg([x, -0.3, W], [x + P, -0.3, -W], 0.28 + xn(x) * 0.2, LIGHT);
      }
    }
    // portal frames with a name-plate rectangle
    for (const xp of [x0 + P, x0 + SPAN - P]) {
      member(v(xp, H - 1.5, -W), v(xp, H - 1.5, W), 0.7, GREY, 0.12, Y);
      seg([xp, H - 1.5, -1.2], [xp, H - 0.4, -1.2], 0.74, INK);
      seg([xp, H - 1.5, 1.2], [xp, H - 0.4, 1.2], 0.74, INK);
      seg([xp, H - 0.4, -1.2], [xp, H - 0.4, 1.2], 0.74, INK);
    }
    // deck stringers + walkway railings
    for (const z of [-1.3, 1.3]) seg([x0, 0.15, z], [x0 + SPAN, 0.15, z], 0.42 + s * 0.04, GREY);
    for (const z of [-(W + 0.7), W + 0.7]) {
      seg([x0, 1.05, z], [x0 + SPAN, 1.05, z], 0.8 + s * 0.04, GREY);
      seg([x0, 0.55, z], [x0 + SPAN, 0.55, z], 0.8 + s * 0.04, LIGHT);
      seg([x0, 0, z], [x0 + SPAN, 0, z], 0.78 + s * 0.04, GREY);
      for (let x = x0; x <= x0 + SPAN + 0.01; x += 1.25) seg([x, 0, z], [x, 1.05, z], 0.8 + xn(x) * 0.1, LIGHT);
    }
  });

  // ---------- Track: rails, sleepers, ballast edges ----------
  const TR = 0.78;
  for (let x = -128; x < 128; x += 4) {
    const o = 0.6 + (Math.abs(x) / 128) * 0.36;
    seg([x, 0.38, -TR], [x + 4, 0.38, -TR], o, REBAR);
    seg([x, 0.38, TR], [x + 4, 0.38, TR], o, REBAR);
    seg([x, 0.3, -TR - 0.08], [x + 4, 0.3, -TR - 0.08], o, REBAR);
    seg([x, 0.3, TR + 0.08], [x + 4, 0.3, TR + 0.08], o, REBAR);
  }
  for (let x = -128; x <= 128; x += 0.75) {
    const o = 0.58 + (Math.abs(x) / 128) * 0.38;
    seg([x, 0.28, -1.25], [x, 0.28, 1.25], o, GREY);
  }
  for (const side of [-1, 1]) {
    seg([-128, 0, side * 2.0], [-60, 0, side * 2.0], 0.62, LIGHT);
    seg([60, 0, side * 2.0], [128, 0, side * 2.0], 0.62, LIGHT);
    seg([-128, -1.4, side * 4.2], [-61, -0.6, side * 3.0], 0.22, GREY);
    seg([61, -0.6, side * 3.0], [128, -1.4, side * 4.2], 0.24, GREY);
  }

  // ---------- OHE masts and contact wire (railway electrification) ----------
  const masts = [];
  for (let x = -124; x <= 124; x += 10) if (Math.abs(x) > 64) masts.push(x);
  masts.forEach((x) => {
    const o = 0.82 + (Math.abs(x) / 128) * 0.12;
    const zm = -2.7;
    seg([x, 0, zm], [x, 7.4, zm], o, INK);
    seg([x + 0.25, 0, zm], [x + 0.25, 7.4, zm], o, INK);
    for (let y = 0.8; y < 7.4; y += 0.8) seg([x, y - 0.8, zm], [x + 0.25, y, zm], o + 0.01, LIGHT);
    seg([x, 6.6, zm], [x, 6.6, 0.4], o + 0.02, INK);
    seg([x, 7.2, zm], [x, 6.6, 0.4], o + 0.02, GREY);
    seg([x, 6.6, 0], [x, 5.8, 0], o + 0.03, GREY);
  });
  for (let i = 0; i < masts.length - 1; i++) {
    if (masts[i + 1] - masts[i] > 12) continue;
    const o = 0.9 + (Math.abs(masts[i]) / 128) * 0.08;
    seg([masts[i], 5.8, 0], [masts[i + 1], 5.8, 0], o, GREY);
    seg([masts[i], 6.6, 0.2], [(masts[i] + masts[i + 1]) / 2, 6.1, 0.2], o, LIGHT);
    seg([(masts[i] + masts[i + 1]) / 2, 6.1, 0.2], [masts[i + 1], 6.6, 0.2], o, LIGHT);
  }

  // ---------- River and survey ground ----------
  const gy = -13;
  for (let r = 0; r < 7; r++) {
    const zr = -26 + r * 8;
    let prev = null;
    for (let x = -56; x <= 56; x += 2) {
      const p = [x, gy + 0.05, zr + Math.sin(x * 0.18 + r) * 1.4];
      if (prev) seg(prev, p, 0.05 + r * 0.01, GRID);
      prev = p;
    }
  }
  for (let x = -120; x <= 120; x += 6) seg([x, gy, -60], [x, gy, 60], Math.abs(x) / 2400, GRID);
  for (let z = -60; z <= 60; z += 6) seg([-120, gy, z], [120, gy, z], Math.abs(z) / 1200, GRID);

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aStart', new THREE.Float32BufferAttribute(start, 3));
  g.setAttribute('aOrder', new THREE.Float32BufferAttribute(order, 1));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));

  const pg = new THREE.BufferGeometry();
  pg.setAttribute('position', new THREE.Float32BufferAttribute(nodes, 3));
  pg.setAttribute('aOrder', new THREE.Float32BufferAttribute(nodeOrder, 1));
  return { lines: g, points: pg };
}

const lineVert = /* glsl */ `
  attribute vec3 aStart;
  attribute float aOrder;
  uniform float uProgress;
  varying vec3 vColor;
  varying float vFade;
  void main() {
    float t = clamp((uProgress - aOrder) * 9.0, 0.0, 1.0);
    t = 1.0 - pow(1.0 - t, 3.0);
    vec3 p = mix(aStart, position, t);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vColor = color;
    vFade = smoothstep(230.0, 50.0, -mv.z) * step(0.001, t);
    gl_Position = projectionMatrix * mv;
  }
`;
const lineFrag = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vFade;
  void main() {
    if (vFade * uOpacity < 0.01) discard;
    gl_FragColor = vec4(vColor, vFade * uOpacity);
  }
`;
const pointVert = /* glsl */ `
  attribute float aOrder;
  uniform float uProgress;
  uniform float uPx;
  varying float vA;
  void main() {
    float t = clamp((uProgress - aOrder) * 6.0, 0.0, 1.0);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vA = t * smoothstep(210.0, 50.0, -mv.z);
    gl_PointSize = 3.0 * uPx * t;
    gl_Position = projectionMatrix * mv;
  }
`;
const pointFrag = /* glsl */ `
  uniform float uOpacity;
  varying float vA;
  void main() {
    if (vA * uOpacity < 0.01) discard;
    gl_FragColor = vec4(0.07, 0.075, 0.067, vA * uOpacity);
  }
`;

export function initTruss(container) {
  if (!container) return null;
  const testCanvas = document.createElement('canvas');
  const gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
  if (!gl) return null;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  const px = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(px);
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);
  document.documentElement.classList.add('has-webgl');

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.5, 600);

  const { lines, points } = buildGeometry();
  const uniforms = { uProgress: { value: reduced ? 1.2 : 0 }, uOpacity: { value: 0.92 }, uPx: { value: px } };
  const lineMat = new THREE.ShaderMaterial({ vertexShader: lineVert, fragmentShader: lineFrag, uniforms, vertexColors: true, transparent: true, depthWrite: false });
  const pointMat = new THREE.ShaderMaterial({ vertexShader: pointVert, fragmentShader: pointFrag, uniforms, transparent: true, depthWrite: false });

  // pivot rotates; bridge sits centred inside it
  const pivot = new THREE.Group();
  const bridge = new THREE.Group();
  bridge.add(new THREE.LineSegments(lines, lineMat));
  bridge.add(new THREE.Points(points, pointMat));
  bridge.position.y = 3;
  pivot.add(bridge);
  pivot.scale.setScalar(0.78);
  scene.add(pivot);

  const state = { p: 0, sp: 0, mx: 0, my: 0, sx: 0, sy: 0 };
  const look = new THREE.Vector3(0, 2, 0);
  let narrow = false;

  const resize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    narrow = w < 700;
    camera.fov = narrow ? 50 : 32;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', (e) => {
    state.mx = e.clientX / window.innerWidth - 0.5;
    state.my = e.clientY / window.innerHeight - 0.5;
  });

  // The run covers the hero and the following "Who we are" section.
  const hero = container.closest('.hero');
  const endEl = document.querySelector('[data-truss-end]') || hero;
  ScrollTrigger.create({
    trigger: hero,
    start: 'top top',
    endTrigger: endEl,
    end: 'bottom top',
    onUpdate: (self) => (state.p = self.progress),
  });
  let visible = true;
  ScrollTrigger.create({
    trigger: hero,
    start: 'top bottom',
    endTrigger: endEl,
    end: 'bottom top',
    onToggle: (self) => {
      visible = self.isActive;
      container.style.visibility = visible ? 'visible' : 'hidden';
    },
  });

  const TAU = Math.PI * 2;
  const render = () => {
    if (!visible) return;
    state.sp += (state.p - state.sp) * 0.075;
    state.sx += (state.mx - state.sx) * 0.05;
    state.sy += (state.my - state.sy) * 0.05;
    const p = state.sp;
    // left to right across the frame, one full turn
    const travel = narrow ? 34 : 70;
    pivot.position.x = -travel / 2 + travel * p;
    pivot.position.y = narrow ? -6 : -3 - Math.sin(p * Math.PI) * 4;
    pivot.rotation.y = -0.42 + p * TAU;
    pivot.rotation.x = 0.06 + Math.sin(p * Math.PI) * 0.12;
    // softer while it runs behind body copy, gone by the end of the section
    const fadeIn = 1 - THREE.MathUtils.smoothstep(p, 0.3, 0.42) * 0.55;
    const fadeOut = 1 - THREE.MathUtils.smoothstep(p, 0.9, 1.0);
    uniforms.uOpacity.value = 0.92 * fadeIn * fadeOut;
    camera.position.set(state.sx * 8, 20 - state.sy * 5, narrow ? 150 : 128);
    camera.lookAt(look);
    renderer.render(scene, camera);
  };
  gsap.ticker.add(render);

  return {
    build(duration = 3.6) {
      if (reduced) return;
      gsap.to(uniforms.uProgress, { value: 1.12, duration, ease: 'power2.inOut' });
    },
  };
}
