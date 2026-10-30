import { Bookmark, ArrowRight, Trash2 } from 'lucide-react';
import { GlassDialog } from '../glass/GlassDialog';
import { EXPERIMENTS_DATA } from '../../data/experimentsData';

export const BookmarksDrawer = ({
  isOpen,
  onClose,
  bookmarks,
  onToggleBookmark,
  onSelectExperiment,
}) => {
  const bookmarkedExperiments = EXPERIMENTS_DATA.filter((exp) =>
    bookmarks.includes(exp.id)
  );

  return (
    <GlassDialog
      isOpen={isOpen}
      onClose={onClose}
      title="Saved Lab Notebooks"
      subtitle={`${bookmarks.length} bookmarked experiment${bookmarks.length === 1 ? '' : 's'}`}
      maxWidth="max-w-xl"
    >
      <div className="space-y-4">
        {bookmarkedExperiments.length === 0 ? (
          <div className="text-center py-12 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-black/5 dark:bg-white/5 flex items-center justify-center mx-auto text-[#787672]">
              <Bookmark className="w-6 h-6" />
            </div>
            <p className="text-sm text-[#121212] dark:text-white font-bold font-sans">
              No saved experiments yet
            </p>
            <p className="text-xs text-[#787672] max-w-xs mx-auto">
              Click the bookmark icon on any experiment card or lab notebook to save it for quick access.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5 max-h-[50vh] overflow-y-auto pr-1">
            {bookmarkedExperiments.map((exp) => (
              <div
                key={exp.id}
                className="p-3.5 rounded-2xl bg-white dark:bg-[#1E1E1C] border border-black/10 dark:border-white/10 flex items-center justify-between gap-3 group shadow-2xs"
              >
                <div
                  className="flex-1 cursor-pointer"
                  onClick={() => {
                    onSelectExperiment(exp.id);
                    onClose();
                  }}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#2563EB]/10 text-[#2563EB] font-scientific-mono">
                      {exp.topicLabel}
                    </span>
                    <span className="text-[10px] text-[#787672]">{exp.duration}</span>
                  </div>
                  <h4 className="text-sm font-bold text-[#121212] dark:text-white group-hover:text-[#2563EB] transition-colors font-sans">
                    {exp.title}
                  </h4>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(exp.id)}
                    title="Remove from bookmarks"
                    className="p-2 rounded-xl text-[#787672] hover:text-red-500 hover:bg-red-500/10 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectExperiment(exp.id);
                      onClose();
                    }}
                    className="p-2 rounded-xl bg-[#121212] dark:bg-white text-white dark:text-[#121212] hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </GlassDialog>
  );
};
