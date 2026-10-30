import { useEffect, useRef } from 'react';
import { ArrowRight, Compass, Eye, Zap, Magnet, Activity, Atom, ArrowDown } from 'lucide-react';
import { PendulumOrbitalCanvas } from './PendulumOrbitalCanvas';
import { createHeroTimeline } from '../../animations/heroTimeline';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const HeroSection = ({
  onExploreExperiments,
  onDiscoverPhysics,
  onSelectTopic,
}) => {
  const containerRef = useRef(null);
  const headlineLine1Ref = useRef(null);
  const headlineLine2Ref = useRef(null);
  const subtitleRef = useRef(null);
  const ctaButtonsRef = useRef(null);
  const scrollIndicatorRef = useRef(null);
  const pendulumSceneRef = useRef(null);

  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const elements = {
      atmosphere: null,
      scientificPaths: [],
      pendulumScene: pendulumSceneRef.current,
      headlineLines: [headlineLine1Ref.current, headlineLine2Ref.current].filter(Boolean),
      subtitle: subtitleRef.current,
      ctaButtons: ctaButtonsRef.current?.children ? Array.from(ctaButtonsRef.current.children) : [],
      annotations: [],
      scrollIndicator: scrollIndicatorRef.current,
    };

    const tl = createHeroTimeline(elements, prefersReducedMotion);

    return () => {
      tl.kill();
    };
  }, [prefersReducedMotion]);

  const categories = [
    { id: 'mechanics', name: 'Mechanics', icon: Compass },
    { id: 'optics', name: 'Optics', icon: Eye },
    { id: 'electricity', name: 'Electricity', icon: Zap },
    { id: 'magnetism', name: 'Magnetism', icon: Magnet },
    { id: 'waves', name: 'Waves', icon: Activity },
    { id: 'modern-physics', name: 'Modern Physics', icon: Atom },
  ];

  const handleScrollDown = () => {
    const el = document.getElementById('featured-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={containerRef}
      className="relative pt-24 pb-6 lg:pt-28 lg:pb-8 flex flex-col overflow-hidden bg-scientific-grid"
    >
      {/* Main Editorial Hero Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Editorial Text Column (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left z-10">
            
            {/* Small Editorial Eyebrow (matching reference: EXPLORE • LEARN • DISCOVER) */}
            <div className="flex items-center gap-2 mb-3.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#77766F] dark:text-[#8E93A2] font-scientific-mono">
              <span>EXPLORE</span>
              <span>•</span>
              <span>LEARN</span>
              <span>•</span>
              <span>DISCOVER</span>
            </div>

            {/* Editorial Headline with Blue and Violet Accents */}
            <div className="space-y-1 mb-4">
              <h1
                ref={headlineLine1Ref}
                className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#15161A] dark:text-white leading-[1.04]"
              >
                Physics Is Not Just
              </h1>
              <h1
                ref={headlineLine2Ref}
                className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#15161A] dark:text-white leading-[1.04]"
              >
                a Subject. It's <span className="text-[#3569FF]">How</span> <span className="text-[#8055ED]">the World Works.</span>
              </h1>
            </div>

            {/* Supporting Paragraph */}
            <p
              ref={subtitleRef}
              className="text-base sm:text-lg text-[#77766F] dark:text-[#8E93A2] max-w-xl font-normal leading-relaxed mb-6"
            >
              Explore practical experiments, understand scientific principles, and turn classroom theory into real discoveries.
            </p>

            {/* Action Buttons: Primary (black pill) & Secondary (ivory pill with fine border) */}
            <div
              ref={ctaButtonsRef}
              className="flex flex-wrap items-center gap-4 mb-4"
            >
              <button
                type="button"
                onClick={onExploreExperiments}
                className="px-7 py-3.5 rounded-full bg-[#15161A] hover:bg-black dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-[#15161A] font-semibold text-xs sm:text-sm shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center gap-2.5 group cursor-pointer"
              >
                <span>Explore Experiments</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={onDiscoverPhysics}
                className="px-6 py-3.5 rounded-full bg-white dark:bg-[#141926] hover:bg-neutral-50 dark:hover:bg-[#1D2436] text-[#15161A] dark:text-white font-semibold text-xs sm:text-sm border border-black/10 dark:border-white/10 hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-2 cursor-pointer shadow-2xs"
              >
                <span>Discover Physics</span>
              </button>
            </div>

            {/* Scroll Indicator */}
            <div
              ref={scrollIndicatorRef}
              className="pt-1"
            >
              <button
                type="button"
                onClick={handleScrollDown}
                className="inline-flex items-center gap-2 text-xs text-[#77766F] dark:text-[#8E93A2] hover:text-[#15161A] dark:hover:text-white transition-colors cursor-pointer font-scientific-mono"
              >
                <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
                <span>Scroll to explore</span>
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

      {/* Topic Strip (6 distinct squircle cards matching reference image) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-6 lg:mt-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {categories.map((cat) => {
            const IconComponent = cat.icon;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectTopic(cat.id)}
                className="bg-white dark:bg-[#141926] p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-black/10 dark:border-white/10 shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col items-center justify-center gap-2 group cursor-pointer text-center"
              >
                <div className="w-10 h-10 rounded-2xl bg-[#3569FF]/10 flex items-center justify-center text-[#3569FF] group-hover:scale-110 transition-transform">
                  <IconComponent className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <span className="text-xs sm:text-sm font-bold text-[#15161A] dark:text-white group-hover:text-[#3569FF] transition-colors">
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

    </section>
  );
};
