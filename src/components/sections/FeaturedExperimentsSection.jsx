import { ArrowRight, Bookmark, Clock, FlaskConical } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { EXPERIMENTS_DATA } from '../../data/experimentsData';
import { MagicCard } from '../ui/magic-card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';

export const FeaturedExperimentsSection = ({
  bookmarks = [],
  onToggleBookmark,
}) => {
  const navigate = useNavigate();
  const experiments = EXPERIMENTS_DATA;

  return (
    <section
      id="experiments-section"
      className="py-12 lg:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full border-t border-black/5 dark:border-white/10"
    >
      {/* Compact SaaS Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <FlaskConical className="w-4 h-4 text-[#3569FF]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#3569FF] font-scientific-mono">
              Interactive Labs
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#15161A] dark:text-white tracking-tight">
            Physics Experiments
          </h2>
          <p className="text-sm text-[#77766F] dark:text-[#8E93A2] mt-1">
            Select an experiment to open its interactive workbench, theory, and observation data.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={() => navigate('/experiments')}
          className="rounded-full border-black/10 dark:border-white/10 bg-white dark:bg-[#141926] hover:bg-neutral-50 dark:hover:bg-[#1D2436] text-xs font-semibold self-start sm:self-auto cursor-pointer"
        >
          <span>View Library</span>
          <ArrowRight className="w-3.5 h-3.5 ml-1" />
        </Button>
      </div>

      {/* SaaS Experiment Grid or Empty State */}
      {experiments.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-black/15 dark:border-white/15 p-12 text-center">
          <FlaskConical className="w-8 h-8 text-[#3569FF] mx-auto mb-3 opacity-80" />
          <h3 className="text-base font-bold text-[#15161A] dark:text-white">
            No experiments added yet
          </h3>
          <p className="text-xs sm:text-sm text-[#77766F] dark:text-[#8E93A2] mt-1 max-w-md mx-auto">
            Add your real experiment data in src/data/experimentsData.js to display interactive cards here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {experiments.map((exp) => {
          const isBookmarked = bookmarks.includes(exp.id);
          const targetSlug = exp.slug || exp.id;
          const formulaPreview = exp.formulas?.[0]?.equation;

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
                className="p-6 flex flex-col justify-between h-full gap-5"
              >
                <div className="space-y-3">
                  {/* Top Row: Badges + Bookmark */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge
                        variant="secondary"
                        className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold bg-[#3569FF]/10 text-[#3569FF] border border-[#3569FF]/20"
                      >
                        {exp.topicLabel}
                      </Badge>
                      <Badge
                        variant="outline"
                        className="rounded-full px-2.5 py-0.5 text-[11px] font-scientific-mono text-[#77766F] dark:text-[#8E93A2] border-black/10 dark:border-white/10"
                      >
                        {exp.difficulty}
                      </Badge>
                    </div>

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
                          : 'bg-transparent text-[#77766F] border-black/10 dark:border-white/10 hover:text-[#15161A] dark:hover:text-white'
                      }`}
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  {/* Title & Tagline */}
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#15161A] dark:text-white tracking-tight group-hover:text-[#3569FF] transition-colors">
                      {exp.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#77766F] dark:text-[#8E93A2] mt-1.5 leading-relaxed line-clamp-2">
                      {exp.tagline || exp.aim}
                    </p>
                  </div>

                  {/* Formula Snippet */}
                  {formulaPreview && (
                    <div className="px-3 py-2 rounded-xl bg-neutral-50 dark:bg-white/5 border border-black/5 dark:border-white/10 font-scientific-mono text-xs text-[#15161A] dark:text-neutral-200 truncate">
                      {formulaPreview}
                    </div>
                  )}
                </div>

                {/* Footer Row */}
                <div className="pt-4 border-t border-black/5 dark:border-white/10 flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[#77766F] dark:text-[#8E93A2] font-scientific-mono">
                    {exp.duration ? (
                      <>
                        <Clock className="w-3.5 h-3.5 text-[#3569FF]" />
                        {exp.duration}
                      </>
                    ) : (
                      exp.topicLabel
                    )}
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
    </section>
  );
};
