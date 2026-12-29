import '../styles/main.css';
import { gsap, ScrollTrigger, reduced, initScroll, initSplits, initReveals, initCounters, initScrubText, initMagnetic, initMarquees } from './motion.js';
import * as motion from './motion.js';
import { initPageModules } from './pages.js';

const root = document.documentElement;
window.__sumrunBoot = true;
root.classList.remove('no-js');
root.classList.add('js');

const isHome = document.body.dataset.page === 'home';
// Chainage loader plays once per visit, on the first page that loads.
const showLoader = root.classList.contains('has-loader');

initScroll();

/* ---------- Header: hide on scroll down, theme over dark sections ---------- */
function initHeader() {
  const header = document.querySelector('[data-header]');
  if (!header) return;
  let last = 0;
  const darks = [...document.querySelectorAll('[data-theme="dark"]')];
  const update = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 40);
    if (!document.body.classList.contains('menu-open')) header.classList.toggle('is-hidden', y > last && y > 240);
    last = y;
    const probe = 30;
    const onDark = darks.some((s) => {
      const r = s.getBoundingClientRect();
      return r.top <= probe && r.bottom >= probe;
    });
    header.classList.toggle('on-dark', onDark || document.body.dataset.heroDark === 'true' && y < 40);
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
}

/* ---------- Mobile menu ---------- */
function initMenu() {
  const btn = document.querySelector('[data-menu-btn]');
  const menu = document.querySelector('[data-menu]');
  if (!btn || !menu) return;
  const page = document.body.dataset.page;
  menu.querySelector(`[data-nav="${page}"]`)?.setAttribute('aria-current', 'page');
  const close = () => {
    btn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
    menu.hidden = true;
    motion.lenis?.start();
  };
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    if (!open) return close();
    btn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
    document.querySelector('[data-header]')?.classList.remove('is-hidden');
    menu.hidden = false;
    motion.lenis?.stop();
    if (!reduced) {
      gsap.fromTo(menu, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: 'expo.inOut', overwrite: true });
      gsap.fromTo(menu.querySelectorAll('.menu__nav a'), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.05, duration: 0.8, delay: 0.25, ease: 'expo.out', overwrite: true });
    }
  });
  document.addEventListener('keydown', (e) => e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true' && close());
}

/* ---------- Varanasi clock ---------- */
function initClock() {
  const els = document.querySelectorAll('[data-clock]');
  if (!els.length) return;
  const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' });
  const tick = () => els.forEach((el) => (el.textContent = fmt.format(new Date())));
  tick();
  setInterval(tick, 15000);
  document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));
}

/* ---------- Datum rail: a level staff that tracks scroll depth ---------- */
function initDatumRail() {
  const rail = document.createElement('div');
  rail.className = 'datum-rail';
  rail.setAttribute('aria-hidden', 'true');
  rail.innerHTML = '<div class="datum-rail__track"></div><div class="datum-rail__mark"></div><div class="datum-rail__label">KM 000+000</div>';
  document.body.appendChild(rail);
  const mark = rail.querySelector('.datum-rail__mark');
  const label = rail.querySelector('.datum-rail__label');
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    const top = `${p * 100}%`;
    mark.style.top = top;
    label.style.top = top;
    const m = Math.round(p * 100000);
    label.textContent = `KM ${String(Math.floor(m / 1000)).padStart(3, '0')}+${String(m % 1000).padStart(3, '0')}`;
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
}

/* ---------- Page transitions: rebar wipe ---------- */
function initTransitions() {
  const panel = document.querySelector('.wipe__panel');
  if (!panel || reduced) return;
  // Enter: wipe off upward if we arrived from an internal link.
  if (sessionStorage.getItem('sumrun:wipe')) {
    sessionStorage.removeItem('sumrun:wipe');
    gsap.set(panel, { yPercent: 0 });
    gsap.to(panel, { yPercent: -100, duration: 0.9, ease: 'expo.inOut', delay: 0.05 });
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || /^(mailto|tel):/.test(a.href)) return;
    if (url.pathname === location.pathname && url.hash) return;
    if (url.pathname === location.pathname && !url.hash) {
      e.preventDefault();
      return;
    }
    e.preventDefault();
    sessionStorage.setItem('sumrun:wipe', '1');
    gsap.fromTo(panel, { yPercent: 100 }, { yPercent: 0, duration: 0.75, ease: 'expo.inOut', onComplete: () => (location.href = url.href) });
  });
  // bfcache: make sure the wipe is not stuck when navigating back
  window.addEventListener('pageshow', (e) => e.persisted && gsap.set(panel, { yPercent: 100 }));
}

/* ---------- Loader ---------- */
function playLoader() {
  return new Promise((resolve) => {
    const loader = document.querySelector('.loader');
    if (!showLoader || !loader) {
      resolve();
      return;
    }
    const num = loader.querySelector('.loader__num');
    const pct = loader.querySelector('.loader__pct');
    const bar = loader.querySelector('.loader__rule i');
    const c = { v: 0 };
    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    const tl = gsap.timeline();
    tl.to(c, {
      v: 100,
      duration: 2.1,
      ease: 'power2.inOut',
      onUpdate: () => {
        const m = Math.round(c.v * 1000);
        num.textContent = `${String(Math.floor(m / 1000)).padStart(3, '0')}+${String(m % 1000).padStart(3, '0')}`;
        pct.textContent = `${Math.round(c.v)} / 100`;
        bar.style.transform = `scaleX(${c.v / 100})`;
      },
    });
    Promise.all([fontsReady, new Promise((r) => tl.eventCallback('onComplete', r))]).then(() => {
      sessionStorage.setItem('sumrun:loaded', '1');
      gsap.to(loader, {
        clipPath: 'inset(0 0 100% 0)',
        duration: 1,
        ease: 'expo.inOut',
        onComplete: () => {
          root.classList.add('is-loaded');
          resolve();
        },
      });
      setTimeout(resolve, 450); // start the intro while the curtain lifts
    });
  });
}

/* ---------- Boot ---------- */
async function boot() {
  initHeader();
  initMenu();
  initClock();
  initDatumRail();
  initTransitions();
  await (document.fonts?.ready ?? Promise.resolve());
  initSplits();
  initScrubText();
  initCounters();
  initMarquees();
  initMagnetic();
  const page = initPageModules();
  initReveals();
  await playLoader();
  page.intro?.();
  // Hero / immediate blocks
  document.querySelectorAll('[data-immediate]').forEach((block) => {
    block.querySelectorAll('[data-split]').forEach((el) => el._splitTween?.play());
    block.querySelectorAll('[data-count]').forEach((el) => el._run?.());
    if (!reduced) gsap.to(block.querySelectorAll('[data-reveal]'), { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08, delay: 0.35 });
  });
  ScrollTrigger.refresh();
}

boot();
