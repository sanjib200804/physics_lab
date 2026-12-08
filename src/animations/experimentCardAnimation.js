import { gsap } from './scrollTriggerConfig';

/**
 * Animate an individual standard experiment card on scroll reveal
 * Follows exact specifications:
 * - Initial: opacity 0, y 65px, scale 0.94, rotateX 3deg
 * - Final: opacity 1, y 0, scale 1, rotateX 0deg
 * - Scientific image reveal with scale 1.12 to 1 and clipping mask
 * - Staggered text & metadata appearance
 */
export const animateIndividualCard = (cardElement, { delay = 0, prefersReducedMotion = false } = {}) => {
  if (!cardElement) return null;

  if (prefersReducedMotion) {
    gsap.set(cardElement, { opacity: 1, y: 0, scale: 1, rotateX: 0 });
    return null;
  }

  // Set card container perspective
  gsap.set(cardElement, {
    transformPerspective: 1200,
    transformOrigin: '50% 100%',
  });

  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' },
    delay,
  });

  // Target inner elements
  const imgWrapper = cardElement.querySelector('.card-image-wrapper');
  const imgElement = cardElement.querySelector('.card-image-img');
  const badgeElement = cardElement.querySelector('.card-badge');
  const titleElement = cardElement.querySelector('.card-title');
  const taglineElement = cardElement.querySelector('.card-tagline');
  const metaElement = cardElement.querySelector('.card-meta');

  // 1. Card Container Entrance
  tl.fromTo(
    cardElement,
    {
      opacity: 0,
      y: 65,
      scale: 0.94,
      rotateX: 3,
    },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
      duration: 0.85,
    },
    0
  );

  // 2. Scientific Image Reveal (Mask & Scale Settling: 1.12 -> 1)
  if (imgWrapper && imgElement) {
    tl.fromTo(
      imgWrapper,
      {
        clipPath: 'inset(10% 0% 10% 0% round 1.5rem)',
      },
      {
        clipPath: 'inset(0% 0% 0% 0% round 1.5rem)',
        duration: 0.75,
        ease: 'power2.out',
      },
      0.08
    );

    tl.fromTo(
      imgElement,
      {
        scale: 1.12,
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

  // 3. Topic Badge Pop
  if (badgeElement) {
    tl.fromTo(
      badgeElement,
      {
        opacity: 0,
        scale: 0.82,
        y: -6,
      },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.45,
        ease: 'back.out(1.6)',
      },
      0.25
    );
  }

  // 4. Staggered Text Reveal (Title & Tagline)
  if (titleElement) {
    tl.fromTo(
      titleElement,
      {
        opacity: 0,
        y: 12,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
      },
      0.3
    );
  }

  if (taglineElement) {
    tl.fromTo(
      taglineElement,
      {
        opacity: 0,
        y: 10,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
      },
      0.38
    );
  }

  // 5. Metadata and Action Footer
  if (metaElement) {
    tl.fromTo(
      metaElement,
      {
        opacity: 0,
        y: 8,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.4,
      },
      0.46
    );
  }

  return tl;
};

/**
 * Animate the prominent featured experiment card with distinctive choreography
 */
export const animateFeaturedCard = (cardElement, { delay = 0, prefersReducedMotion = false } = {}) => {
  if (!cardElement) return null;

  if (prefersReducedMotion) {
    gsap.set(cardElement, { opacity: 1, y: 0, x: 0, scale: 1 });
    return null;
  }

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

  // Featured card moves smoothly into place from slight horizontal & vertical offset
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

  // Large image reveal with clipping mask expansion
  if (imgWrapper && imgElement) {
    tl.fromTo(
      imgWrapper,
      {
        clipPath: 'inset(12% 0% 12% 0% round 1.5rem)',
      },
      {
        clipPath: 'inset(0% 0% 0% 0% round 1.5rem)',
        duration: 0.85,
        ease: 'power2.out',
      },
      0.1
    );

    tl.fromTo(
      imgElement,
      {
        scale: 1.15,
      },
      {
        scale: 1,
        duration: 1.05,
        ease: 'power2.out',
      },
      0.1
    );
  }

  // Accent Line Drawing Animation
  if (accentLine) {
    tl.fromTo(
      accentLine,
      {
        scaleX: 0,
        transformOrigin: 'left center',
      },
      {
        scaleX: 1,
        duration: 0.6,
        ease: 'power2.inOut',
      },
      0.3
    );
  }

  // Featured topic badge
  if (badgeElement) {
    tl.fromTo(
      badgeElement,
      {
        opacity: 0,
        scale: 0.75,
      },
      {
        opacity: 1,
        scale: 1,
        duration: 0.45,
        ease: 'back.out(1.8)',
      },
      0.25
    );
  }

  // Layered text entrance
  if (titleElement) {
    tl.fromTo(
      titleElement,
      {
        opacity: 0,
        y: 16,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.55,
      },
      0.32
    );
  }

  if (taglineElement) {
    tl.fromTo(
      taglineElement,
      {
        opacity: 0,
        y: 12,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
      },
      0.42
    );
  }

  if (metaElement) {
    tl.fromTo(
      metaElement,
      {
        opacity: 0,
        y: 10,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
      },
      0.5
    );
  }

  return tl;
};

/**
 * Apply subtle continuous scroll parallax depth to a card
 * Restrained movement: moves slightly slower than normal scroll
 */
export const applyCardScrollParallax = (cardElement, { isFeatured = false, prefersReducedMotion = false } = {}) => {
  if (!cardElement || prefersReducedMotion) return null;

  // Don't apply heavy parallax on mobile / touch devices
  if (typeof window !== 'undefined' && window.innerWidth < 768) {
    return null;
  }

  const imgElement = cardElement.querySelector('.card-image-img');

  const parallaxTween = gsap.to(cardElement, {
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
      parallaxTween?.scrollTrigger?.kill();
      parallaxTween?.kill();
      imgTween?.scrollTrigger?.kill();
      imgTween?.kill();
    },
  };
};

