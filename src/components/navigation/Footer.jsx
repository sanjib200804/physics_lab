import { Link } from 'react-router-dom';
import { Atom, Globe, Mail, Share2 } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="w-full bg-[#EAE6DD]/40 dark:bg-[#0D111A] border-t border-black/5 dark:border-white/10 pt-12 pb-8 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-black/5 dark:border-white/10">
          
          {/* Brand & Mission (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#15161A] dark:bg-white p-0.5 shadow-sm">
                <div className="w-full h-full bg-[#F3F0E8] dark:bg-[#141926] rounded-[10px] flex items-center justify-center">
                  <Atom className="w-5 h-5 text-[#15161A] dark:text-white" />
                </div>
              </div>
              <span className="font-extrabold tracking-wider text-lg text-[#15161A] dark:text-white uppercase font-sans">
                PHYSICA
              </span>
            </Link>

            <p className="text-xs sm:text-sm text-[#77766F] dark:text-[#8E93A2] max-w-sm leading-relaxed">
              Explore the invisible forces, elegant laws, and experiments that explain our universe. An immersive interactive laboratory observatory.
            </p>
          </div>

          {/* Quick Links (4 cols) */}
          <div className="md:col-span-4 grid grid-cols-2 gap-6 text-xs font-semibold">
            <div className="space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono block">
                Observatory
              </span>
              <ul className="space-y-2.5">
                <li>
                  <Link to="/" className="text-[#15161A] dark:text-white hover:text-[#3569FF] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="text-[#15161A] dark:text-white hover:text-[#3569FF] transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/experiments" className="text-[#15161A] dark:text-white hover:text-[#3569FF] transition-colors">
                    Experiments
                  </Link>
                </li>
                <li>
                  <Link to="/components" className="text-[#15161A] dark:text-white hover:text-[#3569FF] transition-colors">
                    Components & UI
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono block">
                Resources
              </span>
              <ul className="space-y-2.5">
                <li>
                  <Link to="/topics" className="text-[#15161A] dark:text-white hover:text-[#3569FF] transition-colors">
                    Topics
                  </Link>
                </li>
                <li>
                  <Link to="/resources" className="text-[#15161A] dark:text-white hover:text-[#3569FF] transition-colors">
                    Resources
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-[#15161A] dark:text-white hover:text-[#3569FF] transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Connect & Social (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#77766F] font-scientific-mono block">
              Connect
            </span>
            <div className="flex items-center gap-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-white dark:bg-[#141926] border border-black/10 dark:border-white/10 flex items-center justify-center text-[#77766F] hover:text-[#15161A] dark:hover:text-white transition-colors"
                aria-label="GitHub Repository"
              >
                <Globe className="w-4 h-4" />
              </a>
              <Link
                to="/contact"
                className="w-9 h-9 rounded-xl bg-white dark:bg-[#141926] border border-black/10 dark:border-white/10 flex items-center justify-center text-[#77766F] hover:text-[#15161A] dark:hover:text-white transition-colors"
                aria-label="Contact Email"
              >
                <Mail className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({ title: 'PHYSICA', url: window.location.href });
                  }
                }}
                className="w-9 h-9 rounded-xl bg-white dark:bg-[#141926] border border-black/10 dark:border-white/10 flex items-center justify-center text-[#77766F] hover:text-[#15161A] dark:hover:text-white transition-colors cursor-pointer"
                aria-label="Share platform"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Sub-footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#77766F] font-scientific-mono">
          <span>Explore the laws that shape our world.</span>
          <span>&copy; {new Date().getFullYear()} PHYSICA. Educational platform for physics learners.</span>
        </div>

      </div>
    </footer>
  );
};
