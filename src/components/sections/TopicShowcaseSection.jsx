import { useNavigate } from 'react-router-dom';
import { ArrowRight, Compass, Eye, Zap, Magnet, Activity, Atom } from 'lucide-react';
import { TOPICS } from '../../data/experimentsData';

export const TopicShowcaseSection = () => {
  const navigate = useNavigate();

  const iconMap = {
    Compass,
    Eye,
    Zap,
    Magnet,
    Activity,
    Atom,
  };

  return (
    <section className="py-10 lg:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#3569FF] font-scientific-mono">
              02 / DISCIPLINES
            </span>
            <div className="h-px bg-black/10 dark:bg-white/10 w-16" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#15161A] dark:text-white font-sans tracking-tight">
            Explore by Topic
          </h2>
          <p className="text-sm sm:text-base text-[#77766F] dark:text-[#8E93A2] mt-1">
            Dive deeper into each area of physics and explore verified laboratory practicals.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/topics')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#15161A] dark:text-white hover:text-[#3569FF] px-4 py-2 rounded-full bg-white dark:bg-[#141926] border border-black/10 dark:border-white/10 shadow-2xs group cursor-pointer transition-colors"
        >
          <span>View All Topics</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Grid of 6 Core Topic Cards (matching reference sheet) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {TOPICS.slice(0, 6).map((topic) => {
          const Icon = iconMap[topic.icon] || Compass;
          return (
            <div
              key={topic.id}
              onClick={() => navigate(`/topics/${topic.slug}`)}
              className="tactile-card group rounded-3xl overflow-hidden flex flex-col justify-between cursor-pointer"
            >
              {/* Image banner with overlay */}
              <div className="relative h-44 overflow-hidden bg-slate-900">
                <img
                  src={topic.image}
                  alt={topic.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-black/50 backdrop-blur-md border border-white/20 flex items-center justify-center text-white">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                  <h3 className="text-xl font-bold font-sans">{topic.name}</h3>
                </div>
              </div>

              {/* Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-[#77766F] dark:text-[#8E93A2] leading-relaxed mb-4 line-clamp-2">
                    {topic.tagline}
                  </p>
                  
                  <div className="p-2.5 rounded-xl bg-black/5 dark:bg-white/5 font-scientific-mono text-[11px] text-[#15161A] dark:text-[#F3F0E8] truncate mb-4">
                    {topic.formula}
                  </div>
                </div>

                <div className="pt-3 border-t border-black/5 dark:border-white/10 flex items-center justify-between text-xs text-[#77766F] font-scientific-mono">
                  <span>Explore discipline</span>
                  <div className="w-7 h-7 rounded-full bg-[#15161A] dark:bg-white text-white dark:text-[#15161A] flex items-center justify-center group-hover:translate-x-1 transition-transform">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
