import { getProjects } from '../api/portfolioApi.js';
import Loader from '../components/common/Loader.jsx';
import PageShell from '../components/common/PageShell.jsx';
import ProjectCard from '../components/common/ProjectCard.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import usePortfolioData from '../hooks/usePortfolioData.js';

const ProjectsPage = () => {
  const { data: projects, isLoading, error } = usePortfolioData(getProjects);

  return (
    <PageShell>
      <section className="container page-hero">
        <span className="section-eyebrow">Projects</span>
        <h1>Case studies, experiments, and product launches.</h1>
        <p>Each project is rendered from the backend API so you can keep shipping new work without changing frontend code.</p>
      </section>

      <section className="container content-section">
        <SectionHeading
          eyebrow="Gallery"
          title="Project content is fully manageable through the backend."
          description="Use the admin dashboard to add entries, then let the grid update automatically through MongoDB."
        />

        {isLoading ? <Loader label="Loading project gallery..." /> : null}
        {error ? <p className="feedback feedback--error">{error}</p> : null}
        {!isLoading && !error && projects.length === 0 ? (
          <p className="empty-state">There are no projects yet. Run the seed script or create one from the admin screen.</p>
        ) : null}

        <div className="card-grid">
          {projects.map((project) => (
            <ProjectCard key={project._id || project.slug} project={project} />
          ))}
        </div>
      </section>
    </PageShell>
  );
};

export default ProjectsPage;

