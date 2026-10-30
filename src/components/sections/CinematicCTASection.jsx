import { useEffect, useRef } from 'react';
import { ArrowRight, Atom } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { initClosingTransition } from '../../animations/scrollScenes';

export const CinematicCTASection = () => {
  const containerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const ctx = initClosingTransition(containerRef.current);
    return () => ctx?.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="py-12 lg:py-16 relative overflow-hidden bg-gradient-to-b from-transparent to-black/5 dark:to-white/5"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Floating Science Icon */}
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-3xl bg-white dark:bg-[#141926] shadow-sm border border-black/10 dark:border-white/10 mb-6 mx-auto text-[#15161A] dark:text-white">
          <Atom className="w-7 h-7 animate-spin text-[#3569FF]" style={{ animationDuration: '24s' }} />
        </div>

        {/* Editorial Headline */}
        <h2 className="closing-headline text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#15161A] dark:text-white font-sans tracking-tight leading-tight mb-4">
          Your Next Discovery Starts Here.
        </h2>

        {/* Supporting Copy */}
        <p className="text-base sm:text-lg text-[#77766F] dark:text-[#8E93A2] max-w-xl mx-auto leading-relaxed mb-8">
          The laws governing the cosmos are waiting to be explored. Step into the laboratory and experience physics in motion.
        </p>

        {/* Action Button */}
        <div className="closing-cta flex justify-center">
          <button
            type="button"
            onClick={() => navigate('/experiments')}
            className="px-8 py-4 rounded-full bg-[#15161A] hover:bg-black dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-[#15161A] font-semibold text-sm sm:text-base shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center gap-3 group cursor-pointer"
          >
            <span>Browse Complete Experiment Library</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
          </button>
        </div>

        {/* Metadata Ticker */}
        <div className="mt-10 flex items-center justify-center gap-4 text-xs text-[#77766F] font-scientific-mono">
          <span>12 Interactive Practicals</span>
          <span>•</span>
          <span>Zero Configuration Required</span>
          <span>•</span>
          <span>Instant Web Observatory</span>
        </div>

      </div>
    </section>
  );
};
