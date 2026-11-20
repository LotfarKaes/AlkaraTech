/**
 * AlkaraTech — site interactions (vanilla ES6+)
 */
document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  initMobileNav();
  initSmoothScroll();
  initActiveNav();
  initScrollReveal();
  initHeroCounters();
  initTiltCards();
  initContactForm();
  initFooterYear();
});

/** Add scrolled styling to fixed nav after user scrolls */
function initNavbarScroll() {
  const nav = document.querySelector('#navbar .nav');
  if (!nav) return;
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/** Toggle mobile drawer and close on Escape */
function initMobileNav() {
  const burger = document.getElementById('burger');
  const mobileNav = document.getElementById('mnav');
  if (!burger || !mobileNav) return;

  const closeNav = () => {
    mobileNav.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open navigation menu');
    document.body.classList.remove('nav-open');
  };

  burger.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    burger.classList.toggle('open', isOpen);
    burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    burger.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    document.body.classList.toggle('nav-open', isOpen);
  });

  mobileNav.querySelectorAll('[data-close-mnav]').forEach((el) => {
    el.addEventListener('click', closeNav);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileNav.classList.contains('open')) closeNav();
  });
}

/** Smooth scroll for in-page anchor links */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const id = link.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (history.replaceState) history.replaceState(null, '', id);
    });
  });
}

/** Highlight active nav link while scrolling */
function initActiveNav() {
  const sectionIds = ['services', 'process', 'tech', 'faq', 'contact'];
  const navLinks = document.querySelectorAll('#navLinks a');
  if (!navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
        });
      });
    },
    { rootMargin: '-40% 0px -50% 0px', threshold: 0.01 }
  );

  sectionIds.forEach((id) => {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
  });
}

/** Fade/slide sections in when they enter the viewport */
function initScrollReveal() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = document.querySelectorAll('.reveal, .reveal-l, .reveal-r, .reveal-z');
  if (reduceMotion) {
    targets.forEach((el) => el.classList.add('in'));
    return;
  }
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('in'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries, io) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  targets.forEach((el) => observer.observe(el));
}

/** Animate hero dashboard numbers once */
function initHeroCounters() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dash = document.getElementById('heroDash');
  const counters = document.querySelectorAll('.count');
  if (!dash || !counters.length) return;

  const runCount = (el) => {
    const target = parseFloat(el.getAttribute('data-count'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    if (Number.isNaN(target)) return;
    if (reduceMotion) {
      el.textContent = `${target}${suffix}`;
      return;
    }
    const duration = 1400;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  let started = false;
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries[0].isIntersecting || started) return;
      started = true;
      counters.forEach(runCount);
      observer.disconnect();
    },
    { threshold: 0.3 }
  );
  observer.observe(dash);
}

/** Subtle 3D tilt on glass cards (pointer devices only) */
function initTiltCards() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !window.matchMedia('(hover: hover)').matches) return;

  document.querySelectorAll('.tilt').forEach((card) => {
    card.addEventListener('mousemove', (event) => {
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      const rx = (py - 0.5) * -6;
      const ry = (px - 0.5) * 7;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
      card.style.setProperty('--gx', `${px * 100}%`);
      card.style.setProperty('--gy', `${py * 100}%`);
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/** Client-side validation for the contact / strategy form */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const status = form.querySelector('.form-status');
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const showError = (input, message) => {
    const field = input.closest('.form-field');
    if (!field) return;
    const errorEl = field.querySelector('.field-error');
    if (!errorEl) return;
    errorEl.textContent = message;
    errorEl.classList.add('is-visible');
    input.setAttribute('aria-invalid', 'true');
  };

  const clearErrors = () => {
    form.querySelectorAll('.field-error').forEach((el) => {
      el.textContent = '';
      el.classList.remove('is-visible');
    });
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
    status?.classList.remove('is-visible');
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors();

    const name = form.elements.namedItem('name');
    const email = form.elements.namedItem('email');
    const message = form.elements.namedItem('message');
    let valid = true;

    if (!name.value.trim()) {
      showError(name, 'Please enter your name.');
      valid = false;
    }
    if (!emailPattern.test(email.value.trim())) {
      showError(email, 'Please enter a valid email address.');
      valid = false;
    }
    if (!message.value.trim()) {
      showError(message, 'Tell us briefly about your project or question.');
      valid = false;
    }

    if (!valid) return;

    if (status) {
      status.textContent =
        'Thank you — your message is ready to send. Connect this form to your email provider or CRM backend.';
      status.classList.add('is-visible');
    }
    form.reset();
  });
}

/** Current year in footer */
function initFooterYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}