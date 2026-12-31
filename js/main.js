/**
 * Portfolio Interactive Controller
 * - Renders data-driven sections safely via DOM APIs (no innerHTML; text via textContent)
 * - Uses IntersectionObserver for ScrollSpy, sticky header, back-to-top, and reveal
 * - Handles accessible mobile navigation, filters, resume dialog, and real contact delivery
 */
(() => {
  'use strict';

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  // --- Lightweight Inline SVG Icon Map (replaces Font Awesome CDN) ---
  const ICONS = {
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.93 9.93 0 00-8.48 15.14L2 22l5.02-1.52A9.93 9.93 0 1012.04 2m5.79 14.08c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.32-1.72-.63-3.02-1.3-4.99-4.36-5.14-4.56-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.05-2.52.27-.3.6-.38.8-.38h.58c.18 0 .43-.07.67.52.24.59.84 2.04.91 2.19.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.49 1.53.3.15.48.12.66-.08.18-.2.76-.89.96-1.19.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.07.12.07.7-.17 1.38z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>'
  };

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  // Only allow https/mailto/tel links and same-site relative paths from data.
  // Blocks javascript:, data:, vbscript: and protocol-relative URLs if the
  // data file is ever fed from a less-trusted source.
  function safeUrl(url) {
    if (typeof url !== 'string') return '#';
    const trimmed = url.trim();
    // Reject whitespace/control characters anywhere (browsers strip tabs
    // and newlines inside URLs, which would revive a split scheme such
    // as "java<TAB>script:") and backslashes ("/\evil.example" and
    // "\\evil.example" resolve as protocol-relative URLs). Spaces and
    // commas would also break out of srcset candidate lists.
    if (!trimmed || /[\s\\\u0000-\u001F\u007F]/.test(trimmed)) return '#';
    if (trimmed.startsWith('//')) return '#';
    if (/^(https:\/\/|mailto:|tel:)/i.test(trimmed)) return trimmed;
    if (/^[a-z][a-z0-9+.-]*:/i.test(trimmed)) return '#';
    return trimmed;
  }

  // Parse a trusted, hard-coded SVG icon string without innerHTML.
  // The xmlns is required: DOMParser with 'image/svg+xml' parses as XML,
  // so without it the <svg> lands in no namespace and renders as a blank
  // unknown element (the empty CONNECT boxes). HTML innerHTML would have
  // supplied the SVG namespace automatically.
  function iconNode(name) {
    const markup = ICONS[name];
    if (!markup) return document.createTextNode('');
    const withNs = markup.includes('xmlns=')
      ? markup
      : markup.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
    const doc = new DOMParser().parseFromString(withNs, 'image/svg+xml');
    if (doc.querySelector('parsererror')) return document.createTextNode('');
    return document.importNode(doc.documentElement, true);
  }

  function labelledLink(className, href, label, iconName, iconFirst) {
    const a = el('a', className);
    a.href = safeUrl(href);
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    const text = el('span', '', label);
    if (iconFirst) a.append(iconNode(iconName), text);
    else a.append(text, iconNode(iconName));
    return a;
  }

  // --- 1. Render Dynamic Sections from PORTFOLIO_DATA ---
  function renderSocials(container) {
    if (!container) return;
    const frag = document.createDocumentFragment();
    data.profile.socials.forEach((item) => {
      const a = el('a', 'social-link');
      a.href = safeUrl(item.url);
      a.setAttribute('aria-label', item.label);
      a.title = item.label;
      if (typeof item.url === 'string' && item.url.startsWith('http')) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      a.appendChild(iconNode(item.icon));
      frag.appendChild(a);
    });
    container.replaceChildren(frag);
  }

  function renderSkills() {
    const grid = document.getElementById('skills-grid');
    if (!grid) return;
    const categoryNames = {
      programming: 'Programming & CS',
      tools: 'Tools & Workflow',
      softskills: 'Core Strengths'
    };
    const frag = document.createDocumentFragment();
    data.skills.forEach((skill) => {
      const card = el('article', 'skill-card reveal');
      card.dataset.category = skill.category;

      const top = el('div', 'skill-top');
      top.appendChild(el('span', 'skill-badge', categoryNames[skill.category] || skill.category));

      const title = el('h3', '', skill.name);
      const focus = el('p', 'skill-focus', skill.focus);
      const detail = el('p', 'skill-detail', skill.detail);

      card.append(top, title, focus, detail);
      frag.appendChild(card);
    });
    grid.replaceChildren(frag);
  }

  function buildProjectPicture(image) {
    if (image.avif || image.webp) {
      const picture = document.createElement('picture');
      if (image.avif) {
        const sAvif = document.createElement('source');
        sAvif.type = 'image/avif';
        sAvif.srcset = image.avif2x ? `${safeUrl(image.avif)} 640w, ${safeUrl(image.avif2x)} 960w` : safeUrl(image.avif);
        sAvif.sizes = '(max-width: 768px) 92vw, 380px';
        picture.appendChild(sAvif);
      }
      if (image.webp) {
        const sWebp = document.createElement('source');
        sWebp.type = 'image/webp';
        sWebp.srcset = image.webp2x ? `${safeUrl(image.webp)} 640w, ${safeUrl(image.webp2x)} 960w` : safeUrl(image.webp);
        sWebp.sizes = '(max-width: 768px) 92vw, 380px';
        picture.appendChild(sWebp);
      }
      const img = document.createElement('img');
      img.src = safeUrl(image.fallback);
      img.alt = image.alt;
      img.width = image.width;
      img.height = image.height;
      img.loading = 'lazy';
      img.decoding = 'async';
      picture.appendChild(img);
      return picture;
    }

    const img = document.createElement('img');
    img.src = safeUrl(image.fallback);
    img.alt = image.alt;
    img.width = image.width;
    img.height = image.height;
    img.loading = 'lazy';
    img.decoding = 'async';
    return img;
  }

  function renderProjects() {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;
    const frag = document.createDocumentFragment();

    data.projects.forEach((project) => {
      const card = el('article', 'project-card reveal');
      card.dataset.category = project.category;

      const media = el('div', 'project-media');
      media.appendChild(buildProjectPicture(project.image));
      if (project.imageKind === 'illustration') {
        media.appendChild(el('span', 'project-image-note', 'Illustration \u2014 not a live screenshot'));
      }

      const body = el('div', 'project-body');
      body.appendChild(el('span', 'project-badge', project.badge));
      body.appendChild(el('h3', '', project.title));
      body.appendChild(el('p', 'project-desc', project.description));

      const featuresList = el('ul', 'project-features');
      project.features.slice(0, 3).forEach((feat) => {
        featuresList.appendChild(el('li', '', feat));
      });
      body.appendChild(featuresList);

      if (project.caseStudy) {
        const details = el('details', 'case-study');
        details.appendChild(el('summary', '', 'Case study'));
        const list = el('dl', 'case-study-list');
        [['Problem', project.caseStudy.problem], ['My role', project.caseStudy.role],
         ['Challenge', project.caseStudy.challenge], ['Result', project.caseStudy.result]
        ].forEach(([term, text]) => {
          if (!text) return;
          list.appendChild(el('dt', '', term));
          list.appendChild(el('dd', '', text));
        });
        details.appendChild(list);
        body.appendChild(details);
      }

      const tagsWrap = el('div', 'tech-tags');
      project.techStack.forEach((tech) => {
        tagsWrap.appendChild(el('span', 'tech-tag', tech));
      });
      body.appendChild(tagsWrap);

      const actions = el('div', 'project-actions');
      actions.appendChild(
        labelledLink('btn btn-secondary btn-sm', project.githubUrl, 'GitHub', 'github', true)
      );
      if (project.liveUrl) {
        actions.appendChild(
          labelledLink('btn btn-primary btn-sm', project.liveUrl, project.liveLabel || 'Live Demo', 'external', false)
        );
      }

      body.appendChild(actions);
      card.append(media, body);
      frag.appendChild(card);
    });

    grid.replaceChildren(frag);
  }

  function renderTimeline() {
    const expList = document.getElementById('experience-list');
    if (expList) {
      const frag = document.createDocumentFragment();
      data.experience.forEach((item) => {
        const card = el('article', 'timeline-card reveal');
        card.appendChild(el('span', 'timeline-period', item.period));
        card.appendChild(el('h4', '', item.role));
        card.appendChild(el('span', 'timeline-org', item.organization));
        card.appendChild(el('p', '', item.description));
        frag.appendChild(card);
      });
      expList.replaceChildren(frag);
    }

    const eduList = document.getElementById('education-list');
    if (eduList) {
      const frag = document.createDocumentFragment();
      data.education.forEach((item) => {
        const card = el('article', 'timeline-card reveal');
        card.appendChild(el('span', 'timeline-period', item.period));
        card.appendChild(el('h4', '', item.degree));
        card.appendChild(el('span', 'timeline-org', item.institution));
        card.appendChild(el('p', '', item.details));
        frag.appendChild(card);
      });
      eduList.replaceChildren(frag);
    }
  }


  // Keep hero metrics in sync with the single source of truth (static HTML is the no-JS fallback).
  document.querySelectorAll('.metrics-bar .metric-item').forEach((item, i) => {
    const stat = data.stats && data.stats[i];
    if (!stat) return;
    const value = item.querySelector('.metric-value');
    const label = item.querySelector('.metric-label');
    if (value) value.textContent = stat.value;
    if (label) label.textContent = stat.label;
  });

  document.documentElement.dataset.portfolioRendered = 'true';
  renderSocials(document.getElementById('hero-socials'));
  renderSocials(document.getElementById('contact-socials'));
  renderSkills();
  renderProjects();
  renderTimeline();

  // --- 2. Footer Year ---
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // --- 3. Accessible Mobile Navigation ---
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  function setMenuOpen(open) {
    if (!hamburger || !navMenu) return;
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    hamburger.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    navMenu.classList.toggle('is-open', open);
    if (window.__portfolioLenis) open ? window.__portfolioLenis.stop() : window.__portfolioLenis.start();
  }

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('click', (e) => {
      if (
        navMenu.classList.contains('is-open') &&
        !navMenu.contains(e.target) &&
        !hamburger.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
        setMenuOpen(false);
        hamburger.focus();
      }
    });
  }

  // --- 4. IntersectionObserver: ScrollSpy, Sticky Navbar & Back to Top ---
  const navbar = document.getElementById('navbar');
  const navSentinel = document.getElementById('nav-sentinel');
  const topSentinel = document.getElementById('top-sentinel');
  const backToTopBtn = document.getElementById('back-to-top');

  if ('IntersectionObserver' in window) {
    if (navbar && navSentinel) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          navbar.classList.toggle('scrolled', !entries[0].isIntersecting);
        },
        { threshold: 0 }
      );
      navObserver.observe(navSentinel);
    }

    if (backToTopBtn && topSentinel) {
      const topObserver = new IntersectionObserver(
        (entries) => {
          backToTopBtn.classList.toggle('show', !entries[0].isIntersecting);
        },
        { threshold: 0 }
      );
      topObserver.observe(topSentinel);
    }

    // Active nav link highlighting
    const sections = Array.from(document.querySelectorAll('main section[id]'));
    const linkById = new Map(
      navLinks.map((link) => [link.getAttribute('href')?.replace('#', ''), link])
    );

    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeLink = linkById.get(entry.target.id);
          if (!activeLink) return;
          navLinks.forEach((l) => l.classList.remove('active'));
          activeLink.classList.add('active');
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    );
    sections.forEach((section) => spyObserver.observe(section));

    // Lightweight scroll reveal
    const revealEls = Array.from(document.querySelectorAll('.reveal'));
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      revealEls.forEach((node) => node.classList.add('is-visible'));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          });
        },
        { rootMargin: '0px 0px -40px 0px', threshold: 0.05 }
      );
      revealEls.forEach((node) => revealObserver.observe(node));
      // Safety: never leave in-viewport content invisible if IO misfires
      // (pin spacer / content-visibility / fast anchor jumps).
      setTimeout(() => {
        revealEls.forEach((node) => {
          const r = node.getBoundingClientRect();
          if (r.top < window.innerHeight && r.bottom > 0) node.classList.add('is-visible');
        });
      }, 2500);
    }
  } else {
    document.querySelectorAll('.reveal').forEach((n) => n.classList.add('is-visible'));
  }

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (window.__portfolioLenis) window.__portfolioLenis.scrollTo(0);
      else window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    });
  }

  // --- 5. Filter Controls (Skills & Projects) ---
  function setupFilterGroup(buttonSelector, itemSelector, dataAttr) {
    const buttons = Array.from(document.querySelectorAll(buttonSelector));
    const items = Array.from(document.querySelectorAll(itemSelector));
    if (!buttons.length || !items.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const value = btn.dataset[dataAttr];
        buttons.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
        items.forEach((item) => {
          const match = value === 'all' || item.dataset.category === value;
          item.hidden = !match;
          if (match) item.classList.add('is-visible');
        });
        if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      });
    });
  }

  setupFilterGroup('[data-skill-filter]', '#skills-grid .skill-card', 'skillFilter');
  setupFilterGroup('[data-project-filter]', '#projects-grid .project-card', 'projectFilter');

  // --- 6. Resume Preview Modal ---
  const previewBtn = document.getElementById('resume-preview-btn');
  const resumeDialog = document.getElementById('resume-dialog');
  const resumeCloseBtn = document.getElementById('resume-close-btn');

  // Preview control is a plain link to assets/cv.pdf (works without JS);
  // with JS it opens the dialog that embeds the same PDF, with a fallback
  // link inside the dialog if the embed cannot render.
  if (previewBtn && resumeDialog && typeof resumeDialog.showModal === 'function') {
    previewBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.__portfolioLenis) window.__portfolioLenis.stop();
      resumeDialog.showModal();
    });
    resumeDialog.addEventListener('close', () => {
      if (window.__portfolioLenis) window.__portfolioLenis.start();
      previewBtn.focus();
    });
    if (resumeCloseBtn) {
      resumeCloseBtn.addEventListener('click', () => resumeDialog.close());
    }
    resumeDialog.addEventListener('click', (e) => {
      if (e.target === resumeDialog) resumeDialog.close();
    });
  }

  // --- 7. Honest, Secure Contact Form ---
  // Client checks are UX only. Real validation, Turnstile verification and
  // rate limiting happen server-side in src/worker.js (provider: 'worker').
  const FIELD_LIMITS = { name: 100, email: 254, subject: 150, message: 5000 };
  let turnstileToken = '';

  // Single place that decides whether this host can deliver form mail.
  // Provider 'worker' delivers only via same-origin /api/contact on the
  // Cloudflare Workers host; on GitHub Pages (github.io) and any other
  // static host there is no endpoint, so the LinkedIn / WhatsApp
  // fallback is shown instead and nothing is submitted.
  function resolveContact() {
    const cfg = data.contactService || {};
    const onWorkerHost = window.location.hostname === 'portfolio.mdirfanmahmud537.workers.dev';
    const endpoint = cfg.provider === 'worker'
      ? (onWorkerHost ? '/api/contact' : '')
      : (typeof cfg.endpoint === 'string' ? cfg.endpoint.trim() : '');
    const hasEndpoint =
      endpoint === '/api/contact' ||
      endpoint === 'https://api.web3forms.com/submit' ||
      /^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(endpoint);
    const needsKey = cfg.provider === 'web3forms';
    const hasKey = !needsKey || (typeof cfg.accessKey === 'string' && cfg.accessKey.trim().length > 8);
    return { cfg, endpoint, canDeliver: hasEndpoint && hasKey };
  }

  function initTurnstile() {
    const { cfg, canDeliver } = resolveContact();
    const container = document.getElementById('turnstile-container');
    // No widget where delivery is impossible (e.g. github.io fallback),
    // and none while turnstileSiteKey is still the '' placeholder.
    if (!container || !cfg.turnstileSiteKey || !canDeliver) return;
    container.hidden = false;
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.defer = true;
    script.onload = () => {
      if (window.turnstile) {
        window.turnstile.render(container, {
          sitekey: cfg.turnstileSiteKey,
          theme: 'dark',
          callback: (token) => { turnstileToken = token; },
          'expired-callback': () => { turnstileToken = ''; },
          'error-callback': () => {
            turnstileToken = '';
            showFormStatus(
              'error',
              'Human verification could not load, so the form cannot send right now. Please reach me on LinkedIn or WhatsApp below.',
              true
            );
          }
        });
      }
    };
    script.onerror = () => {
      container.hidden = true;
      showFormStatus(
        'error',
        'Human verification could not load, so the form cannot send right now. Please reach me on LinkedIn or WhatsApp below.',
        true
      );
    };
    document.head.appendChild(script);
  }
  initTurnstile();

  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const submitBtn = document.getElementById('submit-btn');
  const loadedAt = Date.now();
  let lastSubmitAt = 0;

  function setFieldError(input, message) {
    const field = input.closest('.form-field');
    if (!field) return;
    const errorEl = field.querySelector('.field-error');
    if (message) {
      field.classList.add('is-invalid');
      input.setAttribute('aria-invalid', 'true');
      if (errorEl) errorEl.textContent = message;
    } else {
      field.classList.remove('is-invalid');
      input.removeAttribute('aria-invalid');
      if (errorEl) errorEl.textContent = '';
    }
  }

  function showFormStatus(type, message, showContactActions) {
    if (!formStatus) return;
    formStatus.hidden = false;
    formStatus.className = `form-status is-${type}`;
    formStatus.replaceChildren();
    formStatus.appendChild(el('p', '', message));

    if (showContactActions) {
      const actions = el('div', 'form-fallback-actions');
      const linkedinBtn = el('a', 'btn btn-primary btn-sm', 'Message on LinkedIn');
      linkedinBtn.href = 'https://www.linkedin.com/in/md-irfan-mahmud-bb7316375/';
      linkedinBtn.target = '_blank';
      linkedinBtn.rel = 'noopener noreferrer';
      actions.appendChild(linkedinBtn);

      const whatsappBtn = el('a', 'btn btn-secondary btn-sm', 'Message on WhatsApp');
      whatsappBtn.href = safeUrl(data.profile.whatsappUrl);
      whatsappBtn.target = '_blank';
      whatsappBtn.rel = 'noopener noreferrer';
      actions.appendChild(whatsappBtn);
      formStatus.appendChild(actions);
    }
  }

  if (contactForm) {
    if (!resolveContact().canDeliver) {
      showFormStatus(
        'info',
        'Direct form delivery is not yet activated on this host, so messages typed here are not submitted automatically. Please reach me on LinkedIn or WhatsApp instead:',
        true
      );
    }
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const subjectInput = document.getElementById('contact-subject');
    const messageInput = document.getElementById('contact-message');
    const honeypotInput = document.getElementById('contact-website');

    [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
      if (input) {
        input.addEventListener('input', () => setFieldError(input, ''));
      }
    });

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Anti-spam checks
      if (honeypotInput && honeypotInput.value.trim() !== '') {
        return;
      }
      if (Date.now() - loadedAt < 1500) {
        showFormStatus('error', 'Please wait a moment before submitting the form.');
        return;
      }
      if (Date.now() - lastSubmitAt < 15000) {
        showFormStatus('error', 'Please wait a few seconds before sending another message.');
        return;
      }

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const subject = subjectInput.value.trim();
      const message = messageInput.value.trim();

      let valid = true;
      if (name.length > FIELD_LIMITS.name) {
        setFieldError(nameInput, 'Please keep your name under 100 characters.');
        valid = false;
      }
      if (email.length > FIELD_LIMITS.email) {
        setFieldError(emailInput, 'Please enter a valid email address.');
        valid = false;
      }
      if (subject.length > FIELD_LIMITS.subject) {
        setFieldError(subjectInput, 'Please keep the subject under 150 characters.');
        valid = false;
      }
      if (message.length > FIELD_LIMITS.message) {
        setFieldError(messageInput, 'Please keep your message under 5,000 characters.');
        valid = false;
      }
      if (name.length < 2) {
        setFieldError(nameInput, 'Please enter your name (at least 2 characters).');
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        setFieldError(emailInput, 'Please enter a valid email address.');
        valid = false;
      }
      if (subject.length < 3) {
        setFieldError(subjectInput, 'Please enter a subject (at least 3 characters).');
        valid = false;
      }
      if (message.length < 10) {
        setFieldError(messageInput, 'Please enter a message of at least 10 characters.');
        valid = false;
      }

      if (!valid) {
        const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const { cfg, endpoint, canDeliver } = resolveContact();

      // Fallback first: on github.io (no endpoint) visitors always get
      // the LinkedIn / WhatsApp actions, never a Turnstile dead end.
      if (!canDeliver) {
        showFormStatus(
          'info',
          'Direct form delivery is not yet activated. Your message was not submitted automatically—please reach me on LinkedIn or WhatsApp below.',
          true
        );
        return;
      }

      if (cfg.turnstileSiteKey && !turnstileToken) {
        showFormStatus(
          'error',
          'Please complete the human verification check, then send again. If it does not load, reach me on LinkedIn or WhatsApp below.',
          true
        );
        return;
      }

      submitBtn.disabled = true;
      const originalLabel = submitBtn.textContent;
      submitBtn.textContent = 'Sending...';

      try {
        const payload = {
          name,
          email,
          subject,
          message
        };
        if (cfg.provider === 'web3forms') {
          payload.access_key = cfg.accessKey.trim();
          payload.from_name = 'Portfolio Contact Form';
        }
        if (cfg.provider === 'worker') {
          payload.website = honeypotInput ? honeypotInput.value : '';
          payload['cf-turnstile-response'] = turnstileToken;
        }

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 15000);
        let res;
        try {
          res = await fetch(endpoint, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json'
            },
            body: JSON.stringify(payload),
            signal: controller.signal
          });
        } finally {
          clearTimeout(timeoutId);
        }

        let body = {};
        try {
          body = await res.json();
        } catch {
          body = {};
        }

        let accepted =
          res.ok &&
          (cfg.provider === 'web3forms' ? body.success === true : body.ok === true);

        // Worker provider, step 2: the Worker verified Turnstile and
        // rate limits, but Web3Forms' free plan rejects server-side
        // submissions, so the browser now submits directly to
        // Web3Forms with the access key the Worker handed over.
        if (accepted && cfg.provider === 'worker' && body.delivery) {
          // Never post the access key to an endpoint the response
          // merely claims: only the real Web3Forms endpoint is valid.
          if (
            body.delivery.endpoint !== 'https://api.web3forms.com/submit' ||
            typeof body.delivery.access_key !== 'string' ||
            !body.delivery.access_key
          ) {
            throw new Error('unexpected delivery endpoint');
          }
          const deliverController = new AbortController();
          const deliverTimeoutId = setTimeout(() => deliverController.abort(), 15000);
          let deliverRes;
          try {
            deliverRes = await fetch(body.delivery.endpoint, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json'
            },
            body: JSON.stringify({
              access_key: body.delivery.access_key,
              from_name: 'Portfolio Contact Form',
              name,
              email,
              subject: `[Portfolio] ${subject}`,
              message,
              botcheck: false
            }),
              signal: deliverController.signal
            });
          } finally {
            clearTimeout(deliverTimeoutId);
          }
          const delivered = await deliverRes.json().catch(() => ({}));
          // Web3Forms answers success:true for its placeholder key
          // without sending anything; never treat that as delivered.
          accepted =
            deliverRes.ok &&
            delivered.success === true &&
            !/insert your actual/i.test(delivered.message || '');
        }

        if (res.status === 503) {
          showFormStatus(
            'info',
            'Direct form delivery is not yet activated. Your message was not submitted automatically—please reach me on LinkedIn or WhatsApp below.',
            true
          );
          return;
        }
        if (!accepted) {
          // Generic message: never reflect provider/server error text to visitors.
          throw new Error('submission not accepted');
        }

        lastSubmitAt = Date.now();
        turnstileToken = '';
        if (window.turnstile) window.turnstile.reset();
        contactForm.reset();
        showFormStatus(
          'success',
          'Thank you — your message has been delivered successfully. I will respond as soon as possible.'
        );
      } catch (err) {
        // A Turnstile token is single-use: clear and reset it after any
        // failed attempt so the next try gets a fresh token instead of
        // failing verification with the consumed one.
        turnstileToken = '';
        if (window.turnstile) window.turnstile.reset();
        showFormStatus(
          'error',
          'Unable to deliver via the form service. You can reach me directly on LinkedIn or WhatsApp below.',
          true
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      }
    });
  }
})();
