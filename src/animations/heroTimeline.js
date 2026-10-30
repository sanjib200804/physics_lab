import { gsap } from './gsapConfig';

/**
 * Choreographs the 7-stage Hero section entrance
 * @param {Object} elements - references to DOM elements
 * @param {boolean} isReducedMotion - whether reduced motion is requested
 * @returns {gsap.core.Timeline}
 */
export const createHeroTimeline = (elements, isReducedMotion = false) => {
  const {
    atmosphere,
    scientificPaths,
    pendulumScene,
    headlineLines,
    subtitle,
    ctaButtons,
    annotations,
    scrollIndicator,
  } = elements;

  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' },
  });

  if (isReducedMotion) {
    // Immediate clean reveal without motion
    tl.to(
      [
        atmosphere,
        scientificPaths,
        pendulumScene,
        headlineLines,
        subtitle,
        ctaButtons,
        annotations,
        scrollIndicator,
      ],
      {
        opacity: 1,
        duration: 0.3,
        stagger: 0.05,
      }
    );
    return tl;
  }

  // Stage 1: Background atmosphere emerges softly
  if (atmosphere) {
    tl.fromTo(
      atmosphere,
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out' },
      0
    );
  }

  // Stage 2: Scientific paths draw themselves
  if (scientificPaths && scientificPaths.length) {
    tl.fromTo(
      scientificPaths,
      { strokeDashoffset: 600, opacity: 0 },
      {
        strokeDashoffset: 0,
        opacity: 0.75,
        duration: 1.4,
        stagger: 0.12,
        ease: 'power2.inOut',
      },
      0.2
    );
  }

  // Stage 3: Main scientific pendulum / orbital apparatus enters with depth
  if (pendulumScene) {
    tl.fromTo(
      pendulumScene,
      { opacity: 0, scale: 0.88, y: -20 },
      { opacity: 1, scale: 1, y: 0, duration: 1.4, ease: 'expo.out' },
      0.3
    );
  }

  // Stage 4: Headline reveals in carefully timed lines
  if (headlineLines && headlineLines.length) {
    tl.fromTo(
      headlineLines,
      { y: 35, opacity: 0, filter: 'blur(4px)' },
      {
        y: 0,
        opacity: 1,
        filter: 'blur(0px)',
        duration: 0.9,
        stagger: 0.14,
        ease: 'power3.out',
      },
      0.4
    );
  }

  // Stage 5: Supporting text and primary/secondary CTA actions appear
  if (subtitle) {
    tl.fromTo(
      subtitle,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8 },
      0.8
    );
  }

  if (ctaButtons) {
    tl.fromTo(
      ctaButtons,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 },
      0.95
    );
  }

  // Stage 6: Small scientific annotations and telemetry pills activate
  if (annotations && annotations.length) {
    tl.fromTo(
      annotations,
      { scale: 0.9, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.7,
        stagger: 0.12,
        ease: 'back.out(1.4)',
      },
      1.1
    );
  }

  // Stage 7: Subtle scroll indicator fades in gently
  if (scrollIndicator) {
    tl.fromTo(
      scrollIndicator,
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 0.8 },
      1.4
    );
  }

  return tl;
};
