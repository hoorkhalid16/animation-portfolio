import PageShell from '../components/common/PageShell.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import ContactForm from '../components/sections/ContactForm.jsx';

const ContactPage = () => (
  <PageShell>
    <section className="container page-hero">
      <span className="section-eyebrow">Contact</span>
      <h1>Let visitors reach you through a backend-connected form.</h1>
      <p>
        Messages are persisted in MongoDB so you can follow up reliably instead of wiring everything through a static
        email link.
      </p>
    </section>

    <section className="container content-section split-layout">
      <div className="contact-panel">
        <SectionHeading
          eyebrow="Brief"
          title="Share your product, campaign, or motion concept."
          description="The form below posts directly to the Express API at POST /contact and stores each message in the database."
        />

        <div className="stack-list">
          <div className="stack-list__item">
            <span>01</span>
            <p>Outline the scope, timeline, and budget.</p>
          </div>
          <div className="stack-list__item">
            <span>02</span>
            <p>Receive the message in MongoDB for triage or CRM handoff.</p>
          </div>
          <div className="stack-list__item">
            <span>03</span>
            <p>Respond with a tailored proposal and next-step plan.</p>
          </div>
        </div>
      </div>
      <ContactForm />
    </section>
  </PageShell>
);

export default ContactPage;

