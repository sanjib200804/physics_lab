import { useNavigate } from 'react-router-dom';
import { ArrowRight, Bookmark, Trash2 } from 'lucide-react';
import { EXPERIMENTS_DATA } from '../../data/experimentsData';
import { MagicCard } from '../ui/magic-card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { ShimmerButton } from '../ui/shimmer-button';

export const SavedPage = ({
  bookmarks = [],
  onToggleBookmark,
  onClearAllBookmarks,
}) => {
  const navigate = useNavigate();
  const savedExperiments = EXPERIMENTS_DATA.filter((e) => bookmarks.includes(e.id));

  return (
    <div className="pt-20 sm:pt-28 pb-10 sm:pb-16 max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 min-h-[calc(100vh-4rem)]">
      {/* Compact SaaS Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#3569FF] font-scientific-mono block mb-1.5">
            Bookmarks
          </span>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#15161A] dark:text-white tracking-tight">
              Saved
            </h1>
            <Badge
              variant="outline"
              className="rounded-full px-2.5 py-0.5 text-xs font-scientific-mono text-[#77766F] dark:text-[#8E93A2]"
            >
              {savedExperiments.length}
            </Badge>
          </div>
          <p className="text-sm text-[#77766F] dark:text-[#8E93A2] mt-1">
            Quick access to your bookmarked experiments.
          </p>
        </div>

        {savedExperiments.length > 0 && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onClearAllBookmarks}
            className="rounded-full text-xs text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-900/40 hover:bg-rose-50 dark:hover:bg-rose-950/30 self-start sm:self-auto cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5 mr-1.5" />
            <span>Clear All</span>
          </Button>
        )}
      </div>

      {/* Saved Grid or Clean Empty State */}
      {savedExperiments.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-black/15 dark:border-white/15 p-10 sm:p-12 text-center">
          <Bookmark className="w-8 h-8 text-[#3569FF] mx-auto mb-3 opacity-80" />
          <h2 className="text-base font-bold text-[#15161A] dark:text-white">
            No saved experiments yet
          </h2>
          <p className="text-xs sm:text-sm text-[#77766F] dark:text-[#8E93A2] mt-1 mb-5 max-w-md mx-auto">
            Bookmark any experiment to keep it here for quick access in the lab.
          </p>
          <ShimmerButton
            type="button"
            onClick={() => navigate('/experiments')}
            shimmerColor="#60A5FA"
            background="#15161A"
            className="mx-auto h-10 px-5 text-xs font-semibold gap-1.5"
          >
            <span>Explore Experiments</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </ShimmerButton>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {savedExperiments.map((exp) => {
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
                  className="p-6 flex flex-col justify-between h-full gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      {exp.topicLabel && (
                        <Badge
                          variant="secondary"
                          className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold bg-[#3569FF]/10 text-[#3569FF] border border-[#3569FF]/20"
                        >
                          {exp.topicLabel}
                        </Badge>
                      )}

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleBookmark?.(exp.id);
                        }}
                        aria-label={`Remove ${exp.title} from saved`}
                        className="p-2 rounded-full border bg-[#3569FF] text-white border-[#3569FF] cursor-pointer"
                      >
                        <Bookmark className="w-3.5 h-3.5 fill-current" />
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

                    {formulaPreview && (
                      <div className="px-3 py-2 rounded-xl bg-neutral-50 dark:bg-white/5 border border-black/5 dark:border-white/10 font-scientific-mono text-xs text-[#15161A] dark:text-neutral-200 truncate">
                        {formulaPreview}
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-black/5 dark:border-white/10 flex items-center justify-between text-xs">
                    <span className="text-[#77766F] dark:text-[#8E93A2] font-scientific-mono">
                      {exp.topicLabel}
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
