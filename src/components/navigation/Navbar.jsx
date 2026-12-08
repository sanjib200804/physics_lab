import { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  Bookmark,
  Sun,
  Moon,
  Menu,
  X,
  Atom,
  ArrowRight,
} from 'lucide-react';
import { GlassNav } from '../glass/GlassNav';
import { ShimmerButton } from '../ui/shimmer-button';

export const Navbar = ({
  onOpenSearch,
  bookmarksCount = 0,
  theme,
  onToggleTheme,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll and handle escape key when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const [prevPath, setPrevPath] = useState(location.pathname);
  if (prevPath !== location.pathname) {
    setPrevPath(location.pathname);
    setMobileMenuOpen(false);
  }

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/experiments', label: 'Experiments' },
    { to: '/topics', label: 'Topics' },
    { to: '/resources', label: 'Resources' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <GlassNav scrolled={scrolled}>
        <div className="px-3 sm:px-6 flex items-center justify-between">
          
          {/* Brand Mark */}
          <Link
            to="/"
            className="flex items-center gap-2.5 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3569FF] rounded-lg cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-[#15161A] dark:bg-white p-0.5 shadow-sm group-hover:scale-105 transition-transform duration-200">
              <div className="w-full h-full bg-white dark:bg-[#141926] rounded-[10px] flex items-center justify-center">
                <Atom className="w-5 h-5 text-[#15161A] dark:text-white group-hover:rotate-45 transition-transform duration-500" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold tracking-wider text-base sm:text-lg text-[#15161A] dark:text-white uppercase font-sans">
                PHYSICA
              </span>
              <span className="text-[9px] tracking-widest uppercase text-[#77766F] font-scientific-mono -mt-1">
                Observatory
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/90 dark:bg-[#141926]/90 px-3 py-1 rounded-full border border-black/10 dark:border-white/10 shadow-2xs">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 relative ${
                    isActive
                      ? 'text-[#15161A] dark:text-white'
                      : 'text-[#77766F] hover:text-[#15161A] dark:hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-[#3569FF] rounded-full" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Controls: Search, Bookmarks, Theme, CTA (Desktop) + Hamburger (Mobile) */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Search Trigger */}
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search experiments"
              className="hidden lg:inline-flex p-2.5 rounded-xl bg-white/80 dark:bg-[#141926]/80 border border-black/10 dark:border-white/10 text-[#77766F] hover:text-[#15161A] dark:hover:text-white hover:bg-white transition-all cursor-pointer shadow-2xs"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Bookmarks Counter (navigates to /saved) */}
            <Link
              to="/saved"
              aria-label="View saved experiments"
              className="hidden lg:inline-flex relative p-2.5 rounded-xl bg-white/80 dark:bg-[#141926]/80 border border-black/10 dark:border-white/10 text-[#77766F] hover:text-[#15161A] dark:hover:text-white hover:bg-white transition-all cursor-pointer shadow-2xs"
            >
              <Bookmark className="w-4 h-4" />
              {bookmarksCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#3569FF] text-white text-[9px] font-bold rounded-full flex items-center justify-center border-2 border-white dark:border-[#141926]">
                  {bookmarksCount}
                </span>
              )}
            </Link>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle color theme"
              className="hidden lg:inline-flex p-2.5 rounded-xl bg-white/80 dark:bg-[#141926]/80 border border-black/10 dark:border-white/10 text-[#77766F] hover:text-[#15161A] dark:hover:text-white hover:bg-white transition-all cursor-pointer shadow-2xs"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Primary Action Button: Explore Experiments */}
            <ShimmerButton
              type="button"
              onClick={() => navigate('/experiments')}
              shimmerColor="#60A5FA"
              background="#15161A"
              className="hidden lg:inline-flex h-9 px-4 py-2 text-xs font-semibold shadow-sm gap-2"
            >
              <span>Explore Experiments</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </ShimmerButton>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 rounded-xl bg-white/80 dark:bg-[#141926]/80 border border-black/10 dark:border-white/10 text-[#15161A] dark:text-white hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </GlassNav>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-40 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-[#15161A]/60 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-24 left-4 right-4 bg-white dark:bg-[#141926] rounded-3xl p-6 shadow-2xl border border-black/10 dark:border-white/10 max-h-[80vh] overflow-y-auto"
            >
              <div className="flex flex-col space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#77766F] mb-2 font-scientific-mono">
                  Navigation
                </p>
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-[#15161A] text-white font-semibold shadow-sm'
                          : 'text-[#15161A] dark:text-white hover:bg-black/5 dark:hover:bg-white/5'
                      }`
                    }
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-4 h-4 opacity-70" />
                  </NavLink>
                ))}

                <div className="pt-4 mt-2 border-t border-black/5 dark:border-white/10 flex flex-col gap-2">
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenSearch();
                      }}
                      className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-black/10 dark:border-white/10 text-xs font-semibold text-[#15161A] dark:text-white cursor-pointer"
                    >
                      <Search className="w-3.5 h-3.5" />
                      <span>Search</span>
                    </button>
                    <Link
                      to="/saved"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-black/10 dark:border-white/10 text-xs font-semibold text-[#15161A] dark:text-white"
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      <span>Saved{bookmarksCount > 0 ? ` (${bookmarksCount})` : ''}</span>
                    </Link>
                    <button
                      type="button"
                      onClick={onToggleTheme}
                      className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-black/10 dark:border-white/10 text-xs font-semibold text-[#15161A] dark:text-white cursor-pointer"
                    >
                      {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                      <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
                    </button>
                  </div>

                  <ShimmerButton
                    type="button"
                    onClick={() => {
                      navigate('/experiments');
                      setMobileMenuOpen(false);
                    }}
                    shimmerColor="#60A5FA"
                    background="#15161A"
                    className="w-full py-3 text-sm font-semibold shadow-sm"
                  >
                    Explore Experiments
                  </ShimmerButton>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
