import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, CheckCircle } from './icons';

export const About: React.FC = () => {
  return (
    <section id="about" className="panel-container">
      {/* About Me Title */}
      <motion.div
        className="section-title-wrap"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="subtitle">Curriculum Vitae</span>
        <h2>About Me</h2>
        <div className="divider" />
      </motion.div>

      {/* About Profile Content Card */}
      <motion.div
        className="about-profile-grid glass"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="about-profile-content">
          <h3>Secure Infrastructures & Custom Programming</h3>
          <p className="pane-lead">
            I am a passionate networking and security student with a deep interest in cloud infrastructure, system administration, and IoT automation. I enjoy developing practical software in my free time to automate tasks, connect hardware via ESP32, and integrate AI services.
          </p>

          <div className="meta-info-grid">
            <motion.div
              className="meta-card"
              whileHover={{ y: -4, borderColor: 'var(--panel-border-hover)' }}
            >
              <span className="label">PROJECTS</span>
              <span className="val stat-number">20+</span>
              <span className="desc">Git repositories & tools</span>
            </motion.div>

            <motion.div
              className="meta-card"
              whileHover={{ y: -4, borderColor: 'var(--panel-border-hover)' }}
            >
              <span className="label">SYSTEM LABS</span>
              <span className="val stat-number">99.9%</span>
              <span className="desc">Server uptime & cloud labs</span>
            </motion.div>

            <motion.div
              className="meta-card"
              whileHover={{ y: -4, borderColor: 'var(--panel-border-hover)' }}
            >
              <span className="label">IOT AUTOMATION</span>
              <span className="val stat-number">5+</span>
              <span className="desc">ESP32 & network systems</span>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Experience Timeline Section */}
      <div className="cv-section">
        <motion.div
          className="cv-section-header"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="cv-icon-badge">
            <Briefcase size={22} />
          </div>
          <div>
            <h3>Experience</h3>
            <p className="cv-section-subtitle">Professional journey and career highlights</p>
          </div>
        </motion.div>

        <div className="cv-timeline">
          <div className="cv-timeline-line" />

          {/* Job 1 */}
          <motion.div
            className="cv-timeline-item"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="cv-timeline-dot" />
            <div className="cv-timeline-card glass">
              <div className="cv-card-top-row">
                <h4>IT Trainee</h4>
                <div className="cv-card-badges">
                  <span className="cv-badge date-badge">Oct 2025 - Present</span>
                </div>
              </div>
              <span className="cv-company">Vogue Tex (Pvt) Ltd • Full-time • Niyagama, Southern Province (On-site)</span>
              <p className="cv-desc">
                Gaining industry experience in IT hardware, network operations, troubleshooting, and enterprise IT infrastructure support.
              </p>
              <ul className="cv-points">
                <li>
                  <span className="cv-bullet">&gt;</span>
                  <span>Provided on-site user support for operating systems and network connectivity issues.</span>
                </li>
                <li>
                  <span className="cv-bullet">&gt;</span>
                  <span>Maintained local workstation hardware, updating systems and network drivers.</span>
                </li>
                <li>
                  <span className="cv-bullet">&gt;</span>
                  <span>Assisted in configuring office routers and documenting network topologies.</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Job 2 */}
          <motion.div
            className="cv-timeline-item"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="cv-timeline-dot" />
            <div className="cv-timeline-card glass">
              <div className="cv-card-top-row">
                <h4>Server Administrator</h4>
                <div className="cv-card-badges">
                  <span className="cv-badge date-badge">Jan 2026 - Present</span>
                </div>
              </div>
              <span className="cv-company">CodeTrio Lanka Solutions • Freelance</span>
              <p className="cv-desc">
                Managing remote system servers, automating system backups, managing domain configurations, and keeping high uptime.
              </p>
              <ul className="cv-points">
                <li>
                  <span className="cv-bullet">&gt;</span>
                  <span>Managed system servers and resolved deployment issues.</span>
                </li>
                <li>
                  <span className="cv-bullet">&gt;</span>
                  <span>Configured automated shell backup scripts and monitored cron jobs.</span>
                </li>
                <li>
                  <span className="cv-bullet">&gt;</span>
                  <span>Implemented secure SSH key access and firewall policies to safeguard environments.</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Education Timeline Section */}
      <div className="cv-section">
        <motion.div
          className="cv-section-header"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="cv-icon-badge">
            <GraduationCap size={22} />
          </div>
          <div>
            <h3>Education</h3>
            <p className="cv-section-subtitle">Academic background and qualifications</p>
          </div>
        </motion.div>

        <div className="cv-timeline">
          <div className="cv-timeline-line" />

          {/* Ed 1 */}
          <motion.div
            className="cv-timeline-item"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="cv-timeline-dot" />
            <div className="cv-timeline-card glass">
              <div className="cv-card-top-row">
                <h4>Bachelor of Technology (B.Tech) - Computer Networks & Cloud Security</h4>
                <div className="cv-card-badges">
                  <span className="cv-badge status-badge warning">NVQ Level 6/7 – Current</span>
                  <span className="cv-badge date-badge">Jun 2026 - Present</span>
                </div>
              </div>
              <span className="cv-company">University of Vocational Technology (UoVT), Ratmalana</span>
              <p className="cv-desc">
                Currently pursuing undergraduate studies focusing on advanced networking infrastructure, system virtualization, and cloud-based security systems.
              </p>
            </div>
          </motion.div>

          {/* Ed 2 */}
          <motion.div
            className="cv-timeline-item"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="cv-timeline-dot" />
            <div className="cv-timeline-card glass">
              <div className="cv-card-top-row">
                <h4>NVQ Level 5 ICT Diploma - Information & Communication Technology</h4>
                <div className="cv-card-badges">
                  <span className="cv-badge status-badge success">Successfully Completed</span>
                  <span className="cv-badge date-badge">Jun 2024 - Jun 2025</span>
                </div>
              </div>
              <span className="cv-company">College of Technology Galle</span>
              <p className="cv-desc">
                Technical diploma covering database systems, networking concepts, systems troubleshooting, and web technologies.
              </p>
            </div>
          </motion.div>

          {/* Ed 3 */}
          <motion.div
            className="cv-timeline-item"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="cv-timeline-dot" />
            <div className="cv-timeline-card glass">
              <div className="cv-card-top-row">
                <h4>GCE Advanced Level (A/L) Exam</h4>
                <div className="cv-card-badges">
                  <span className="cv-badge status-badge success">Successfully Completed</span>
                  <span className="cv-badge date-badge">2020 - 2022</span>
                </div>
              </div>
              <span className="cv-company">St. Aloysius' College, Galle</span>
              <p className="cv-desc">
                Completed secondary school education with physical science and technical course tracks.
              </p>
            </div>
          </motion.div>

          {/* Ed 4 */}
          <motion.div
            className="cv-timeline-item"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="cv-timeline-dot" />
            <div className="cv-timeline-card glass">
              <div className="cv-card-top-row">
                <h4>GCE Ordinary Level (O/L) Exam</h4>
                <div className="cv-card-badges">
                  <span className="cv-badge status-badge success">Successfully Completed</span>
                  <span className="cv-badge date-badge">2014 - 2019</span>
                </div>
              </div>
              <span className="cv-company">Nagoda Royal College, Galle</span>
              <p className="cv-desc">
                Completed basic secondary education subjects.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Certifications Section */}
      <div className="cv-section">
        <motion.div
          className="cv-section-header"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="cv-icon-badge">
            <CheckCircle size={22} />
          </div>
          <div>
            <h3>Certifications</h3>
            <p className="cv-section-subtitle">Professional credentials and training courses</p>
          </div>
        </motion.div>

        <div className="certifications-grid">
          {[
            { name: 'Hardware and Upgrade Support', issuer: 'Cisco', date: 'Jun 2026' },
            { name: 'IT Customer Support Basics', issuer: 'Cisco', date: 'May 2026' },
            { name: 'Information & Communication Technology (NVQ Level 05)', issuer: 'TVEC', date: 'Jan 2026' },
            { name: 'Fortinet Certified Fundamentals Cybersecurity', issuer: 'Fortinet', date: 'Sep 2025' },
            { name: 'Introduction to the Threat Landscape 3.0', issuer: 'Fortinet', date: 'Sep 2025' },
            { name: 'Networking Devices and Initial Configuration', issuer: 'Cisco', date: 'Apr 2024' },
            { name: 'Web Design for Beginners', issuer: 'University of Moratuwa', date: 'Jan 2024' },
            { name: 'Computer Hardware Basics', issuer: 'Cisco', date: 'Jan 2024' },
            { name: 'Python for Beginners', issuer: 'University of Moratuwa', date: 'Sep 2023' },
            { name: 'Networking Basics', issuer: 'Cisco', date: 'Feb 2024' },
            { name: 'Operating Systems Basics', issuer: 'Cisco', date: 'Feb 2024' }
          ].map((cert, index) => (
            <motion.div
              key={index}
              className="cert-card glass"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (index % 4) * 0.08 }}
              whileHover={{ y: -3, borderColor: 'var(--panel-border-hover)' }}
            >
              <div className="cert-card-icon">
                <CheckCircle size={18} />
              </div>
              <div className="cert-card-info">
                <h4>{cert.name}</h4>
                <p>{cert.issuer} • {cert.date}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
