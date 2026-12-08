import { Bookmark, Clock, ArrowRight, Eye } from 'lucide-react';

export const ExperimentCard = ({
  experiment,
  variant = 'editorial', // 'feature' | 'editorial' | 'compact'
  isBookmarked = false,
  onToggleBookmark,
  onSelect,
  onQuickView,
}) => {
  const {
    id,
    slug,
    title,
    topicLabel,
    difficulty,
    duration,
    category,
    tagline,
    image,
    featured,
  } = experiment;

  const topicColorBadges = {
    Mechanics: 'bg-[#3569FF]/10 text-[#3569FF] border-[#3569FF]/20',
    Optics: 'bg-[#8055ED]/10 text-[#8055ED] border-[#8055ED]/20',
    Electricity: 'bg-[#D97706]/10 text-[#D97706] border-[#D97706]/20',
    Magnetism: 'bg-[#10B981]/10 text-[#10B981] border-[#10B981]/20',
    'Waves and Sound': 'bg-[#06B6D4]/10 text-[#06B6D4] border-[#06B6D4]/20',
    Waves: 'bg-[#06B6D4]/10 text-[#06B6D4] border-[#06B6D4]/20',
    'Modern Physics': 'bg-[#6366F1]/10 text-[#6366F1] border-[#6366F1]/20',
    'Heat and Thermodynamics': 'bg-[#EF4444]/10 text-[#EF4444] border-[#EF4444]/20',
  };

  const badgeStyle = topicColorBadges[topicLabel] || 'bg-[#3569FF]/10 text-[#3569FF] border-[#3569FF]/20';
  const targetSlug = slug || id;

  // Variant: Feature Card (large prominent card, e.g. left column in Library or featured section)
  if (variant === 'feature') {
    return (
      <div
        className="experiment-card-anim-wrapper h-full will-change-transform"
        data-variant="feature"
        data-experiment-id={id}
      >
        <div
          onClick={() => onSelect(targetSlug)}
          className="tactile-card group flex flex-col h-full rounded-3xl overflow-hidden cursor-pointer hover:-translate-y-1.5 hover:shadow-xl hover:border-[#3569FF]/30 dark:hover:border-[#3569FF]/40 transition-all duration-300"
        >
          {/* Scientific Image Wrapper with Proportional Height & Top-Only Corner Radius */}
          <div className="card-image-wrapper relative h-44 sm:h-56 lg:h-64 overflow-hidden bg-slate-900 rounded-t-3xl rounded-b-none shrink-0">
            <img
              src={image}
              alt={title}
              loading="lazy"
              className="card-image-img w-full h-full object-cover group-hover:scale-106 transition-transform duration-700 ease-out will-change-transform"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />
            
            {/* Top Badges */}
            <div className="card-badge absolute top-3 sm:top-4 left-3 sm:left-4 flex items-center gap-2 z-10">
              {featured && (
                <span className="px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-[11px] font-bold text-white tracking-wider font-scientific-mono bg-black/60 backdrop-blur-md border border-white/20">
                  FEATURED
                </span>
              )}
              <span className={`px-2.5 py-0.5 rounded-full text-[11px] sm:text-xs font-semibold backdrop-blur-md border ${badgeStyle}`}>
                {topicLabel}
              </span>
            </div>

            <div className="absolute top-3 sm:top-4 right-3 sm:right-4 z-10" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => onToggleBookmark(id)}
                aria-label="Bookmark experiment"
                className={`p-1.5 sm:p-2 rounded-full transition-colors cursor-pointer ${
                  isBookmarked
                    ? 'text-white bg-[#3569FF] shadow-sm'
                    : 'text-white bg-black/40 backdrop-blur-md hover:bg-black/60'
                }`}
              >
                <Bookmark className={`w-3.5 sm:w-4 h-3.5 sm:h-4 ${isBookmarked ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          {/* Card Body with Responsive Spacing */}
          <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono">
                  {topicLabel}
                </span>
                <span className="text-[10px] font-scientific-mono px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/5 text-[#77766F]">
                  {difficulty} • {category}
                </span>
              </div>

              {/* Accent Line drawing effect on scroll entrance */}
              <div className="card-accent-line h-0.5 w-full bg-gradient-to-r from-[#3569FF] to-[#8055ED] mb-3 sm:mb-3.5 rounded-full opacity-70" />

              <h3 className="card-title text-lg sm:text-2xl font-extrabold text-[#15161A] dark:text-white font-sans tracking-tight group-hover:text-[#3569FF] transition-colors mb-1.5 sm:mb-2 line-clamp-2">
                {title}
              </h3>

              <p className="card-tagline text-xs sm:text-sm text-[#77766F] dark:text-[#8E93A2] leading-relaxed mb-3 sm:mb-4 line-clamp-2 sm:line-clamp-3">
                {tagline}
              </p>
            </div>

            {/* Card Footer / Metadata */}
            <div className="card-meta pt-3 sm:pt-4 border-t border-black/5 dark:border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5 sm:gap-3 text-xs text-[#77766F] font-scientific-mono">
                <span className="flex items-center gap-1.5 font-medium group-hover:text-[#15161A] dark:group-hover:text-white transition-colors">
                  <Clock className="w-3.5 h-3.5 text-[#3569FF]" />
                  {duration}
                </span>
                <span>•</span>
                <span>{difficulty}</span>
              </div>

              <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                {onQuickView && (
                  <button
                    type="button"
                    onClick={() => onQuickView(experiment)}
                    className="p-1.5 sm:p-2 rounded-xl bg-black/5 dark:bg-white/5 text-[#15161A] dark:text-white hover:text-[#3569FF] transition-colors cursor-pointer"
                    title="Quick View"
                  >
                    <Eye className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onSelect(targetSlug)}
                  className="w-7 sm:w-8 h-7 sm:h-8 rounded-full bg-[#15161A] dark:bg-white text-white dark:text-[#15161A] flex items-center justify-center group-hover:scale-105 group-hover:bg-[#3569FF] dark:group-hover:bg-[#3569FF] group-hover:text-white transition-all cursor-pointer shadow-sm"
                >
                  <ArrowRight className="w-3.5 sm:w-4 h-3.5 sm:h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Variant: Compact Card (for detail page related or small previews)
  if (variant === 'compact') {
    return (
      <div
        className="experiment-card-anim-wrapper will-change-transform"
        data-variant="compact"
        data-experiment-id={id}
      >
        <div
          onClick={() => onSelect(targetSlug)}
          className="tactile-card group p-4 rounded-2xl flex items-center justify-between gap-3 hover:-translate-y-1 hover:shadow-md hover:border-[#3569FF]/30 transition-all cursor-pointer shadow-2xs"
        >
          <div className="flex items-center gap-3">
            <div className="card-image-wrapper w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-slate-800">
              <img src={image} alt={title} className="card-image-img w-full h-full object-cover" />
            </div>
            <div>
              <span className="card-badge text-[10px] text-[#77766F] font-semibold font-scientific-mono uppercase block">
                {topicLabel}
              </span>
              <h5 className="card-title text-sm font-bold text-[#15161A] dark:text-white line-clamp-1 group-hover:text-[#3569FF] transition-colors">
                {title}
              </h5>
              <span className="card-meta text-[10px] text-[#77766F]">{duration} • {difficulty}</span>
            </div>
          </div>

          <ArrowRight className="w-4 h-4 text-[#77766F] group-hover:text-[#3569FF] group-hover:translate-x-1 transition-all shrink-0" />
        </div>
      </div>
    );
  }

  // Default: Standard Editorial Card (matching reference sheet library & home cards)
  return (
    <div
      className="experiment-card-anim-wrapper h-full will-change-transform"
      data-variant="editorial"
      data-experiment-id={id}
    >
      <div
        onClick={() => onSelect(targetSlug)}
        className="tactile-card group flex flex-col h-full rounded-3xl overflow-hidden cursor-pointer hover:-translate-y-1.5 hover:shadow-xl hover:border-[#3569FF]/30 dark:hover:border-[#3569FF]/40 transition-all duration-300"
      >
        {/* Cover Image Wrapper with Mask & Proportional Resizing */}
        <div className="card-image-wrapper relative h-36 sm:h-44 lg:h-48 overflow-hidden bg-slate-900 rounded-t-3xl rounded-b-none shrink-0">
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="card-image-img w-full h-full object-cover group-hover:scale-106 transition-transform duration-700 ease-out will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-85 pointer-events-none" />

          {/* Top Badges */}
          <div className="card-badge absolute top-3 left-3 right-3 flex items-center justify-between z-10">
            <span className={`px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-semibold backdrop-blur-md border ${badgeStyle}`}>
              {topicLabel}
            </span>

            <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => onToggleBookmark(id)}
                aria-label="Bookmark experiment"
                className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                  isBookmarked
                    ? 'text-white bg-[#3569FF] shadow-sm'
                    : 'text-white/90 hover:text-white bg-black/40 backdrop-blur-md'
                }`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          {/* Category Pill at bottom of image */}
          <div className="absolute bottom-2.5 left-3 z-10">
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-black/50 text-white backdrop-blur-md font-scientific-mono">
              {difficulty} • {category}
            </span>
          </div>
        </div>

        {/* Card Body with Responsive Spacing */}
        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
          <div>
            <div className="mb-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono">
                {topicLabel}
              </span>
            </div>

            <h3 className="card-title text-base sm:text-lg font-bold text-[#15161A] dark:text-white font-sans tracking-tight group-hover:text-[#3569FF] transition-colors mb-1.5 line-clamp-1">
              {title}
            </h3>
            <p className="card-tagline text-xs text-[#77766F] dark:text-[#8E93A2] line-clamp-2 leading-relaxed mb-3 sm:mb-4">
              {tagline}
            </p>
          </div>

          {/* Card Footer */}
          <div className="card-meta pt-2.5 sm:pt-3 border-t border-black/5 dark:border-white/10 flex items-center justify-between text-xs text-[#77766F] font-scientific-mono">
            <span className="flex items-center gap-1.5 group-hover:text-[#15161A] dark:group-hover:text-white transition-colors">
              <Clock className="w-3.5 h-3.5 text-[#3569FF]" />
              {duration}
            </span>

            <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
              {onQuickView && (
                <button
                  type="button"
                  onClick={() => onQuickView(experiment)}
                  className="text-[11px] text-[#77766F] hover:text-[#3569FF] flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <Eye className="w-3 h-3" />
                  <span>Quick View</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => onSelect(targetSlug)}
                className="w-7 h-7 rounded-full bg-[#15161A] dark:bg-white flex items-center justify-center text-white dark:text-[#15161A] group-hover:scale-105 group-hover:bg-[#3569FF] dark:group-hover:bg-[#3569FF] group-hover:text-white transition-all cursor-pointer shadow-xs"
              >
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
