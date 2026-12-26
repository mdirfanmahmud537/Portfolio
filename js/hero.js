/* Hero v2 — GSAP ScrollTrigger + Lenis (vendored, CSP 'self').
   Transform/opacity only. Reduced-motion / no-GSAP: static hero.
   Bug-fix round: pin only the visual stage (status/word/photo), never the
   whole tall hero; Lenis only on fine-pointer desktop so touch scrolling,
   dialogs and the mobile menu keep native behaviour. */
(function () {
  'use strict';
  var typedEl = document.getElementById('hero-typed');
  var select = document.getElementById('hero-select');
  var stage = document.getElementById('hero-stage');

  /* Sections are prerendered, so non-empty grids no longer prove main.js
     ran. If it failed, un-hide reveal content instead of a blank page. */
  if (document.documentElement.dataset.portfolioRendered !== 'true') {
    document.querySelectorAll('.reveal').forEach(function (n) { n.classList.add('is-visible'); });
  }

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !window.gsap || !window.ScrollTrigger || !stage) {
    if (select) select.classList.add('static');
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var lenis = null;
  if (window.Lenis && finePointer) {
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    window.__portfolioLenis = lenis;
    document.documentElement.classList.add('lenis-active');
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var hash = a.getAttribute('href');
        if (!hash || hash.length < 2) return;
        var t = document.querySelector(hash);
        if (!t) return;
        e.preventDefault();
        if (hash === '#hero') lenis.scrollTo(0);
        else lenis.scrollTo(t, { offset: -84 });
        history.replaceState(null, '', hash);
      });
    });
  }

  gsap.from('.hero2-heading > *', {
    y: 34, autoAlpha: 0, duration: 0.85, ease: 'power3.out', stagger: 0.12,
    clearProps: 'transform,opacity,visibility'
  });
  gsap.from('.hero2-word .hw', {
    yPercent: 60, autoAlpha: 0, duration: 0.9, ease: 'power4.out', stagger: 0.07, delay: 0.1,
    clearProps: 'transform,opacity,visibility'
  });
  gsap.from('.hero2-photo', {
    y: 50, autoAlpha: 0, duration: 1.05, ease: 'power3.out', delay: 0.45,
    clearProps: 'transform,opacity,visibility'
  });
  gsap.from('.hero2-cols > *', {
    y: 30, autoAlpha: 0, duration: 0.85, ease: 'power3.out', stagger: 0.12, delay: 0.65,
    clearProps: 'transform,opacity,visibility'
  });

  var cursorTweens = [];
  document.querySelectorAll('.fig-cursor').forEach(function (c, i) {
    if (window.getComputedStyle(c).display === 'none') return;
    cursorTweens.push(gsap.to(c, {
      x: (i % 2 ? -1 : 1) * (12 + i * 4), y: (i % 2 ? 1 : -1) * (9 + i * 3),
      duration: 3.2 + i * 0.7, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: i * 0.4
    }));
  });

  var full = typedEl ? typedEl.textContent : '';
  var mobile = window.matchMedia('(max-width: 760px)').matches;
  var typeState = { n: 0 };
  if (select) gsap.set(select, { xPercent: -50, autoAlpha: 0, scale: 0.96 });
  if (typedEl) typedEl.textContent = '';

  var tl = gsap.timeline({
    defaults: { ease: 'power2.inOut' },
    scrollTrigger: {
      trigger: stage, start: 'top 84px',
      end: mobile ? '+=75%' : '+=130%',
      pin: true, scrub: 0.5, anticipatePin: 1, invalidateOnRefresh: true,
      onToggle: function (self) {
        cursorTweens.forEach(function (t) { self.isActive ? t.play() : t.pause(); });
      }
    }
  });
  tl.to('.hero2-status, .fig-cursor', { autoAlpha: 0, y: -18, duration: 0.6, ease: 'power2.in' }, 0)
    .to(stage, { scale: mobile ? 1.12 : 1.22, transformOrigin: '50% 42%', duration: 1.4 }, 0)
    .to(select, { autoAlpha: 1, scale: 1, duration: 0.45 }, 0.95)
    .to(typeState, {
      n: full.length, duration: 1.7, ease: 'none',
      onUpdate: function () { if (typedEl) typedEl.textContent = full.slice(0, Math.round(typeState.n)); }
    }, 1.15)
    .to({}, { duration: 0.45 })
    .to(select, { autoAlpha: 0, duration: 0.4, ease: 'power2.in' }, '>')
    .to(stage, { scale: 1, duration: 1.0 }, '<')
    .to('.hero2-status, .fig-cursor', { autoAlpha: 1, y: 0, duration: 0.55, ease: 'power2.out' }, '<0.35');

  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
  }
})();
