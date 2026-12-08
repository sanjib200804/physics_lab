import { gsap, ScrollTrigger } from './scrollTriggerConfig';
import { animateIndividualCard, animateFeaturedCard, applyCardScrollParallax } from './experimentCardAnimation';

/**
 * Coordinated entrance timeline for the Experiment Library page
 * Sequence:
 * 1. Heading text-mask reveal
 * 2. Description fade-in
 * 3. Search bar slide-in
 * 4. Topic filter pills sequential stagger
 * 5. Sort & action controls
 * 6. Featured card entrance
 * 7. Supporting cards coordinated stagger
 */
export const createLibraryEntranceTimeline = ({
  headingLine,
  eyebrow,
  description,
  searchBar,
  topicPills,
  controls,
  featuredCard,
  supportingCards = [],
}, { prefersReducedMotion = false } = {}) => {
  if (prefersReducedMotion) {
    // Show all elements immediately for reduced motion
    const all = [
      eyebrow,
      headingLine,
      description,
      searchBar,
      topicPills,
      controls,
      featuredCard,
      ...supportingCards,
    ].filter(Boolean);
    gsap.set(all, { opacity: 1, y: 0, x: 0, scale: 1 });
    return null;
  }

  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' },
  });

  // 1. Eyebrow & Chapter Tracker
  if (eyebrow) {
    tl.fromTo(
      eyebrow,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.45 },
      0.05
    );
  }

  // 2. Heading Text-Mask Reveal
  if (headingLine) {
    tl.fromTo(
      headingLine,
      { yPercent: 110, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.75, ease: 'power4.out' },
      0.15
    );
  }

  // 3. Description Fade-in
  if (description) {
    tl.fromTo(
      description,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.55 },
      0.3
    );
  }

  // 4. Search Bar Slide into position
  if (searchBar) {
    tl.fromTo(
      searchBar,
      { opacity: 0, y: 22, scale: 0.98 },
      { opacity: 1, y: 0, scale: 1, duration: 0.65 },
      0.4
    );
  }

  // 5. Controls (Filter & Sort Buttons)
  if (controls && controls.length) {
    tl.fromTo(
      controls,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 },
      0.48
    );
  }

  // 6. Topic Filter Pills Sequential Reveal
  if (topicPills && topicPills.length) {
    tl.fromTo(
      topicPills,
      { opacity: 0, y: 12, scale: 0.94 },
      { opacity: 1, y: 0, scale: 1, duration: 0.45, stagger: 0.04 },
      0.55
    );
  }

  // 7. Featured Experiment Card Entrance
  if (featuredCard) {
    tl.add(() => {
      animateFeaturedCard(featuredCard, { delay: 0, prefersReducedMotion });
      applyCardScrollParallax(featuredCard, { isFeatured: true, prefersReducedMotion });
    }, 0.68);
  }

  // 8. Supporting Experiment Cards Initial Stagger
  if (supportingCards && supportingCards.length) {
    supportingCards.forEach((card, index) => {
      if (!card) return;
      tl.add(() => {
        animateIndividualCard(card, {
          delay: 0,
          prefersReducedMotion,
        });
        applyCardScrollParallax(card, { isFeatured: false, prefersReducedMotion });
      }, 0.76 + index * 0.1);
    });
  }

  return tl;
};

/**
 * ScrollTrigger Batch System for Experiment Card Grids
 * Animates cards as they enter the viewport with coordinated staggering
 */
export const setupExperimentGridBatch = (cardElements, { prefersReducedMotion = false } = {}) => {
  if (!cardElements || !cardElements.length) return null;

  if (prefersReducedMotion) {
    gsap.set(cardElements, { opacity: 1, y: 0, scale: 1, rotateX: 0 });
    return null;
  }

  // Batch entrance triggers when cards enter viewport
  const batch = ScrollTrigger.batch(cardElements, {
    start: 'top 88%',
    once: true, // Run entrance once cleanly per card
    onEnter: (elements) => {
      elements.forEach((card, i) => {
        const isFeatured = card.dataset?.variant === 'feature';
        if (isFeatured) {
          animateFeaturedCard(card, { delay: i * 0.12, prefersReducedMotion });
        } else {
          animateIndividualCard(card, { delay: i * 0.12, prefersReducedMotion });
        }
        applyCardScrollParallax(card, { isFeatured, prefersReducedMotion });
      });
    },
  });

  return {
    kill: () => {
      if (Array.isArray(batch)) {
        batch.forEach((b) => b.kill());
      }
    },
  };
};

