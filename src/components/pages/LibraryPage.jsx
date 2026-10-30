import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Filter,
  Bookmark,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  RefreshCw,
} from 'lucide-react';
import { EXPERIMENTS_DATA, TOPICS } from '../../data/experimentsData';
import { ExperimentCard } from '../library/ExperimentCard';
import { GlassDialog } from '../glass/GlassDialog';

export const LibraryPage = ({
  bookmarks,
  onToggleBookmark,
  onQuickView,
}) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('newest'); // 'newest' | 'duration' | 'title' | 'difficulty'
  const [showBookmarkedOnly, setShowBookmarkedOnly] = useState(false);
  const [showFilterDrawer, setShowFilterDrawer] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 7;

  // Filter & Search Logic
  const filteredExperiments = useMemo(() => {
    return EXPERIMENTS_DATA.filter((exp) => {
      // Search matching
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesQuery =
          exp.title.toLowerCase().includes(q) ||
          exp.topicLabel.toLowerCase().includes(q) ||
          exp.aim.toLowerCase().includes(q) ||
          exp.tagline.toLowerCase().includes(q) ||
          (exp.keywords && exp.keywords.some((k) => k.toLowerCase().includes(q)));
        if (!matchesQuery) return false;
      }

      // Topic matching
      if (selectedTopic !== 'all' && exp.topic !== selectedTopic) {
        return false;
      }

      // Difficulty matching
      if (selectedDifficulty !== 'all' && exp.difficulty !== selectedDifficulty) {
        return false;
      }

      // Category matching
      if (selectedCategory !== 'all' && exp.category !== selectedCategory) {
        return false;
      }

      // Bookmarked filter
      if (showBookmarkedOnly && !bookmarks.includes(exp.id)) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      if (sortBy === 'duration') return parseInt(a.duration) - parseInt(b.duration);
      if (sortBy === 'difficulty') {
        const weight = { Easy: 1, Medium: 2, Hard: 3 };
        return (weight[b.difficulty] || 0) - (weight[a.difficulty] || 0);
      }
      return 0; // 'newest' default
    });
  }, [
    searchQuery,
    selectedTopic,
    selectedDifficulty,
    selectedCategory,
    showBookmarkedOnly,
    sortBy,
    bookmarks,
  ]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredExperiments.length / pageSize) || 1;
  const paginatedExperiments = filteredExperiments.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedTopic('all');
    setSelectedDifficulty('all');
    setSelectedCategory('all');
    setShowBookmarkedOnly(false);
    setCurrentPage(1);
  };

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedTopic !== 'all' ||
    selectedDifficulty !== 'all' ||
    selectedCategory !== 'all' ||
    showBookmarkedOnly;

  return (
    <div className="pt-20 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen">
      
      {/* Editorial Header (matching reference: Experiment Library) */}
      <div className="mb-8 text-left">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono mb-2">
          <span className="w-5 h-px bg-[#77766F]" />
          <span>EXPERIMENT DIRECTORY</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#15161A] dark:text-white font-sans tracking-tight">
          Experiment Library
        </h1>
        <p className="text-sm sm:text-base text-[#77766F] dark:text-[#8E93A2] mt-1.5 max-w-2xl">
          Search, filter and explore physics experiments across all topics.
        </p>
      </div>

      {/* Search & Action Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between mb-6">
        
        {/* Generous Search Field */}
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#77766F]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search experiments, topics, keywords..."
            className="w-full pl-11 pr-10 py-3 rounded-2xl bg-white dark:bg-[#141926] text-sm text-[#15161A] dark:text-white placeholder-[#77766F] focus:outline-none focus:ring-2 focus:ring-[#3569FF] border border-black/10 dark:border-white/10 shadow-2xs"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#77766F] hover:text-[#15161A] dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filter Toggle Button & Sort Dropdown */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowFilterDrawer(true)}
            className={`px-4 py-3 rounded-2xl bg-white dark:bg-[#141926] text-xs sm:text-sm font-semibold flex items-center gap-2 border transition-all cursor-pointer shadow-2xs ${
              hasActiveFilters
                ? 'border-[#3569FF] text-[#3569FF]'
                : 'border-black/10 dark:border-white/10 text-[#15161A] dark:text-white hover:border-[#3569FF]/40'
            }`}
          >
            <Filter className="w-4 h-4" />
            <span>Filters</span>
            {hasActiveFilters && (
              <span className="w-2 h-2 rounded-full bg-[#3569FF]" />
            )}
          </button>

          {/* Bookmarks Quick Toggle */}
          <button
            type="button"
            onClick={() => {
              setShowBookmarkedOnly(!showBookmarkedOnly);
              setCurrentPage(1);
            }}
            className={`px-4 py-3 rounded-2xl text-xs sm:text-sm font-semibold flex items-center gap-2 border transition-all cursor-pointer shadow-2xs ${
              showBookmarkedOnly
                ? 'bg-[#15161A] dark:bg-white text-white dark:text-[#15161A] border-transparent'
                : 'bg-white dark:bg-[#141926] border-black/10 dark:border-white/10 text-[#15161A] dark:text-white'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${showBookmarkedOnly ? 'fill-current' : ''}`} />
            <span className="hidden sm:inline">Saved ({bookmarks.length})</span>
          </button>

          {/* Sort Dropdown */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none pl-3.5 pr-8 py-3 rounded-2xl bg-white dark:bg-[#141926] text-xs sm:text-sm font-medium text-[#15161A] dark:text-white border border-black/10 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-[#3569FF] cursor-pointer shadow-2xs"
            >
              <option value="newest" className="dark:bg-[#141926]">Sort: Newest</option>
              <option value="duration" className="dark:bg-[#141926]">Sort: Duration</option>
              <option value="difficulty" className="dark:bg-[#141926]">Sort: Difficulty</option>
              <option value="title" className="dark:bg-[#141926]">Sort: Alphabetical</option>
            </select>
            <ArrowUpDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#77766F] pointer-events-none" />
          </div>
        </div>

      </div>

      {/* Horizontal Topic Chip Navigation (matching reference sheet: All Topics in blue, others rounded) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 no-scrollbar">
        <button
          type="button"
          onClick={() => {
            setSelectedTopic('all');
            setCurrentPage(1);
          }}
          className={`px-4 py-2 rounded-full text-xs font-semibold transition-all shrink-0 cursor-pointer ${
            selectedTopic === 'all'
              ? 'bg-[#3569FF] text-white shadow-sm'
              : 'bg-white dark:bg-[#141926] border border-black/10 dark:border-white/10 text-[#77766F] hover:text-[#15161A] dark:hover:text-white'
          }`}
        >
          All Topics
        </button>

        {TOPICS.slice(0, 6).map((topic) => {
          const isActive = selectedTopic === topic.id;
          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => {
                setSelectedTopic(topic.id);
                setCurrentPage(1);
              }}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-[#3569FF] text-white shadow-sm'
                  : 'bg-white dark:bg-[#141926] border border-black/10 dark:border-white/10 text-[#77766F] hover:text-[#15161A] dark:hover:text-white'
              }`}
            >
              {topic.name}
            </button>
          );
        })}
      </div>

      {/* Filter Status & Clear Button */}
      <div className="flex items-center justify-between text-xs text-[#77766F] font-scientific-mono mb-6">
        <span>
          Showing {filteredExperiments.length} experiment{filteredExperiments.length === 1 ? '' : 's'}
        </span>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="flex items-center gap-1.5 text-[#3569FF] hover:underline cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Reset all filters</span>
          </button>
        )}
      </div>

      {/* Experiment Cards Grid (Asymmetric layout matching reference sheet) */}
      {filteredExperiments.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-[#141926] rounded-3xl p-8 border border-black/10 dark:border-white/10 shadow-sm">
          <p className="text-base font-bold text-[#15161A] dark:text-white mb-2">
            No experiments found
          </p>
          <p className="text-xs text-[#77766F] max-w-sm mx-auto mb-6">
            We couldn't find any experiments matching your current search or filter combinations.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-5 py-2.5 rounded-full bg-[#15161A] dark:bg-white text-white dark:text-[#15161A] text-xs font-semibold cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column (span 5): Featured Card + Supporting Card */}
          <div className="lg:col-span-5 space-y-6">
            {paginatedExperiments[0] && (
              <ExperimentCard
                experiment={paginatedExperiments[0]}
                variant="feature"
                isBookmarked={bookmarks.includes(paginatedExperiments[0].id)}
                onToggleBookmark={onToggleBookmark}
                onSelect={(slug) => navigate(`/experiments/${slug}`)}
                onQuickView={onQuickView}
              />
            )}
            {paginatedExperiments[1] && (
              <ExperimentCard
                experiment={paginatedExperiments[1]}
                variant="editorial"
                isBookmarked={bookmarks.includes(paginatedExperiments[1].id)}
                onToggleBookmark={onToggleBookmark}
                onSelect={(slug) => navigate(`/experiments/${slug}`)}
                onQuickView={onQuickView}
              />
            )}
          </div>

          {/* Right Column (span 7): 2x2 grid of supporting cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {paginatedExperiments.slice(2).map((exp) => (
              <ExperimentCard
                key={exp.id}
                experiment={exp}
                variant="editorial"
                isBookmarked={bookmarks.includes(exp.id)}
                onToggleBookmark={onToggleBookmark}
                onSelect={(slug) => navigate(`/experiments/${slug}`)}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="mt-12 flex items-center justify-center gap-2">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            className="p-2.5 rounded-xl bg-white dark:bg-[#141926] border border-black/10 dark:border-white/10 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer shadow-2xs"
          >
            <ChevronLeft className="w-4 h-4 text-[#15161A] dark:text-white" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => setCurrentPage(page)}
              className={`w-9 h-9 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                currentPage === page
                  ? 'bg-[#15161A] text-white dark:bg-white dark:text-[#15161A] shadow-sm'
                  : 'bg-white dark:bg-[#141926] border border-black/10 dark:border-white/10 text-[#77766F] hover:text-[#15161A] dark:hover:text-white'
              }`}
            >
              {page}
            </button>
          ))}

          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            className="p-2.5 rounded-xl bg-white dark:bg-[#141926] border border-black/10 dark:border-white/10 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer shadow-2xs"
          >
            <ChevronRight className="w-4 h-4 text-[#15161A] dark:text-white" />
          </button>
        </div>
      )}

      {/* Filter Popover / Drawer Dialog */}
      <GlassDialog
        isOpen={showFilterDrawer}
        onClose={() => setShowFilterDrawer(false)}
        title="Filter Practicals"
        subtitle="Narrow by physics discipline, difficulty, or methodology"
        maxWidth="max-w-md"
      >
        <div className="space-y-6">
          {/* Difficulty Group */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono mb-2.5">
              Difficulty Level
            </h4>
            <div className="flex flex-wrap gap-2">
              {['all', 'Easy', 'Medium', 'Hard'].map((diff) => (
                <button
                  key={diff}
                  type="button"
                  onClick={() => setSelectedDifficulty(diff)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                    selectedDifficulty === diff
                      ? 'bg-[#15161A] dark:bg-white text-white dark:text-[#15161A] shadow-sm'
                      : 'bg-white dark:bg-[#1E2436] border border-black/10 dark:border-white/10 text-[#77766F] hover:bg-black/5 dark:hover:bg-white/10'
                  }`}
                >
                  {diff === 'all' ? 'All Difficulties' : diff}
                </button>
              ))}
            </div>
          </div>

          {/* Category Group */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono mb-2.5">
              Category
            </h4>
            <div className="flex flex-wrap gap-2">
              {['all', 'Verification', 'Measurement', 'Observation'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#15161A] dark:bg-white text-white dark:text-[#15161A] shadow-sm'
                      : 'bg-white dark:bg-[#1E2436] border border-black/10 dark:border-white/10 text-[#77766F] hover:bg-black/5 dark:hover:bg-white/10'
                  }`}
                >
                  {cat === 'all' ? 'All Categories' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-black/5 dark:border-white/10 flex items-center justify-between">
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs text-[#77766F] hover:text-red-500 transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
            <button
              type="button"
              onClick={() => setShowFilterDrawer(false)}
              className="px-6 py-2.5 rounded-full bg-[#15161A] dark:bg-white text-white dark:text-[#15161A] text-xs font-semibold shadow-sm cursor-pointer"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </GlassDialog>

    </div>
  );
};
