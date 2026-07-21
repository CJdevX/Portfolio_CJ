import React from 'react';
import { Mail, GitHub, LinkedIn, Globe } from './icons';

export const Sidebar: React.FC = () => {
  return (
    <aside className="sidebar-card glass">
      <div className="sidebar-header">
        <div className="avatar-wrapper">
          <img src="./avatar.png" alt="Chalana Jayod" className="sidebar-avatar" />
          <span className="status-indicator-dot online"></span>
        </div>
        <h2>Chalana Jayod</h2>
        <span className="role-tag text-gradient">Cloud & Network Security</span>
      </div>

      <div className="sidebar-meta-list">
        <div className="meta-row">
          <Globe size={16} className="meta-icon" />
          <div className="meta-text">
            <span className="meta-label">Location</span>
            <span className="meta-value">Colombo, Sri Lanka</span>
          </div>
        </div>
        <a href="mailto:chalanajayod@gmail.com" className="meta-row link">
          <Mail size={16} className="meta-icon" />
          <div className="meta-text">
            <span className="meta-label">Email</span>
            <span className="meta-value">chalanajayod@gmail.com</span>
          </div>
        </a>
      </div>

      <p className="sidebar-bio">
        Student at the University of Vocational Technology (UoVT). I build secure network infrastructures, automate scripts in Python, and configure IoT devices.
      </p>

      <div className="sidebar-socials">
        <a href="https://github.com/CJdevX" target="_blank" rel="noopener noreferrer" className="social-icon glass" aria-label="GitHub">
          <GitHub size={18} />
        </a>
        <a href="https://www.linkedin.com/in/chalana-jayod-59238a2b0/" target="_blank" rel="noopener noreferrer" className="social-icon glass" aria-label="LinkedIn">
          <LinkedIn size={18} />
        </a>
      </div>

      <div className="sidebar-actions">
        <a href="#contact" className="glow-btn full-width">
          <Mail size={16} style={{ marginRight: '8px' }} />
          Contact Me
        </a>
        <a href="#about" className="secondary-btn glass full-width">
          View Resume & Studies
        </a>
      </div>
    </aside>
  );
};
