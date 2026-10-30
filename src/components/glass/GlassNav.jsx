export const GlassNav = ({ children, className = '', scrolled = false, ...props }) => {
  return (
    <header
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 w-[94%] max-w-6xl rounded-2xl glass-nav ${
        scrolled ? 'py-2.5 shadow-xl border-opacity-90' : 'py-3.5 shadow-md'
      } ${className}`}
      {...props}
    >
      {children}
    </header>
  );
};
