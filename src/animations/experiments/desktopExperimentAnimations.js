import { gsap, ScrollTrigger } from '../scroll/scrollTriggerConfig';

/**
 * Desktop Card Scroll Reveal
 * Full cinematic entrance with 3D depth, clipping mask, and text layering
 */
export const animateDesktopCard = (cardElement, { delay = 0, isLarge = false } = {}) => {
  if (!cardElement) return null;

  gsap.set(cardElement, {
    transformPerspective: 1200,
    transformOrigin: '50% 100%',
  });

  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' },
    delay,
  });

  const imgWrapper = cardElement.querySelector('.card-image-wrapper');
  const imgElement = cardElement.querySelector('.card-image-img');
  const badgeElement = cardElement.querySelector('.card-badge');
  const titleElement = cardElement.querySelector('.card-title');
  const taglineElement = cardElement.querySelector('.card-tagline');
  const metaElement = cardElement.querySelector('.card-meta');

  // Container entrance: y 70px (80px on large), scale 0.94, rotateX 3deg
  tl.fromTo(
    cardElement,
    {
      opacity: 0,
      y: isLarge ? 80 : 70,
      scale: isLarge ? 0.92 : 0.94,
      rotateX: isLarge ? 4 : 3,
    },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
      duration: isLarge ? 0.9 : 0.85,
    },
    0
  );

  // Scientific Image Reveal through clipping mask & scale settling
  if (imgWrapper && imgElement) {
    tl.fromTo(
      imgWrapper,
      {
        clipPath: 'inset(8% 0% 8% 0% round 1.5rem 1.5rem 0 0)',
      },
      {
        clipPath: 'inset(0% 0% 0% 0% round 1.5rem 1.5rem 0 0)',
        duration: 0.75,
        ease: 'power2.out',
      },
      0.08
    );

    tl.fromTo(
      imgElement,
      {
        scale: isLarge ? 1.15 : 1.12,
        opacity: 0.85,
      },
      {
        scale: 1,
        opacity: 1,
        duration: 0.9,
        ease: 'power2.out',
      },
      0.08
    );
  }

  // Topic Badge Pop
  if (badgeElement) {
    tl.fromTo(
      badgeElement,
      { opacity: 0, scale: 0.82, y: -6 },
      { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: 'back.out(1.6)' },
      0.22
    );
  }

  // Staggered Title & Tagline
  if (titleElement) {
    tl.fromTo(
      titleElement,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.5 },
      0.28
    );
  }

  if (taglineElement) {
    tl.fromTo(
      taglineElement,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.45 },
      0.36
    );
  }

  // Metadata Footer
  if (metaElement) {
    tl.fromTo(
      metaElement,
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.4 },
      0.44
    );
  }

  return tl;
};

/**
 * Desktop Featured Card Entrance with Line Drawing & Multi-axis Settling
 */
export const animateDesktopFeaturedCard = (cardElement, { delay = 0 } = {}) => {
  if (!cardElement) return null;

  gsap.set(cardElement, {
    transformPerspective: 1400,
    transformOrigin: '0% 50%',
  });

  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' },
    delay,
  });

  const imgWrapper = cardElement.querySelector('.card-image-wrapper');
  const imgElement = cardElement.querySelector('.card-image-img');
  const badgeElement = cardElement.querySelector('.card-badge');
  const accentLine = cardElement.querySelector('.card-accent-line');
  const titleElement = cardElement.querySelector('.card-title');
  const taglineElement = cardElement.querySelector('.card-tagline');
  const metaElement = cardElement.querySelector('.card-meta');

  // Multi-axis entrance: x -24px, y 50px, scale 0.95, rotateY 2deg
  tl.fromTo(
    cardElement,
    {
      opacity: 0,
      x: -24,
      y: 50,
      scale: 0.95,
      rotateY: 2,
    },
    {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      rotateY: 0,
      duration: 0.95,
      ease: 'power3.out',
    },
    0
  );

  if (imgWrapper && imgElement) {
    tl.fromTo(
      imgWrapper,
      { clipPath: 'inset(12% 0% 12% 0% round 1.5rem)' },
      { clipPath: 'inset(0% 0% 0% 0% round 1.5rem)', duration: 0.85, ease: 'power2.out' },
      0.1
    );

    tl.fromTo(
      imgElement,
      { scale: 1.15 },
      { scale: 1, duration: 1.05, ease: 'power2.out' },
      0.1
    );
  }

  // Accent Line drawing effect
  if (accentLine) {
    tl.fromTo(
      accentLine,
      { scaleX: 0, transformOrigin: 'left center' },
      { scaleX: 1, duration: 0.6, ease: 'power2.inOut' },
      0.28
    );
  }

  if (badgeElement) {
    tl.fromTo(
      badgeElement,
      { opacity: 0, scale: 0.75 },
      { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(1.8)' },
      0.22
    );
  }

  if (titleElement) {
    tl.fromTo(titleElement, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.55 }, 0.3);
  }

  if (taglineElement) {
    tl.fromTo(taglineElement, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 }, 0.4);
  }

  if (metaElement) {
    tl.fromTo(metaElement, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.45 }, 0.48);
  }

  return tl;
};

/**
 * Desktop Continuous Parallax Depth
 */
export const applyDesktopCardParallax = (cardElement, { isFeatured = false } = {}) => {
  if (!cardElement) return null;

  const imgElement = cardElement.querySelector('.card-image-img');

  const cardTween = gsap.to(cardElement, {
    yPercent: isFeatured ? -5 : -3,
    ease: 'none',
    scrollTrigger: {
      trigger: cardElement,
      start: 'top bottom',
      end: 'bottom top',
      scrub: 0.8,
    },
  });

  let imgTween = null;
  if (imgElement) {
    imgTween = gsap.to(imgElement, {
      yPercent: isFeatured ? 4 : 2.5,
      ease: 'none',
      scrollTrigger: {
        trigger: cardElement,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.6,
      },
    });
  }

  return {
    kill: () => {
      cardTween?.scrollTrigger?.kill();
      cardTween?.kill();
      imgTween?.scrollTrigger?.kill();
      imgTween?.kill();
    },
  };
};

/**
 * Desktop Batch Grid Setup with 0.12s-0.16s row stagger
 */
export const setupDesktopExperimentBatch = (cardElements, { isLarge = false } = {}) => {
  if (!cardElements || !cardElements.length) return null;

  const batch = ScrollTrigger.batch(cardElements, {
    start: isLarge ? 'top 85%' : 'top 86%',
    once: true,
    onEnter: (elements) => {
      elements.forEach((card, i) => {
        const isFeatured = card.dataset?.variant === 'feature';
        const delay = i * (isLarge ? 0.14 : 0.12);

        if (isFeatured) {
          animateDesktopFeaturedCard(card, { delay });
        } else {
          animateDesktopCard(card, { delay, isLarge });
        }

        applyDesktopCardParallax(card, { isFeatured });
      });
    },
  });

  return {
    kill: () => {
      if (Array.isArray(batch)) batch.forEach((b) => b.kill());
    },
  };
};

