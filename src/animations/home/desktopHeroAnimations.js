import { gsap } from '../scroll/scrollTriggerConfig';

/**
 * Desktop Homepage Hero Entrance Timeline
 * Layered, cinematic reveal for screens >= 1024px
 */
export const createDesktopHeroTimeline = ({
  eyebrow,
  headlineLines = [],
  subtitle,
  ctaButtons = [],
  pendulumScene,
  annotations = [],
  scrollIndicator,
  topicCards = [],
}) => {
  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' },
  });

  // 1. Eyebrow
  if (eyebrow) {
    tl.fromTo(
      eyebrow,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.5 },
      0.1
    );
  }

  // 2. Large Heading Line-by-Line Mask Reveal
  if (headlineLines.length) {
    headlineLines.forEach((line, idx) => {
      if (!line) return;
      tl.fromTo(
        line,
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.85, ease: 'power4.out' },
        0.2 + idx * 0.12
      );
    });
  }

  // 3. Subtitle Paragraph
  if (subtitle) {
    tl.fromTo(
      subtitle,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.6 },
      0.45
    );
  }

  // 4. CTA Buttons
  if (ctaButtons.length) {
    tl.fromTo(
      ctaButtons,
      { opacity: 0, y: 16, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.08 },
      0.55
    );
  }

  // 5. Living Chrome Pendulum & Orbital Simulation Scene
  if (pendulumScene) {
    tl.fromTo(
      pendulumScene,
      { opacity: 0, scale: 0.92, y: 24 },
      { opacity: 1, scale: 1, y: 0, duration: 1.1, ease: 'power3.out' },
      0.3
    );
  }

  // 6. Floating Scientific Annotations
  if (annotations.length) {
    tl.fromTo(
      annotations,
      { opacity: 0, x: 20 },
      { opacity: 1, x: 0, duration: 0.6, stagger: 0.12 },
      0.65
    );
  }

  // 7. Scroll Indicator
  if (scrollIndicator) {
    tl.fromTo(
      scrollIndicator,
      { opacity: 0, y: -8 },
      { opacity: 1, y: 0, duration: 0.5 },
      0.75
    );
  }

  // 8. 6 Topic Squircle Cards Stagger
  if (topicCards.length) {
    tl.fromTo(
      topicCards,
      { opacity: 0, y: 35, scale: 0.94 },
      { opacity: 1, y: 0, scale: 1, duration: 0.65, stagger: 0.07, ease: 'back.out(1.4)' },
      0.7
    );
  }

  return tl;
};

