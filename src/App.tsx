import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Toast } from './components/Toast';
import { Modal } from './components/Modal';
import type { ProjectDetail } from './components/Modal';
import { GitHub, LinkedIn } from './components/icons';
import './App.css';

function App() {
  const [theme, setTheme] = useState<string>('coral');
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Handle high-performance background mouse spotlight tracking
  useEffect(() => {
    const updateSpotlight = (e: MouseEvent) => {
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', updateSpotlight);
    return () => window.removeEventListener('mousemove', updateSpotlight);
  }, []);

  // Sync theme change to HTML attribute & local storage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Automatically cycle themes once every 15 seconds (15,000ms)
  useEffect(() => {
    const themes = ['coral', 'emerald', 'liquid', 'nebula'];
    const interval = setInterval(() => {
      setTheme((currentTheme) => {
        const currentIndex = themes.indexOf(currentTheme);
        const nextIndex = (currentIndex + 1) % themes.length;
        const nextTheme = themes[nextIndex];
        return nextTheme;
      });
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  // Scrollspy navigation handler to identify active section
  useEffect(() => {
    const handleScrollSpy = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScrollSpy);
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  // Display toast notice banner
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    // Automatically clear toast after 3 seconds
    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  const handleOpenProject = (project: ProjectDetail) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <div className="app-shell">
      {/* Background spotlights */}
      <div className="spotlight-layer" />
      <div className="ambient-orb orb-1" />
      <div className="ambient-orb orb-2" />
      <div className="ambient-orb orb-3" />


      {/* Navigation Header */}
      <Header activeSection={activeSection} />

      <div className="portfolio-two-column-layout">
        {/* Sticky Left Sidebar Profile Column */}
    

        {/* Scrollable Right Content Pane */}
        <main className="content-pane">
          {/* Hero Area */}
          <Hero />

          {/* About CV Tabs */}
          <About />

          {/* Tech Stack Skills */}
          <Skills />

          {/* Project Filters Grid */}
          <Projects onSelectProject={handleOpenProject} />

          {/* Contact Form */}
          <Contact triggerToast={triggerToast} />
        </main>
      </div>

      {/* Footer Branding Links */}
      <footer className="footer-wrap">
        <div className="footer-content">
          <p className="copyright">
            © {new Date().getFullYear()} CJ. Built with premium custom components.
          </p>
          <div className="footer-social-links">
            <a href="https://github.com/CJdevX" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GitHub size={20} />
            </a>
            <a href="https://www.linkedin.com/in/chalana-jayod-59238a2b0/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedIn size={20} />
            </a>
          </div>
        </div>
      </footer>

      {/* Project Detail Modal Overlay */}
      {isModalOpen && selectedProject && (
        <Modal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          project={selectedProject} 
        />
      )}

      {/* Toast popup */}
      {toastMessage && <Toast message={toastMessage} />}


    </div>
  );
}

export default App;
