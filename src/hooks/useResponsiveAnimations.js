import { useEffect, useState, useRef } from 'react';
import { createResponsiveMatchMedia, BREAKPOINTS } from '../animations/responsive/responsiveAnimationManager';
import { refreshScrollTrigger } from '../animations/scroll/scrollTriggerConfig';

/**
 * React hook for responsive GSAP animations using matchMedia
 * Manages device-specific animation contexts and clean teardown on breakpoint changes
 */
export const useResponsiveAnimations = ({
  containerRef,
  onMobile,
  onTablet,
  onDesktop,
  onLargeDesktop,
  onReducedMotion,
  dependencies = [],
}) => {
  const mmRef = useRef(null);
  const [deviceTier, setDeviceTier] = useState('desktop');

  useEffect(() => {
    const container = containerRef?.current;
    if (!container) return;

    // Create matchMedia instance scoped to container
    const mm = createResponsiveMatchMedia(container);
    mmRef.current = mm;

    // 1. Mobile query
    mm.add(BREAKPOINTS.mobile, (context) => {
      setDeviceTier('mobile');
      if (onMobile) return onMobile(context, container);
    });

    // 2. Tablet query
    mm.add(BREAKPOINTS.tablet, (context) => {
      setDeviceTier('tablet');
      if (onTablet) return onTablet(context, container);
    });

    // 3. Desktop query
    mm.add(BREAKPOINTS.desktop, (context) => {
      setDeviceTier('desktop');
      if (onDesktop) return onDesktop(context, container);
    });

    // 4. Large Desktop query
    mm.add(BREAKPOINTS.largeDesktop, (context) => {
      setDeviceTier('largeDesktop');
      if (onLargeDesktop) {
        return onLargeDesktop(context, container);
      } else if (onDesktop) {
        return onDesktop(context, container);
      }
    });

    // 5. Reduced Motion query
    mm.add(BREAKPOINTS.reducedMotion, (context) => {
      if (onReducedMotion) return onReducedMotion(context, container);
    });

    requestAnimationFrame(() => {
      refreshScrollTrigger();
    });

    return () => {
      mm.revert(); // Automatically reverts all animations and ScrollTriggers for all breakpoints
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerRef, ...dependencies]);

  return {
    deviceTier,
    isMobile: deviceTier === 'mobile',
    isTablet: deviceTier === 'tablet',
    isDesktop: deviceTier === 'desktop' || deviceTier === 'largeDesktop',
  };
};

