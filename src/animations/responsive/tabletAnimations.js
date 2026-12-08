import { setupTabletExperimentBatch } from '../experiments/tabletExperimentAnimations';

export const initTabletSystem = (scope = document) => {
  const cards = Array.from(scope.querySelectorAll('.experiment-card-anim-wrapper'));
  let cardsBatch = null;

  if (cards.length) {
    cardsBatch = setupTabletExperimentBatch(cards);
  }

  return () => {
    cardsBatch?.kill();
  };
};

export { setupTabletExperimentBatch };

