import { motion } from 'framer-motion';
import PageShell from '../components/common/PageShell.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';

const values = [
  {
    title: 'Story-first UI',
    description: 'Every section is designed like a sequence, not a static block. Motion guides attention and reinforces hierarchy.'
  },
  {
    title: 'Production-minded frontend',
    description: 'React components stay modular, reusable, and easy to extend as the portfolio grows.'
  },
  {
    title: 'Backend with intent',
    description: 'Projects, animations, and contact messages live behind a clean Express API with MongoDB models.'
  }
];

const processSteps = [
  'Define the narrative, project positioning, and visual tone.',
  'Compose animated layouts with Framer Motion and a responsive CSS system.',
  'Wire the experience to Express and MongoDB so the site stays maintainable.'
];

const AboutPage = () => (
  <PageShell>
    <section className="container page-hero">
      <span className="section-eyebrow">About</span>
      <h1>Modern portfolio architecture for designers, animators, and creative developers.</h1>
      <p>
        This project is structured like a real production app: content-driven, API-backed, responsive, and ready to
        scale into a full studio website.
      </p>
    </section>

    <section className="container content-section">
      <SectionHeading
        eyebrow="Principles"
        title="The site balances visual polish with operational simplicity."
        description="That means reusable components, predictable API shapes, and just enough motion to feel premium without becoming decorative noise."
      />

      <div className="feature-grid">
        {values.map((value, index) => (
          <motion.article
            key={value.title}
            className="feature-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.35, delay: index * 0.08 }}
          >
            <h3>{value.title}</h3>
            <p>{value.description}</p>
          </motion.article>
        ))}
      </div>
    </section>

    <section className="container content-section split-layout">
      <div>
        <SectionHeading
          eyebrow="Workflow"
          title="A repeatable build process from concept to launch."
          description="The same system can be adapted for a personal portfolio, studio site, or motion design landing page."
        />
      </div>
      <div className="stack-list">
        {processSteps.map((step, index) => (
          <div key={step} className="stack-list__item">
            <span>0{index + 1}</span>
            <p>{step}</p>
          </div>
        ))}
      </div>
    </section>
  </PageShell>
);

export default AboutPage;

