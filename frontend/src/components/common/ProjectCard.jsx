import { motion } from 'framer-motion';

const ProjectCard = ({ project }) => (
  <motion.article
    className="portfolio-card"
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    whileHover={{ y: -6 }}
    transition={{ duration: 0.4 }}
  >
    <div className="portfolio-card__media">
      <img src={project.coverImage} alt={project.title} loading="lazy" />
      {project.featured ? <span className="portfolio-card__badge">Featured</span> : null}
    </div>
    <div className="portfolio-card__body">
      <div className="portfolio-card__meta">
        <span>{project.year || 'Current'}</span>
        <span>{project.slug}</span>
      </div>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      <div className="tag-row">
        {[...(project.tags || []), ...(project.stack || [])].slice(0, 6).map((item, index) => (
          <span key={`${project.slug}-${item}-${index}`} className="tag">
            {item}
          </span>
        ))}
      </div>
      <div className="card-links">
        {project.liveUrl ? (
          <a href={project.liveUrl} target="_blank" rel="noreferrer">
            Live site
          </a>
        ) : null}
        {project.repoUrl ? (
          <a href={project.repoUrl} target="_blank" rel="noreferrer">
            Source
          </a>
        ) : null}
      </div>
    </div>
  </motion.article>
);

export default ProjectCard;
