document.addEventListener('DOMContentLoaded', () => {
  const revealTargets = document.querySelectorAll('main > section, main > article, .index-project, main img:not(.portrait)');
  if (!('IntersectionObserver' in window)) {
    revealTargets.forEach((target) => target.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver((entries, instance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          instance.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((target) => observer.observe(target));
  }

  const mobileNavigation = window.matchMedia('(max-width: 760px)');
  const navigationHeaders = [...document.querySelectorAll('.site-header')];
  const setBackgroundInert = (header, inert) => {
    [...document.body.children].forEach((element) => {
      if (element !== header && element.tagName !== 'SCRIPT') element.inert = inert;
    });
    const brand = header.querySelector('.brand');
    if (brand) brand.inert = inert;
  };
  const syncNavigationAccessibility = (header) => {
    const nav = header.querySelector('nav');
    const backdrop = header.querySelector('.nav-backdrop');
    if (!nav) return;
    const open = header.classList.contains('nav-open');
    const hidden = mobileNavigation.matches && !open;
    nav.setAttribute('aria-hidden', String(hidden));
    nav.inert = hidden;
    if (backdrop) {
      backdrop.hidden = !open;
      backdrop.setAttribute('aria-hidden', String(!open));
    }
    setBackgroundInert(header, open);
  };
  const closeNavigation = (header, restoreFocus = true) => {
    const toggle = header.querySelector('.menu-toggle');
    header.classList.remove('nav-open');
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.querySelector('.visually-hidden').textContent = 'Open navigation';
    }
    syncNavigationAccessibility(header);
    if (restoreFocus && toggle && mobileNavigation.matches) toggle.focus();
  };
  const openNavigation = (header, toggle) => {
    header.classList.add('nav-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.querySelector('.visually-hidden').textContent = 'Close navigation';
    syncNavigationAccessibility(header);
    const close = header.querySelector('.nav-close');
    if (close) window.requestAnimationFrame(() => close.focus());
  };
  navigationHeaders.forEach((header) => {
    const toggle = header.querySelector('.menu-toggle');
    if (!toggle) return;
    syncNavigationAccessibility(header);
    toggle.addEventListener('click', () => {
      if (header.classList.contains('nav-open')) closeNavigation(header);
      else openNavigation(header, toggle);
    });
    header.querySelectorAll('nav a').forEach((link) => {
      link.addEventListener('click', () => closeNavigation(header, false));
    });
    const close = header.querySelector('.nav-close');
    if (close) close.addEventListener('click', () => closeNavigation(header));
  });
  document.addEventListener('keydown', (event) => {
    const header = document.querySelector('.site-header.nav-open');
    if (!header) return;
    const close = header.querySelector('.nav-close');
    const links = [...header.querySelectorAll('nav a')];
    const focusable = [close, ...links].filter(Boolean);
    if (event.key === 'Escape') {
      event.preventDefault();
      closeNavigation(header);
      return;
    }
    if (event.key !== 'Tab' || focusable.length === 0) return;
    const currentIndex = focusable.indexOf(document.activeElement);
    if (event.shiftKey && (currentIndex <= 0 || currentIndex === -1)) {
      event.preventDefault();
      focusable[focusable.length - 1].focus();
    } else if (!event.shiftKey && currentIndex === focusable.length - 1) {
      event.preventDefault();
      focusable[0].focus();
    }
  });
  window.addEventListener('resize', () => navigationHeaders.forEach((header) => {
    if (!mobileNavigation.matches && header.classList.contains('nav-open')) closeNavigation(header, false);
    syncNavigationAccessibility(header);
  }));

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle && !reduceMotion) {
    const loop = window.matchMedia('(max-width: 760px)').matches;
    const runSpring = () => {
      const start = performance.now();
      let position = 1.2;
      let velocity = 0;
      let lastStep = start;
      const frame = (now) => {
        const elapsed = Math.min((now - start) / 1000, 2.5);
        const stepCount = Math.max(1, Math.floor((now - lastStep) / 8.333));
        for (let i = 0; i < stepCount; i += 1) {
          const acceleration = (80 * (1 - position)) - (20 * velocity);
          velocity += acceleration / 120;
          position += velocity / 120;
        }
        lastStep = now;
        const progress = Math.min(1, elapsed / 2.5);
        heroTitle.style.opacity = String(0.2 + (0.8 * progress));
        heroTitle.style.filter = `blur(${60 * (1 - progress)}px)`;
        heroTitle.style.scale = String(position);
        if (elapsed < 2.5) requestAnimationFrame(frame);
        else if (loop) window.setTimeout(runSpring, 2500);
      };
      requestAnimationFrame(frame);
    };
    runSpring();
  }

  const worksScroll = document.querySelector('[data-selected-works-scroll]');
  if (!worksScroll || reduceMotion) return;
  const panel = worksScroll.querySelector('.selected-works');
  const selected = worksScroll.querySelector('.works-selected');
  const word = worksScroll.querySelector('.works-word');
  const cards = [...worksScroll.querySelectorAll('.work-card')];
  let framePending = false;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const interpolate = (from, to, progress) => from + ((to - from) * progress);
  const setPosition = (element, values, progress, scale) => {
    element.style.left = `${interpolate(values.start[0], values.end[0], progress) * scale}px`;
    element.style.top = `${interpolate(values.start[1], values.end[1], progress) * scale}px`;
    element.style.width = `${interpolate(values.start[2], values.end[2], progress) * scale}px`;
    element.style.height = `${interpolate(values.start[2], values.end[2], progress) * scale}px`;
    element.style.borderRadius = `${interpolate(values.start[3], values.end[3], progress) * scale}px`;
  };
  const updateWorks = () => {
    framePending = false;
    const range = Math.max(1, worksScroll.offsetHeight - window.innerHeight);
    const progress = clamp(-worksScroll.getBoundingClientRect().top / range, 0, 1);
    const mobile = window.innerWidth <= 760;
    const referenceWidth = mobile ? 402 : 1440;
    const referenceHeight = mobile ? 1273 : 1024;
    const scale = Math.min(panel.clientWidth / referenceWidth, panel.clientHeight / referenceHeight);
    if (mobile) {
      selected.style.left = `${24 * scale}px`;
      selected.style.top = `${interpolate(88, 48, progress) * scale}px`;
      word.style.left = `${260 * scale}px`;
      word.style.top = `${interpolate(24, 48, progress) * scale}px`;
      const states = [
        { start: [178, 178, 144, 72], end: [24, 547, 342, 0] },
        { start: [24, 593, 166, 83], end: [24, 169, 342, 0] },
        { start: [266, 394, 112, 56], end: [24, 923, 342, 0] },
      ];
      cards.forEach((card, index) => setPosition(card, states[index], progress, scale));
    } else {
      const desktopScale = panel.clientWidth / 1440;
      selected.style.left = `${80 * desktopScale}px`;
      selected.style.top = `${interpolate(170, 112, progress) * desktopScale}px`;
      word.style.left = `${(0.75 * panel.clientWidth) + (2 * desktopScale)}px`;
      word.style.top = `${interpolate(0, 112, progress) * desktopScale}px`;
      const states = [
        { start: [-82, 544, 413, 207], end: [80, 375, 413, 0] },
        { start: [629, -36, 304, 152], end: [517, 375, 413, 0] },
        { start: [1143, 396, 259, 130], end: [952, 375, 413, 0] },
      ];
      cards.forEach((card, index) => setPosition(card, states[index], progress, desktopScale));
    }
  };
  const requestUpdate = () => {
    if (!framePending) {
      framePending = true;
      requestAnimationFrame(updateWorks);
    }
  };
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  updateWorks();
});
