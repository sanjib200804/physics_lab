export const GlassPanel = ({
  children,
  className = '',
  depth = 1,
  hoverable = false,
  ...props
}) => {
  const depthClasses = {
    1: 'shadow-sm',
    2: 'shadow-md',
    3: 'shadow-xl',
  };

  const hoverClasses = hoverable
    ? 'hover:-translate-y-1 hover:shadow-lg transition-all duration-300'
    : '';

  return (
    <div
      className={`glass-panel rounded-2xl ${depthClasses[depth] || ''} ${hoverClasses} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
