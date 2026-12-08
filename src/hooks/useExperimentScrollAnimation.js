import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, refreshScrollTrigger } from '../animations/scroll/scrollTriggerConfig';
import { setupResponsiveExperimentGrid } from '../animations/responsive/responsiveAnimationManager';
import { createLibraryEntranceTimeline } from '../animations/experimentGridAnimation';
import { useReducedMotion } from './useReducedMotion';

/**
 * Custom hook to orchestrate device-specific experiment card scroll and entrance animations
 * Uses GSAP matchMedia() for responsive breakpoints (mobile, tablet, desktop, largeDesktop)
 */
export const useExperimentScrollAnimation = ({
  containerRef,
  headerRefs = {},
  filterDependencies = [],
  isInitialPageEntrance = true,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const hasInitializedEntrance = useRef(false);

  useEffect(() => {
    const container = containerRef?.current;
    if (!container) return;

    // Use GSAP context for scoped animations and automatic cleanup
    const ctx = gsap.context(() => {
      const allCardWrappers = Array.from(
        container.querySelectorAll('.experiment-card-anim-wrapper')
      );

      if (!allCardWrappers.length) return;

      const featuredCard = allCardWrappers.find(
        (el) => el.getAttribute('data-variant') === 'feature'
      ) || allCardWrappers[0];

      const supportingCards = allCardWrappers.filter((el) => el !== featuredCard);

      // On initial page entrance, run coordinated header & card timeline
      if (isInitialPageEntrance && !hasInitializedEntrance.current) {
        hasInitializedEntrance.current = true;

        createLibraryEntranceTimeline(
          {
            eyebrow: headerRefs.eyebrowRef?.current,
            headingLine: headerRefs.headingRef?.current,
            description: headerRefs.descriptionRef?.current,
            searchBar: headerRefs.searchBarRef?.current,
            topicPills: headerRefs.topicPillsRef?.current
              ? Array.from(headerRefs.topicPillsRef.current.children)
              : [],
            controls: headerRefs.controlsRef?.current
              ? Array.from(headerRefs.controlsRef.current.children)
              : [],
            featuredCard,
            supportingCards,
          },
          { prefersReducedMotion }
        );
      } else {
        // Device-specific batch grid via matchMedia (mobile 28px/0.07s, tablet 44px/0.1s, desktop 70px/0.12s + 3D)
        setupResponsiveExperimentGrid(container);
      }

      requestAnimationFrame(() => {
        refreshScrollTrigger();
      });
    }, container);

    return () => {
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerRef, prefersReducedMotion, ...filterDependencies]);

  return {
    refreshTriggers: () => {
      if (typeof window !== 'undefined' && ScrollTrigger) {
        ScrollTrigger.refresh();
      }
    },
  };
};
