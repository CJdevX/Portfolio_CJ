import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Close, GitHub, Globe } from './icons';

export interface ProjectDetail {
  title: string;
  description: string;
  longDescription: string;
  category: string;
  tech: string[];
  features: string[];
  stats: { label: string; value: string }[];
  githubUrl?: string;
  demoUrl?: string;
  gradient: string;
}

interface ModalProps {
  project: ProjectDetail | null;
  isOpen: boolean;
  onClose: () => void;
}

export const Modal: React.FC<ModalProps> = ({ project, isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && project && (
        <motion.div
          className="modal-overlay"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="modal-content glass"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.88, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 20 }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
          >
            <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
              <Close size={24} />
            </button>

            <div className="modal-grid">
              <div className="modal-hero-pane" style={{ background: project.gradient }}>
                <span className="modal-badge">{project.category}</span>
                <div className="modal-hero-graphic">
                  <div className="graphic-window">
                    <div className="graphic-bar">
                      <span className="dot"></span>
                      <span className="dot"></span>
                      <span className="dot"></span>
                    </div>
                    <div className="graphic-body">
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="modal-body-pane">
                <h2 className="modal-title">{project.title}</h2>
                <p className="modal-long-desc">{project.longDescription}</p>

                <div className="modal-section">
                  <h4>Key Features</h4>
                  <ul className="modal-features">
                    {project.features.map((feature, i) => (
                      <li key={i}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className="modal-section">
                  <h4>Technologies Used</h4>
                  <div className="modal-tech-grid">
                    {project.tech.map((t, i) => (
                      <span key={i} className="modal-tech-pill">{t}</span>
                    ))}
                  </div>
                </div>

                <div className="modal-stats-row">
                  {project.stats.map((stat, i) => (
                    <div key={i} className="modal-stat-card">
                      <span className="stat-value">{stat.value}</span>
                      <span className="stat-label">{stat.label}</span>
                    </div>
                  ))}
                </div>

                <div className="modal-actions">
                  {project.demoUrl && (
                    <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="glow-btn">
                      <Globe size={18} style={{ marginRight: '8px' }} />
                      Live Preview
                    </a>
                  )}
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="modal-sec-btn">
                      <GitHub size={18} style={{ marginRight: '8px' }} />
                      Source Code
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
