import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight, Clock } from 'lucide-react';
import { GlassDialog } from '../glass/GlassDialog';
import { EXPERIMENTS_DATA } from '../../data/experimentsData';

export const SearchModal = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  // Keyboard shortcut Ctrl/Cmd+K to open/close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const filteredExperiments = useMemo(() => {
    if (!query.trim()) return EXPERIMENTS_DATA.slice(0, 5); // default preview
    const q = query.toLowerCase();
    return EXPERIMENTS_DATA.filter((exp) => {
      return (
        exp.title.toLowerCase().includes(q) ||
        exp.topicLabel.toLowerCase().includes(q) ||
        exp.aim.toLowerCase().includes(q) ||
        exp.tagline.toLowerCase().includes(q) ||
        (exp.keywords && exp.keywords.some((k) => k.toLowerCase().includes(q)))
      );
    });
  }, [query]);

  const handleSelect = (slug) => {
    onClose();
    navigate(`/experiments/${slug}`);
  };

  return (
    <GlassDialog
      isOpen={isOpen}
      onClose={onClose}
      title="Search Physics Experiments"
      subtitle="Search by topic, keyword, physical law, or apparatus"
      maxWidth="max-w-2xl"
    >
      <div className="space-y-4">
        {/* Search Input Box */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#77766F]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search e.g. 'Pendulum', 'Snell', 'Resonance', 'Ohm\'s Law'..."
            className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm sm:text-base text-[#15161A] dark:text-white placeholder-[#77766F] focus:outline-none focus:ring-2 focus:ring-[#3569FF] transition-all"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#77766F] hover:text-[#15161A] dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Results List */}
        <div className="space-y-2 max-h-[55vh] overflow-y-auto pr-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono block mb-1">
            {query.trim() ? `Found ${filteredExperiments.length} results` : 'Suggested Practicals'}
          </span>

          {filteredExperiments.length === 0 ? (
            <div className="text-center py-12 text-[#77766F]">
              <p className="text-sm font-medium">No experiments matched "{query}"</p>
              <span className="text-xs">Try searching for keywords like gravity, lens, circuit, or waves.</span>
            </div>
          ) : (
            filteredExperiments.map((exp) => (
              <div
                key={exp.id}
                onClick={() => handleSelect(exp.slug || exp.id)}
                className="p-3.5 rounded-2xl hover:bg-black/5 dark:hover:bg-white/5 transition-all flex items-center justify-between gap-4 cursor-pointer group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-slate-800">
                    <img src={exp.image} alt={exp.title} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-[10px] uppercase font-bold text-[#3569FF] font-scientific-mono">
                        {exp.topicLabel}
                      </span>
                      <span className="text-[10px] text-[#77766F] font-scientific-mono flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {exp.duration}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-[#15161A] dark:text-white group-hover:text-[#3569FF] transition-colors">
                      {exp.title}
                    </h4>
                  </div>
                </div>

                <div className="w-7 h-7 rounded-full bg-black/5 dark:bg-white/5 flex items-center justify-center text-[#77766F] group-hover:bg-[#3569FF] group-hover:text-white transition-all shrink-0">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer shortcuts hint */}
        <div className="pt-3 border-t border-black/5 dark:border-white/10 flex items-center justify-between text-[11px] text-[#77766F] font-scientific-mono">
          <span>Navigate with click</span>
          <span>ESC to close</span>
        </div>
      </div>
    </GlassDialog>
  );
};
