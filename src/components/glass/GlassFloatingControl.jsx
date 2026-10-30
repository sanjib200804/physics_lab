export const GlassFloatingControl = ({
  icon: Icon,
  label,
  badge,
  active = false,
  onClick,
  className = '',
  'aria-label': ariaLabel,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel || label}
      className={`relative p-2.5 rounded-xl transition-all duration-200 flex items-center justify-center cursor-pointer ${
        active
          ? 'bg-[#121212] dark:bg-white text-white dark:text-[#121212] shadow-sm'
          : 'bg-white/80 dark:bg-[#1E1E1C]/80 border border-black/10 dark:border-white/10 text-[#4A4A48] dark:text-[#B8B6B0] hover:text-[#121212] dark:hover:text-white hover:bg-white'
      } ${className}`}
    >
      {Icon && <Icon className="w-4 h-4" />}
      {label && <span className="text-xs font-medium ml-1.5 hidden md:inline">{label}</span>}
      {badge !== undefined && badge > 0 && (
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#2563EB] text-white text-[9px] font-bold rounded-full flex items-center justify-center border-2 border-white dark:border-[#1E1E1C]">
          {badge}
        </span>
      )}
    </button>
  );
};
