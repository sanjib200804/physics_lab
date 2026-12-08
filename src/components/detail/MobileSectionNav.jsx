import { useState } from 'react';
import { ListFilter, ChevronDown, Check } from 'lucide-react';

export const MobileSectionNav = ({ sections, activeSection, onNavigateSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const currentTitle = sections.find((s) => s.id === activeSection)?.title || 'Contents';

  return (
    <div className="lg:hidden mb-6 no-print">
      {/* Compact Section Trigger Bar */}
      <div className="tactile-card rounded-2xl p-2.5 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex-1 flex items-center justify-between px-2 text-xs font-semibold text-[#15161A] dark:text-white cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <ListFilter className="w-3.5 h-3.5 text-[#3569FF]" />
            <span className="text-[#77766F] text-[11px] font-scientific-mono">Section:</span>
            <span className="font-bold text-[#3569FF]">{currentTitle}</span>
          </div>
          <ChevronDown
            className={`w-3.5 h-3.5 text-[#77766F] transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      {/* Collapsible Mobile Section Drawer */}
      {isOpen && (
        <div className="mt-2 p-3 tactile-card rounded-2xl shadow-lg border border-black/10 dark:border-white/10 space-y-1">
          {sections.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => {
                  onNavigateSection(sec.id);
                  setIsOpen(false);
                }}
                className={`w-full text-left py-2 px-3 rounded-xl text-xs font-medium transition-all flex items-center justify-between cursor-pointer ${
                  isActive
                    ? 'bg-[#3569FF] text-white font-bold'
                    : 'text-[#15161A] dark:text-white hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                <span>{sec.title}</span>
                {isActive && <Check className="w-3.5 h-3.5" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

