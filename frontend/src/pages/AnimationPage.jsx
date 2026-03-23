import { getAnimations } from '../api/portfolioApi.js';
import AnimationCard from '../components/common/AnimationCard.jsx';
import Loader from '../components/common/Loader.jsx';
import PageShell from '../components/common/PageShell.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import usePortfolioData from '../hooks/usePortfolioData.js';

const AnimationPage = () => {
  const { data: animations, isLoading, error } = usePortfolioData(getAnimations);

  return (
    <PageShell>
      <section className="container page-hero">
        <span className="section-eyebrow">Animations</span>
        <h1>Motion studies, branded loops, reels, and interaction experiments.</h1>
        <p>
          Use this page to frame your animation work as a dedicated showcase instead of burying it inside generic
          project cards.
        </p>
      </section>

      <section className="container content-section">
        <SectionHeading
          eyebrow="Showcase"
          title="A dedicated grid for your motion direction and 3D work."
          description="Animation items are stored independently from projects so you can feature process work and standalone reels."
        />

        {isLoading ? <Loader label="Loading animation work..." /> : null}
        {error ? <p className="feedback feedback--error">{error}</p> : null}
        {!isLoading && !error && animations.length === 0 ? (
          <p className="empty-state">There are no animation entries yet. Run the seed script to populate this gallery.</p>
        ) : null}

        <div className="card-grid">
          {animations.map((animation) => (
            <AnimationCard key={animation._id || animation.title} animation={animation} />
          ))}
        </div>
      </section>
    </PageShell>
  );
};

export default AnimationPage;

