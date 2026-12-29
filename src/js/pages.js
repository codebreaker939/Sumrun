import { gsap, ScrollTrigger, reduced } from './motion.js';
import * as motion from './motion.js';

// Same breakpoint as the stacked layout in main.css.
const compact = window.matchMedia('(max-width: 900px)');

export function initPageModules() {
  const api = {};
  const heroCanvas = document.querySelector('.hero__canvas');
  if (heroCanvas) {
    // Three.js is loaded only on the page that needs it. Wide screens get the bridge; phones and
    // tablets get the upright building frame. Each is fetched the first time its layout is used.
    const scenes = {};
    let introDone = false;
    const load = () => {
      const key = compact.matches ? 'tower' : 'truss';
      if (scenes[key]) return;
      scenes[key] = (compact.matches
        ? import('./tower.js').then((m) => m.initTower(document.querySelector('.hero__stage')))
        : import('./truss.js').then((m) => m.initTruss(heroCanvas))
      ).then((scene) => {
        scenes[key].scene = scene;
        if (introDone) scene?.build();
      });
    };
    load();
    compact.addEventListener('change', load);
    api.intro = () => {
      introDone = true;
      Object.values(scenes).forEach((p) => p.scene?.build());
    };
  }
  initReel();
  initRail();
  initSurvey();
  initWorkforce();
  initFilters();
  initLightbox();
  initForm();
  initServiceThumbs();
  initTouchMotion();
  return api;
}

/* Expanding site reel: the video frame opens from a window to full bleed. */
function initReel() {
  const reel = document.querySelector('.reel');
  if (!reel) return;
  const frame = reel.querySelector('.reel__frame');
  const video = reel.querySelector('video');
  const toggle = reel.querySelector('[data-reel-toggle]');
  if (!reduced) {
    gsap.fromTo(frame, { clipPath: compact.matches ? 'inset(20% 12% 20% 12%)' : 'inset(24% 32% 24% 32%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: reel, start: 'top top', end: '60% top', scrub: true } });
    gsap.from(reel.querySelectorAll('.reel__caption > *, .reel__corner > *'), { opacity: 0, y: 20, stagger: 0.1, scrollTrigger: { trigger: reel, start: '35% top', end: '55% top', scrub: true } });
  } else {
    frame.style.clipPath = 'none';
  }
  if (video) {
    if (reduced) video.pause();
    ScrollTrigger.create({ trigger: reel, start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive && !video.dataset.userPaused ? video.play().catch(() => {}) : video.pause()) });
    toggle?.addEventListener('click', () => {
      if (video.paused) {
        delete video.dataset.userPaused;
        video.play();
        toggle.querySelector('span').textContent = 'Pause reel';
      } else {
        video.dataset.userPaused = '1';
        video.pause();
        toggle.querySelector('span').textContent = 'Play reel';
      }
    });
  }
}

/* Projects corridor: pinned horizontal run with chainage ticks. */
function initRail() {
  const rail = document.querySelector('.rail');
  if (!rail) return;
  const track = rail.querySelector('.rail__track');
  const chain = rail.querySelector('.rail__chain');
  const progress = rail.querySelector('.rail__progress');
  if (chain) {
    for (let i = 0; i <= 60; i++) {
      const t = document.createElement('i');
      t.style.left = `${(i / 60) * 100}%`;
      chain.appendChild(t);
    }
  }
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
    const dist = () => track.scrollWidth - window.innerWidth;
    const tween = gsap.to(track, {
      x: () => -dist(),
      ease: 'none',
      scrollTrigger: {
        trigger: rail.querySelector('.rail__viewport'),
        start: 'top top+=60',
        end: () => `+=${dist()}`,
        pin: rail,
        pinSpacing: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        onUpdate: (s) => progress && (progress.style.transform = `scaleX(${s.progress})`),
      },
    });
    // images inside cards drift against the run
    track.querySelectorAll('.pcard__media img').forEach((img) => {
      gsap.fromTo(img, { xPercent: -6 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: img.closest('.pcard'), containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
    });
    return () => {};
  });
  mm.add('(max-width: 900px), (prefers-reduced-motion: reduce)', () => {
    rail.classList.add('rail--static');
    const onSwipe = () => {
      const max = track.scrollWidth - track.clientWidth;
      if (progress) progress.style.transform = `scaleX(${max > 0 ? track.scrollLeft / max : 0})`;
    };
    track.addEventListener('scroll', onSwipe, { passive: true });
    onSwipe();
    return () => {
      rail.classList.remove('rail--static');
      track.removeEventListener('scroll', onSwipe);
    };
  });
}

/* India map: the coast and border draw in, active states fill, routes run from HQ to each site. */
function initSurvey() {
  const section = document.querySelector('.survey');
  const map = section?.querySelector('.survey__map svg');
  if (!map) return;

  // Site list and map highlight each other.
  const linked = section.querySelectorAll('[data-site]');
  const mark = (key) => linked.forEach((el) => el.classList.toggle('is-lit', el.dataset.site === key));
  linked.forEach((el) => {
    el.addEventListener('pointerenter', () => mark(el.dataset.site));
    el.addEventListener('pointerleave', () => mark(null));
  });
  if (reduced) return;

  const q = (s) => map.querySelectorAll(s);
  const routes = [...q('.route')];
  const outline = map.querySelector('.outline');
  // pathLength normalises the outline, which is many separate pieces of coast and border
  gsap.set(outline, { attr: { pathLength: 1 }, strokeDasharray: 1, strokeDashoffset: 1 });
  routes.forEach((r) => {
    const len = r.getTotalLength();
    r.style.strokeDasharray = `${len}`;
    r.style.strokeDashoffset = `${len}`;
  });

  const runners = [...q('.runner')];
  const runs = routes.map((route, i) => {
    const len = route.getTotalLength();
    const s = { t: 0 };
    return gsap.to(s, {
      t: 1,
      duration: 3.6,
      ease: 'sine.inOut',
      repeat: -1,
      repeatDelay: 1.2,
      delay: i * 1.4,
      paused: true,
      onUpdate: () => {
        const p = route.getPointAtLength(s.t * len);
        runners[i].setAttribute('cx', p.x);
        runners[i].setAttribute('cy', p.y);
        runners[i].style.opacity = Math.min(1, s.t * 8, (1 - s.t) * 8);
      },
    });
  });
  const march = gsap.fromTo(routes, { strokeDashoffset: 0 }, { strokeDashoffset: -120, duration: 6, ease: 'none', repeat: -1, paused: true, immediateRender: false });
  let drawn = false;
  let onScreen = false;
  const live = () => [...runs, march].forEach((t) => t.paused(!(drawn && onScreen)));

  gsap.timeline({ scrollTrigger: { trigger: map, start: 'top 70%', once: true } })
    .from(q('.grid'), { opacity: 0, duration: 0.8, ease: 'power1.out' })
    .to(outline, { strokeDashoffset: 0, duration: 2.2, ease: 'power2.inOut' }, 0.1)
    .from(q('.state:not(.state--active)'), { opacity: 0, duration: 1.2, ease: 'power1.out' }, 0.7)
    .from(q('.state--active'), { opacity: 0, duration: 0.9, stagger: 0.18, ease: 'power2.out' }, 1.2)
    .from(q('.node, .node-ring'), { scale: 0, transformOrigin: 'center', transformBox: 'fill-box', duration: 0.9, stagger: 0.07, ease: 'expo.out' }, 1.4)
    .to(routes, { strokeDashoffset: 0, duration: 1.3, ease: 'power2.inOut', stagger: 0.2 }, 1.6)
    .from(q('.n-label'), { opacity: 0, y: 8, duration: 0.8, stagger: 0.12, ease: 'expo.out' }, 1.9)
    .add(() => {
      routes.forEach((r) => (r.style.strokeDasharray = '6 6'));
      drawn = true;
      live();
    });
  ScrollTrigger.create({ trigger: map, start: 'top bottom', end: 'bottom top', onToggle: (s) => { onScreen = s.isActive; live(); } });
}

/* Workforce load diagram */
function initWorkforce() {
  const bars = document.querySelectorAll('.wbar__fill');
  if (!bars.length) return;
  bars.forEach((b) => {
    const w = parseFloat(b.dataset.w);
    if (reduced) {
      b.style.transform = `scaleX(${w})`;
      return;
    }
    gsap.fromTo(b, { scaleX: 0 }, { scaleX: w, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: b, start: 'top 90%', once: true } });
  });
}

/* Generic filters: buttons [data-filter="key:value"] toggle items [data-tags~="key:value"] */
function initFilters() {
  document.querySelectorAll('[data-filters]').forEach((wrap) => {
    const scope = document.querySelector(wrap.dataset.filters);
    if (!scope) return;
    const items = [...scope.querySelectorAll('[data-tags]')];
    const active = {};
    const apply = () => {
      items.forEach((it) => {
        const tags = it.dataset.tags.split(' ');
        const show = Object.entries(active).every(([k, v]) => v === 'all' || tags.includes(`${k}:${v}`));
        it.hidden = !show;
      });
      const shown = items.filter((i) => !i.hidden);
      const empty = scope.querySelector('[data-empty]');
      if (empty) empty.hidden = shown.length > 0;
      if (!reduced) gsap.fromTo(shown, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.06, ease: 'expo.out', clearProps: 'transform' });
      ScrollTrigger.refresh();
    };
    wrap.querySelectorAll('[data-filter]').forEach((btn) => {
      const [k] = btn.dataset.filter.split(':');
      if (btn.getAttribute('aria-pressed') === 'true') active[k] = btn.dataset.filter.split(':')[1];
      btn.addEventListener('click', () => {
        const [key, val] = btn.dataset.filter.split(':');
        active[key] = val;
        wrap.querySelectorAll(`[data-filter^="${key}:"]`).forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        apply();
      });
    });
  });
}

/* Lightbox for site photos */
function initLightbox() {
  const items = [...document.querySelectorAll('[data-lightbox]')];
  if (!items.length) return;
  const box = document.createElement('div');
  box.className = 'lightbox';
  box.hidden = true;
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Site photo viewer');
  box.innerHTML = `
    <div class="lightbox__top mono"><span data-lb-count></span><button type="button" data-lb-close>Close ✕</button></div>
    <div class="lightbox__img"><img alt=""></div>
    <div class="lightbox__bottom mono"><button type="button" data-lb-prev>← Prev</button><span data-lb-cap></span><button type="button" data-lb-next>Next →</button></div>`;
  document.body.appendChild(box);
  const img = box.querySelector('img');
  const cap = box.querySelector('[data-lb-cap]');
  const count = box.querySelector('[data-lb-count]');
  let idx = 0;
  let lastFocus = null;
  const visible = () => items.filter((i) => !i.closest('[hidden]'));
  const show = (i) => {
    const list = visible();
    idx = (i + list.length) % list.length;
    const it = list[idx];
    img.src = it.dataset.lightbox;
    img.alt = it.dataset.caption || '';
    cap.textContent = it.dataset.caption || '';
    count.textContent = `Photo ${String(idx + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`;
    if (!reduced) gsap.fromTo(img, { opacity: 0, scale: 0.97 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'expo.out' });
  };
  const open = (it) => {
    lastFocus = document.activeElement;
    box.hidden = false;
    motion.lenis?.stop();
    show(visible().indexOf(it));
    box.querySelector('[data-lb-close]').focus();
  };
  const close = () => {
    box.hidden = true;
    motion.lenis?.start();
    lastFocus?.focus();
  };
  items.forEach((it) => it.addEventListener('click', () => open(it)));
  box.querySelector('[data-lb-close]').addEventListener('click', close);
  box.querySelector('[data-lb-prev]').addEventListener('click', () => show(idx - 1));
  box.querySelector('[data-lb-next]').addEventListener('click', () => show(idx + 1));
  box.addEventListener('click', (e) => e.target === box && close());
  document.addEventListener('keydown', (e) => {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });
}

/* Inquiry form: validates, then opens a pre-filled email to the engineering desk.
   Swap the submit handler for a POST to the CMS/API endpoint when the backend is connected. */
function initForm() {
  const form = document.querySelector('[data-inquiry]');
  if (!form) return;
  const status = form.querySelector('.form-status');
  const rules = {
    name: (v) => v.trim().length >= 2 || 'Enter your full name',
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email address',
    phone: (v) => v.replace(/\D/g, '').length >= 10 || 'Enter a phone number with at least 10 digits',
    service: (v) => !!v || 'Choose a service category',
    message: (v) => v.trim().length >= 10 || 'Describe the scope of work',
  };
  const check = (el) => {
    const rule = rules[el.name];
    if (!rule) return true;
    const res = rule(el.value);
    const field = el.closest('.field');
    const err = field.querySelector('.field__err');
    field.classList.toggle('is-invalid', res !== true);
    el.setAttribute('aria-invalid', String(res !== true));
    if (err) err.textContent = res === true ? '' : res;
    return res === true;
  };
  form.querySelectorAll('input, select, textarea').forEach((el) => el.addEventListener('blur', () => el.value && check(el)));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const els = [...form.elements].filter((el) => rules[el.name]);
    const ok = els.map(check).every(Boolean);
    if (!ok) {
      els.find((el) => el.getAttribute('aria-invalid') === 'true')?.focus();
      return;
    }
    const d = Object.fromEntries(new FormData(form));
    const body = [
      `Name: ${d.name}`,
      `Organization: ${d.org || '-'}`,
      `Email: ${d.email}`,
      `Phone: ${d.phone}`,
      `Service: ${d.service}`,
      `Location: ${d.location || '-'}`,
      '',
      d.message,
    ].join('\n');
    const subject = `Project inquiry: ${d.service}${d.location ? ` (${d.location})` : ''}`;
    window.location.href = `mailto:contact@sumruninfratech.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.hidden = false;
  });
}

/* Touch layouts have no hover, so scroll position triggers the same accents. */
function initTouchMotion() {
  if (reduced) return;
  const mm = gsap.matchMedia();
  mm.add('(max-width: 900px)', () => {
    document.querySelectorAll('.srv__thumb').forEach((thumb) => {
      const img = thumb.querySelector('img');
      gsap.fromTo(thumb, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'expo.inOut', scrollTrigger: { trigger: thumb, start: 'top 88%', once: true } });
      gsap.fromTo(img, { yPercent: -8, scale: 1.18 }, { yPercent: 8, scale: 1.18, ease: 'none', scrollTrigger: { trigger: thumb, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    document.querySelectorAll('.strength').forEach((el) => {
      ScrollTrigger.create({ trigger: el, start: 'top 70%', end: 'bottom 30%', toggleClass: 'is-active' });
    });
  });
}

/* Service rows: the preview photo drifts inside its frame with the pointer */
function initServiceThumbs() {
  if (reduced || !window.matchMedia('(hover: hover)').matches) return;
  document.querySelectorAll('.srv').forEach((row) => {
    const img = row.querySelector('.srv__thumb img');
    if (!img) return;
    row.addEventListener('pointermove', (e) => {
      if (compact.matches) return;
      const r = row.getBoundingClientRect();
      const p = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(img, { yPercent: p * -12, duration: 0.6, ease: 'expo.out', overwrite: 'auto' });
    });
  });
}
