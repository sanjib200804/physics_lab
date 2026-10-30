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
        onClick={() => onSelect(targetSlug)}
        className="tactile-card group flex flex-col h-full rounded-3xl overflow-hidden cursor-pointer"
      >
        <div className="relative h-64 sm:h-72 overflow-hidden bg-slate-900">
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          
          <div className="absolute top-4 left-4 flex items-center gap-2">
            {featured && (
              <span className="px-3 py-1 rounded-full text-[11px] font-bold text-white tracking-wider font-scientific-mono bg-black/60 backdrop-blur-md border border-white/20">
                FEATURED
              </span>
            )}
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold backdrop-blur-md border ${badgeStyle}`}>
              {topicLabel}
            </span>
          </div>

          <div className="absolute top-4 right-4" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => onToggleBookmark(id)}
              aria-label="Bookmark experiment"
              className={`p-2 rounded-full transition-colors cursor-pointer ${
                isBookmarked
                  ? 'text-white bg-[#3569FF] shadow-sm'
                  : 'text-white bg-black/40 backdrop-blur-md hover:bg-black/60'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        <div className="p-6 flex-1 flex flex-col justify-between">
          <div>
            <div className="mb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono">
                {topicLabel}
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-extrabold text-[#15161A] dark:text-white font-sans tracking-tight group-hover:text-[#3569FF] transition-colors mb-2">
              {title}
            </h3>

            <p className="text-xs sm:text-sm text-[#77766F] dark:text-[#8E93A2] leading-relaxed mb-4 line-clamp-3">
              {tagline}
            </p>
          </div>

          <div className="pt-4 border-t border-black/5 dark:border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3 text-xs text-[#77766F] font-scientific-mono">
              <span className="flex items-center gap-1.5 font-medium">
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
                  className="p-2 rounded-xl bg-black/5 dark:bg-white/5 text-[#15161A] dark:text-white hover:text-[#3569FF] transition-colors cursor-pointer"
                  title="Quick View"
                >
                  <Eye className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => onSelect(targetSlug)}
                className="w-8 h-8 rounded-full bg-[#15161A] dark:bg-white text-white dark:text-[#15161A] flex items-center justify-center group-hover:scale-105 transition-transform cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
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
        onClick={() => onSelect(targetSlug)}
        className="tactile-card group p-4 rounded-2xl flex items-center justify-between gap-3 hover:-translate-y-0.5 transition-all cursor-pointer shadow-2xs"
      >
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-slate-800">
            <img src={image} alt={title} className="w-full h-full object-cover" />
          </div>
          <div>
            <span className="text-[10px] text-[#77766F] font-semibold font-scientific-mono uppercase block">
              {topicLabel}
            </span>
            <h5 className="text-sm font-bold text-[#15161A] dark:text-white line-clamp-1 group-hover:text-[#3569FF] transition-colors">
              {title}
            </h5>
            <span className="text-[10px] text-[#77766F]">{duration} • {difficulty}</span>
          </div>
        </div>

        <ArrowRight className="w-4 h-4 text-[#77766F] group-hover:text-[#3569FF] group-hover:translate-x-1 transition-all shrink-0" />
      </div>
    );
  }

  // Default: Standard Editorial Card (matching reference sheet library & home cards)
  return (
    <div
      onClick={() => onSelect(targetSlug)}
      className="tactile-card group flex flex-col h-full rounded-3xl overflow-hidden cursor-pointer"
    >
      {/* Cover Image */}
      <div className="relative h-44 sm:h-48 overflow-hidden bg-slate-900">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
          <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold backdrop-blur-md border ${badgeStyle}`}>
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
        <div className="absolute bottom-3 left-3">
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-black/50 text-white backdrop-blur-md font-scientific-mono">
            {difficulty} • {category}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono">
              {topicLabel}
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-[#15161A] dark:text-white font-sans tracking-tight group-hover:text-[#3569FF] transition-colors mb-1.5 line-clamp-1">
            {title}
          </h3>
          <p className="text-xs text-[#77766F] dark:text-[#8E93A2] line-clamp-2 leading-relaxed mb-4">
            {tagline}
          </p>
        </div>

        {/* Card Footer */}
        <div className="pt-3 border-t border-black/5 dark:border-white/10 flex items-center justify-between text-xs text-[#77766F] font-scientific-mono">
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#3569FF]" />
            {duration}
          </span>

          <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
            {onQuickView && (
              <button
                type="button"
                onClick={() => onQuickView(experiment)}
                className="text-[11px] text-[#77766F] hover:text-[#3569FF] flex items-center gap-1 cursor-pointer"
              >
                <Eye className="w-3 h-3" />
                <span>Quick View</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onSelect(targetSlug)}
              className="w-7 h-7 rounded-full bg-[#15161A] dark:bg-white flex items-center justify-center text-white dark:text-[#15161A] group-hover:scale-105 transition-transform cursor-pointer"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
