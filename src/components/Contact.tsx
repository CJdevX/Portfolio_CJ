import React from 'react';
import { motion } from 'framer-motion';
import { Mail, GitHub, LinkedIn } from './icons';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="panel-container">
      <motion.div
        className="section-title-wrap"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="subtitle">Get In Touch</span>
        <h2>Direct Contact</h2>
        <div className="divider" />
      </motion.div>

      <motion.div
        className="contact-section-inner glass single-column-contact"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="contact-info-column centered-content">
          <h3>Let's start something great.</h3>
          <p className="contact-lead">
            I’m open to academic collaborations, software development projects, and system administration or network security opportunities. Reach out directly via email or social platforms below.
          </p>

          <div className="contact-links-grid">
            <motion.a
              href="mailto:chalanajayod@gmail.com"
              className="contact-info-card glass"
              title="chalanajayod@gmail.com"
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="info-icon-wrapper">
                <Mail size={22} />
              </div>
              <div className="info-text">
                <span className="label">Direct Email</span>
                <span className="val">chalanajayod@gmail.com</span>
              </div>
            </motion.a>

            <motion.a
              href="https://github.com/CJdevX"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-card glass"
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="info-icon-wrapper">
                <GitHub size={22} />
              </div>
              <div className="info-text">
                <span className="label">GitHub Profile</span>
                <span className="val">CJdevX</span>
              </div>
            </motion.a>

            <motion.a
              href="https://www.linkedin.com/in/chalana-jayod-59238a2b0"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-card glass"
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="info-icon-wrapper">
                <LinkedIn size={22} />
              </div>
              <div className="info-text">
                <span className="label">LinkedIn Network</span>
                <span className="val">Chalana Jayod</span>
              </div>
            </motion.a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
