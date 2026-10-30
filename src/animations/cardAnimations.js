import { gsap } from './gsapConfig';

/**
 * Depth-based experiment card entrance stagger
 */
export const animateCardsEntrance = (container, cardSelector = '.experiment-card') => {
  if (!container) return null;

  const cards = container.querySelectorAll(cardSelector);
  if (!cards || !cards.length) return null;

  const ctx = gsap.context(() => {
    gsap.fromTo(
      cards,
      {
        opacity: 0,
        y: 40,
        scale: 0.96,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: container,
          start: 'top 82%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, container);

  return ctx;
};
