import { useEffect, useRef } from 'react';
import { gsap } from '../animations/gsapConfig';
import { useReducedMotion } from './useReducedMotion';

export const useScrollReveal = (options = {}) => {
  const elementRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const el = elementRef.current;
    if (!el || prefersReducedMotion) return;

    const {
      y = 30,
      opacity = 0,
      scale = 0.98,
      duration = 0.8,
      delay = 0,
      ease = 'power3.out',
      start = 'top 85%',
    } = options;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y, opacity, scale },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration,
          delay,
          ease,
          scrollTrigger: {
            trigger: el,
            start,
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [prefersReducedMotion, options]);

  return elementRef;
};
