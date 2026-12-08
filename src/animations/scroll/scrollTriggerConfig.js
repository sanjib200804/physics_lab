import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger once globally
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Configure GSAP defaults and ScrollTrigger behavior
 */
export const configureScrollTrigger = () => {
  gsap.defaults({
    ease: 'power3.out',
    duration: 0.85,
  });

  ScrollTrigger.config({
    limitCallbacks: true,
    ignoreMobileResize: true,
    autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load,resize',
  });
};

/**
 * Safely refreshes ScrollTrigger calculations
 */
export const refreshScrollTrigger = () => {
  if (typeof window !== 'undefined' && ScrollTrigger) {
    ScrollTrigger.refresh();
  }
};

export { gsap, ScrollTrigger };

