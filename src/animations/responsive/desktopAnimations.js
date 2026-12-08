import { setupDesktopExperimentBatch } from '../experiments/desktopExperimentAnimations';
import { createDesktopHeroTimeline } from '../home/desktopHeroAnimations';

export const initDesktopSystem = (scope = document) => {
  // Find experiment cards in scope
  const cards = Array.from(scope.querySelectorAll('.experiment-card-anim-wrapper'));
  let cardsBatch = null;

  if (cards.length) {
    cardsBatch = setupDesktopExperimentBatch(cards, { isLarge: false });
  }

  return () => {
    cardsBatch?.kill();
  };
};

export { createDesktopHeroTimeline, setupDesktopExperimentBatch };

