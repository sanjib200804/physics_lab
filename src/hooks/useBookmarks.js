import { useState, useEffect } from 'react';

const STORAGE_KEY = 'physica_bookmarked_experiments';

export const useBookmarks = () => {
  const [bookmarks, setBookmarks] = useState(() => {
    if (typeof window === 'undefined') return [];
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : ['pendulum-gravity', 'refraction-glass-slab'];
    } catch {
      return ['pendulum-gravity', 'refraction-glass-slab'];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
    } catch (e) {
      console.error('Failed to save bookmarks to localStorage', e);
    }
  }, [bookmarks]);

  const toggleBookmark = (id) => {
    setBookmarks((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const clearAllBookmarks = () => {
    setBookmarks([]);
  };

  const isBookmarked = (id) => bookmarks.includes(id);

  return {
    bookmarks,
    toggleBookmark,
    clearAllBookmarks,
    isBookmarked,
    count: bookmarks.length,
  };
};
