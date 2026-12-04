import { useState } from 'react';

const INITIAL_FORM = {
  name: '',
  email: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values) {
  const errors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (trimmedMessage.length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }

  return errors;
}

function Contact({ profile }) {
  const [formValues, setFormValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (feedback) {
      setFeedback(null);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateForm(formValues);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setFeedback({
        type: 'error',
        text: 'Please fix the highlighted fields before submitting.',
      });
      return;
    }

    const senderName = formValues.name.trim();
    setErrors({});
    setFormValues(INITIAL_FORM);
    setFeedback({
      type: 'success',
      text: `Thank you, ${senderName}! Your message has been received.`,
    });
  }

  return (
    <section
      id="contact"
      className="section section-alt"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <header className="section-header">
          <p className="section-eyebrow">Get In Touch</p>
          <h2 id="contact-heading" className="section-title">
            Contact Me
          </h2>
          <p className="section-subtitle">
            Have a project idea or opportunity? Send a message and I&apos;ll get
            back to you promptly.
          </p>
        </header>

        <div className="contact-layout">
          <div className="contact-info-card">
            <h3>Direct Contact</h3>
            <p className="section-subtitle">
              Available for internships, freelance builds, and full-time web
              engineering roles.
            </p>
            <ul className="contact-details">
              <li>
                <span className="contact-label">Email</span>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <span className="contact-label">Location</span>
                <span>{profile.location}</span>
              </li>
              <li>
                <span className="contact-label">Status</span>
                <span>{profile.availability}</span>
              </li>
            </ul>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Your full name"
                value={formValues.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
              />
              {errors.name && (
                <p id="contact-name-error" className="field-error">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formValues.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? 'contact-email-error' : undefined
                }
              />
              {errors.email && (
                <p id="contact-email-error" className="field-error">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder="Tell me about your project or inquiry..."
                value={formValues.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? 'contact-message-error' : undefined
                }
              />
              {errors.message && (
                <p id="contact-message-error" className="field-error">
                  {errors.message}
                </p>
              )}
            </div>

            <button type="submit" className="btn btn-primary">
              Send Message
            </button>

            {feedback && (
              <div
                className={`form-feedback ${feedback.type}`}
                role="status"
                aria-live="polite"
              >
                {feedback.text}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
