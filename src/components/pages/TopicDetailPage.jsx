import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Bookmark, Clock, FlaskConical } from 'lucide-react';
import { TOPICS, EXPERIMENTS_DATA } from '../../data/experimentsData';
import { MagicCard } from '../ui/magic-card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';

export const TopicDetailPage = ({
  bookmarks = [],
  onToggleBookmark,
}) => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const topic = TOPICS.find((t) => t.slug === slug || t.id === slug);
  const topicExperiments = EXPERIMENTS_DATA.filter((e) => e.topic === (topic?.id || slug));

  if (!topic) {
    return (
      <div className="pt-28 pb-16 max-w-4xl mx-auto px-4 text-center min-h-[calc(100vh-4rem)]">
        <h1 className="text-2xl font-bold text-[#15161A] dark:text-white mb-2">
          Topic not found
        </h1>
        <p className="text-sm text-[#77766F] dark:text-[#8E93A2] mb-6">
          No topic matches this URL yet.
        </p>
        <Button type="button" onClick={() => navigate('/topics')} className="rounded-full cursor-pointer">
          Back to Topics
        </Button>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[calc(100vh-4rem)]">
      <button
        type="button"
        onClick={() => navigate('/topics')}
        className="inline-flex items-center gap-2 text-xs font-semibold text-[#77766F] hover:text-[#15161A] dark:hover:text-white mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>All Topics</span>
      </button>

      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#15161A] dark:text-white tracking-tight">
          {topic.name}
        </h1>
        {topic.tagline && (
          <p className="text-sm text-[#77766F] dark:text-[#8E93A2] mt-1">
            {topic.tagline}
          </p>
        )}
      </div>

      {topicExperiments.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-black/15 dark:border-white/15 p-12 text-center">
          <FlaskConical className="w-8 h-8 text-[#3569FF] mx-auto mb-3 opacity-80" />
          <p className="text-sm text-[#77766F] dark:text-[#8E93A2]">
            No experiments added under {topic.name} yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {topicExperiments.map((exp) => {
            const isBookmarked = bookmarks.includes(exp.id);
            const targetSlug = exp.slug || exp.id;

            return (
              <MagicCard
                key={exp.id}
                gradientFrom="#3569FF"
                gradientTo="#8055ED"
                gradientColor="#3569FF"
                gradientOpacity={0.08}
                className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141926] shadow-2xs hover:shadow-md transition-all duration-200 cursor-pointer"
              >
                <div
                  onClick={() => navigate(`/experiments/${targetSlug}`)}
                  className="p-6 flex flex-col justify-between h-full gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      {exp.difficulty && (
                        <Badge variant="outline" className="rounded-full text-[11px] font-scientific-mono">
                          {exp.difficulty}
                        </Badge>
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleBookmark?.(exp.id);
                        }}
                        aria-label={`Bookmark ${exp.title}`}
                        className={`p-2 rounded-full border transition-colors cursor-pointer ${
                          isBookmarked
                            ? 'bg-[#3569FF] text-white border-[#3569FF]'
                            : 'bg-transparent text-[#77766F] border-black/10 dark:border-white/10'
                        }`}
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    <div>
                      <h2 className="text-lg font-bold text-[#15161A] dark:text-white tracking-tight">
                        {exp.title}
                      </h2>
                      {(exp.tagline || exp.aim) && (
                        <p className="text-xs sm:text-sm text-[#77766F] dark:text-[#8E93A2] mt-1 line-clamp-2">
                          {exp.tagline || exp.aim}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-black/5 dark:border-white/10 flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 text-[#77766F] font-scientific-mono">
                      <Clock className="w-3.5 h-3.5 text-[#3569FF]" />
                      {exp.duration || 'Interactive'}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#15161A] dark:text-white">
                      <span>Open Experiment</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#3569FF]" />
                    </span>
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
