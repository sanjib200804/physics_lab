import { gsap } from './gsapConfig';

/**
 * Creates Chapter Transition animation (Section A)
 */
export const initChapterTransition = (container) => {
  if (!container) return null;

  const ctx = gsap.context(() => {
    const chapterNum = container.querySelector('.chapter-number');
    const dividerLine = container.querySelector('.chapter-line');
    const title = container.querySelector('.chapter-title');
    const subtitle = container.querySelector('.chapter-subtitle');
    const visual = container.querySelector('.chapter-visual');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top 80%',
        end: 'top 40%',
        toggleActions: 'play none none reverse',
      },
    });

    if (chapterNum) {
      tl.fromTo(chapterNum, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.6 });
    }
    if (dividerLine) {
      tl.fromTo(dividerLine, { scaleX: 0, transformOrigin: 'left' }, { scaleX: 1, duration: 0.8, ease: 'power2.inOut' }, '-=0.4');
    }
    if (title) {
      tl.fromTo(title, { y: 30, opacity: 0, clipPath: 'polygon(0 0, 100% 0, 100% 0%, 0 0%)' }, { y: 0, opacity: 1, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', duration: 0.8, ease: 'power3.out' }, '-=0.5');
    }
    if (subtitle) {
      tl.fromTo(subtitle, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.4');
    }
    if (visual) {
      tl.fromTo(visual, { opacity: 0, scale: 0.94, y: 25 }, { opacity: 1, scale: 1, y: 0, duration: 0.9, ease: 'power2.out' }, '-=0.5');
    }
  }, container);

  return ctx;
};

/**
 * Creates Horizontal Scientific Topics Pinning Timeline (Section B)
 * Only pins on desktop screens (width >= 1024px)
 */
export const initHorizontalTopicsScroll = (wrapperRef, trackRef) => {
  if (!wrapperRef || !trackRef) return null;

  // Check viewport width
  if (window.innerWidth < 1024) {
    return null; // Natural vertical flow on mobile as required by prompt
  }

  const ctx = gsap.context(() => {
    const totalWidth = trackRef.scrollWidth - window.innerWidth + 120;

    gsap.to(trackRef, {
      x: -totalWidth,
      ease: 'none',
      scrollTrigger: {
        trigger: wrapperRef,
        pin: true,
        scrub: 1.1,
        start: 'top top',
        end: () => `+=${totalWidth}`,
        invalidateOnRefresh: true,
      },
    });
  }, wrapperRef);

  return ctx;
};

/**
 * Creates Cinematic Closing Transition (Section E)
 */
export const initClosingTransition = (container) => {
  if (!container) return null;

  const ctx = gsap.context(() => {
    const glow = container.querySelector('.closing-glow');
    const headline = container.querySelector('.closing-headline');
    const cta = container.querySelector('.closing-cta');
    const particles = container.querySelectorAll('.closing-particle');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top 75%',
        end: 'bottom bottom',
        toggleActions: 'play none none reverse',
      },
    });

    if (glow) {
      tl.fromTo(glow, { opacity: 0, scale: 0.8 }, { opacity: 0.8, scale: 1.1, duration: 1.4, ease: 'power2.out' }, 0);
    }
    if (headline) {
      tl.fromTo(headline, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, 0.2);
    }
    if (cta) {
      tl.fromTo(cta, { opacity: 0, scale: 0.92, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.7, ease: 'back.out(1.2)' }, 0.5);
    }
    if (particles && particles.length) {
      tl.fromTo(particles, { opacity: 0, scale: 0 }, { opacity: 0.7, scale: 1, duration: 1, stagger: 0.08 }, 0.3);
    }
  }, container);

  return ctx;
};
