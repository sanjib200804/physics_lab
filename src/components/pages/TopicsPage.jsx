import { useNavigate } from 'react-router-dom';
import { ArrowRight, Compass, Eye, Zap, Magnet, Activity, Atom, Flame, Cpu, Layers } from 'lucide-react';
import { TOPICS, EXPERIMENTS_DATA } from '../../data/experimentsData';
import { MagicCard } from '../ui/magic-card';
import { Badge } from '../ui/badge';

const ICON_MAP = {
  Compass,
  Eye,
  Zap,
  Magnet,
  Activity,
  Atom,
  Flame,
  Cpu,
};

export const TopicsPage = () => {
  const navigate = useNavigate();

  return (
    <div className="pt-28 pb-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[calc(100vh-4rem)]">
      {/* Compact SaaS Header */}
      <div className="mb-8">
        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#3569FF] font-scientific-mono block mb-1.5">
          Disciplines
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#15161A] dark:text-white tracking-tight">
          Topics
        </h1>
        <p className="text-sm text-[#77766F] dark:text-[#8E93A2] mt-1">
          Browse physics branches and open their practicals.
        </p>
      </div>

      {/* Topics Grid or Clean Empty State */}
      {TOPICS.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-black/15 dark:border-white/15 p-12 text-center">
          <Layers className="w-8 h-8 text-[#3569FF] mx-auto mb-3 opacity-80" />
          <h2 className="text-base font-bold text-[#15161A] dark:text-white">
            No topics configured yet
          </h2>
          <p className="text-xs sm:text-sm text-[#77766F] dark:text-[#8E93A2] mt-1 max-w-md mx-auto">
            Add your real topics to src/data/experimentsData.js to display them here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TOPICS.map((topic) => {
            const Icon = ICON_MAP[topic.icon] || Compass;
            const expCount = EXPERIMENTS_DATA.filter((e) => e.topic === topic.id).length;

            return (
              <MagicCard
                key={topic.id}
                gradientFrom="#3569FF"
                gradientTo="#8055ED"
                gradientColor="#3569FF"
                gradientOpacity={0.08}
                className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141926] shadow-2xs hover:shadow-md transition-all duration-200 cursor-pointer"
              >
                <div
                  onClick={() => navigate(`/topics/${topic.slug || topic.id}`)}
                  className="p-6 flex flex-col justify-between h-full gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-9 h-9 rounded-xl bg-[#3569FF]/10 text-[#3569FF] flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </div>
                      <Badge
                        variant="outline"
                        className="rounded-full px-2.5 py-0.5 text-[11px] font-scientific-mono text-[#77766F] dark:text-[#8E93A2] border-black/10 dark:border-white/10"
                      >
                        {expCount} {expCount === 1 ? 'Lab' : 'Labs'}
                      </Badge>
                    </div>

                    <div>
                      <h2 className="text-lg font-bold text-[#15161A] dark:text-white tracking-tight">
                        {topic.name}
                      </h2>
                      {topic.tagline && (
                        <p className="text-xs text-[#77766F] dark:text-[#8E93A2] mt-1 line-clamp-2">
                          {topic.tagline}
                        </p>
                      )}
                    </div>

                    {topic.formula && (
                      <div className="px-3 py-2 rounded-xl bg-neutral-50 dark:bg-white/5 border border-black/5 dark:border-white/10 font-scientific-mono text-xs text-[#15161A] dark:text-neutral-200 truncate">
                        {topic.formula}
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-black/5 dark:border-white/10 flex items-center justify-between text-xs font-semibold text-[#15161A] dark:text-white">
                    <span>Open Topic</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#3569FF]" />
                  </div>
                </div>
              </MagicCard>
            );
          })}
        </div>
      )}
    </div>
  );
};
