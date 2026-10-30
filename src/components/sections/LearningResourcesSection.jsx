import { FileText, BookOpen, Layers, BookmarkCheck, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const LearningResourcesSection = () => {
  const navigate = useNavigate();

  const resources = [
    {
      id: 'formula-sheets',
      title: 'Formula Sheets',
      desc: 'Key formulas, SI dimensions, and universal physical constants.',
      icon: FileText,
      tag: 'Reference',
    },
    {
      id: 'practical-guide',
      title: 'Practical Lab Guide',
      desc: 'Step-by-step format for recording observation data and calculations.',
      icon: BookOpen,
      tag: 'Practicum',
    },
    {
      id: 'glossary',
      title: 'Scientific Glossary',
      desc: 'Precise definitions of physical terms from Parallax to Snell\'s Law.',
      icon: Layers,
      tag: 'Vocabulary',
    },
    {
      id: 'units-measurement',
      title: 'Units & Measurement',
      desc: 'SI base dimensions, vernier least count derivations, and significant figures.',
      icon: BookmarkCheck,
      tag: 'Standards',
    },
  ];

  return (
    <section className="py-10 lg:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono mb-2">
            <span className="w-5 h-px bg-[#77766F]" />
            <span>05 / ACADEMIC COMPANION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#15161A] dark:text-white font-sans tracking-tight">
            Learning Resources
          </h2>
          <p className="text-sm sm:text-base text-[#77766F] dark:text-[#8E93A2] mt-1">
            Essential tools for laboratory records, examinations, and theoretical mastery.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/resources')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#15161A] dark:text-white hover:text-[#3569FF] px-4 py-2 rounded-full bg-white dark:bg-[#141926] border border-black/10 dark:border-white/10 shadow-2xs group cursor-pointer transition-colors"
        >
          <span>View All Resources</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {resources.map((res) => {
          const Icon = res.icon;
          return (
            <div
              key={res.id}
              onClick={() => navigate('/resources')}
              className="p-6 cursor-pointer tactile-card rounded-3xl flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-2xl bg-black/5 dark:bg-white/5 text-[#3569FF] flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] uppercase font-scientific-mono px-2.5 py-0.5 rounded-full bg-black/5 dark:bg-white/5 text-[#77766F]">
                    {res.tag}
                  </span>
                </div>

                <h3 className="text-base font-bold text-[#15161A] dark:text-white font-sans mb-2 group-hover:text-[#3569FF] transition-colors">
                  {res.title}
                </h3>
                <p className="text-xs text-[#77766F] dark:text-[#8E93A2] leading-relaxed">
                  {res.desc}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-black/5 dark:border-white/10 flex items-center justify-between text-xs font-semibold text-[#3569FF]">
                <span>Open Reference</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
