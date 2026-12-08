import { setupMobileExperimentBatch } from '../experiments/mobileExperimentAnimations';
import { createMobileHeroTimeline } from '../home/mobileHeroAnimations';

export const initMobileSystem = (scope = document) => {
  const cards = Array.from(scope.querySelectorAll('.experiment-card-anim-wrapper'));
  let cardsBatch = null;

  if (cards.length) {
    cardsBatch = setupMobileExperimentBatch(cards);
  }

  return () => {
    cardsBatch?.kill();
  };
};

export { createMobileHeroTimeline, setupMobileExperimentBatch };

