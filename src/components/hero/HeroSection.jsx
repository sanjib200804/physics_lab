import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import Galaxy from '../Galaxy';
import TextType from '../TextType';
import { Button } from '../ui/button';
import { PendulumOrbitalCanvas } from './PendulumOrbitalCanvas';
import { setupResponsiveHero } from '../../animations/responsive/responsiveAnimationManager';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const HeroSection = ({
  onExploreExperiments,
}) => {
  const containerRef = useRef(null);
  const eyebrowRef = useRef(null);
  const headlineLine1Ref = useRef(null);
  const headlineLine2Ref = useRef(null);
  const subtitleRef = useRef(null);
  const ctaButtonsRef = useRef(null);
  const scrollIndicatorRef = useRef(null);
  const pendulumSceneRef = useRef(null);

  const prefersReducedMotion = useReducedMotion();
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
  );

  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => setIsDark(root.classList.contains('dark'));
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const elements = {
      eyebrow: eyebrowRef.current,
      headlineLines: [headlineLine1Ref.current, headlineLine2Ref.current].filter(Boolean),
      subtitle: subtitleRef.current,
      ctaButtons: ctaButtonsRef.current?.children ? Array.from(ctaButtonsRef.current.children) : [],
      pendulumScene: pendulumSceneRef.current,
      scrollIndicator: scrollIndicatorRef.current,
      topicCards: [],
    };

    const mm = setupResponsiveHero(elements, container);

    return () => {
      mm?.revert();
    };
  }, [prefersReducedMotion]);

  const handleScrollToExperiments = () => {
    const el = document.getElementById('experiments-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else if (onExploreExperiments) {
      onExploreExperiments();
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative pt-24 pb-8 sm:pt-28 sm:pb-12 lg:pt-32 lg:pb-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-center overflow-hidden bg-white dark:bg-[#0D111A]"
    >
      {/* Interactive WebGL Galaxy Background */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <Galaxy
          transparent
          lightMode={!isDark}
          starColors={isDark ? ['#4D7DFF', '#9B75FF', '#F3F0E8'] : ['#3569FF', '#8055ED', '#15161A']}
          density={0.9}
          starSpeed={0.45}
          speed={0.85}
          glowIntensity={isDark ? 0.35 : 0.25}
          twinkleIntensity={0.35}
          rotationSpeed={0.08}
          repulsionStrength={1.6}
          opacity={isDark ? 0.75 : 0.45}
          disableAnimation={prefersReducedMotion}
        />
      </div>

      {/* Main Editorial Hero Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Editorial Text Column (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left z-10">
            
            {/* Small Editorial Eyebrow (matching reference: EXPLORE • LEARN • DISCOVER) */}
            <div ref={eyebrowRef} className="flex items-center gap-2 mb-3.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#77766F] dark:text-[#8E93A2] font-scientific-mono">
              <span>EXPLORE</span>
              <span>•</span>
              <span>LEARN</span>
              <span>•</span>
              <span>DISCOVER</span>
            </div>

            {/* Editorial Headline with Looping TextType Animation */}
            <div className="space-y-1.5 mb-4">
              <h1
                ref={headlineLine1Ref}
                className="text-[clamp(1.75rem,6.5vw,3.75rem)] font-extrabold tracking-tight text-[#15161A] dark:text-white leading-[1.06]"
              >
                Real Physics Labs.
              </h1>
              <h1
                ref={headlineLine2Ref}
                className="text-[clamp(1.5rem,5.8vw,3.35rem)] font-extrabold tracking-tight leading-[1.1] whitespace-nowrap min-h-[1.15em]"
              >
                <TextType
                  text={[
                    'Record Live Readings.',
                    'Plot Instant Graphs.',
                    'Calculate Real Results.',
                  ]}
                  as="span"
                  typingSpeed={55}
                  deletingSpeed={30}
                  pauseDuration={1800}
                  loop={true}
                  showCursor={true}
                  cursorStyle="bar"
                  cursorColor="#3569FF"
                  textColors={['#3569FF', '#8055ED', '#3569FF']}
                  typeEffect="fade"
                />
              </h1>
            </div>

            {/* Supporting Paragraph */}
            <p
              ref={subtitleRef}
              className="text-base sm:text-lg text-[#77766F] dark:text-[#8E93A2] max-w-xl font-normal leading-relaxed mb-6"
            >
              Explore practical experiments, understand scientific principles, and turn classroom theory into real discoveries.
            </p>

            {/* Primary Action Button */}
            <div
              ref={ctaButtonsRef}
              className="flex flex-wrap items-center gap-3 mb-5"
            >
              <Button
                type="button"
                onClick={handleScrollToExperiments}
                className="h-11 px-6 rounded-full bg-[#15161A] hover:bg-black dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-[#15161A] font-semibold text-xs sm:text-sm shadow-sm transition-all duration-200 flex items-center gap-2 group cursor-pointer"
              >
                <span>Explore Experiments</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            {/* Scroll Indicator */}
            <div
              ref={scrollIndicatorRef}
              className="pt-1"
            >
              <button
                type="button"
                onClick={handleScrollToExperiments}
                className="inline-flex items-center gap-2 text-xs text-[#77766F] dark:text-[#8E93A2] hover:text-[#15161A] dark:hover:text-white transition-colors cursor-pointer font-scientific-mono"
              >
                <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
                <span>Scroll to experiments</span>
              </button>
            </div>

          </div>

          {/* Right Visual Column (5 cols): Living Chrome Bob & Orbital Simulation */}
          <div
            ref={pendulumSceneRef}
            className="lg:col-span-5 relative flex flex-col items-center justify-center"
          >
            <div className="w-full relative">
              <PendulumOrbitalCanvas />
            </div>
          </div>

        </div>
      </div>

    </section>
  );
};
