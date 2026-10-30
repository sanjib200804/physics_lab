import { Compass, BookOpen, Layers, LineChart, Award } from 'lucide-react';

export const HowItWorksSection = () => {
  const steps = [
    {
      num: '1',
      title: 'Choose an Experiment',
      desc: 'Browse topics or search by formula across 6 fundamental branches.',
      icon: Compass,
    },
    {
      num: '2',
      title: 'Understand the Theory',
      desc: 'Study principles, mathematical derivations, and variable notations.',
      icon: BookOpen,
    },
    {
      num: '3',
      title: 'Follow the Procedure',
      desc: 'Follow precise, numbered steps for apparatus setup and parallax removal.',
      icon: Layers,
    },
    {
      num: '4',
      title: 'Analyze the Results',
      desc: 'Input measurements into digital observation tables and compute error margins.',
      icon: LineChart,
    },
    {
      num: '5',
      title: 'Learn and Apply',
      desc: 'Review precautions, sources of error, and related theoretical applications.',
      icon: Award,
    },
  ];

  return (
    <section className="py-10 lg:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB] font-scientific-mono">
          04 / METHODOLOGY
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#121212] dark:text-white font-sans tracking-tight mt-2">
          How It Works
        </h2>
        <p className="text-sm sm:text-base text-[#4A4A48] dark:text-[#B8B6B0] mt-2">
          Your journey from curiosity to experimental mastery through rigorous scientific practice.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <div
              key={idx}
              className="tactile-card p-6 rounded-3xl flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 relative group"
            >
              <div>
                <div className="w-9 h-9 rounded-full bg-[#121212] text-white dark:bg-white dark:text-[#121212] font-bold font-scientific-mono flex items-center justify-center mb-5 text-xs shadow-2xs">
                  {step.num}
                </div>
                <h3 className="text-base font-bold text-[#121212] dark:text-white font-sans mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-[#4A4A48] dark:text-[#B8B6B0] leading-relaxed">
                  {step.desc}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-black/5 dark:border-white/10 flex items-center justify-between text-[#787672]">
                <Icon className="w-4 h-4 text-[#2563EB]" />
                <span className="text-[10px] font-scientific-mono">Step 0{idx + 1}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
