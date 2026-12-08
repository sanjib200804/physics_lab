/**
 * Centralized responsive animation configuration for PHYSICA
 * Defines calibrated timings, offsets, and feature flags per device viewport
 */

export const BREAKPOINTS = {
  mobile: '(max-width: 767px)',
  tablet: '(min-width: 768px) and (max-width: 1023px)',
  desktop: '(min-width: 1024px) and (max-width: 1439px)',
  largeDesktop: '(min-width: 1440px)',
  reducedMotion: '(prefers-reduced-motion: reduce)',
};

export const animationConfig = {
  mobile: {
    name: 'mobile',
    cardDuration: 0.5,
    cardStagger: 0.07,
    cardOffset: 28,
    cardScale: 0.98,
    cardRotateX: 0,
    enableParallax: false,
    enableMouseTracking: false,
    enablePinning: false,
    enable3D: false,
    imageScaleStart: 1.05,
    heroTimelineDelay: 0.05,
    batchTriggerStart: 'top 90%',
  },

  tablet: {
    name: 'tablet',
    cardDuration: 0.65,
    cardStagger: 0.1,
    cardOffset: 44,
    cardScale: 0.96,
    cardRotateX: 1.5,
    enableParallax: true,
    enableMouseTracking: false,
    enablePinning: false,
    enable3D: false,
    imageScaleStart: 1.08,
    heroTimelineDelay: 0.1,
    batchTriggerStart: 'top 88%',
  },

  desktop: {
    name: 'desktop',
    cardDuration: 0.85,
    cardStagger: 0.12,
    cardOffset: 70,
    cardScale: 0.94,
    cardRotateX: 3,
    enableParallax: true,
    enableMouseTracking: true,
    enablePinning: true,
    enable3D: true,
    imageScaleStart: 1.12,
    heroTimelineDelay: 0.15,
    batchTriggerStart: 'top 86%',
  },

  largeDesktop: {
    name: 'largeDesktop',
    cardDuration: 0.9,
    cardStagger: 0.14,
    cardOffset: 80,
    cardScale: 0.92,
    cardRotateX: 4,
    enableParallax: true,
    enableMouseTracking: true,
    enablePinning: true,
    enable3D: true,
    imageScaleStart: 1.15,
    heroTimelineDelay: 0.2,
    batchTriggerStart: 'top 85%',
  },
};

