import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Terminal, Cpu, Gamepad2, Code2 } from './icons';
import type { ProjectDetail } from './Modal';

// Project Database
const projectsData: ProjectDetail[] = [
  {
    title: 'JARVIS AI Assistant',
    description: 'An interactive, AI-powered voice assistant integrated with ChatGPT.',
    longDescription: 'JARVIS is a custom Python-based assistant designed to process voice commands. It utilizes speech recognition algorithms, connects to the OpenAI API for reasoning, reads out replies using speech synthesis, and executes system controls.',
    category: 'Python & AI',
    tech: ['Python', 'OpenAI API', 'Speech Recognition', 'gTTS'],
    features: [
      'Conversational intelligence via OpenAI API integrations',
      'Voice recognition control triggers for local applications',
      'Speech synthesis engine for hands-free replies',
      'Configurable settings and customizable trigger actions'
    ],
    stats: [
      { label: 'API Model', value: 'GPT-4o' },
      { label: 'Avg Latency', value: '1.2s' },
      { label: 'TTS Engine', value: 'Offline/gTTS' }
    ],
    githubUrl: 'https://github.com/CJdevX/JARVIS',
    demoUrl: '#projects',
    gradient: 'linear-gradient(135deg, #a855f7 0%, #ff007f 100%)'
  },
  {
    title: 'SmartHome Blynk Controller',
    description: 'IoT secure appliance switchboard built using ESP32 controllers.',
    longDescription: 'A custom smart home automation project leveraging an ESP32 microcontroller to securely switch electrical loads and read local sensors, transmitting telemetry to the Blynk Cloud over Wi-Fi.',
    category: 'IoT & Systems',
    tech: ['C++', 'ESP32', 'Blynk Cloud', 'Relay Sensors'],
    features: [
      'ESP32 Wi-Fi configuration and sensor telemetry streaming',
      'High-voltage safety isolating relay controls',
      'Real-time status updates on Android/iOS Blynk app dashboards',
      'Auto-connect failover configurations'
    ],
    stats: [
      { label: 'Controller', value: 'ESP32-WROOM' },
      { label: 'Channel Count', value: '4 Relays' },
      { label: 'Wi-Fi Reconnect', value: '<5s' }
    ],
    githubUrl: 'https://github.com/CJdevX/SmartHome-with-Blynk',
    demoUrl: '#projects',
    gradient: 'linear-gradient(135deg, #10b981 0%, #3b82f6 100%)'
  },
  {
    title: '2D Canvas Game',
    description: 'Classic 2D action/obstacle game built with HTML5 canvas.',
    longDescription: 'An educational game development project created to understand basic game loops, sprite movement coordinates, collision detection, and screen rendering performance.',
    category: 'Game Dev',
    tech: ['JavaScript', 'HTML5 Canvas', 'Game Loop Physics'],
    features: [
      'Frame-rate independent loops using requestAnimationFrame',
      'AABB (Axis-Aligned Bounding Box) collision systems',
      'Dynamic keypress controller mappings',
      'Clean vanilla JavaScript structure with zero third-party packages'
    ],
    stats: [
      { label: 'FPS Target', value: '60fps' },
      { label: 'File Size', value: '12KB' },
      { label: 'Asset Load', value: 'Local' }
    ],
    githubUrl: 'https://github.com/CJdevX/2D-Game',
    demoUrl: '#projects',
    gradient: 'linear-gradient(135deg, #3b82f6 0%, #a855f7 100%)'
  },
  {
    title: 'Desktop Calculator & CRUD',
    description: 'Java and C# desktop utilities managing local files and tables.',
    longDescription: 'A suite of lightweight utility programs. Includes a Java Swing calculator UI and a C# database client performing secure insert, read, update, and delete actions on local databases.',
    category: 'Software Dev',
    tech: ['Java', 'Swing', 'C#', 'SQL LocalDB'],
    features: [
      'Secure transaction parameters for database rows (CRUD)',
      'GUI interfaces utilizing Swing grids and Windows Forms controls',
      'Mathematical parser resolving input expressions',
      'Input error checking for safe database executions'
    ],
    stats: [
      { label: 'Languages', value: 'Java / C#' },
      { label: 'Database', value: 'SQL Server' },
      { label: 'IDE Used', value: 'NetBeans/VS' }
    ],
    githubUrl: 'https://github.com/CJdevX/Calculator',
    demoUrl: '#projects',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #ff007f 100%)'
  }
];

interface ProjectCardProps {
  project: ProjectDetail;
  onSelectProject: (project: ProjectDetail) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelectProject }) => {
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

  const renderCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'Python & AI': return <Terminal size={14} />;
      case 'IoT & Systems': return <Cpu size={14} />;
      case 'Game Dev': return <Gamepad2 size={14} />;
      case 'Software Dev': return <Code2 size={14} />;
      default: return <Terminal size={14} />;
    }
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      className="perspective-card-wrap"
    >
      <div
        className="project-card glass tilt-card-inner"
        onClick={() => onSelectProject(project)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        }}
      >
        {/* Top Product Preview Banner */}
        <div className="project-media-placeholder" style={{ background: project.gradient }}>
          <span className="project-badge">
            {renderCategoryIcon(project.category)}
            <span style={{ marginLeft: '5px' }}>{project.category}</span>
          </span>
          <div className="project-browser-frame">
            <span className="circle red"></span>
            <span className="circle yellow"></span>
            <span className="circle green"></span>
          </div>
          <div className="project-preview-mock">
            <h4>{project.title}</h4>
            <p>{project.tech.join(' · ')}</p>
          </div>
        </div>

        {/* Project Card Info Body */}
        <div className="project-copy">
          <h3>{project.title}</h3>
          <p className="project-summary">{project.description}</p>
          
          <div className="project-tech-badges">
            {project.tech.slice(0, 3).map((t, idx) => (
              <span key={idx} className="tech-badge">{t}</span>
            ))}
            {project.tech.length > 3 && (
              <span className="tech-badge-more">+{project.tech.length - 3}</span>
            )}
          </div>

          <button className="project-card-link">
            Explore Details
            <ExternalLink size={16} style={{ marginLeft: '6px' }} />
          </button>
        </div>
      </div>
    </motion.article>
  );
};

interface ProjectsProps {
  onSelectProject: (project: ProjectDetail) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [projectFilter, setProjectFilter] = useState('All');

  const categories = ['All', 'Python & AI', 'IoT & Systems', 'Game Dev', 'Software Dev'];

  const filteredProjects = projectFilter === 'All' 
    ? projectsData 
    : projectsData.filter(p => p.category === projectFilter);

  return (
    <section id="projects" className="panel-container">
      <motion.div
        className="section-title-wrap"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="subtitle">Hobbyist Work</span>
        <h2>My Projects</h2>
        <div className="divider" />
      </motion.div>

      {/* Category Filter Bar with Animated Active Pill */}
      <div className="projects-filter-bar">
        {categories.map((cat) => {
          const isActive = projectFilter === cat;
          return (
            <button
              key={cat}
              className={`filter-tab glass ${isActive ? 'active' : ''}`}
              onClick={() => setProjectFilter(cat)}
            >
              <span style={{ position: 'relative', zIndex: 2 }}>{cat}</span>
              {isActive && (
                <motion.div
                  layoutId="activeFilterTab"
                  className="filter-tab-active-bg"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Projects Grid with Smooth AnimatePresence */}
      <motion.div className="projects-grid" layout>
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              onSelectProject={onSelectProject}
            />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};
