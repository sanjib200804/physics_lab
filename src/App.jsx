import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useLenis } from './hooks/useLenis';
import { useTheme } from './hooks/useTheme';
import { useBookmarks } from './hooks/useBookmarks';
import { Navbar } from './components/navigation/Navbar';
import { Footer } from './components/navigation/Footer';
import { SearchModal } from './components/navigation/SearchModal';
import { QuickViewModal } from './components/library/QuickViewModal';

// Pages
import { HomePage } from './components/pages/HomePage';
import { LibraryPage } from './components/pages/LibraryPage';
import { DetailPage } from './components/pages/DetailPage';
import { TopicsPage } from './components/pages/TopicsPage';
import { TopicDetailPage } from './components/pages/TopicDetailPage';
import { ResourcesPage } from './components/pages/ResourcesPage';
import { SavedPage } from './components/pages/SavedPage';
import { ContactPage } from './components/pages/ContactPage';
import { ComponentsPage } from './components/pages/ComponentsPage';
import { NotFoundPage } from './components/pages/NotFoundPage';
import { MobileBottomNav } from './components/navigation/MobileBottomNav';
import PNJunctionExperimentPage from './components/experiments/pn-junction/PNJunctionExperimentPage';
import PlanckLEDExperimentPage from './components/experiments/planck-led/PlanckLEDExperimentPage';

// Scroll restoration component
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

function MainLayout() {
  // Initialize Lenis smooth scroll linked to GSAP ScrollTrigger
  useLenis(true);

  const { theme, toggleTheme } = useTheme();
  const { bookmarks, toggleBookmark, clearAllBookmarks, count: bookmarksCount } = useBookmarks();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewExperiment, setQuickViewExperiment] = useState(null);

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#0D111A] text-[#15161A] dark:text-[#F3F0E8] transition-colors duration-300">
      <ScrollToTop />

      {/* Floating Glass Navigation */}
      <Navbar
        onOpenSearch={() => setIsSearchOpen(true)}
        bookmarksCount={bookmarksCount}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                bookmarks={bookmarks}
                onToggleBookmark={toggleBookmark}
                onQuickView={(exp) => setQuickViewExperiment(exp)}
              />
            }
          />
          <Route
            path="/experiments"
            element={
              <LibraryPage
                bookmarks={bookmarks}
                onToggleBookmark={toggleBookmark}
                onQuickView={(exp) => setQuickViewExperiment(exp)}
              />
            }
          />
          <Route
            path="/experiments/pn-junction-diode"
            element={
              <PNJunctionExperimentPage
                bookmarks={bookmarks}
                onToggleBookmark={toggleBookmark}
              />
            }
          />
          <Route
            path="/experiments/17"
            element={
              <PNJunctionExperimentPage
                bookmarks={bookmarks}
                onToggleBookmark={toggleBookmark}
              />
            }
          />
          <Route
            path="/experiments/planck-constant-led"
            element={
              <PlanckLEDExperimentPage
                bookmarks={bookmarks}
                onToggleBookmark={toggleBookmark}
              />
            }
          />
          <Route
            path="/experiments/10"
            element={
              <PlanckLEDExperimentPage
                bookmarks={bookmarks}
                onToggleBookmark={toggleBookmark}
              />
            }
          />
          <Route
            path="/experiments/:slug"
            element={
              <DetailPage
                bookmarks={bookmarks}
                onToggleBookmark={toggleBookmark}
              />
            }
          />
          <Route path="/topics" element={<TopicsPage />} />
          <Route
            path="/topics/:slug"
            element={
              <TopicDetailPage
                bookmarks={bookmarks}
                onToggleBookmark={toggleBookmark}
                onQuickView={(exp) => setQuickViewExperiment(exp)}
              />
            }
          />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route
            path="/saved"
            element={
              <SavedPage
                bookmarks={bookmarks}
                onToggleBookmark={toggleBookmark}
                onClearAllBookmarks={clearAllBookmarks}
                onQuickView={(exp) => setQuickViewExperiment(exp)}
              />
            }
          />
          <Route path="/contact" element={<ContactPage />} />
          <Route
            path="/components"
            element={
              <ComponentsPage
                bookmarks={bookmarks}
                onToggleBookmark={toggleBookmark}
                onQuickView={(exp) => setQuickViewExperiment(exp)}
              />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      {/* Floating Bottom Nav for Mobile */}
      <MobileBottomNav
        onOpenSearch={() => setIsSearchOpen(true)}
        bookmarksCount={bookmarksCount}
      />

      {/* Scientific Footer */}
      <Footer />

      {/* Global Modals */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />

      <QuickViewModal
        experiment={quickViewExperiment}
        isOpen={!!quickViewExperiment}
        onClose={() => setQuickViewExperiment(null)}
        onOpenFullDetail={(slug) => {
          setQuickViewExperiment(null);
          window.location.href = `/experiments/${slug}`;
        }}
        isBookmarked={quickViewExperiment ? bookmarks.includes(quickViewExperiment.id) : false}
        onToggleBookmark={toggleBookmark}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MainLayout />
    </BrowserRouter>
  );
}
