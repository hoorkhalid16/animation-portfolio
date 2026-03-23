import { motion } from 'framer-motion';

const AnimationCard = ({ animation }) => (
  <motion.article
    className="portfolio-card"
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    whileHover={{ y: -6 }}
    transition={{ duration: 0.4 }}
  >
    <div className="portfolio-card__media">
      <img src={animation.coverImage} alt={animation.title} loading="lazy" />
      <span className="portfolio-card__badge">{animation.category}</span>
    </div>
    <div className="portfolio-card__body">
      <div className="portfolio-card__meta">
        <span>{animation.year || 'Current'}</span>
        <span>{animation.featured ? 'Featured reel' : 'Showcase item'}</span>
      </div>
      <h3>{animation.title}</h3>
      <p>{animation.summary}</p>
      <div className="tag-row">
        {(animation.tools || []).map((tool, index) => (
          <span key={`${animation.title}-${tool}-${index}`} className="tag">
            {tool}
          </span>
        ))}
      </div>
      <div className="card-links">
        {animation.demoUrl ? (
          <a href={animation.demoUrl} target="_blank" rel="noreferrer">
            Watch demo
          </a>
        ) : null}
      </div>
    </div>
  </motion.article>
);

export default AnimationCard;
