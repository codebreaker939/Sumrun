// Phone and tablet hero WebGL: an RCC building frame with a tower crane.
// The bridge is a wide object and only reads on a wide screen; this one is upright, so it fills a
// portrait stage. It is cast floor by floor on load, separates into its storeys as you scroll,
// and can be turned with a finger.
import * as THREE from 'three';
import { gsap, ScrollTrigger, reduced } from './motion.js';

// Shaders write straight to an sRGB canvas, so keep the palette in sRGB.
const col = (hex) => new THREE.Color(hex).convertLinearToSRGB();
const INK = col('#121311');
const REBAR = col('#c8481c');
const GREY = col('#8f8b82');
const GRID = col('#c9c2b5');
const CONCRETE = col('#e4dfd6');
const SLAB = col('#d3ccc0');
const WALL = col('#c2b9aa');

const FLOORS = 5;
const BAY = 4;
const STOREY = 3.1;
const X = [-6, -2, 2, 6];
const Z = [-4, 0, 4];

class Builder {
  constructor() {
    this.f = { pos: [], start: [], norm: [], col: [], meta: [] };
    this.l = { pos: [], start: [], col: [], meta: [] };
  }

  // from: the axis the piece is cast along ('y' rises from its base, 'x' and 'z' pour across)
  box(min, max, color, order, level, from = 'y', edge = INK) {
    const axis = { x: 0, y: 1, z: 2 }[from];
    const c = [];
    for (let i = 0; i < 8; i++) c.push([i & 1 ? max[0] : min[0], i & 2 ? max[1] : min[1], i & 4 ? max[2] : min[2]]);
    const collapse = (p) => p.map((v, k) => (k === axis ? min[k] : v));
    const quads = [
      [[1, 3, 7, 5], [1, 0, 0]], [[0, 4, 6, 2], [-1, 0, 0]],
      [[2, 6, 7, 3], [0, 1, 0]], [[0, 1, 5, 4], [0, -1, 0]],
      [[4, 5, 7, 6], [0, 0, 1]], [[0, 2, 3, 1], [0, 0, -1]],
    ];
    for (const [q, n] of quads) {
      for (const k of [0, 1, 2, 0, 2, 3]) {
        const p = c[q[k]];
        this.f.pos.push(...p);
        this.f.start.push(...collapse(p));
        this.f.norm.push(...n);
        this.f.col.push(color.r, color.g, color.b);
        this.f.meta.push(order, level);
      }
    }
    if (!edge) return;
    for (const [a, b] of [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]]) {
      this.line(c[a], c[b], edge, order, level, collapse(c[a]), collapse(c[b]));
    }
  }

  line(a, b, color, order, level = 0, sa = a, sb = a) {
    this.l.pos.push(...a, ...b);
    this.l.start.push(...sa, ...sb);
    this.l.col.push(color.r, color.g, color.b, color.r, color.g, color.b);
    this.l.meta.push(order, level, order, level);
  }

  static geometry(src) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(src.pos, 3));
    g.setAttribute('aStart', new THREE.Float32BufferAttribute(src.start, 3));
    g.setAttribute('aColor', new THREE.Float32BufferAttribute(src.col, 3));
    g.setAttribute('aMeta', new THREE.Float32BufferAttribute(src.meta, 2));
    if (src.norm) g.setAttribute('normal', new THREE.Float32BufferAttribute(src.norm, 3));
    return g;
  }

  meshes(faceMat, lineMat) {
    const group = new THREE.Group();
    const faces = new THREE.Mesh(Builder.geometry(this.f), faceMat);
    const lines = new THREE.LineSegments(Builder.geometry(this.l), lineMat);
    faces.frustumCulled = lines.frustumCulled = false; // vertices move in the shader
    group.add(faces, lines);
    return group;
  }
}

function buildFrame() {
  const b = new Builder();
  // survey ground
  for (let i = -5; i <= 5; i++) {
    b.line([-15, 0, i * 3], [15, 0, i * 3], GRID, 0.02);
    b.line([i * 3, 0, -15], [i * 3, 0, 15], GRID, 0.02);
  }
  // plinth
  b.box([-6.9, 0, -4.9], [6.9, 0.35, 4.9], SLAB, 0.04, 0, 'x');

  for (let f = 0; f < FLOORS; f++) {
    const y = 0.35 + f * STOREY;
    const o = 0.1 + f * 0.135;
    X.forEach((x, i) => Z.forEach((z, k) => {
      b.box([x - 0.24, y, z - 0.24], [x + 0.24, y + STOREY - 0.6, z + 0.24], CONCRETE, o + (i + k) * 0.007, f);
    }));
    // beams, then the slab poured across them
    const by = y + STOREY - 0.6;
    for (const z of Z) b.box([-6.2, by, z - 0.18], [6.2, by + 0.36, z + 0.18], CONCRETE, o + 0.06, f, 'x');
    for (const x of X) b.box([x - 0.18, by, -4.2], [x + 0.18, by + 0.36, 4.2], CONCRETE, o + 0.065, f, 'z');
    b.box([-6.6, by + 0.36, -4.6], [6.6, y + STOREY, 4.6], SLAB, o + 0.09, f, 'x');

    // masonry follows the frame up the lower storeys, leaving window openings
    if (f < 3) {
      for (const z of [-4, 4]) {
        for (let i = 0; i < 3; i++) {
          if (f === 2 && i !== 0) continue;
          if (f === 0 && i === 1) continue; // entrance bay
          const x0 = X[i] + 0.24, x1 = X[i + 1] - 0.24, oo = 0.72 + f * 0.05 + i * 0.015;
          b.box([x0, y, z - 0.1], [x1, y + 0.9, z + 0.1], WALL, oo, f, 'y', GREY);
          b.box([x0, y + 0.9, z - 0.1], [x0 + 0.85, by, z + 0.1], WALL, oo + 0.03, f, 'y', GREY);
          b.box([x1 - 0.85, y + 0.9, z - 0.1], [x1, by, z + 0.1], WALL, oo + 0.03, f, 'y', GREY);
        }
      }
    }
  }

  // starter bars waiting for the next lift
  const top = 0.35 + FLOORS * STOREY;
  for (const x of X) for (const z of Z) {
    for (const dx of [-0.16, 0.16]) for (const dz of [-0.16, 0.16]) b.line([x + dx, top, z + dz], [x + dx, top + 1.5, z + dz], REBAR, 0.84, FLOORS - 1);
    for (const h of [0.45, 0.95]) {
      const r = [[-0.16, -0.16], [0.16, -0.16], [0.16, 0.16], [-0.16, 0.16]].map(([a, c]) => [x + a, top + h, z + c]);
      r.forEach((p, i) => b.line(p, r[(i + 1) % 4], REBAR, 0.87, FLOORS - 1));
    }
  }
  return b;
}

const MAST = { x: -9.2, z: -3.2, h: 23 };

function buildMast() {
  const b = new Builder();
  const { x, z, h } = MAST;
  const r = 0.5;
  b.box([x - 1.3, 0, z - 1.3], [x + 1.3, 0.5, z + 1.3], SLAB, 0.05, 0);
  for (const dx of [-r, r]) for (const dz of [-r, r]) b.box([x + dx - 0.07, 0.5, z + dz - 0.07], [x + dx + 0.07, h, z + dz + 0.07], REBAR, 0.12, 0, 'y', null);
  const step = 1.25;
  for (let y = 0.5, i = 0; y < h - 0.5; y += step, i++) {
    const o = 0.14 + (y / h) * 0.12;
    const p = [[x - r, z - r], [x + r, z - r], [x + r, z + r], [x - r, z + r]];
    p.forEach((a, k) => {
      const c = p[(k + 1) % 4];
      b.line([a[0], y, a[1]], [c[0], y, c[1]], REBAR, o);
      b.line([(i % 2 ? a : c)[0], y, (i % 2 ? a : c)[1]], [(i % 2 ? c : a)[0], y + step, (i % 2 ? c : a)[1]], REBAR, o);
    });
  }
  return b;
}

// Slewing part, modelled around the mast axis with the jib along +x.
function buildJib() {
  const b = new Builder();
  const L = 15, o = 0.34;
  b.box([-0.75, 0, -0.75], [0.75, 0.4, 0.75], INK, o - 0.03, 0, 'y', null);
  b.box([0.35, -1.5, 0.75], [1.5, 0, 1.75], CONCRETE, o, 0); // cab
  for (const z of [-0.45, 0.45]) b.box([-5.5, 0.4, z - 0.06], [L, 0.54, z + 0.06], REBAR, o, 0, 'x', null);
  b.box([0, 1.45, -0.06], [L - 0.8, 1.57, 0.06], REBAR, o, 0, 'x', null);
  for (let x = 0, i = 0; x < L - 1; x += 0.9, i++) {
    for (const z of [-0.45, 0.45]) {
      b.line([x, 0.5, z], [x + 0.45, 1.5, 0], REBAR, o + 0.03 + (x / L) * 0.06);
      b.line([x + 0.45, 1.5, 0], [x + 0.9, 0.5, z], REBAR, o + 0.03 + (x / L) * 0.06);
    }
  }
  b.box([-5.5, -0.9, -0.7], [-3.9, 0.4, 0.7], GREY, o + 0.05, 0); // counterweight
  const apex = [0, 3.6, 0];
  for (const dx of [-0.45, 0.45]) for (const dz of [-0.45, 0.45]) b.line([dx, 0.4, dz], apex, INK, o + 0.02);
  b.line(apex, [L * 0.7, 1.57, 0], INK, o + 0.08);
  b.line(apex, [-5, 0.5, 0], INK, o + 0.08);
  return b;
}

// Hook block with a beam in the slings; y = 0 is the jib underside.
function buildLoad(drop) {
  const b = new Builder();
  const o = 0.46;
  b.box([-0.5, 0.05, -0.5], [0.5, 0.35, 0.5], INK, o, 0, 'x', null);
  for (const z of [-0.12, 0.12]) b.line([0, 0, z], [0, -drop, z], INK, o + 0.02);
  b.box([-0.2, -drop - 0.55, -0.2], [0.2, -drop, 0.2], REBAR, o + 0.05, 0, 'y', null);
  b.line([0, -drop - 0.55, 0], [-1.5, -drop - 1.7, 0], INK, o + 0.06);
  b.line([0, -drop - 0.55, 0], [1.5, -drop - 1.7, 0], INK, o + 0.06);
  b.box([-2, -drop - 2.1, -0.2], [2, -drop - 1.7, 0.2], CONCRETE, o + 0.07, 0, 'x');
  return b;
}

const common = /* glsl */ `
  attribute vec3 aStart;
  attribute vec3 aColor;
  attribute vec2 aMeta;
  uniform float uProgress;
  uniform float uLift;
  varying vec3 vColor;
  vec4 place() {
    float t = clamp((uProgress - aMeta.x) * 8.0, 0.0, 1.0);
    t = 1.0 - pow(1.0 - t, 4.0);
    vec3 p = mix(aStart, position, t);
    p.y += uLift * aMeta.y;
    vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    return t < 0.001 ? vec4(2.0, 2.0, 2.0, 1.0) : clip;
  }
`;
const faceVert = `${common}
  void main() {
    vec3 n = normalize(normalMatrix * normal);
    float key = max(dot(n, normalize(vec3(0.55, 0.75, 0.6))), 0.0);
    vColor = aColor * (0.68 + 0.4 * key);
    gl_Position = place();
  }
`;
const lineVert = `${common}
  void main() { vColor = aColor; gl_Position = place(); }
`;
const frag = /* glsl */ `
  uniform float uAlpha;
  varying vec3 vColor;
  void main() { gl_FragColor = vec4(vColor, uAlpha); }
`;

export function initTower(stage) {
  if (!stage) return null;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, premultipliedAlpha: false });
  } catch {
    stage.classList.add('is-fallback');
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0xece8e1, 0);
  stage.prepend(renderer.domElement);

  const uProgress = { value: reduced ? 1.2 : 0 };
  const uLift = { value: 0 };
  const faceMat = new THREE.ShaderMaterial({ vertexShader: faceVert, fragmentShader: frag, uniforms: { uProgress, uLift, uAlpha: { value: 1 } }, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  const lineMat = new THREE.ShaderMaterial({ vertexShader: lineVert, fragmentShader: frag, uniforms: { uProgress, uLift, uAlpha: { value: 0.8 } }, transparent: true });

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(24, 1, 1, 300);
  const model = new THREE.Group();
  const jib = buildJib().meshes(faceMat, lineMat);
  jib.position.set(MAST.x, MAST.h, MAST.z);
  const load = buildLoad(2.2).meshes(faceMat, lineMat);
  jib.add(load);
  const mast = buildMast().meshes(faceMat, lineMat);
  model.add(buildFrame().meshes(faceMat, lineMat), mast, jib);
  scene.add(model);

  const look = new THREE.Vector3(0, 12.3, 0);
  const resize = () => {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // keep both the crane height and the jib sweep inside the stage
    const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const dist = Math.max(15.6 / half, 12.6 / (half * camera.aspect));
    camera.position.set(0, 12.3 + dist * 0.24, dist);
    camera.lookAt(look);
    camera.updateProjectionMatrix();
    if (reduced) draw();
  };

  // Turn with a finger: horizontal drags spin the model, vertical ones still scroll the page.
  const s = { scroll: 0, scrollS: 0, spin: 0, spinS: 0, vel: 0 };
  let dragX = null;
  stage.addEventListener('pointerdown', (e) => {
    dragX = e.clientX;
    s.vel = 0;
  });
  window.addEventListener('pointermove', (e) => {
    if (dragX === null) return;
    s.vel = (e.clientX - dragX) * 0.009;
    s.spin += s.vel;
    dragX = e.clientX;
    stage.classList.add('is-touched');
    if (reduced) draw();
  }, { passive: true });
  const release = () => (dragX = null);
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);

  if (!reduced) {
    ScrollTrigger.create({ trigger: stage, start: 'top 40%', end: 'bottom top', onUpdate: (t) => (s.scroll = t.progress) });
  }

  let visible = true;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(stage);

  function draw(time = 0, dt = 16) {
    const k = 1 - Math.exp(-dt / 130); // same easing at 60 and 120 Hz
    s.scrollS += (s.scroll - s.scrollS) * k;
    if (dragX === null) {
      s.spin += s.vel;
      s.vel *= Math.exp(-dt / 320);
    }
    s.spinS = reduced ? s.spin : s.spinS + (s.spin - s.spinS) * k;
    uLift.value = s.scrollS * 1.1;
    // the crane climbs ahead of the separating floors; the model eases back to stay in frame
    const climb = s.scrollS * 4.4;
    mast.scale.y = 1 + climb / MAST.h;
    model.scale.setScalar(1 - s.scrollS * 0.14);
    model.rotation.y = -0.62 + Math.sin(time * 0.22) * 0.16 + s.scrollS * 1.5 + s.spinS;
    jib.rotation.y = -0.22 + Math.sin(time * 0.3) * 0.3;
    jib.position.y = MAST.h + climb;
    load.position.x = 9 + Math.sin(time * 0.42) * 2.2;
    renderer.render(scene, camera);
  }

  new ResizeObserver(resize).observe(stage);
  resize();
  if (!reduced) gsap.ticker.add((time, dt) => visible && draw(time, Math.min(dt, 64)));

  return {
    build(duration = 3.4) {
      if (!reduced) gsap.to(uProgress, { value: 1.12, duration, ease: 'power1.inOut' });
    },
  };
}
