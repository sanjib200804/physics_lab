import { useNavigate } from 'react-router-dom';
import { ArrowRight, Compass, Eye, Zap, Magnet, Activity, Atom, Flame, Cpu } from 'lucide-react';
import { TOPICS, EXPERIMENTS_DATA } from '../../data/experimentsData';

export const TopicsPage = () => {
  const navigate = useNavigate();

  const iconMap = {
    Compass,
    Eye,
    Zap,
    Magnet,
    Activity,
    Atom,
    Flame,
    Cpu,
  };

  return (
    <div className="pt-20 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen">
      
      {/* Editorial Header (matching reference sheet: Explore by Topic) */}
      <div className="mb-8 text-left">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono mb-2">
          <span className="w-5 h-px bg-[#77766F]" />
          <span>BRANCHES OF NATURAL SCIENCE</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#15161A] dark:text-white font-sans tracking-tight">
          Explore by Topic
        </h1>
        <p className="text-sm sm:text-base text-[#77766F] dark:text-[#8E93A2] mt-1.5 max-w-2xl">
          Dive deeper into each area of physics and explore verified laboratory practicals.
        </p>
      </div>

      {/* Grid of Visually Distinct Topic Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {TOPICS.map((topic) => {
          const Icon = iconMap[topic.icon] || Compass;
          const topicExps = EXPERIMENTS_DATA.filter((e) => e.topic === topic.id);
          const expCount = topicExps.length;

          return (
            <div
              key={topic.id}
              onClick={() => navigate(`/topics/${topic.slug}`)}
              className="tactile-card group rounded-3xl overflow-hidden flex flex-col justify-between cursor-pointer"
            >
              {/* Cover Image with gradient overlay */}
              <div className="relative h-48 overflow-hidden bg-slate-900">
                <img
                  src={topic.image}
                  alt={topic.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                <div className="absolute top-4 left-4 flex items-center justify-between right-4">
                  <div className="w-9 h-9 rounded-xl bg-black/50 backdrop-blur-md border border-white/20 flex items-center justify-center text-white">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-bold font-scientific-mono uppercase px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-white">
                    {expCount} {expCount === 1 ? 'Practical' : 'Practicals'}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-xl font-bold font-sans">{topic.name}</h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-[#77766F] dark:text-[#8E93A2] leading-relaxed mb-4 line-clamp-2">
                    {topic.tagline}
                  </p>

                  <div className="p-3 rounded-2xl bg-black/5 dark:bg-white/5 font-scientific-mono text-xs text-[#15161A] dark:text-[#F3F0E8] truncate mb-4">
                    {topic.formula}
                  </div>

                  {/* Key Concepts Preview */}
                  <div className="space-y-1.5 mb-6">
                    <span className="text-[10px] uppercase font-bold text-[#77766F] font-scientific-mono block">
                      Key Concepts:
                    </span>
                    {topic.keyConcepts.slice(0, 3).map((concept, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-[#15161A] dark:text-[#F3F0E8]">
                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: topic.accentColor }} />
                        <span className="truncate">{concept}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-black/5 dark:border-white/10 flex items-center justify-between text-xs font-semibold text-[#15161A] dark:text-white">
                  <span>Explore Topic</span>
                  <div className="w-7 h-7 rounded-full bg-[#15161A] dark:bg-white text-white dark:text-[#15161A] flex items-center justify-center group-hover:translate-x-1 transition-transform">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
