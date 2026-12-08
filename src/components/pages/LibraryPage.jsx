import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Bookmark, Clock, FlaskConical, Search } from 'lucide-react';
import { EXPERIMENTS_DATA, TOPICS } from '../../data/experimentsData';
import { MagicCard } from '../ui/magic-card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Button } from '../ui/button';

export const LibraryPage = ({
  bookmarks = [],
  onToggleBookmark,
}) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('all');

  const filteredExperiments = useMemo(() => {
    return EXPERIMENTS_DATA.filter((exp) => {
      if (selectedTopic !== 'all' && exp.topic !== selectedTopic) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          exp.title?.toLowerCase().includes(q) ||
          exp.topicLabel?.toLowerCase().includes(q) ||
          exp.tagline?.toLowerCase().includes(q) ||
          exp.aim?.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [searchQuery, selectedTopic]);

  return (
    <div className="pt-28 pb-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[calc(100vh-4rem)]">
      {/* Compact SaaS Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#3569FF] font-scientific-mono block mb-1.5">
            Laboratory Index
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#15161A] dark:text-white tracking-tight">
            Experiments
          </h1>
          <p className="text-sm text-[#77766F] dark:text-[#8E93A2] mt-1">
            Select an experiment to open its interactive workbench and data.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#77766F]" />
          <Input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search experiments..."
            className="pl-9 rounded-full bg-white dark:bg-[#141926] border-black/10 dark:border-white/10"
          />
        </div>
      </div>

      {/* Topic Filter Pills (only when topics exist) */}
      {TOPICS.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 no-scrollbar">
          <Button
            type="button"
            size="sm"
            variant={selectedTopic === 'all' ? 'default' : 'outline'}
            onClick={() => setSelectedTopic('all')}
            className="rounded-full text-xs cursor-pointer"
          >
            All
          </Button>
          {TOPICS.map((topic) => (
            <Button
              key={topic.id}
              type="button"
              size="sm"
              variant={selectedTopic === topic.id ? 'default' : 'outline'}
              onClick={() => setSelectedTopic(topic.id)}
              className="rounded-full text-xs cursor-pointer"
            >
              {topic.name}
            </Button>
          ))}
        </div>
      )}

      {/* Experiments Grid or Clean Empty State */}
      {filteredExperiments.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-black/15 dark:border-white/15 p-12 text-center">
          <FlaskConical className="w-8 h-8 text-[#3569FF] mx-auto mb-3 opacity-80" />
          <h2 className="text-base font-bold text-[#15161A] dark:text-white">
            No experiments available yet
          </h2>
          <p className="text-xs sm:text-sm text-[#77766F] dark:text-[#8E93A2] mt-1 max-w-md mx-auto">
            {searchQuery || selectedTopic !== 'all'
              ? 'No experiments match your current filter.'
              : 'Add your real experiment entries to src/data/experimentsData.js to display them here.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredExperiments.map((exp) => {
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
                  className="p-6 flex flex-col justify-between h-full gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        {exp.topicLabel && (
                          <Badge
                            variant="secondary"
                            className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold bg-[#3569FF]/10 text-[#3569FF] border border-[#3569FF]/20"
                          >
                            {exp.topicLabel}
                          </Badge>
                        )}
                        {exp.difficulty && (
                          <Badge
                            variant="outline"
                            className="rounded-full px-2.5 py-0.5 text-[11px] font-scientific-mono text-[#77766F] dark:text-[#8E93A2] border-black/10 dark:border-white/10"
                          >
                            {exp.difficulty}
                          </Badge>
                        )}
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
    </div>
  );
};
