import { useNavigate } from 'react-router-dom';
import { Bookmark, Trash2, ArrowRight } from 'lucide-react';
import { EXPERIMENTS_DATA } from '../../data/experimentsData';
import { ExperimentCard } from '../library/ExperimentCard';

export const SavedPage = ({
  bookmarks = [],
  onToggleBookmark,
  onClearAllBookmarks,
  onQuickView,
}) => {
  const navigate = useNavigate();

  const savedExperiments = EXPERIMENTS_DATA.filter((e) => bookmarks.includes(e.id));

  return (
    <div className="pt-20 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen">
      
      {/* Editorial Header (matching reference sheet bottom middle) */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-6 border-b border-black/5 dark:border-white/10">
        <div>
          <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono mb-2">
            <span className="w-5 h-px bg-[#77766F]" />
            <span>SAVED PRACTICALS</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#15161A] dark:text-white font-sans tracking-tight">
            Saved Experiments
          </h1>
          <p className="text-sm sm:text-base text-[#77766F] dark:text-[#8E93A2] mt-1.5">
            Your bookmarked experiments will appear here.
          </p>
        </div>

        {savedExperiments.length > 0 && (
          <button
            type="button"
            onClick={onClearAllBookmarks}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/40 hover:bg-rose-100 transition-colors cursor-pointer self-start sm:self-auto"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear All</span>
          </button>
        )}
      </div>

      {/* Bookmarks Grid / Empty State */}
      {savedExperiments.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-[#141926] rounded-3xl p-8 border border-black/10 dark:border-white/10 shadow-sm max-w-2xl mx-auto">
          <div className="w-14 h-14 rounded-2xl bg-black/5 dark:bg-white/5 text-[#77766F] flex items-center justify-center mx-auto mb-4">
            <Bookmark className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold text-[#15161A] dark:text-white mb-2">
            No Saved Experiments Yet
          </h3>
          <p className="text-xs sm:text-sm text-[#77766F] dark:text-[#8E93A2] max-w-md mx-auto mb-6 leading-relaxed">
            As you explore practicals across mechanics, optics, electricity, and wave dynamics, click the bookmark icon to collect them here for quick revision.
          </p>
          <button
            type="button"
            onClick={() => navigate('/experiments')}
            className="px-6 py-3 rounded-full bg-[#15161A] dark:bg-white text-white dark:text-[#15161A] text-xs font-semibold flex items-center gap-2 mx-auto cursor-pointer shadow-sm hover:opacity-90"
          >
            <span>Explore Experiments</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedExperiments.map((exp) => (
              <ExperimentCard
                key={exp.id}
                experiment={exp}
                variant="editorial"
                isBookmarked={true}
                onToggleBookmark={onToggleBookmark}
                onSelect={(slug) => navigate(`/experiments/${slug}`)}
                onQuickView={onQuickView}
              />
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-xs text-[#77766F] font-scientific-mono text-center">
            Note: Bookmarks are stored securely in your browser's local storage and persist across page refreshes.
          </div>
        </div>
      )}

    </div>
  );
};
