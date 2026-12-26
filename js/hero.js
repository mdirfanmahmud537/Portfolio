/* Hero v2 — GSAP ScrollTrigger + Lenis (vendored, CSP 'self').
   Animates transform/opacity only. Reduced-motion / no-GSAP: static hero. */
(function () {
  'use strict';
  var typedEl = document.getElementById('hero-typed');
  var select = document.getElementById('hero-select');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !window.gsap || !window.ScrollTrigger) {
    if (select) select.classList.add('static');
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  /* Lenis smooth scroll, driven by GSAP ticker */
  var lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var t = document.querySelector(a.getAttribute('href'));
        if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -70 }); }
      });
    });
  }

  /* Letters in, one by one */
  gsap.from('.hero2-word .hw', {
    yPercent: 60, opacity: 0, duration: 0.9, ease: 'power4.out', stagger: 0.07, delay: 0.1
  });
  gsap.from('.hero2-photo', { y: 60, opacity: 0, duration: 1.1, ease: 'power3.out', delay: 0.45 });
  gsap.from('.hero2-cols > *', { y: 36, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12, delay: 0.7 });

  /* Floating Figma cursors */
  document.querySelectorAll('.fig-cursor').forEach(function (c, i) {
    gsap.to(c, {
      x: (i % 2 ? -1 : 1) * (14 + i * 5), y: (i % 2 ? 1 : -1) * (10 + i * 4),
      duration: 3.2 + i * 0.7, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: i * 0.4
    });
  });

  /* Pin, zoom in, type intro in selection box, zoom back out */
  var full = typedEl ? typedEl.textContent : '';
  var mobile = window.matchMedia('(max-width: 760px)').matches;
  var typeState = { n: 0 };
  var tl = gsap.timeline({
    scrollTrigger: {
      trigger: '#hero', start: 'top top',
      end: mobile ? '+=110%' : '+=220%',
      pin: true, scrub: 0.6, anticipatePin: 1
    }
  });
  tl.to('.hero2-cols, .hero2-status', { opacity: 0, y: -30, duration: 0.8, ease: 'power2.in' }, 0)
    .to('#hero-stage', { scale: mobile ? 1.18 : 1.32, duration: 1.6, ease: 'power2.inOut' }, 0)
    .to(select, { opacity: 1, scale: 1.04, duration: 0.5 }, 1.1)
    .to(typeState, {
      n: full.length, duration: 1.8, ease: 'none',
      onUpdate: function () { if (typedEl) typedEl.textContent = full.slice(0, Math.round(typeState.n)); }
    }, 1.3)
    .to({}, { duration: 0.5 })
    .to(select, { opacity: 0, duration: 0.5 }, '>')
    .to('#hero-stage', { scale: 1, duration: 1.2, ease: 'power2.inOut' }, '<')
    .to('.hero2-cols, .hero2-status', { opacity: 1, y: 0, duration: 0.7 }, '<0.4');
  if (typedEl) typedEl.textContent = '';
})();
