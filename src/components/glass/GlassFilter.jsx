export const GlassFilter = ({
  label,
  active = false,
  count,
  onClick,
  icon: Icon,
  className = '',
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
        active
          ? 'bg-[#121212] dark:bg-white text-white dark:text-[#121212] shadow-sm'
          : 'bg-white/80 dark:bg-[#1E1E1C]/80 border border-black/10 dark:border-white/10 text-[#4A4A48] dark:text-[#B8B6B0] hover:text-[#121212] dark:hover:text-white hover:bg-white'
      } ${className}`}
    >
      {Icon && <Icon className={`w-3.5 h-3.5 ${active ? 'text-white dark:text-[#121212]' : 'text-[#787672]'}`} />}
      <span>{label}</span>
      {count !== undefined && (
        <span
          className={`text-[10px] px-1.5 py-0.5 rounded-full ${
            active ? 'bg-white/20 dark:bg-black/20 text-white dark:text-[#121212]' : 'bg-black/5 dark:bg-white/10 text-[#787672]'
          }`}
        >
          {count}
        </span>
      )}
    </button>
  );
};
