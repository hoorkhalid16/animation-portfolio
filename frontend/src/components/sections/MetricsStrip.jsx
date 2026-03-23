import { motion } from 'framer-motion';

const MetricsStrip = ({ items }) => (
  <section className="container metrics-grid">
    {items.map((item, index) => (
      <motion.article
        key={item.label}
        className="metric-card"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.35, delay: index * 0.08 }}
      >
        <span>{item.label}</span>
        <strong>{item.value}</strong>
        <p>{item.description}</p>
      </motion.article>
    ))}
  </section>
);

export default MetricsStrip;

