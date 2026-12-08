import { gsap } from '../scroll/scrollTriggerConfig';

/**
 * Mobile Homepage Hero Entrance Timeline
 * Fast, lightweight, 2D hardware-accelerated for screens < 768px
 */
export const createMobileHeroTimeline = ({
  eyebrow,
  headlineLines = [],
  subtitle,
  ctaButtons = [],
  pendulumScene,
  topicCards = [],
}) => {
  const tl = gsap.timeline({
    defaults: { ease: 'power2.out' },
  });

  // 1. Eyebrow
  if (eyebrow) {
    tl.fromTo(
      eyebrow,
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.35 },
      0.05
    );
  }

  // 2. Snappy Heading Reveal
  if (headlineLines.length) {
    headlineLines.forEach((line, idx) => {
      if (!line) return;
      tl.fromTo(
        line,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.45 },
        0.1 + idx * 0.08
      );
    });
  }

  // 3. Subtitle
  if (subtitle) {
    tl.fromTo(
      subtitle,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.4 },
      0.22
    );
  }

  // 4. CTA Buttons
  if (ctaButtons.length) {
    tl.fromTo(
      ctaButtons,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.35, stagger: 0.06 },
      0.3
    );
  }

  // 5. Scientific Pendulum Scene
  if (pendulumScene) {
    tl.fromTo(
      pendulumScene,
      { opacity: 0, scale: 0.96 },
      { opacity: 1, scale: 1, duration: 0.6 },
      0.2
    );
  }

  // 6. Mobile Topic Cards (Staggered 0.05s)
  if (topicCards.length) {
    tl.fromTo(
      topicCards,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.4, stagger: 0.05 },
      0.4
    );
  }

  return tl;
};

