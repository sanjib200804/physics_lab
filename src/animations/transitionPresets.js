/**
 * Standard animation curves and durations for motion components
 */
export const transitions = {
  springGentle: {
    type: 'spring',
    stiffness: 140,
    damping: 18,
    mass: 1,
  },
  springSnappy: {
    type: 'spring',
    stiffness: 300,
    damping: 24,
  },
  editorialEase: [0.16, 1, 0.3, 1],
  durationFast: 0.25,
  durationMedium: 0.45,
  durationSlow: 0.75,
};

export const modalVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 15 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: [0.16, 1, 0.3, 1],
    },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    y: 10,
    transition: {
      duration: 0.2,
      ease: 'easeIn',
    },
  },
};
