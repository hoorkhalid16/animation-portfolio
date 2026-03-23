import { motion } from 'framer-motion';
import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { fadeUp, smoothTransition, staggerContainer } from '../../utils/motion.js';

const HeroScene = lazy(() => import('./HeroScene.jsx'));

const HeroSection = ({ projectCount, animationCount }) => (
  <section className="hero-section container">
    <motion.div
      className="hero-copy"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      transition={smoothTransition}
    >
      <motion.span className="hero-kicker" variants={fadeUp}>
        React, Framer Motion, Three.js, Express, MongoDB
      </motion.span>
      <motion.h1 variants={fadeUp}>
        Build a portfolio that feels cinematic, responsive, and production ready.
      </motion.h1>
      <motion.p variants={fadeUp}>
        This starter combines storytelling, motion design, project publishing, and a contact workflow in a clean
        full-stack architecture.
      </motion.p>
      <motion.div className="hero-actions" variants={fadeUp}>
        <Link to="/projects" className="button button--primary">
          View projects
        </Link>
        <Link to="/contact" className="button button--ghost">
          Start a conversation
        </Link>
      </motion.div>
      <motion.div className="hero-stats" variants={fadeUp}>
        <div>
          <strong>{projectCount}</strong>
          <span>Projects</span>
        </div>
        <div>
          <strong>{animationCount}</strong>
          <span>Animations</span>
        </div>
        <div>
          <strong>24/7</strong>
          <span>Lead capture</span>
        </div>
      </motion.div>
    </motion.div>
    <Suspense fallback={<div className="hero-scene hero-scene--fallback" aria-hidden="true" />}>
      <HeroScene />
    </Suspense>
  </section>
);

export default HeroSection;
