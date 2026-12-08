import { Link } from 'react-router-dom';
import { Atom } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="w-full bg-white dark:bg-[#0D111A] border-t border-black/5 dark:border-white/10 pt-8 pb-24 lg:pb-8 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#15161A] dark:bg-white flex items-center justify-center">
            <Atom className="w-4 h-4 text-white dark:text-[#15161A]" />
          </div>
          <span className="font-extrabold tracking-wider text-sm text-[#15161A] dark:text-white uppercase font-sans">
            PHYSICA
          </span>
        </Link>

        <nav className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-[#77766F] dark:text-[#8E93A2]">
          <Link to="/" className="hover:text-[#15161A] dark:hover:text-white transition-colors">
            Home
          </Link>
          <Link to="/experiments" className="hover:text-[#15161A] dark:hover:text-white transition-colors">
            Experiments
          </Link>
          <Link to="/topics" className="hover:text-[#15161A] dark:hover:text-white transition-colors">
            Topics
          </Link>
          <Link to="/resources" className="hover:text-[#15161A] dark:hover:text-white transition-colors">
            Resources
          </Link>
          <Link to="/contact" className="hover:text-[#15161A] dark:hover:text-white transition-colors">
            Contact
          </Link>
        </nav>

        <span className="text-xs text-[#77766F] dark:text-[#8E93A2] font-scientific-mono">
          &copy; {new Date().getFullYear()} PHYSICA
        </span>
      </div>
    </footer>
  );
};
