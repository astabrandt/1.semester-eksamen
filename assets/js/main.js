document.addEventListener('DOMContentLoaded', () => {
  const revealTargets = document.querySelectorAll('main > section:not(.hero), main > article, .index-project, main img:not(.portrait)');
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
  const hero = document.querySelector('.hero');
  const heroTitle = hero?.querySelector('.hero-title');
  const heroNameWords = [...(hero?.querySelectorAll('.hero-name .hero-word') || [])];
  const heroSubtitleWords = [...(hero?.querySelectorAll('.hero-copy h2 .hero-word') || [])];
  const heroName = hero?.querySelector('.hero-name');
  const heroSubtitle = hero?.querySelector('.hero-copy h2');
  const socialLinks = hero?.querySelector('.social-links');
  const heroTimeline = {
    duration: 5000,
    helloEffect: 2558.608,
    helloPosition: 1013.55,
    nameStart: 826.84,
    nameStagger: 472.453,
    nameDuration: 2362.267,
    subtitleStart: 1266.337,
    subtitleStagger: 383.958,
    subtitleDuration: 1919.791,
  };
  const cubicBezierProgress = (time, x1, y1, x2, y2) => {
    let low = 0;
    let high = 1;
    for (let index = 0; index < 16; index += 1) {
      const t = (low + high) / 2;
      const inverse = 1 - t;
      const x = (3 * inverse * inverse * t * x1) + (3 * inverse * t * t * x2) + (t * t * t);
      if (x < time) low = t;
      else high = t;
    }
    const t = (low + high) / 2;
    const inverse = 1 - t;
    return (3 * inverse * inverse * t * y1) + (3 * inverse * t * t * y2) + (t * t * t);
  };
  const clampedBezier = (elapsed, start, end, x1, y1, x2, y2) => {
    if (elapsed <= start) return 0;
    if (elapsed >= end) return 1;
    return cubicBezierProgress((elapsed - start) / (end - start), x1, y1, x2, y2);
  };
  const socialOpacityProgress = (elapsed) => {
    if (elapsed <= 2231.6) return 0;
    if (elapsed >= 4645.45) return 1;
    const time = (elapsed - 2231.6) / 2413.85;
    const value = 1 - (Math.exp(-time * 11.1803) * (Math.cos(time * 0.1581) + (70.7054 * Math.sin(time * 0.1581))));
    return Math.max(0, Math.min(1, value));
  };
  const springProgress = (elapsed, duration) => {
    if (elapsed <= 0) return 0;
    if (elapsed >= duration) return 1;
    let position = 0;
    let velocity = 0;
    const steps = Math.ceil((elapsed / 1000) * 120);
    const step = 1 / 120;
    for (let index = 0; index < steps; index += 1) {
      const acceleration = (80 * (1 - position)) - (20 * velocity);
      velocity += acceleration * step;
      position += velocity * step;
    }
    return Math.max(0, Math.min(1, position));
  };
  const setWordState = (word, elapsed, start, duration) => {
    const progress = springProgress(elapsed - start, duration);
    word.style.opacity = String(0.2 + (0.8 * progress));
    word.style.filter = `blur(${60 * (1 - progress)}px)`;
  };
  if (hero && heroTitle) {
    if (reduceMotion) {
      heroTitle.style.opacity = '1';
      heroTitle.style.filter = 'none';
      heroTitle.style.scale = '1';
      heroTitle.style.translate = '0 0';
      if (heroName) heroName.style.translate = '0 0';
      if (heroSubtitle) heroSubtitle.style.translate = '0 0';
      heroNameWords.forEach((word) => { word.style.opacity = '1'; word.style.filter = 'none'; word.style.translate = '0 0'; });
      heroSubtitleWords.forEach((word) => { word.style.opacity = '1'; word.style.filter = 'none'; word.style.translate = '0 0'; });
      if (socialLinks) { socialLinks.style.opacity = '1'; socialLinks.style.translate = '0 0'; }
    } else {
      const helloOffset = parseFloat(getComputedStyle(hero).getPropertyValue('--hero-hello-offset')) || -500.135681;
      const socialOffset = getComputedStyle(hero).getPropertyValue('--hero-social-offset').trim() || '600px';
      const socialOffsetPx = socialOffset.endsWith('vw')
        ? (parseFloat(socialOffset) * window.innerWidth) / 100
        : parseFloat(socialOffset);
      const startedAt = performance.now();
      const renderHero = (now) => {
        const elapsed = Math.min(now - startedAt, heroTimeline.duration);
        const helloProgress = springProgress(elapsed, heroTimeline.helloEffect);
        const helloPositionProgress = Math.min(1, elapsed / heroTimeline.helloPosition);
        heroTitle.style.opacity = String(0.2 + (0.8 * helloProgress));
        heroTitle.style.filter = `blur(${60 * (1 - helloProgress)}px)`;
        heroTitle.style.scale = String(1.2 - (0.2 * helloProgress));
        heroTitle.style.translate = `${helloOffset * (1 - helloPositionProgress)}px 0`;
        if (heroName) {
          const movement = clampedBezier(elapsed, 826.85, 1657.15, .7, -.4, .4, 1.4);
          heroName.style.translate = `0 ${200 * (1 - movement)}px`;
        }
        if (heroSubtitle) {
          const movement = clampedBezier(elapsed, 1837, 2865.7, .7, -.4, .4, 1.4);
          heroSubtitle.style.translate = `0 ${200 * (1 - movement)}px`;
        }
        heroNameWords.forEach((word, index) => setWordState(word, elapsed, heroTimeline.nameStart + (index * heroTimeline.nameStagger), heroTimeline.nameDuration));
        heroSubtitleWords.forEach((word, index) => setWordState(word, elapsed, heroTimeline.subtitleStart + (index * heroTimeline.subtitleStagger), heroTimeline.subtitleDuration));
        if (socialLinks) {
          const translateProgress = clampedBezier(elapsed, 2211.1, 3933.35, .898, -.427, 0, 1.357);
          const opacityProgress = socialOpacityProgress(elapsed);
          socialLinks.style.translate = `${socialOffsetPx * (1 - translateProgress)}px 0`;
          socialLinks.style.opacity = String(0.2 + (0.8 * opacityProgress));
        }
        if (elapsed < heroTimeline.duration) requestAnimationFrame(renderHero);
        else {
          heroTitle.style.opacity = '1';
          heroTitle.style.filter = 'none';
          heroTitle.style.scale = '1';
          heroTitle.style.translate = '0 0';
          if (heroName) heroName.style.translate = '0 0';
          if (heroSubtitle) heroSubtitle.style.translate = '0 0';
          heroNameWords.forEach((word) => { word.style.opacity = '1'; word.style.filter = 'none'; word.style.translate = '0 0'; });
          heroSubtitleWords.forEach((word) => { word.style.opacity = '1'; word.style.filter = 'none'; word.style.translate = '0 0'; });
          if (socialLinks) { socialLinks.style.opacity = '1'; socialLinks.style.translate = '0 0'; }
        }
      };
      requestAnimationFrame(renderHero);
    }
  }

  const disclosureQuery = window.matchMedia('(max-width: 760px)');
  const disclosures = [...document.querySelectorAll('[data-disclosure]')];
  const syncDisclosure = (disclosure, expanded) => {
    const details = disclosure.querySelector('.project-details');
    const buttons = [...disclosure.querySelectorAll('.disclosure-button')];
    disclosure.classList.toggle('is-expanded', expanded);
    if (details) details.setAttribute('aria-hidden', String(disclosureQuery.matches && !expanded));
    buttons.forEach((button) => button.setAttribute('aria-expanded', String(expanded)));
  };
  disclosures.forEach((disclosure) => {
    syncDisclosure(disclosure, !disclosureQuery.matches);
    disclosure.querySelectorAll('.disclosure-button').forEach((button) => {
      button.addEventListener('click', () => syncDisclosure(disclosure, button.classList.contains('disclosure-button-open')));
    });
  });
  const syncDisclosureViewport = () => disclosures.forEach((disclosure) => {
    syncDisclosure(disclosure, !disclosureQuery.matches || disclosure.classList.contains('is-expanded'));
  });
  disclosureQuery.addEventListener?.('change', syncDisclosureViewport);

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

  const about = document.querySelector('[data-intro]');
  const updateWorks = () => {
    framePending = false;
    const range = Math.max(1, worksScroll.offsetHeight - window.innerHeight);
    const aboutHeight = about ? about.getBoundingClientRect().height : 800;
    const progress = clamp(-(worksScroll.getBoundingClientRect().top - aboutHeight) / range, 0, 1); //clamp(-worksScroll.getBoundingClientRect().top / range, 0, 1);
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
