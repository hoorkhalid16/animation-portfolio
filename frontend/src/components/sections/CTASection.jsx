import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const CTASection = () => (
  <motion.section
    className="container cta-banner"
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.45 }}
  >
    <div>
      <span className="section-eyebrow">Next move</span>
      <h2>Turn the portfolio into a lead engine.</h2>
      <p>Use the admin dashboard to publish new case studies, then route incoming messages into your workflow.</p>
    </div>
    <Link to="/admin" className="button button--primary">
      Open admin dashboard
    </Link>
  </motion.section>
);

export default CTASection;

