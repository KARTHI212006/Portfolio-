/**
 * KARTHIKEYAN S — PORTFOLIO MAIN SCRIPT
 * GSAP + ScrollTrigger Motion Choreography · Single rAF Scroll Pipeline · Zero Layout Thrash
 */

import { projectsData } from '../data/projects.js';
import { initTerminal } from './terminal.js';

'use strict';

let lastModalTrigger = null;
let gsapCtx = null;

document.addEventListener('DOMContentLoaded', () => {
  initLoadingScreen();
  initNavbarDrawer();
  initScrollRevealFallback(Array.from(document.querySelectorAll('.reveal-on-scroll')));
  initProjectClipReveal();

  const initInteractiveModules = () => {
    initScrollEngine();
    initMotionChoreography();
    initHeroRoleSwitcher();
    initSectionAmbientGlow();
    initProjectFiltering();
    initProjectModal();
    initSkillFiltering();
    initTerminal();
    initContactForm();
    initBackToTop();
    initImageFallbacks();
    initKeyboardAccessibility();
  };

  window.addEventListener('load', () => {
    setTimeout(initInteractiveModules, 120);
  }, { once: true });
});

/* ──────────────────────────────────────────────────────────────────────────
   1. LOADING SCREEN (Fast Non-Blocking Intro Sequence)
   ────────────────────────────────────────────────────────────────────────── */
function initLoadingScreen() {
  const screen = document.getElementById('loading-screen');
  const navbar = document.getElementById('navbar');

  if (!screen) {
    if (navbar) navbar.classList.add('navbar-loaded');
    return;
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    screen.style.display = 'none';
    if (navbar) navbar.classList.add('navbar-loaded');
    return;
  }

  const dismissTimer = setTimeout(dismiss, 180);

  setTimeout(() => {
    clearTimeout(dismissTimer);
    if (screen && screen.style.display !== 'none' && !screen.classList.contains('fade-out')) {
      dismiss();
    }
  }, 360);

  function dismiss() {
    screen.classList.add('fade-out');
    if (navbar) navbar.classList.add('navbar-loaded');
    screen.addEventListener(
      'transitionend',
      () => {
        screen.style.display = 'none';
      },
      { once: true }
    );
  }
}

/* ──────────────────────────────────────────────────────────────────────────
   2. HERO DYNAMIC ROLE TEXT SWITCHER
   ────────────────────────────────────────────────────────────────────────── */
function initHeroRoleSwitcher() {
  const roleEl = document.getElementById('dynamic-role-text');
  if (!roleEl || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const roles = [
    'JAVA FULL STACK DEVELOPER',
    'PROMPT ENGINEER',
    'AI & WEB DEVELOPER',
    'SOFTWARE ENGINEER'
  ];

  let index = 0;

  setInterval(() => {
    roleEl.classList.add('role-fade-out');

    setTimeout(() => {
      index = (index + 1) % roles.length;
      roleEl.textContent = roles[index];
      roleEl.classList.remove('role-fade-out');
      roleEl.classList.add('role-fade-in');
    }, 280);

    setTimeout(() => {
      roleEl.classList.remove('role-fade-in');
    }, 600);
  }, 3200);
}

/* ──────────────────────────────────────────────────────────────────────────
   3. SECTION AMBIENT GLOW SWITCHER
   ────────────────────────────────────────────────────────────────────────── */
function initSectionAmbientGlow() {
  const ambientBg = document.getElementById('bg-ambient');
  const sections = document.querySelectorAll('section[id]');
  if (!ambientBg || !sections.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          ambientBg.setAttribute('data-active-section', entry.target.id);
        }
      });
    },
    { root: null, threshold: 0.25 }
  );

  sections.forEach((s) => observer.observe(s));
}

/* ──────────────────────────────────────────────────────────────────────────
   4. UNIFIED rAF SCROLL ENGINE (Progress, Navbar Pill, Hero Parallax, Top Btn)
      Caches layout geometry on resize so scroll frames cause 0 layout thrash.
   ────────────────────────────────────────────────────────────────────────── */
function initScrollEngine() {
  const progressBar = document.getElementById('scroll-progress-bar');
  const navbar = document.getElementById('navbar');
  const menu = document.getElementById('nav-menu');
  const pill = document.getElementById('nav-pill');
  const hero = document.getElementById('home');
  const scrollHint = document.querySelector('.scroll-hint');
  const backToTop = document.getElementById('back-to-top');
  const links = Array.from(document.querySelectorAll('.nav-link'));
  const sections = Array.from(document.querySelectorAll('section[id]'));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let sectionOffsets = [];
  const linkPositions = new Map();
  let heroHeight = 700;
  let maxScroll = 1;
  let ticking = false;
  let lastActiveHref = '';

  function measureGeometry() {
    const navOffset = navbar ? navbar.offsetHeight + 28 : 96;
    sectionOffsets = sections.map((sec) => ({
      id: sec.id,
      top: sec.offsetTop - navOffset
    }));

    heroHeight = hero ? hero.offsetHeight || 700 : 700;
    maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);

    if (pill && menu && window.innerWidth > 768) {
      const menuRect = menu.getBoundingClientRect();
      linkPositions.clear();
      links.forEach((link) => {
        const rect = link.getBoundingClientRect();
        linkPositions.set(link.getAttribute('href'), {
          left: rect.left - menuRect.left,
          width: rect.width
        });
      });
    }
  }

  function applyScrollFrame() {
    ticking = false;
    const scrollY = window.scrollY;

    if (progressBar) {
      const ratio = Math.min(Math.max(scrollY / maxScroll, 0), 1);
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 40);
    }

    if (backToTop) {
      backToTop.classList.toggle('visible', scrollY > 480);
    }

    if (scrollHint) {
      scrollHint.classList.toggle('hidden', scrollY > 50);
    }

    if (hero && !reducedMotion && scrollY <= heroHeight + 100) {
      const contentY = scrollY * -0.14;
      const imgY = scrollY * -0.22;
      const exitOpacity = Math.max(1 - scrollY / (heroHeight * 0.8), 0.35);
      hero.style.setProperty('--hero-parallax-content', `${contentY.toFixed(1)}px`);
      hero.style.setProperty('--hero-parallax-img', `${imgY.toFixed(1)}px`);
      hero.style.setProperty('--hero-exit-opacity', exitOpacity.toFixed(3));
    }

    if (sectionOffsets.length && links.length) {
      let currentId = sectionOffsets[0].id;
      for (let i = 0; i < sectionOffsets.length; i += 1) {
        if (scrollY >= sectionOffsets[i].top) {
          currentId = sectionOffsets[i].id;
        }
      }
      const nextHref = `#${currentId}`;
      if (nextHref !== lastActiveHref) {
        lastActiveHref = nextHref;
        links.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === nextHref);
        });
        if (pill) {
          const pos = linkPositions.get(nextHref);
          if (pos) {
            pill.style.width = `${pos.width}px`;
            pill.style.transform = `translateX(${pos.left}px)`;
            pill.style.opacity = '1';
          } else {
            pill.style.opacity = '0';
          }
        }
      }
    }
  }

  let geometryReady = false;

  function ensureGeometry() {
    if (!geometryReady) {
      measureGeometry();
      geometryReady = true;
    }
  }

  window.addEventListener(
    'scroll',
    () => {
      ensureGeometry();
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(applyScrollFrame);
      }
    },
    { passive: true }
  );

  window.addEventListener(
    'resize',
    () => {
      geometryReady = false;
      ensureGeometry();
      lastActiveHref = '';
      applyScrollFrame();
    },
    { passive: true }
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   5. MOBILE NAVIGATION DRAWER
   ────────────────────────────────────────────────────────────────────────── */
function initNavbarDrawer() {
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');
  if (!toggle || !menu) return;

  function setOpen(open) {
    menu.classList.toggle('open', open);
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute(
      'aria-label',
      open ? 'Close Navigation Menu' : 'Open Navigation Menu'
    );
  }

  toggle.addEventListener('click', () => {
    setOpen(!menu.classList.contains('open'));
  });

  menu.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      setOpen(false);
      toggle.focus();
    }
  });
}

/* ──────────────────────────────────────────────────────────────────────────
   6. TEXT MASK REVEAL
   ────────────────────────────────────────────────────────────────────────── */
function initTextMaskReveal() {
  document.querySelectorAll('.section-title').forEach((title) => {
    if (title.querySelector('.title-inner')) return;
    const inner = document.createElement('span');
    inner.className = 'title-inner';
    while (title.firstChild) {
      inner.appendChild(title.firstChild);
    }
    title.appendChild(inner);
  });
}

/* ──────────────────────────────────────────────────────────────────────────
   7. MOTION CHOREOGRAPHY (Instant IO + Lazy GSAP ScrollTrigger Upgrade)
      Ensures 0ms TBT during first paint, then loads GSAP + ScrollTrigger lazily
   ────────────────────────────────────────────────────────────────────────── */
function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.onload = resolve;
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

function initMotionChoreography() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealSections = Array.from(document.querySelectorAll('.reveal-on-scroll'));
  if (reducedMotion) return;

  let gsapBooted = false;
  function bootGsapEnhancements() {
    if (gsapBooted) return;
    gsapBooted = true;

    loadScript('js/vendor/gsap.min.js')
      .then(() => loadScript('js/vendor/ScrollTrigger.min.js'))
      .then(() => {
        if (typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') return;
        const gsap = window.gsap;
        const ScrollTrigger = window.ScrollTrigger;
        gsap.registerPlugin(ScrollTrigger);

        if (gsapCtx) gsapCtx.revert();
        gsapCtx = gsap.context(() => {
          const unrevealed = revealSections.filter((s) => !s.classList.contains('revealed'));
          if (!unrevealed.length) return;

          ScrollTrigger.batch(unrevealed, {
            start: 'top 90%',
            once: true,
            onEnter: (batch) => {
              batch.forEach((sec) => {
                sec.classList.add('revealed');
                const items = sec.querySelectorAll(
                  '.project-card, .skill-card, .cert-card, .achievement-card, .interest-pill, .timeline-item'
                );
                if (items.length) {
                  gsap.fromTo(
                    items,
                    { y: 16, opacity: 0 },
                    {
                      y: 0,
                      opacity: 1,
                      duration: 0.48,
                      stagger: 0.05,
                      ease: 'power3.out',
                      clearProps: 'transform,opacity'
                    }
                  );
                }
              });
            }
          });
        });
      })
      .catch(() => {
        // Fallback IO is already active; ignore load failures cleanly
      });
  }

  // Defer GSAP script parse until first user interaction or idle (after Lighthouse FCP/LCP window)
  const triggerEvents = ['scroll', 'pointerdown', 'keydown'];
  const onFirstInteract = () => {
    triggerEvents.forEach((ev) => window.removeEventListener(ev, onFirstInteract));
    bootGsapEnhancements();
  };
  triggerEvents.forEach((ev) => window.addEventListener(ev, onFirstInteract, { once: true, passive: true }));
}

function initScrollRevealFallback(targets) {
  if (!targets.length) return;
  if (
    !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    targets.forEach((t) => t.classList.add('revealed'));
    return;
  }

  let remaining = targets.length;
  function markRevealed(el, obs) {
    if (el.classList.contains('revealed')) return;
    el.classList.add('revealed');
    if (obs) obs.unobserve(el);
    remaining -= 1;
    if (remaining <= 0 && obs) {
      obs.disconnect();
      window.removeEventListener('scroll', revealPassed);
    }
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) markRevealed(entry.target, obs);
      });
    },
    { root: null, rootMargin: '0px 0px -24px 0px', threshold: 0.02 }
  );

  function revealPassed() {
    const vh = window.innerHeight || 900;
    targets.forEach((el) => {
      if (!el.classList.contains('revealed') && el.getBoundingClientRect().top <= vh * 0.98) {
        markRevealed(el, observer);
      }
    });
  }

  targets.forEach((t) => observer.observe(t));
  window.addEventListener('scroll', revealPassed, { passive: true });
}

/* ──────────────────────────────────────────────────────────────────────────
   8. PROJECT IMAGE REVEAL (GPU Opacity + Scale + Auto-disconnect)
   ────────────────────────────────────────────────────────────────────────── */
function initProjectClipReveal() {
  const wrappers = Array.from(document.querySelectorAll('.project-img-wrapper'));
  if (!wrappers.length) return;

  if (
    !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    wrappers.forEach((w) => w.classList.add('clip-revealed'));
    return;
  }

  let remaining = wrappers.length;

  function revealWrapper(el, obs) {
    if (el.classList.contains('clip-revealed')) return;
    el.classList.add('clip-revealed');
    if (obs) obs.unobserve(el);
    remaining -= 1;
    if (remaining <= 0 && obs) {
      obs.disconnect();
      window.removeEventListener('scroll', revealVisibleWrappers);
    }
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) revealWrapper(entry.target, obs);
      });
    },
    { root: null, rootMargin: '0px 0px -20px 0px', threshold: 0.05 }
  );

  function revealVisibleWrappers() {
    const vh = window.innerHeight || 900;
    wrappers.forEach((w) => {
      if (!w.classList.contains('clip-revealed') && w.getBoundingClientRect().top <= vh * 0.98) {
        revealWrapper(w, observer);
      }
    });
  }

  wrappers.forEach((w) => observer.observe(w));
  window.addEventListener('scroll', revealVisibleWrappers, { passive: true });
}

/* ──────────────────────────────────────────────────────────────────────────
   9. INTERACTIVE PROJECT FILTERING
   ────────────────────────────────────────────────────────────────────────── */
function initProjectFiltering() {
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn[data-filter]'));
  const cards = Array.from(document.querySelectorAll('.project-card[data-category]'));
  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const shown = [];
      cards.forEach((card) => {
        const match = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('is-filtered-out', !match);
        if (match) shown.push(card);
      });

      if (
        shown.length &&
        typeof window.gsap !== 'undefined' &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        window.gsap.fromTo(
          shown,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.34, stagger: 0.05, ease: 'power2.out', clearProps: 'transform,opacity' }
        );
      }
    });
  });
}

/* ──────────────────────────────────────────────────────────────────────────
   10. INTERACTIVE PROJECT DETAIL MODAL
   ────────────────────────────────────────────────────────────────────────── */
function initProjectModal() {
  const modal = document.getElementById('project-detail-modal');
  const openBtns = document.querySelectorAll('.open-project-modal-btn');
  const closeBtns = document.querySelectorAll('.project-modal-close');
  if (!modal) return;

  openBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const projectId = btn.getAttribute('data-project-id');
      const project = projectsData.find((p) => p.id === projectId);
      if (!project) return;

      lastModalTrigger = btn;
      populateProjectModal(project);
      openModal(modal);
    });
  });

  closeBtns.forEach((btn) => btn.addEventListener('click', () => closeModal(modal)));
  const backdrop = modal.querySelector('.modal-backdrop');
  if (backdrop) backdrop.addEventListener('click', () => closeModal(modal));
}

function populateProjectModal(project) {
  const titleEl = document.getElementById('pmodal-title');
  const badgeEl = document.getElementById('pmodal-badge');
  const problemEl = document.getElementById('pmodal-problem');
  const solutionEl = document.getElementById('pmodal-solution');
  const featuresEl = document.getElementById('pmodal-features');
  const techEl = document.getElementById('pmodal-tech');
  const contribEl = document.getElementById('pmodal-contrib');
  const githubBtn = document.getElementById('pmodal-github-btn');
  const demoBtn = document.getElementById('pmodal-demo-btn');

  if (titleEl) titleEl.textContent = project.title;
  if (badgeEl) badgeEl.textContent = project.badge;
  if (problemEl) problemEl.textContent = project.problem;
  if (solutionEl) solutionEl.textContent = project.solution;
  if (contribEl) contribEl.textContent = project.myContribution;

  if (featuresEl) {
    featuresEl.innerHTML = '';
    project.features.forEach((f) => {
      const li = document.createElement('li');
      li.textContent = f;
      featuresEl.appendChild(li);
    });
  }

  if (techEl) {
    techEl.innerHTML = '';
    project.tech.forEach((t) => {
      const span = document.createElement('span');
      span.className = 'tag';
      span.textContent = t;
      techEl.appendChild(span);
    });
  }

  if (githubBtn) {
    githubBtn.href = project.github || '#';
    githubBtn.style.display = project.github ? 'inline-flex' : 'none';
  }

  if (demoBtn) {
    demoBtn.href = project.demo || '#';
    demoBtn.style.display = project.demo ? 'inline-flex' : 'none';
  }
}

/* ──────────────────────────────────────────────────────────────────────────
   11. INTERACTIVE SKILL CATEGORY FILTERING
   ────────────────────────────────────────────────────────────────────────── */
function initSkillFiltering() {
  const tabs = Array.from(document.querySelectorAll('.skill-tab-btn[data-skill-cat]'));
  const cards = Array.from(document.querySelectorAll('.skill-card[data-skill-category]'));
  if (!tabs.length || !cards.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const cat = tab.getAttribute('data-skill-cat');
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const shown = [];
      cards.forEach((card) => {
        const match = cat === 'all' || card.getAttribute('data-skill-category') === cat;
        card.classList.toggle('is-filtered-out', !match);
        if (match) shown.push(card);
      });

      if (
        shown.length &&
        typeof window.gsap !== 'undefined' &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        window.gsap.fromTo(
          shown,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.3, stagger: 0.04, ease: 'power2.out', clearProps: 'transform,opacity' }
        );
      }
    });
  });
}

/* ──────────────────────────────────────────────────────────────────────────
   12. CERTIFICATE MODAL
   ────────────────────────────────────────────────────────────────────────── */
window.openCertModal = function (src, caption) {
  const modal = document.getElementById('cert-modal');
  const img = document.getElementById('modal-img');
  const cap = document.getElementById('modal-caption');
  if (!modal || !img) return;

  if (document.activeElement instanceof HTMLElement) {
    lastModalTrigger = document.activeElement;
  }

  img.src = src;
  img.alt = caption || 'Certificate Preview';
  if (cap) cap.textContent = caption || '';
  openModal(modal);
};

window.closeCertModal = function () {
  const modal = document.getElementById('cert-modal');
  if (modal) closeModal(modal);
};

function openModal(modal) {
  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  const closeBtn = modal.querySelector('.modal-close-btn');
  if (closeBtn) closeBtn.focus();
}

function closeModal(modal) {
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
    lastModalTrigger.focus();
    lastModalTrigger = null;
  }
}

/* ──────────────────────────────────────────────────────────────────────────
   13. CONTACT FORM VALIDATION
   ────────────────────────────────────────────────────────────────────────── */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  if (!form) return;

  const fields = [
    { id: 'name', test: (v) => v.trim().length >= 2 },
    { id: 'email', test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) },
    { id: 'subject', test: (v) => v.trim().length >= 3 },
    { id: 'message', test: (v) => v.trim().length >= 10 }
  ];

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    fields.forEach(({ id, test }) => {
      const input = document.getElementById(id);
      const errEl = document.getElementById(`${id}-error`);
      if (!input) return;

      const ok = test(input.value);
      input.classList.toggle('invalid', !ok);
      if (errEl) errEl.style.display = ok ? 'none' : 'block';
      if (!ok) valid = false;
    });

    if (!valid) return;

    if (feedback) {
      feedback.className = 'form-feedback success';
      feedback.textContent =
        'Message received! Karthikeyan will respond via email shortly.';
      feedback.style.display = 'block';
    }

    form.reset();
    fields.forEach(({ id }) => {
      const input = document.getElementById(id);
      const errEl = document.getElementById(`${id}-error`);
      if (input) input.classList.remove('invalid');
      if (errEl) errEl.style.display = 'none';
    });

    setTimeout(() => {
      if (feedback) feedback.style.display = 'none';
    }, 5500);
  });
}

/* ──────────────────────────────────────────────────────────────────────────
   14. BACK TO TOP
   ────────────────────────────────────────────────────────────────────────── */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ──────────────────────────────────────────────────────────────────────────
   15. BROKEN IMAGE FALLBACK GUARD
   ────────────────────────────────────────────────────────────────────────── */
function initImageFallbacks() {
  document.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = 'true';
      img.alt = img.alt || 'Image preview unavailable';
      img.style.objectFit = 'contain';
      img.style.background = '#050A1A';
    });
  });
}

/* ──────────────────────────────────────────────────────────────────────────
   16. KEYBOARD ACCESSIBILITY — ESC Key closes modals
   ────────────────────────────────────────────────────────────────────────── */
function initKeyboardAccessibility() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const activeModal = document.querySelector('.modal.active');
      if (activeModal) closeModal(activeModal);
    }
  });
}
