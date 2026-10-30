import { useState, useMemo } from 'react';
import { Search, Copy, Check, ArrowRight, BookOpen } from 'lucide-react';
import { RESOURCE_GUIDES } from '../../data/experimentsData';

export const ResourcesPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedFormula, setCopiedFormula] = useState(null);
  const [selectedGuideId, setSelectedGuideId] = useState('formula-sheets');

  const categories = ['All', 'Formula Sheets', 'Practical Guide', 'Glossary', 'Notes', 'Safety', 'Units'];

  const filteredGuides = useMemo(() => {
    return RESOURCE_GUIDES.filter((guide) => {
      if (selectedCategory !== 'All' && guide.title !== selectedCategory && guide.category !== selectedCategory) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          guide.title.toLowerCase().includes(q) ||
          guide.subtitle.toLowerCase().includes(q) ||
          guide.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [selectedCategory, searchQuery]);

  const activeGuide = useMemo(() => {
    return RESOURCE_GUIDES.find((g) => g.id === selectedGuideId) || RESOURCE_GUIDES[0];
  }, [selectedGuideId]);

  const handleCopy = (val) => {
    navigator.clipboard.writeText(val);
    setCopiedFormula(val);
    setTimeout(() => setCopiedFormula(null), 2000);
  };

  return (
    <div className="pt-20 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen">
      
      {/* Editorial Header (matching reference sheet: Learning Resources) */}
      <div className="mb-8 text-left">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono mb-2">
          <span className="w-5 h-px bg-[#77766F]" />
          <span>FACILITY & RESOURCES</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#15161A] dark:text-white font-sans tracking-tight">
          Learning Resources
        </h1>
        <p className="text-sm sm:text-base text-[#77766F] dark:text-[#8E93A2] mt-1.5 max-w-2xl">
          Everything you need to write better practicals and understand physics concepts.
        </p>
      </div>

      {/* Search Input Bar */}
      <div className="mb-6 relative max-w-xl">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#77766F]" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search resources, constants, definitions..."
          className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white dark:bg-[#141926] text-sm text-[#15161A] dark:text-white placeholder-[#77766F] focus:outline-none focus:ring-2 focus:ring-[#3569FF] border border-black/10 dark:border-white/10 shadow-2xs"
        />
      </div>

      {/* Category Chips (matching reference sheet: All active in blue, others rounded) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all shrink-0 cursor-pointer ${
              selectedCategory === cat
                ? 'bg-[#3569FF] text-white shadow-sm'
                : 'bg-white dark:bg-[#141926] border border-black/10 dark:border-white/10 text-[#77766F] hover:text-[#15161A] dark:hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid of Resource Cards with Realistic Covers (matching reference middle right) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {filteredGuides.map((guide) => (
          <div
            key={guide.id}
            onClick={() => setSelectedGuideId(guide.id)}
            className={`tactile-card rounded-3xl overflow-hidden cursor-pointer flex flex-col justify-between group ${
              selectedGuideId === guide.id ? 'ring-2 ring-[#3569FF]' : ''
            }`}
          >
            {/* Visual Cover Frame */}
            <div className="relative h-44 overflow-hidden bg-slate-900">
              <img
                src={guide.image}
                alt={guide.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4">
                <span className="text-xl sm:text-2xl font-extrabold text-white tracking-widest font-scientific-mono">
                  {guide.coverText}
                </span>
              </div>
              <div className="absolute top-3 left-3">
                <span className="text-[10px] uppercase font-bold font-scientific-mono px-2.5 py-0.5 rounded-full bg-black/60 text-white backdrop-blur-md">
                  {guide.category}
                </span>
              </div>
            </div>

            {/* Card Body */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-[#15161A] dark:text-white font-sans mb-1.5 group-hover:text-[#3569FF] transition-colors">
                  {guide.title}
                </h3>
                <p className="text-xs text-[#77766F] dark:text-[#8E93A2] leading-relaxed line-clamp-2">
                  {guide.subtitle}
                </p>
              </div>

              <div className="pt-3 mt-4 border-t border-black/5 dark:border-white/10 flex items-center justify-between text-xs text-[#3569FF] font-semibold">
                <span>View Details</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Selected Resource Detail Display */}
      {activeGuide && (
        <div className="tactile-card rounded-3xl p-6 sm:p-10 space-y-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#3569FF] font-scientific-mono mb-2">
              <BookOpen className="w-4 h-4" />
              <span>ACTIVE REFERENCE MODULE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#15161A] dark:text-white font-sans">
              {activeGuide.title}
            </h2>
            <p className="text-sm text-[#77766F] dark:text-[#8E93A2] mt-1">
              {activeGuide.subtitle}
            </p>
          </div>

          {/* If Sections (e.g. Formula Sheets or Units) */}
          {activeGuide.sections && (
            <div className="space-y-6">
              {activeGuide.sections.map((section, idx) => (
                <div key={idx} className="space-y-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#15161A] dark:text-white font-scientific-mono">
                    {section.title}
                  </h3>

                  {section.items && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {section.items.map((item, i) => (
                        <div
                          key={i}
                          className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 flex items-center justify-between gap-3 text-xs"
                        >
                          <div>
                            <span className="font-semibold text-[#15161A] dark:text-white block">
                              {item.name}
                            </span>
                            <span className="font-scientific-mono text-[#3569FF] font-bold">
                              {item.value || item.unit}
                            </span>
                            {item.def && (
                              <p className="text-[11px] text-[#77766F] mt-0.5">{item.def}</p>
                            )}
                          </div>
                          {item.value && (
                            <button
                              type="button"
                              onClick={() => handleCopy(item.value)}
                              className="p-2 rounded-xl hover:bg-black/10 dark:hover:bg-white/10 text-[#77766F] cursor-pointer"
                              title="Copy constant"
                            >
                              {copiedFormula === item.value ? (
                                <Check className="w-4 h-4 text-emerald-500" />
                              ) : (
                                <Copy className="w-4 h-4" />
                              )}
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {section.guidelines && (
                    <div className="space-y-2">
                      {section.guidelines.map((g, i) => (
                        <div key={i} className="p-3.5 rounded-xl bg-black/5 dark:bg-white/5 text-xs text-[#15161A] dark:text-[#F3F0E8]">
                          {g}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* If Glossary */}
          {activeGuide.terms && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeGuide.terms.map((term, i) => (
                <div key={i} className="p-5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 space-y-1">
                  <h4 className="text-sm font-bold text-[#15161A] dark:text-white font-sans">
                    {term.term}
                  </h4>
                  <p className="text-xs text-[#77766F] dark:text-[#8E93A2] leading-relaxed">
                    {term.def}
                  </p>
                </div>
              ))}
            </div>
          )}

        </div>
      )}

    </div>
  );
};
