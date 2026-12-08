import { gsap, ScrollTrigger, refreshScrollTrigger } from '../scroll/scrollTriggerConfig';
import { BREAKPOINTS } from './animationConfig';
import { setupMobileExperimentBatch, createMobileHeroTimeline } from './mobileAnimations';
import { setupTabletExperimentBatch } from './tabletAnimations';
import { setupDesktopExperimentBatch, createDesktopHeroTimeline } from './desktopAnimations';

/**
 * Creates a centralized GSAP matchMedia instance configured with PHYSICA breakpoints
 */
export const createResponsiveMatchMedia = (scope = null) => {
  const mm = gsap.matchMedia(scope);
  return mm;
};

/**
 * Orchestrates device-specific experiment card grid animations via matchMedia
 */
export const setupResponsiveExperimentGrid = (container) => {
  if (!container) return null;

  const mm = gsap.matchMedia(container);

  // 1. Mobile (0 - 767px): Touch-first, 2D transforms, 0.07s stagger, no 3D rotateX
  mm.add(BREAKPOINTS.mobile, () => {
    const cards = Array.from(container.querySelectorAll('.experiment-card-anim-wrapper'));
    if (!cards.length) return;
    const batch = setupMobileExperimentBatch(cards);
    return () => batch?.kill();
  });

  // 2. Tablet (768px - 1023px): Balanced intermediate, 44px offset, 0.10s stagger
  mm.add(BREAKPOINTS.tablet, () => {
    const cards = Array.from(container.querySelectorAll('.experiment-card-anim-wrapper'));
    if (!cards.length) return;
    const batch = setupTabletExperimentBatch(cards);
    return () => batch?.kill();
  });

  // 3. Desktop (1024px - 1439px): Full cinematic 3D, 70px offset, 0.12s stagger, parallax
  mm.add(BREAKPOINTS.desktop, () => {
    const cards = Array.from(container.querySelectorAll('.experiment-card-anim-wrapper'));
    if (!cards.length) return;
    const batch = setupDesktopExperimentBatch(cards, { isLarge: false });
    return () => batch?.kill();
  });

  // 4. Large Desktop (>= 1440px): High-density cinema, 80px offset, 0.14s stagger, deep parallax
  mm.add(BREAKPOINTS.largeDesktop, () => {
    const cards = Array.from(container.querySelectorAll('.experiment-card-anim-wrapper'));
    if (!cards.length) return;
    const batch = setupDesktopExperimentBatch(cards, { isLarge: true });
    return () => batch?.kill();
  });

  // 5. Reduced Motion: Immediate display with no heavy transforms
  mm.add(BREAKPOINTS.reducedMotion, () => {
    const cards = Array.from(container.querySelectorAll('.experiment-card-anim-wrapper'));
    gsap.set(cards, { opacity: 1, y: 0, scale: 1, rotateX: 0 });
  });

  requestAnimationFrame(() => {
    refreshScrollTrigger();
  });

  return mm;
};

/**
 * Orchestrates device-specific homepage hero animations via matchMedia
 */
export const setupResponsiveHero = (elements, container) => {
  if (!container) return null;

  const mm = gsap.matchMedia(container);

  // Mobile: Lightweight, snappy, no cursor particles
  mm.add(BREAKPOINTS.mobile, () => {
    const tl = createMobileHeroTimeline(elements);
    return () => tl?.kill();
  });

  // Tablet & Desktop: Layered line mask, pendulum simulation entrance, full annotations
  mm.add(`(min-width: 768px)`, () => {
    const tl = createDesktopHeroTimeline(elements);
    return () => tl?.kill();
  });

  // Reduced Motion
  mm.add(BREAKPOINTS.reducedMotion, () => {
    const all = [
      elements.eyebrow,
      ...(elements.headlineLines || []),
      elements.subtitle,
      ...(elements.ctaButtons || []),
      elements.pendulumScene,
      elements.scrollIndicator,
      ...(elements.topicCards || []),
    ].filter(Boolean);
    gsap.set(all, { opacity: 1, y: 0, x: 0, scale: 1 });
  });

  return mm;
};

/**
 * Orchestrates device-specific Topic Showcase Section animations
 */
export const setupResponsiveTopicShowcase = (container) => {
  if (!container) return null;

  const mm = gsap.matchMedia(container);

  // 1. Mobile (0 - 767px): Snappy 2D batch entrance
  mm.add(BREAKPOINTS.mobile, () => {
    const chapterNum = container.querySelector('.chapter-number');
    const dividerLine = container.querySelector('.chapter-line');
    const title = container.querySelector('.chapter-title');
    const subtitle = container.querySelector('.chapter-subtitle');
    const headerBtn = container.querySelector('.chapter-btn');

    const headerTl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top 85%',
        once: true,
      },
    });

    if (chapterNum) headerTl.fromTo(chapterNum, { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.4 }, 0);
    if (dividerLine) headerTl.fromTo(dividerLine, { scaleX: 0, transformOrigin: 'left' }, { scaleX: 1, duration: 0.5 }, 0.1);
    if (title) headerTl.fromTo(title, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.45 }, 0.15);
    if (subtitle) headerTl.fromTo(subtitle, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4 }, 0.2);
    if (headerBtn) headerTl.fromTo(headerBtn, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4 }, 0.25);

    const cards = Array.from(container.querySelectorAll('.topic-card-anim-wrapper'));
    if (!cards.length) return;

    gsap.set(cards, { transformPerspective: 0, rotateX: 0 });

    const batch = ScrollTrigger.batch(cards, {
      start: 'top 90%',
      once: true,
      onEnter: (batchElements) => {
        gsap.fromTo(
          batchElements,
          { opacity: 0, y: 24, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, duration: 0.48, stagger: 0.08, ease: 'power2.out' }
        );
      },
    });

    return () => {
      headerTl.kill();
      batch.forEach((b) => b.kill());
    };
  });

  // 2. Tablet (768px - 1023px): 2-column coordinated stagger
  mm.add(BREAKPOINTS.tablet, () => {
    const chapterNum = container.querySelector('.chapter-number');
    const dividerLine = container.querySelector('.chapter-line');
    const title = container.querySelector('.chapter-title');
    const subtitle = container.querySelector('.chapter-subtitle');
    const headerBtn = container.querySelector('.chapter-btn');

    const headerTl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top 82%',
        once: true,
      },
    });

    if (chapterNum) headerTl.fromTo(chapterNum, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.5 }, 0);
    if (dividerLine) headerTl.fromTo(dividerLine, { scaleX: 0, transformOrigin: 'left' }, { scaleX: 1, duration: 0.6 }, 0.1);
    if (title) headerTl.fromTo(title, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.55 }, 0.15);
    if (subtitle) headerTl.fromTo(subtitle, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.5 }, 0.2);
    if (headerBtn) headerTl.fromTo(headerBtn, { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.5 }, 0.25);

    const cards = Array.from(container.querySelectorAll('.topic-card-anim-wrapper'));
    if (!cards.length) return;

    const batch = ScrollTrigger.batch(cards, {
      start: 'top 85%',
      once: true,
      onEnter: (batchElements) => {
        gsap.fromTo(
          batchElements,
          { opacity: 0, y: 38, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.10, ease: 'power3.out' }
        );
      },
    });

    return () => {
      headerTl.kill();
      batch.forEach((b) => b.kill());
    };
  });

  // 3. Desktop (>= 1024px): 3D perspective, clipping mask, formula pop, staggered entrance
  mm.add(`(min-width: 1024px)`, () => {
    const chapterNum = container.querySelector('.chapter-number');
    const dividerLine = container.querySelector('.chapter-line');
    const title = container.querySelector('.chapter-title');
    const subtitle = container.querySelector('.chapter-subtitle');
    const headerBtn = container.querySelector('.chapter-btn');

    const headerTl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top 80%',
        once: true,
      },
    });

    if (chapterNum) headerTl.fromTo(chapterNum, { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.6 }, 0);
    if (dividerLine) headerTl.fromTo(dividerLine, { scaleX: 0, transformOrigin: 'left' }, { scaleX: 1, duration: 0.7, ease: 'power2.inOut' }, 0.1);
    if (title) headerTl.fromTo(title, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' }, 0.15);
    if (subtitle) headerTl.fromTo(subtitle, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.55 }, 0.22);
    if (headerBtn) headerTl.fromTo(headerBtn, { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 0.6 }, 0.25);

    const cards = Array.from(container.querySelectorAll('.topic-card-anim-wrapper'));
    if (!cards.length) return;

    cards.forEach((card) => {
      gsap.set(card, {
        transformPerspective: 1200,
        transformOrigin: '50% 100%',
      });
    });

    const batch = ScrollTrigger.batch(cards, {
      start: 'top 85%',
      once: true,
      onEnter: (batchElements) => {
        batchElements.forEach((card, idx) => {
          const tl = gsap.timeline({
            defaults: { ease: 'power3.out' },
            delay: idx * 0.12,
          });

          const imgWrapper = card.querySelector('.topic-card-image-wrapper');
          const img = card.querySelector('.topic-card-img');
          const icon = card.querySelector('.topic-card-icon');
          const formula = card.querySelector('.topic-card-formula');
          const actionBtn = card.querySelector('.topic-card-btn');

          tl.fromTo(
            card,
            { opacity: 0, y: 55, scale: 0.94, rotateX: 4 },
            { opacity: 1, y: 0, scale: 1, rotateX: 0, duration: 0.8 },
            0
          );

          if (imgWrapper && img) {
            tl.fromTo(
              imgWrapper,
              { clipPath: 'inset(8% 0% 8% 0% round 1.5rem 1.5rem 0 0)' },
              { clipPath: 'inset(0% 0% 0% 0% round 1.5rem 1.5rem 0 0)', duration: 0.75 },
              0.08
            );
            tl.fromTo(img, { scale: 1.12, opacity: 0.85 }, { scale: 1, opacity: 1, duration: 0.85 }, 0.08);
          }

          if (icon) {
            tl.fromTo(icon, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.5)' }, 0.2);
          }

          if (formula) {
            tl.fromTo(formula, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4 }, 0.28);
          }

          if (actionBtn) {
            tl.fromTo(actionBtn, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.35 }, 0.32);
          }
        });
      },
    });

    return () => {
      headerTl.kill();
      batch.forEach((b) => b.kill());
    };
  });

  // 4. Reduced Motion
  mm.add(BREAKPOINTS.reducedMotion, () => {
    const all = container.querySelectorAll(
      '.chapter-number, .chapter-line, .chapter-title, .chapter-subtitle, .chapter-btn, .topic-card-anim-wrapper'
    );
    gsap.set(all, { opacity: 1, y: 0, x: 0, scale: 1, rotateX: 0 });
  });

  return mm;
};

export { BREAKPOINTS, ScrollTrigger, refreshScrollTrigger };

