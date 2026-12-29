// Shared motion system: Lenis + GSAP on a single ticker, reveal helpers, counters, magnetic buttons.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

export const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export let lenis = null;

export function initScroll() {
  if (reduced) {
    document.documentElement.classList.add('reduced');
    return null;
  }
  lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  // One clock: Lenis is driven by the GSAP ticker so scroll, tweens and WebGL stay in sync.
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // In-page anchors go through Lenis.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (id === '#top') {
      e.preventDefault();
      lenis.scrollTo(0, { duration: 1.6 });
      return;
    }
    const el = id.length > 1 && document.querySelector(id);
    if (el) {
      e.preventDefault();
      lenis.scrollTo(el, { offset: -80, duration: 1.4 });
    }
  });
  return lenis;
}

/** Headline reveals: each line rises out of a mask. */
export function initSplits(root = document) {
  root.querySelectorAll('[data-split]').forEach((el) => {
    if (reduced) {
      el.style.visibility = 'visible';
      return;
    }
    // Once a headline has landed, put the plain text back so it re-wraps at any width.
    const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line-inner' });
    gsap.set(el, { visibility: 'visible' });
    const delay = parseFloat(el.dataset.delay || 0);
    const fromHero = el.closest('[data-immediate]');
    const tween = {
      yPercent: 125, // clears the mask's descender allowance
      duration: 1.15,
      ease: 'expo.out',
      stagger: 0.085,
      delay,
      onComplete: () => split.revert(),
    };
    if (fromHero) {
      el._splitTween = gsap.from(split.lines, { ...tween, paused: true });
    } else {
      gsap.from(split.lines, { ...tween, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    }
  });
}

export function initReveals(root = document) {
  if (reduced) return;
  ScrollTrigger.batch(root.querySelectorAll('[data-reveal]:not([data-immediate] [data-reveal])'), {
    start: 'top 90%',
    once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08 }),
  });

  root.querySelectorAll('[data-img-reveal]').forEach((el) => {
    const img = el.querySelector('img, video');
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
    tl.to(el, { clipPath: 'inset(0% 0 0 0)', duration: 1.4, ease: 'expo.inOut' });
    if (img) tl.from(img, { scale: 1.3, duration: 1.8, ease: 'expo.out' }, 0.1);
  });

  root.querySelectorAll('[data-parallax]').forEach((el) => {
    const amt = parseFloat(el.dataset.parallax || 12);
    gsap.fromTo(el, { yPercent: -amt / 2 }, { yPercent: amt / 2, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

/** Number counters, e.g. <span data-count="48" data-pad="2"> */
export function initCounters(root = document) {
  root.querySelectorAll('[data-count]').forEach((el) => {
    const target = parseFloat(el.dataset.count);
    const pad = parseInt(el.dataset.pad || 0, 10);
    const fmt = (v) => String(Math.round(v)).padStart(pad, '0');
    if (reduced) {
      el.textContent = fmt(target);
      return;
    }
    const obj = { v: 0 };
    el.textContent = fmt(0);
    const run = () => gsap.to(obj, { v: target, duration: 2, ease: 'power3.out', onUpdate: () => (el.textContent = fmt(obj.v)) });
    if (el.closest('[data-immediate]')) el._run = run;
    else ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: run });
  });
}

/** Word-by-word opacity scrub for long statements. */
export function initScrubText(root = document) {
  root.querySelectorAll('.scrub-text').forEach((el) => {
    const split = SplitText.create(el, { type: 'words', wordsClass: 'w' });
    if (reduced) return;
    gsap.to(split.words, {
      opacity: 1,
      stagger: 0.08,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 78%', end: 'bottom 45%', scrub: true },
    });
  });
}

export function initMagnetic(root = document) {
  if (reduced || !window.matchMedia('(hover: hover)').matches) return;
  root.querySelectorAll('[data-magnetic]').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'expo.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'expo.out' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * 0.25);
      yTo((e.clientY - r.top - r.height / 2) * 0.35);
    });
    el.addEventListener('pointerleave', () => {
      xTo(0);
      yTo(0);
    });
  });
}

/** Infinite marquee that also leans on scroll velocity. */
export function initMarquees(root = document) {
  root.querySelectorAll('[data-marquee]').forEach((wrap) => {
    const track = wrap.querySelector('.marquee__track');
    [...track.children].forEach((c) => {
      const clone = c.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone); // duplicate for a seamless loop
    });
    if (reduced) return;
    const dir = wrap.dataset.marquee === 'right' ? 1 : -1;
    let x = 0;
    let boost = 0;
    // measured on resize, not every frame
    let h = track.scrollWidth / 2;
    new ResizeObserver(() => (h = track.scrollWidth / 2)).observe(track);
    gsap.ticker.add((_, dt) => {
      const v = lenis ? Math.abs(lenis.velocity) : 0;
      boost += (Math.min(v, 60) * 0.06 - boost) * 0.1;
      x += dir * (0.045 + boost * 0.05) * dt;
      if (x <= -h) x += h;
      if (x > 0) x -= h;
      track.style.transform = `translate3d(${x}px,0,0)`;
    });
  });
}

export { gsap, ScrollTrigger, SplitText };
