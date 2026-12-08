import { gsap, ScrollTrigger } from '../scroll/scrollTriggerConfig';

/**
 * Tablet Card Scroll Reveal
 * Balanced intermediate choreography for touch/tablet surfaces
 */
export const animateTabletCard = (cardElement, { delay = 0 } = {}) => {
  if (!cardElement) return null;

  gsap.set(cardElement, {
    transformPerspective: 1000,
    transformOrigin: '50% 100%',
  });

  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' },
    delay,
  });

  const imgElement = cardElement.querySelector('.card-image-img');
  const badgeElement = cardElement.querySelector('.card-badge');
  const titleElement = cardElement.querySelector('.card-title');
  const metaElement = cardElement.querySelector('.card-meta');

  // Balanced container entrance: y 44px, scale 0.96, rotateX 1.5deg
  tl.fromTo(
    cardElement,
    {
      opacity: 0,
      y: 44,
      scale: 0.96,
      rotateX: 1.5,
    },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
      duration: 0.65,
    },
    0
  );

  // Moderate image reveal: scale 1.08 -> 1
  if (imgElement) {
    tl.fromTo(
      imgElement,
      { scale: 1.08, opacity: 0.9 },
      { scale: 1, opacity: 1, duration: 0.7, ease: 'power2.out' },
      0.06
    );
  }

  if (badgeElement) {
    tl.fromTo(
      badgeElement,
      { opacity: 0, scale: 0.85 },
      { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(1.4)' },
      0.16
    );
  }

  if (titleElement) {
    tl.fromTo(
      titleElement,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.4 },
      0.22
    );
  }

  if (metaElement) {
    tl.fromTo(
      metaElement,
      { opacity: 0, y: 6 },
      { opacity: 1, y: 0, duration: 0.35 },
      0.3
    );
  }

  return tl;
};

/**
 * Tablet Batch Grid Setup (0.10s stagger, start: top 88%)
 */
export const setupTabletExperimentBatch = (cardElements) => {
  if (!cardElements || !cardElements.length) return null;

  const batch = ScrollTrigger.batch(cardElements, {
    start: 'top 88%',
    once: true,
    onEnter: (elements) => {
      elements.forEach((card, i) => {
        animateTabletCard(card, { delay: i * 0.1 });
      });
    },
  });

  return {
    kill: () => {
      if (Array.isArray(batch)) batch.forEach((b) => b.kill());
    },
  };
};

