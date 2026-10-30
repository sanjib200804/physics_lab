import { Eye, Wrench, LineChart, ArrowRight, Atom } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const WhyExperimentsSection = () => {
  const navigate = useNavigate();

  const pillars = [
    {
      index: '01',
      icon: Eye,
      title: 'See the Theory in Action',
      desc: 'Connect abstract formulas and mathematical derivations with verifiable physical phenomena.',
      color: 'text-[#3569FF]',
      bg: 'bg-[#3569FF]/10',
    },
    {
      index: '02',
      icon: Wrench,
      title: 'Build Practical Skills',
      desc: 'Master real laboratory apparatus, instrument calibration, parallax removal, and precision measurement.',
      color: 'text-[#8055ED]',
      bg: 'bg-[#8055ED]/10',
    },
    {
      index: '03',
      icon: LineChart,
      title: 'Understand Results',
      desc: 'Formulate error analysis, plot least-squares regression slopes, and identify experimental uncertainties.',
      color: 'text-[#10B981]',
      bg: 'bg-[#10B981]/10',
    },
  ];

  return (
    <section className="py-10 lg:py-14 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Editorial Copy & CTA (4 cols) */}
          <div className="lg:col-span-4 space-y-5 text-left">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono">
              <span className="w-5 h-px bg-[#77766F]" />
              <span>PEDAGOGICAL RIGOR</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#15161A] dark:text-white font-sans tracking-tight leading-tight">
              Why Learn Through Experiments?
            </h2>

            <p className="text-sm sm:text-base text-[#77766F] dark:text-[#8E93A2] leading-relaxed">
              Experiments turn abstract concepts into real observations, helping you understand, remember, and apply what you learn.
            </p>

            <button
              type="button"
              onClick={() => navigate('/about')}
              className="px-6 py-3 rounded-full bg-[#15161A] hover:bg-black dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-[#15161A] font-semibold text-xs sm:text-sm transition-all flex items-center gap-2 shadow-sm group cursor-pointer"
            >
              <span>Learn More</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Right 3 Feature Cards + Orbital Icon (8 cols) */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5 relative items-stretch">
            {pillars.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="p-6 flex flex-col justify-between tactile-card rounded-3xl group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className={`w-10 h-10 rounded-2xl ${item.bg} ${item.color} flex items-center justify-center`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-bold font-scientific-mono text-[#77766F]">
                        {item.index}
                      </span>
                    </div>
                    
                    <h3 className="text-base font-bold text-[#15161A] dark:text-white font-sans tracking-tight group-hover:text-[#3569FF] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#77766F] dark:text-[#8E93A2] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-black/5 dark:border-white/10 text-[10px] text-[#77766F] font-scientific-mono flex items-center justify-between">
                    <span>Phase 0{index + 1}</span>
                    <Atom className="w-3.5 h-3.5 text-[#3569FF]/50" />
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
