import { gsap, ScrollTrigger } from '../scroll/scrollTriggerConfig';

/**
 * Mobile Card Scroll Reveal
 * Lightweight, 2D transform, hardware-accelerated for smooth 60fps mobile scrolling
 * Follows exact specifications:
 * - Initial: opacity 0, y 28px, scale 0.98, rotateX 0
 * - Final: opacity 1, y 0, scale 1
 * - Duration: 0.45s - 0.55s
 * - Stagger: 0.06s - 0.08s
 * - Start: top 90%
 */
export const animateMobileCard = (cardElement, { delay = 0 } = {}) => {
  if (!cardElement) return null;

  // Clear any 3D perspective on mobile
  gsap.set(cardElement, {
    transformPerspective: 0,
    rotateX: 0,
    rotateY: 0,
  });

  const tl = gsap.timeline({
    defaults: { ease: 'power2.out' },
    delay,
  });

  const imgElement = cardElement.querySelector('.card-image-img');
  const badgeElement = cardElement.querySelector('.card-badge');
  const titleElement = cardElement.querySelector('.card-title');
  const metaElement = cardElement.querySelector('.card-meta');

  // Snappy container entrance: y 28px, scale 0.98
  tl.fromTo(
    cardElement,
    {
      opacity: 0,
      y: 28,
      scale: 0.98,
    },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.5,
    },
    0
  );

  // Subtle 2D image settling (no expensive clip-paths on mobile)
  if (imgElement) {
    tl.fromTo(
      imgElement,
      { scale: 1.05, opacity: 0.9 },
      { scale: 1, opacity: 1, duration: 0.55 },
      0.05
    );
  }

  // Quick badge & title entrance
  if (badgeElement) {
    tl.fromTo(
      badgeElement,
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.3 },
      0.12
    );
  }

  if (titleElement) {
    tl.fromTo(
      titleElement,
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.35 },
      0.16
    );
  }

  if (metaElement) {
    tl.fromTo(
      metaElement,
      { opacity: 0 },
      { opacity: 1, duration: 0.3 },
      0.22
    );
  }

  return tl;
};

/**
 * Mobile Batch Grid Setup (0.07s stagger, start: top 90%, once: true)
 */
export const setupMobileExperimentBatch = (cardElements) => {
  if (!cardElements || !cardElements.length) return null;

  const batch = ScrollTrigger.batch(cardElements, {
    start: 'top 90%',
    once: true,
    onEnter: (elements) => {
      elements.forEach((card, i) => {
        animateMobileCard(card, { delay: i * 0.07 });
      });
    },
  });

  return {
    kill: () => {
      if (Array.isArray(batch)) batch.forEach((b) => b.kill());
    },
  };
};

