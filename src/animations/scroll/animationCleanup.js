import { ScrollTrigger } from './scrollTriggerConfig';

/**
 * Clean up all ScrollTriggers and tweens associated with a specific container or selector
 */
export const cleanupScrollTriggers = (container) => {
  if (!container) return;
  const triggers = ScrollTrigger.getAll();
  triggers.forEach((trigger) => {
    if (trigger.trigger && container.contains(trigger.trigger)) {
      trigger.kill(true);
    }
  });
};

/**
 * Kill all active ScrollTriggers globally
 */
export const killAllScrollTriggers = () => {
  if (typeof window !== 'undefined' && ScrollTrigger) {
    ScrollTrigger.getAll().forEach((t) => t.kill(true));
  }
};

