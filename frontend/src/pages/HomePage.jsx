import { Link } from 'react-router-dom';
import { getAnimations, getProjects } from '../api/portfolioApi.js';
import AnimationCard from '../components/common/AnimationCard.jsx';
import Loader from '../components/common/Loader.jsx';
import PageShell from '../components/common/PageShell.jsx';
import ProjectCard from '../components/common/ProjectCard.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import CTASection from '../components/sections/CTASection.jsx';
import HeroSection from '../components/sections/HeroSection.jsx';
import MetricsStrip from '../components/sections/MetricsStrip.jsx';
import usePortfolioData from '../hooks/usePortfolioData.js';

const HomePage = () => {
  const {
    data: projects,
    isLoading: isProjectsLoading,
    error: projectsError
  } = usePortfolioData(getProjects);
  const {
    data: animations,
    isLoading: isAnimationsLoading,
    error: animationsError
  } = usePortfolioData(getAnimations);

  const featuredProjects = (projects.filter((project) => project.featured).length
    ? projects.filter((project) => project.featured)
    : projects
  ).slice(0, 3);

  const featuredAnimations = (animations.filter((animation) => animation.featured).length
    ? animations.filter((animation) => animation.featured)
    : animations
  ).slice(0, 3);

  const metrics = [
    {
      label: 'Motion system',
      value: 'Framer Motion',
      description: 'Page transitions, staggered reveals, and hover choreography are baked into the UI.'
    },
    {
      label: 'Immersive layer',
      value: 'Three.js',
      description: 'The homepage ships with a live 3D hero scene that adds depth without blocking performance.'
    },
    {
      label: 'Content pipeline',
      value: 'MongoDB + Admin',
      description: 'Projects and inbound contact messages are persisted through the Express API.'
    }
  ];

  return (
    <PageShell>
      <HeroSection projectCount={projects.length} animationCount={animations.length} />
      <MetricsStrip items={metrics} />

      <section className="container content-section">
        <SectionHeading
          eyebrow="Selected work"
          title="Feature modern case studies with motion-first presentation."
          description="Each project card is connected to the backend and styled to feel like a high-end product showcase."
        />

        {isProjectsLoading ? <Loader label="Loading projects..." /> : null}
        {projectsError ? <p className="feedback feedback--error">{projectsError}</p> : null}
        {!isProjectsLoading && !projectsError && featuredProjects.length === 0 ? (
          <p className="empty-state">
            No projects are published yet. Use the <Link to="/admin">admin dashboard</Link> to add your first case
            study.
          </p>
        ) : null}

        <div className="card-grid">
          {featuredProjects.map((project) => (
            <ProjectCard key={project._id || project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="container content-section">
        <SectionHeading
          eyebrow="Animation reel"
          title="Show motion design, cinematic transitions, and 3D experiments in one place."
          description="Use this section to highlight title sequences, UI motion systems, character loops, or branded reels."
        />

        {isAnimationsLoading ? <Loader label="Loading animation showcase..." /> : null}
        {animationsError ? <p className="feedback feedback--error">{animationsError}</p> : null}
        {!isAnimationsLoading && !animationsError && featuredAnimations.length === 0 ? (
          <p className="empty-state">No animations found yet. Seed the database or add showcase entries manually.</p>
        ) : null}

        <div className="card-grid">
          {featuredAnimations.map((animation) => (
            <AnimationCard key={animation._id || animation.title} animation={animation} />
          ))}
        </div>
      </section>

      <CTASection />
    </PageShell>
  );
};

export default HomePage;

