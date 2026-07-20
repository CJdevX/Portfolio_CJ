import React from 'react';
import { Layout, Server, Globe, Briefcase, Code, Palette } from './icons';

const skillsData = [
  {
    title: 'Frontend & Web',
    icon: 'layout',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Tailwind CSS', 'Responsive Design']
  },
  {
    title: 'Backend & Systems',
    icon: 'server',
    skills: ['Python', 'Node.js', 'C#', 'Database CRUD', 'REST APIs']
  },
  // {
  //   title: 'Cloud & Security',
  //   icon: 'globe',
  //   skills: []
  // },
  // {
  //   title: 'Networking & Admin',
  //   icon: 'briefcase',
  //   skills: ['Cisco Routing & Switching', 'Linux Administration', 'Virtualization (VMware/VirtualBox)', 'ICT Support']
  // },
  {
    title: 'IoT & Embedded',
    icon: 'code',
    skills: ['C++ (ESP32)', 'Blynk IoT Platform', 'Microcontroller Scripts', 'Hardware Solutions']
  },
  {
    title: 'Design & Tools',
    icon: 'palette',
    skills: ['Git & GitHub', 'VS Code', 'Canva', 'Figma', 'UI/UX Concepts']
  }
];

export const Skills: React.FC = () => {
  const renderIcon = (name: string) => {
    switch (name) {
      case 'layout': return <Layout size={20} />;
      case 'server': return <Server size={20} />;
      case 'globe': return <Globe size={20} />;
      case 'briefcase': return <Briefcase size={20} />;
      case 'code': return <Code size={20} />;
      case 'palette': return <Palette size={20} />;
      default: return <Code size={20} />;
    }
  };

  return (
    <section id="skills" className="panel-container">
      <div className="section-title-wrap">
        <span className="subtitle">Core Competencies</span>
        <h2>My Tech Stack</h2>
        <div className="divider" />
      </div>

      <div className="skills-grid">
        {skillsData.map((category, idx) => (
          <div key={idx} className="skills-card glass">
            <div className="card-header-icon">
              <div className="skill-icon-badge">
                {renderIcon(category.icon)}
              </div>
              <h3>{category.title}</h3>
            </div>
            
            <div className="skills-badges-list">
              {category.skills.map((skill, sIdx) => (
                <span key={sIdx} className="skill-badge">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
