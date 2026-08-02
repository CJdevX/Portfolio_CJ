import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout, Server, Globe, Briefcase, Code, Palette, CheckCircle2 } from './icons';

const skillsData = [
  {
    title: 'Frontend & Web',
    icon: 'layout',
    skills: [
      { name: 'HTML', level: 90 },
      { name: 'CSS', level: 88 },
      { name: 'Responsive Design', level: 92 },
    ],
  },
  {
    title: 'Backend & Systems',
    icon: 'server',
    skills: [
      { name: 'Python', level: 85 },
      { name: 'Node.js', level: 80 },
      { name: 'C#', level: 75 },
      { name: 'Database CRUD', level: 88 },
      { name: 'REST APIs', level: 84 },
    ],
  },
  {
    title: 'IoT & Embedded',
    icon: 'code',
    skills: [
      { name: 'C++ (ESP32)', level: 85 },
      { name: 'Blynk IoT Platform', level: 90 },
      { name: 'Microcontroller Scripts', level: 82 },
      { name: 'Hardware Solutions', level: 88 },
    ],
  },
  {
    title: 'Design & Tools',
    icon: 'palette',
    skills: [
      { name: 'Git & GitHub', level: 90 },
      { name: 'VS Code', level: 95 },
      { name: 'Antigravity', level: 88 },
    ],
  },
];

interface SkillCardProps {
  category: typeof skillsData[0];
  index: number;
}

const SkillCard: React.FC<SkillCardProps> = ({ category, index }) => {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setRotateX(-y * 0.04);
    setRotateY(x * 0.04);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  const renderIcon = (name: string) => {
    switch (name) {
      case 'layout': return <Layout size={22} />;
      case 'server': return <Server size={22} />;
      case 'globe': return <Globe size={22} />;
      case 'briefcase': return <Briefcase size={22} />;
      case 'code': return <Code size={22} />;
      case 'palette': return <Palette size={22} />;
      default: return <Code size={22} />;
    }
  };

  return (
    <motion.div
      className="perspective-card-wrap"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
    >
      <div
        className="skills-card glass tilt-card-inner"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        }}
      >
        <div className="card-header-icon">
          <div className="skill-icon-badge">
            {renderIcon(category.icon)}
          </div>
          <h3>{category.title}</h3>
        </div>

        <div className="skills-interactive-list">
          {category.skills.map((skillItem, sIdx) => (
            <div key={sIdx} className="skill-row-item">
              <div className="skill-info-top">
                <span className="skill-badge">
                  <CheckCircle2 size={13} className="skill-check-icon" />
                  {skillItem.name}
                </span>
                <span className="skill-percentage">{skillItem.level}%</span>
              </div>
              <div className="skill-progress-track">
                <motion.div
                  className="skill-progress-bar"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skillItem.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 + sIdx * 0.1, ease: 'easeOut' }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="panel-container">
      <motion.div
        className="section-title-wrap"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="subtitle">Core Competencies</span>
        <h2>My Tech Stack</h2>
        <div className="divider" />
      </motion.div>

      <div className="skills-grid">
        {skillsData.map((category, idx) => (
          <SkillCard key={idx} category={category} index={idx} />
        ))}
      </div>
    </section>
  );
};
