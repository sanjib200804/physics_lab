import { Compass, Layers, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const AboutPage = () => {
  const navigate = useNavigate();

  return (
    <div className="pt-20 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen">
      
      {/* Editorial Split Hero (matching reference sheet middle left) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
        
        {/* Left Editorial Copy */}
        <div className="lg:col-span-6 space-y-6 text-left">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono">
            <span className="w-5 h-px bg-[#77766F]" />
            <span>ABOUT PHYSICA</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-[#15161A] dark:text-white font-sans tracking-tight leading-[1.08]">
            Making Physics Experiments Accessible for <span className="text-[#3569FF]">Every Student.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#77766F] dark:text-[#8E93A2] leading-relaxed">
            PHYSICA is an interactive scientific observatory engineered to bridge the gap between static textbook equations and the living mechanics of our universe. We combine mathematical derivations, calibrated apparatus simulations, and observational tables into a tactile digital notebook.
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => navigate('/experiments')}
              className="px-7 py-3.5 rounded-full bg-[#15161A] hover:bg-black dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-[#15161A] font-semibold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2.5 cursor-pointer"
            >
              <span>Explore Experiments</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Editorial Visual with Floating Quotes */}
        <div className="lg:col-span-6 relative">
          <div className="relative rounded-3xl overflow-hidden bg-slate-900 shadow-md border border-black/10 dark:border-white/10 h-[380px] sm:h-[420px]">
            <img
              src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80"
              alt="Student conducting physics research"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Floating Quote 1 (Top-Right): Curiosity Leads to Discovery */}
            <div className="absolute top-6 right-6 p-3.5 rounded-2xl bg-white/90 dark:bg-[#141926]/90 backdrop-blur-md shadow-md border border-black/10 dark:border-white/10 max-w-[200px] text-right">
              <span className="text-[10px] font-bold text-[#3569FF] uppercase tracking-wider font-scientific-mono block">
                Philosophy
              </span>
              <p className="text-xs font-serif italic text-[#15161A] dark:text-white mt-0.5">
                "Curiosity Leads to Discovery."
              </p>
            </div>

            {/* Floating Quote 2 (Bottom-Left): From Theory to Real Understanding */}
            <div className="absolute bottom-6 left-6 p-3.5 rounded-2xl bg-white/90 dark:bg-[#141926]/90 backdrop-blur-md shadow-md border border-black/10 dark:border-white/10 max-w-[220px]">
              <span className="text-[10px] font-bold text-[#8055ED] uppercase tracking-wider font-scientific-mono block">
                Empirical Rigor
              </span>
              <p className="text-xs font-serif italic text-[#15161A] dark:text-white mt-0.5">
                "From Theory to Real Understanding"
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Three Pillars Architecture */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <div className="p-8 rounded-3xl tactile-card space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#3569FF]/10 text-[#3569FF] flex items-center justify-center">
            <Compass className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-[#15161A] dark:text-white font-sans">
            Experimental Authenticity
          </h3>
          <p className="text-xs sm:text-sm text-[#77766F] dark:text-[#8E93A2] leading-relaxed">
            Every procedure, least count, observation table, and error calculation adheres strictly to international laboratory syllabi and ISO physical standards.
          </p>
        </div>

        <div className="p-8 rounded-3xl tactile-card space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#8055ED]/10 text-[#8055ED] flex items-center justify-center">
            <Layers className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-[#15161A] dark:text-white font-sans">
            Warm Ivory Canvas
          </h3>
          <p className="text-xs sm:text-sm text-[#77766F] dark:text-[#8E93A2] leading-relaxed">
            The #F3F0E8 warm linen canvas, tactile white cards, and editorial typography deliver maximum reading comfort with a physical engineering notebook feel.
          </p>
        </div>

        <div className="p-8 rounded-3xl tactile-card space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#10B981]/10 text-[#10B981] flex items-center justify-center">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-[#15161A] dark:text-white font-sans">
            Verified Pedagogy
          </h3>
          <p className="text-xs sm:text-sm text-[#77766F] dark:text-[#8E93A2] leading-relaxed">
            Illustrative sample data models demonstrate realistic experimental outcomes without substituting for firsthand student inquiry.
          </p>
        </div>
      </div>

      {/* Content Accuracy & Teacher Review Commitment */}
      <div className="tactile-card p-8 sm:p-10 rounded-3xl mb-12 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-3 max-w-2xl text-left">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#10B981] font-scientific-mono">
            <ShieldCheck className="w-4 h-4" />
            <span>ACCURACY & VERIFICATION STANDARDS</span>
          </div>
          <h3 className="text-2xl font-bold text-[#15161A] dark:text-white font-sans">
            Teacher-Reviewed Experimental Methodology
          </h3>
          <p className="text-xs sm:text-sm text-[#77766F] dark:text-[#8E93A2] leading-relaxed">
            All formulas, unit conversions, derivation steps, and apparatus schematics are verified against university physics curricula. Observation tables reflect realistic least count precision and standard error propagation.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/experiments')}
          className="px-6 py-3 rounded-full bg-[#15161A] dark:bg-white text-white dark:text-[#15161A] text-xs font-semibold shrink-0 cursor-pointer shadow-sm hover:opacity-90"
        >
          View Experiments
        </button>
      </div>

    </div>
  );
};
