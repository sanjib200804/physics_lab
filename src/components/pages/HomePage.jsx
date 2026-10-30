import { useNavigate } from 'react-router-dom';
import { HeroSection } from '../hero/HeroSection';
import { FeaturedExperimentsSection } from '../sections/FeaturedExperimentsSection';
import { WhyExperimentsSection } from '../sections/WhyExperimentsSection';
import { TopicShowcaseSection } from '../sections/TopicShowcaseSection';
import { ScientificDataVizSection } from '../sections/ScientificDataVizSection';
import { HowItWorksSection } from '../sections/HowItWorksSection';
import { LearningResourcesSection } from '../sections/LearningResourcesSection';
import { CinematicCTASection } from '../sections/CinematicCTASection';

export const HomePage = ({
  bookmarks,
  onToggleBookmark,
  onQuickView,
}) => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Signature Hero Section */}
      <HeroSection
        onExploreExperiments={() => navigate('/experiments')}
        onDiscoverPhysics={() => navigate('/about')}
        onSelectTopic={(topicId) => navigate(`/topics/${topicId}`)}
      />

      {/* Section A: Featured Experiments with Asymmetric Composition */}
      <FeaturedExperimentsSection
        bookmarks={bookmarks}
        onToggleBookmark={onToggleBookmark}
        onQuickView={onQuickView}
      />

      {/* Why Learn Through Experiments? */}
      <WhyExperimentsSection />

      {/* Section B: Scientific Disciplines Exploration */}
      <TopicShowcaseSection />

      {/* Section D: Scientific Data Visualization Interactive Laboratory */}
      <ScientificDataVizSection />

      {/* Section 4: How It Works Methodology */}
      <div id="methodology-section">
        <HowItWorksSection />
      </div>

      {/* Section 5: Learning Resources Companion */}
      <LearningResourcesSection />

      {/* Section E: Cinematic Closing Transition */}
      <CinematicCTASection />
    </div>
  );
};
