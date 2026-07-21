import React from 'react';
import { Star, Mail, ExternalLink } from './icons';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-info">
        <span className="hero-eyebrow">
          <Star size={14} className="eyebrow-icon" />
          UoVT Network & Cloud Security Student
        </span>
        <h1 className="hero-title">
          I'm Chalana <span className="text-gradient">Jayod</span>

        </h1>
        <h3 className="text-gradient">Networking Student | Cloud & Security Enthusiast | Programming Hobbyist</h3>
        <p className="hero-subtitle">
          Motivated ICT student currently pursuing a Btech in Computer Network and Cloud Security at the 
          University of Vocational Technology, Sri Lanka, after successfully completing the NVQ Level 5 Diploma in 
          Information and Communication Technology. Passionate about systems administration, network engineering, cloud security, 
          and software development, with additional interests in IoT and AI. Proficient in Java, PHP, HTML, CSS, JavaScript, 
          and MySQL, with practical experience in IT support and troubleshooting. A quick learner with strong analytical, 
          problem-solving, communication, and teamwork skills, eager to apply technical knowledge and contribute to 
          innovative IT projects.
        </p>
        <div className="hero-cta">
          <a href="#contact" className="glow-btn">
            <Mail size={18} style={{ marginRight: '8px' }} />
            Let's Connect
          </a>
          <a href="#projects" className="secondary-btn glass">
            View Projects
            <ExternalLink size={16} style={{ marginLeft: '8px' }} />
          </a>
        </div>
      </div>

      <div className="hero-graphic-wrap">
        <div className="hero-profile-container">
          <div className="glow-ring-backdrop"></div>

          <div className="chevron-deco left">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="11 17 6 12 11 7"></polyline>
              <polyline points="18 17 13 12 18 7"></polyline>
            </svg>
          </div>

          <div className="chevron-deco right">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="13 17 18 12 13 7"></polyline>
              <polyline points="6 17 11 12 6 7"></polyline>
            </svg>
          </div>

          <div className="avatar-frame">
            <img src="./avatar.png" alt="Chalana Jayod" className="hero-avatar-image" />
          </div>
        </div>
      </div>
    </section>
  );
};
