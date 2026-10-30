import { useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Compass, Eye, Zap, Magnet, Activity, Atom, Flame, Cpu, CheckCircle2 } from 'lucide-react';
import { TOPICS, EXPERIMENTS_DATA } from '../../data/experimentsData';
import { ExperimentCard } from '../library/ExperimentCard';

export const TopicDetailPage = ({
  bookmarks = [],
  onToggleBookmark,
  onQuickView,
}) => {
  const { slug } = useParams();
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

  const topic = useMemo(() => {
    return (
      TOPICS.find((t) => t.slug === slug || t.id === slug) ||
      TOPICS[0]
    );
  }, [slug]);

  const Icon = iconMap[topic.icon] || Compass;

  const topicExperiments = useMemo(() => {
    return EXPERIMENTS_DATA.filter((e) => e.topic === topic.id);
  }, [topic]);

  return (
    <div className="pt-20 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen">
      
      {/* Breadcrumb Navigation */}
      <div className="flex items-center gap-2 text-xs text-[#77766F] font-scientific-mono mb-6">
        <Link
          to="/topics"
          className="hover:text-[#3569FF] transition-colors flex items-center gap-1 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Topics</span>
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-[#77766F]/50" />
        <span className="text-[#15161A] dark:text-white font-medium">{topic.name}</span>
      </div>

      {/* Topic Header Hero Banner */}
      <div className="tactile-card rounded-3xl p-8 sm:p-12 mb-12 relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/5 dark:bg-white/5 text-xs font-bold font-scientific-mono text-[#3569FF]">
              <Icon className="w-4 h-4" />
              <span>{topic.name.toUpperCase()} DISCIPLINE</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#15161A] dark:text-white font-sans tracking-tight">
              {topic.headline}
            </h1>

            <p className="text-sm sm:text-base text-[#77766F] dark:text-[#8E93A2] leading-relaxed max-w-2xl">
              {topic.tagline}
            </p>

            <div className="p-3.5 rounded-2xl bg-black/5 dark:bg-white/5 font-scientific-mono text-xs sm:text-sm text-[#15161A] dark:text-[#F3F0E8] inline-block">
              {topic.formula}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono block">
              Core Principles
            </span>
            {topic.keyConcepts.map((concept, i) => (
              <div key={i} className="flex items-center gap-2 text-xs text-[#15161A] dark:text-[#F3F0E8]">
                <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                <span>{concept}</span>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Filtered Experiments Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-extrabold text-[#15161A] dark:text-white font-sans tracking-tight">
            Experiments in {topic.name} ({topicExperiments.length})
          </h2>

          <button
            type="button"
            onClick={() => navigate('/experiments')}
            className="text-xs font-semibold text-[#3569FF] hover:underline"
          >
            Browse all experiments →
          </button>
        </div>

        {topicExperiments.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-[#141926] rounded-3xl p-8 border border-black/10 dark:border-white/10">
            <p className="text-sm text-[#77766F]">No experiments currently configured for this topic.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topicExperiments.map((exp) => (
              <ExperimentCard
                key={exp.id}
                experiment={exp}
                variant="editorial"
                isBookmarked={bookmarks.includes(exp.id)}
                onToggleBookmark={onToggleBookmark}
                onSelect={(target) => navigate(`/experiments/${target}`)}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
