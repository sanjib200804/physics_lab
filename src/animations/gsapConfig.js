import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger once globally
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Configure GSAP defaults and ScrollTrigger behavior
 */
export const initGsapDefaults = () => {
  gsap.defaults({
    ease: 'power3.out',
    duration: 0.8,
  });

  ScrollTrigger.config({
    limitCallbacks: true,
    ignoreMobileResize: true,
  });
};

export { gsap, ScrollTrigger };
