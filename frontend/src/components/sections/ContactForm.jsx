import { useState } from 'react';
import { sendContactMessage } from '../../api/portfolioApi.js';

const initialFormState = {
  name: '',
  email: '',
  company: '',
  projectType: '',
  budgetRange: '',
  message: ''
};

const ContactForm = () => {
  const [formData, setFormData] = useState(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentState) => ({ ...currentState, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFeedback({ type: '', message: '' });

    try {
      setIsSubmitting(true);
      await sendContactMessage(formData);
      setFeedback({ type: 'success', message: 'Message sent. You can now follow up from the backend database.' });
      setFormData(initialFormState);
    } catch (error) {
      setFeedback({ type: 'error', message: error.message || 'Unable to send your message.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="form-shell" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          <span>Name</span>
          <input name="name" value={formData.name} onChange={handleChange} placeholder="Your name" required />
        </label>
        <label>
          <span>Email</span>
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="name@example.com"
            required
          />
        </label>
        <label>
          <span>Company</span>
          <input name="company" value={formData.company} onChange={handleChange} placeholder="Studio or brand" />
        </label>
        <label>
          <span>Project type</span>
          <input
            name="projectType"
            value={formData.projectType}
            onChange={handleChange}
            placeholder="Portfolio, landing page, 3D experience"
          />
        </label>
        <label>
          <span>Budget range</span>
          <input
            name="budgetRange"
            value={formData.budgetRange}
            onChange={handleChange}
            placeholder="$5k - $10k"
          />
        </label>
      </div>
      <label>
        <span>Message</span>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell me about the experience you want to build."
          rows="6"
          required
        />
      </label>

      {feedback.message ? (
        <p className={`feedback feedback--${feedback.type}`} role="status">
          {feedback.message}
        </p>
      ) : null}

      <button className="button button--primary" type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Sending...' : 'Send message'}
      </button>
    </form>
  );
};

export default ContactForm;
