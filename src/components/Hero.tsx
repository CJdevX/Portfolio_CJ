import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Star, Mail, ExternalLink, ShieldCheck, Server, Cpu } from './icons';

export const Hero: React.FC = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: 'easeOut' },
    },
  };

  return (
    <section id="home" className="hero-section">
      {/* Hero Left Content Column */}
      <motion.div
        className="hero-info"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants}>
          <span className="hero-eyebrow glow-pulse">
            <span className="pulse-live-dot" />
            <Star size={14} className="eyebrow-icon spinning-star" />
            UoVT Network & Cloud Security Student
          </span>
        </motion.div>

        <motion.h1 className="hero-title" variants={itemVariants}>
          I'm Chalana <span className="text-gradient motion-shimmer-text">Jayod</span>
        </motion.h1>

        <motion.h3 className="hero-tagline text-gradient" variants={itemVariants}>
          Networking Student | Cloud & Security Enthusiast | Programming Hobbyist
        </motion.h3>

        <motion.p className="hero-subtitle" variants={itemVariants}>
          Motivated ICT student pursuing a B.Tech in Computer Network & Cloud Security at the University of Vocational Technology 
          (UoVT), Sri Lanka, following the NVQ Level 5 Diploma in Information and Communication Technology. Passionate about 
          systems administration, network engineering, cloud security, and software development, with additional interests in 
          IoT and AI. Proficient in Java, HTML, CSS, and MySQL, with practical experience in IT support and troubleshooting. 
          A quick learner with strong analytical, problem-solving, communication, and teamwork skills, eager to apply technical 
          knowledge and contribute to innovative IT projects.
        </motion.p>

        <motion.div className="hero-cta" variants={itemVariants}>
          <motion.a
            href="#contact"
            className="glow-btn motion-glow-btn"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
          >
            <Mail size={18} style={{ marginRight: '8px' }} />
            Let's Connect
          </motion.a>

          <motion.a
            href="#projects"
            className="secondary-btn glass motion-btn"
            whileHover={{ scale: 1.04, backgroundColor: 'rgba(255, 255, 255, 0.08)' }}
            whileTap={{ scale: 0.98 }}
          >
            View Projects
            <ExternalLink size={16} style={{ marginLeft: '8px' }} />
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Hero Right Column: 3D Interactive Cyber Avatar & Tech Floating Widgets */}
      <motion.div
        className="hero-graphic-wrap"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
      >
        <div className="hero-profile-container">
          <div className="tilt-card-inner">
            {/* Glowing Backdrop & Orbit Rings */}
            <div className="glow-ring-backdrop pulsing-glow"></div>
            <div className="rotating-orbit-ring ring-1"></div>
            <div className="rotating-orbit-ring ring-2"></div>

            {/* Floating High-Tech Status Callout Cards */}
            <div className="floating-tech-card card-top-left float-bounce-y">
              <ShieldCheck size={16} className="tech-card-icon text-cyan" />
              <div>
                <span className="tech-card-label">Security Protocol</span>
                <span className="tech-card-val">Active TLS 1.3</span>
              </div>
            </div>

            <div className="floating-tech-card card-bottom-right float-bounce-y-reverse">
              <Server size={16} className="tech-card-icon text-emerald" />
              <div>
                <span className="tech-card-label">Cloud Labs Uptime</span>
                <span className="tech-card-val">99.9% Systems</span>
              </div>
            </div>

            <div className="floating-tech-card card-mid-left float-bounce-y">
              <Cpu size={16} className="tech-card-icon text-purple" />
              <div>
                <span className="tech-card-label">IoT Engine</span>
                <span className="tech-card-val">ESP32 Ready</span>
              </div>
            </div>

            <div className="chevron-deco left float-bounce-y">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="11 17 6 12 11 7"></polyline>
                <polyline points="18 17 13 12 18 7"></polyline>
              </svg>
            </div>

            <div className="chevron-deco right float-bounce-y-reverse">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="13 17 18 12 13 7"></polyline>
                <polyline points="6 17 11 12 6 7"></polyline>
              </svg>
            </div>

            {/* 3D Pop-Out Cyber Avatar Frame */}
            <div className="popout-avatar-wrapper">
              <div className="popout-base-card">
                <div className="popout-card-glow"></div>
              </div>
              <div className="popout-image-container">
                <img src="./avatar.png" alt="Chalana Jayod" className="popout-avatar-img" />
                <div className="avatar-scan-line"></div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
