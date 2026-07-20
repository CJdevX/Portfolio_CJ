import React, { useState } from 'react';
import { Mail, GitHub, LinkedIn } from './icons';

interface ContactProps {
  triggerToast: (msg: string) => void;
}

export const Contact: React.FC<ContactProps> = ({ triggerToast }) => {
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [formErrors, setFormErrors] = useState<{ name?: string; email?: string; message?: string }>({});

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate inputs
    const errors: { name?: string; email?: string; message?: string } = {};
    if (!formName.trim()) errors.name = 'Full Name is required';
    if (!formEmail.trim()) {
      errors.email = 'Email Address is required';
    } else if (!/\S+@\S+\.\S+/.test(formEmail)) {
      errors.email = 'Please enter a valid email address';
    }
    if (!formMessage.trim()) errors.message = 'Message content cannot be blank';

    setFormErrors(errors);

    // If no errors, process submission
    if (Object.keys(errors).length === 0) {
      triggerToast('Message sent successfully!');
      
      // Clear inputs
      setFormName('');
      setFormEmail('');
      setFormMessage('');
      setFormErrors({});
    }
  };

  return (
    <section id="contact" className="panel-container">
      <div className="section-title-wrap">
        <span className="subtitle">Get In Touch</span>
        <h2>Let's Collaborate</h2>
        <div className="divider" />
      </div>

      <div className="contact-section-inner glass">
        {/* Left Column: Context Info */}
        <div className="contact-info-column">
          <h3>Let's start something great.</h3>
          <p className="contact-lead">
            I’m open to academic collaborations, hobbyist software development, and part-time system administration or network support opportunities. Feel free to reach out.
          </p>

          <div className="contact-links-list">
            <a href="mailto:chalanajayod@gmail.com" className="contact-info-item glass">
              <div className="info-icon-wrapper">
                <Mail size={18} />
              </div>
              <div className="info-text">
                <span className="label">Direct Email</span>
                <span className="val">chalanajayod@gmail.com</span>
              </div>
            </a>
            <a href="https://github.com/CJdevX" target="_blank" rel="noopener noreferrer" className="contact-info-item glass">
              <div className="info-icon-wrapper">
                <GitHub size={18} />
              </div>
              <div className="info-text">
                <span className="label">GitHub Profile</span>
                <span className="val">CJdevX</span>
              </div>
            </a>
            <a href="https://www.linkedin.com/in/chalana-jayod-59238a2b0" target="_blank" rel="noopener noreferrer" className="contact-info-item glass">
              <div className="info-icon-wrapper">
                <LinkedIn size={18} />
              </div>
              <div className="info-text">
                <span className="label">LinkedIn Network</span>
                <span className="val">Chalana Jayod</span>
              </div>
            </a>
          </div>
        </div>

        {/* Right Column: Contact form */}
        <div className="contact-form-column">
          <form className="contact-form" onSubmit={handleFormSubmit} noValidate>
            <div className="form-group">
              <input 
                type="text" 
                id="name"
                className="form-input" 
                placeholder=" "
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
              />
              <label htmlFor="name" className={formName ? 'has-val' : ''}>Full Name</label>
              {formErrors.name && <span className="input-error-msg">{formErrors.name}</span>}
            </div>

            <div className="form-group">
              <input 
                type="email" 
                id="email"
                className="form-input" 
                placeholder=" "
                value={formEmail}
                onChange={(e) => setFormEmail(e.target.value)}
              />
              <label htmlFor="email" className={formEmail ? 'has-val' : ''}>Email Address</label>
              {formErrors.email && <span className="input-error-msg">{formErrors.email}</span>}
            </div>

            <div className="form-group">
              <textarea 
                id="message"
                rows={5}
                className="form-input textarea-input" 
                placeholder=" "
                value={formMessage}
                onChange={(e) => setFormMessage(e.target.value)}
              />
              <label htmlFor="message" className={formMessage ? 'has-val' : ''}>Your Message</label>
              {formErrors.message && <span className="input-error-msg">{formErrors.message}</span>}
            </div>

            <button type="submit" className="glow-btn form-submit-btn">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
