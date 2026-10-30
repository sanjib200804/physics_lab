import { useState } from 'react';
import { Bookmark, Printer, Share2, Check } from 'lucide-react';

export const TableOfContents = ({
  sections,
  activeSection,
  onNavigateSection,
  onPrint,
  isBookmarked,
  onToggleBookmark,
}) => {
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <aside className="sticky top-28 space-y-6">
      {/* Table of Contents Card (matching reference sheet) */}
      <div className="tactile-card p-6 rounded-3xl">
        <h4 className="text-sm font-extrabold text-[#15161A] dark:text-white font-sans mb-4">
          Table of Contents
        </h4>

        <nav className="space-y-2">
          {sections.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => onNavigateSection(sec.id)}
                className={`w-full text-left py-1 text-xs font-medium transition-all flex items-center gap-2.5 cursor-pointer ${
                  isActive
                    ? 'text-[#3569FF] font-bold'
                    : 'text-[#77766F] hover:text-[#15161A] dark:hover:text-white'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full border transition-all ${
                    isActive
                      ? 'bg-[#3569FF] border-[#3569FF] scale-125'
                      : 'border-[#77766F]/40 bg-transparent'
                  }`}
                />
                <span>{sec.title}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Practical Action Instruments */}
      <div className="tactile-card p-4 rounded-2xl space-y-2">
        <button
          type="button"
          onClick={onPrint}
          className="w-full py-2.5 px-3 rounded-full bg-[#121212] hover:bg-[#262626] dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-[#121212] text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-2xs"
        >
          <Printer className="w-4 h-4" />
          <span>Print Lab Notebook</span>
        </button>

        <button
          type="button"
          onClick={onToggleBookmark}
          className={`w-full py-2.5 px-3 rounded-full text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer border ${
            isBookmarked
              ? 'text-[#2563EB] bg-[#2563EB]/10 border-[#2563EB]'
              : 'border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5 text-[#121212] dark:text-white'
          }`}
        >
          <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
          <span>{isBookmarked ? 'Bookmarked' : 'Save Notebook'}</span>
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="w-full py-2 px-3 rounded-xl text-[11px] text-[#787672] hover:text-[#121212] dark:hover:text-white flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Share2 className="w-3.5 h-3.5" />}
          <span>{copied ? 'Link Copied to Clipboard' : 'Share Notebook URL'}</span>
        </button>
      </div>

      {/* Lab Certification Stamp */}
      <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-[10px] text-[#787672] font-scientific-mono space-y-1">
        <div className="flex justify-between">
          <span>Standards:</span>
          <span className="text-[#121212] dark:text-white font-medium">ISO / SI Physics</span>
        </div>
        <div className="flex justify-between">
          <span>Formula Check:</span>
          <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Validated</span>
        </div>
      </div>
    </aside>
  );
};
