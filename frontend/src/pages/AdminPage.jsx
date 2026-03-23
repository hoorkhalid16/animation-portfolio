import { useState } from 'react';
import { createProject } from '../api/portfolioApi.js';
import PageShell from '../components/common/PageShell.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';

const initialProjectState = {
  adminKey: import.meta.env.VITE_ADMIN_DASHBOARD_KEY || '',
  title: '',
  summary: '',
  description: '',
  coverImage: '',
  tags: '',
  stack: '',
  liveUrl: '',
  repoUrl: '',
  year: '',
  featured: true
};

const AdminPage = () => {
  const [formData, setFormData] = useState(initialProjectState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((currentState) => ({
      ...currentState,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFeedback({ type: '', message: '' });

    try {
      setIsSubmitting(true);
      const { adminKey, ...projectPayload } = formData;
      const createdProject = await createProject(projectPayload, adminKey);
      setFeedback({
        type: 'success',
        message: `Project "${createdProject.title}" was published successfully.`
      });
      setFormData((currentState) => ({
        ...initialProjectState,
        adminKey: currentState.adminKey
      }));
    } catch (error) {
      setFeedback({
        type: 'error',
        message: error.message || 'Unable to publish the project.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageShell>
      <section className="container page-hero">
        <span className="section-eyebrow">Admin dashboard</span>
        <h1>Publish new portfolio projects without editing frontend files.</h1>
        <p>This form sends data to POST /projects and uses the `x-admin-key` header expected by the Express backend.</p>
      </section>

      <section className="container content-section split-layout">
        <div className="contact-panel">
          <SectionHeading
            eyebrow="Workflow"
            title="A lightweight publishing flow for case studies."
            description="In a real production build you would likely add authentication and file uploads. This version focuses on a clean API contract and fast content entry."
          />

          <div className="stack-list">
            <div className="stack-list__item">
              <span>01</span>
              <p>Set the same admin key in `backend/.env` and `frontend/.env`.</p>
            </div>
            <div className="stack-list__item">
              <span>02</span>
              <p>Submit the project metadata below to create a new MongoDB document.</p>
            </div>
            <div className="stack-list__item">
              <span>03</span>
              <p>The Projects page updates automatically after the next fetch.</p>
            </div>
          </div>
        </div>

        <form className="form-shell" onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>
              <span>Admin key</span>
              <input
                name="adminKey"
                value={formData.adminKey}
                onChange={handleChange}
                placeholder="Server admin key"
                required
              />
            </label>
            <label>
              <span>Project title</span>
              <input name="title" value={formData.title} onChange={handleChange} placeholder="Aurora Commerce" required />
            </label>
            <label>
              <span>Year</span>
              <input name="year" value={formData.year} onChange={handleChange} placeholder="2026" />
            </label>
            <label>
              <span>Cover image URL</span>
              <input
                name="coverImage"
                value={formData.coverImage}
                onChange={handleChange}
                placeholder="https://images.unsplash.com/..."
                required
              />
            </label>
            <label>
              <span>Live URL</span>
              <input name="liveUrl" value={formData.liveUrl} onChange={handleChange} placeholder="https://example.com" />
            </label>
            <label>
              <span>Repository URL</span>
              <input
                name="repoUrl"
                value={formData.repoUrl}
                onChange={handleChange}
                placeholder="https://github.com/..."
              />
            </label>
            <label>
              <span>Tags</span>
              <input name="tags" value={formData.tags} onChange={handleChange} placeholder="3D, Brand, Storytelling" />
            </label>
            <label>
              <span>Stack</span>
              <input name="stack" value={formData.stack} onChange={handleChange} placeholder="React, Node.js, MongoDB" />
            </label>
          </div>

          <label>
            <span>Summary</span>
            <textarea
              name="summary"
              value={formData.summary}
              onChange={handleChange}
              rows="3"
              placeholder="Short overview for the project card."
              required
            />
          </label>

          <label>
            <span>Description</span>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="5"
              placeholder="Longer project description for future detail pages."
              required
            />
          </label>

          <label className="checkbox-row">
            <input name="featured" type="checkbox" checked={formData.featured} onChange={handleChange} />
            <span>Mark as featured</span>
          </label>

          {feedback.message ? <p className={`feedback feedback--${feedback.type}`}>{feedback.message}</p> : null}

          <button type="submit" className="button button--primary" disabled={isSubmitting}>
            {isSubmitting ? 'Publishing...' : 'Publish project'}
          </button>
        </form>
      </section>
    </PageShell>
  );
};

export default AdminPage;

