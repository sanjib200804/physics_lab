import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { EXPERIMENTS_DATA } from '../../data/experimentsData';
import { ExperimentCard } from '../library/ExperimentCard';
import { initChapterTransition } from '../../animations/scrollScenes';
import { animateCardsEntrance } from '../../animations/cardAnimations';

export const FeaturedExperimentsSection = ({
  bookmarks,
  onToggleBookmark,
  onQuickView,
}) => {
  const containerRef = useRef(null);
  const navigate = useNavigate();
  const featured = EXPERIMENTS_DATA.filter((e) => e.featured);

  useEffect(() => {
    const chapterCtx = initChapterTransition(containerRef.current);
    const cardsCtx = animateCardsEntrance(containerRef.current, '.featured-card-wrapper');

    return () => {
      chapterCtx?.revert();
      cardsCtx?.revert();
    };
  }, []);

  return (
    <section
      id="featured-section"
      ref={containerRef}
      className="pt-6 pb-12 lg:pt-8 lg:pb-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      {/* Chapter Transition Header (Section A) */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2 chapter-number">
          <span className="text-xs font-bold uppercase tracking-widest text-[#3569FF] font-scientific-mono">
            01 / CURATED PRACTICALS
          </span>
          <div className="h-px bg-black/10 dark:bg-white/10 flex-1 chapter-line origin-left" />
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#15161A] dark:text-white font-sans tracking-tight chapter-title">
              Featured Experiments
            </h2>
            <p className="text-sm sm:text-base text-[#77766F] dark:text-[#8E93A2] mt-2 chapter-subtitle">
              Handpicked experiments with complete apparatus diagrams, theoretical derivations, and validated datasets.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/experiments')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#15161A] dark:text-white hover:text-[#3569FF] px-4 py-2 rounded-full bg-white dark:bg-[#141926] border border-black/10 dark:border-white/10 shadow-2xs group self-start md:self-auto shrink-0 cursor-pointer transition-colors"
          >
            <span>View All Experiments</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Varied Asymmetrical Editorial Grid Layout (matching reference library composition) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
        {/* Prominent Feature Card (span 7 cols) */}
        {featured[0] && (
          <div className="lg:col-span-7 featured-card-wrapper">
            <ExperimentCard
              experiment={featured[0]}
              variant="feature"
              isBookmarked={bookmarks.includes(featured[0].id)}
              onToggleBookmark={onToggleBookmark}
              onSelect={(slug) => navigate(`/experiments/${slug}`)}
              onQuickView={onQuickView}
            />
          </div>
        )}

        {/* Feature 2: High-contrast Editorial Card (span 5 cols) */}
        {featured[1] && (
          <div className="lg:col-span-5 featured-card-wrapper">
            <ExperimentCard
              experiment={featured[1]}
              variant="editorial"
              isBookmarked={bookmarks.includes(featured[1].id)}
              onToggleBookmark={onToggleBookmark}
              onSelect={(slug) => navigate(`/experiments/${slug}`)}
              onQuickView={onQuickView}
            />
          </div>
        )}

        {/* Feature 3: Standard Editorial Card (span 6 cols) */}
        {featured[2] && (
          <div className="lg:col-span-6 featured-card-wrapper">
            <ExperimentCard
              experiment={featured[2]}
              variant="editorial"
              isBookmarked={bookmarks.includes(featured[2].id)}
              onToggleBookmark={onToggleBookmark}
              onSelect={(slug) => navigate(`/experiments/${slug}`)}
              onQuickView={onQuickView}
            />
          </div>
        )}

        {/* Feature 4: Wide Horizontal Card (span 6 cols) */}
        {featured[3] && (
          <div className="lg:col-span-6 featured-card-wrapper">
            <ExperimentCard
              experiment={featured[3]}
              variant="editorial"
              isBookmarked={bookmarks.includes(featured[3].id)}
              onToggleBookmark={onToggleBookmark}
              onSelect={(slug) => navigate(`/experiments/${slug}`)}
              onQuickView={onQuickView}
            />
          </div>
        )}
      </div>
    </section>
  );
};
