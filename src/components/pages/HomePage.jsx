import { useNavigate } from 'react-router-dom';
import { HeroSection } from '../hero/HeroSection';
import { FeaturedExperimentsSection } from '../sections/FeaturedExperimentsSection';

export const HomePage = ({
  bookmarks,
  onToggleBookmark,
}) => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col w-full overflow-hidden">
      <HeroSection
        onExploreExperiments={() => navigate('/experiments')}
      />

      <FeaturedExperimentsSection
        bookmarks={bookmarks}
        onToggleBookmark={onToggleBookmark}
      />
    </div>
  );
};
