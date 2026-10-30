import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Clock, ArrowRight, Bookmark, CheckCircle2 } from 'lucide-react';

export const QuickViewModal = ({
  experiment,
  isOpen,
  onClose,
  onOpenFullDetail,
  isBookmarked = false,
  onToggleBookmark,
}) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!experiment) return null;

  const {
    id,
    slug,
    title,
    topicLabel,
    difficulty,
    duration,
    category,
    image,
    aim,
    apparatus,
    principle,
  } = experiment;

  const targetSlug = slug || id;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#15161A]/60 backdrop-blur-sm transition-opacity"
            aria-hidden="true"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            className="relative w-full max-w-2xl bg-white dark:bg-[#141926] rounded-3xl p-6 sm:p-8 z-10 shadow-2xl border border-black/10 dark:border-white/10 max-h-[90vh] overflow-y-auto"
          >
            {/* Header with Title and Close Button */}
            <div className="flex items-start justify-between pb-4 border-b border-black/5 dark:border-white/10 mb-5">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider font-scientific-mono bg-[#3569FF]/10 text-[#3569FF]">
                    {topicLabel}
                  </span>
                  <span className="text-xs text-[#77766F] font-scientific-mono">
                    {difficulty} • {category}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#15161A] dark:text-white font-sans tracking-tight">
                  {title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="p-2 rounded-xl text-[#77766F] hover:text-[#15161A] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Visual Cover */}
            <div className="relative h-48 sm:h-56 rounded-2xl overflow-hidden mb-6 bg-slate-900">
              <img src={image} alt={title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 text-white text-xs font-scientific-mono flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#3569FF]" />
                <span>Duration: {duration}</span>
              </div>
            </div>

            {/* Scientific Breakdown */}
            <div className="space-y-4 mb-6">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#3569FF] font-scientific-mono mb-1">
                  Aim of Experiment
                </h4>
                <p className="text-xs sm:text-sm text-[#15161A] dark:text-[#F3F0E8] leading-relaxed">
                  {aim}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#8055ED] font-scientific-mono mb-1">
                  Principle & Law
                </h4>
                <p className="text-xs sm:text-sm text-[#77766F] dark:text-[#8E93A2] leading-relaxed">
                  {principle}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono mb-1.5">
                  Apparatus Required
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {apparatus.slice(0, 4).map((item, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 text-xs text-[#15161A] dark:text-white">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                      <span className="truncate">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions: View Full Experiment & Bookmark */}
            <div className="pt-4 border-t border-black/5 dark:border-white/10 flex items-center justify-between">
              <button
                type="button"
                onClick={() => onToggleBookmark(id)}
                className={`px-4 py-2.5 rounded-full text-xs font-semibold flex items-center gap-2 border transition-all cursor-pointer ${
                  isBookmarked
                    ? 'bg-[#3569FF] text-white border-transparent'
                    : 'bg-white dark:bg-[#1E2436] text-[#15161A] dark:text-white border-black/10 dark:border-white/10'
                }`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                <span>{isBookmarked ? 'Saved to Bookmarks' : 'Save Experiment'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenFullDetail(targetSlug);
                }}
                className="px-6 py-2.5 rounded-full bg-[#15161A] hover:bg-black dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-[#15161A] text-xs font-semibold flex items-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>View Full Experiment</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
