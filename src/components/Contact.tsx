import React from 'react';
import { Mail, GitHub, LinkedIn } from './icons';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="panel-container">
      <div className="section-title-wrap">
        <span className="subtitle">Get In Touch</span>
        <h2>Direct Contact</h2>
        <div className="divider" />
      </div>

      <div className="contact-section-inner glass single-column-contact">
        <div className="contact-info-column centered-content">
          <h3>Let's start something great.</h3>
          <p className="contact-lead">
            I’m open to academic collaborations, software development projects, and system administration or network security opportunities. Reach out directly via email or social platforms below.
          </p>

          <div className="contact-links-grid">
            <a href="mailto:chalanajayod@gmail.com" className="contact-info-card glass">
              <div className="info-icon-wrapper">
                <Mail size={22} />
              </div>
              <div className="info-text">
                <span className="label">Direct Email</span>
                <span className="val">chalanajayod@gmail.com</span>
              </div>
            </a>

            <a href="https://github.com/CJdevX" target="_blank" rel="noopener noreferrer" className="contact-info-card glass">
              <div className="info-icon-wrapper">
                <GitHub size={22} />
              </div>
              <div className="info-text">
                <span className="label">GitHub Profile</span>
                <span className="val">CJdevX</span>
              </div>
            </a>

            <a href="https://www.linkedin.com/in/chalana-jayod-59238a2b0" target="_blank" rel="noopener noreferrer" className="contact-info-card glass">
              <div className="info-icon-wrapper">
                <LinkedIn size={22} />
              </div>
              <div className="info-text">
                <span className="label">LinkedIn Network</span>
                <span className="val">Chalana Jayod</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
