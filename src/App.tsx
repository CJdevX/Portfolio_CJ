import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Modal } from './components/Modal';
import { BackgroundParticles } from './components/BackgroundParticles';
import { CustomCursor } from './components/CustomCursor';
import type { ProjectDetail } from './components/Modal';
import { GitHub, LinkedIn } from './components/icons';
import './App.css';

function App() {
  const [theme, setTheme] = useState<string>('coral');
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Scroll Progress Bar Tracker
  useEffect(() => {
    const handleScrollProgress = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
    window.addEventListener('scroll', handleScrollProgress);
    return () => window.removeEventListener('scroll', handleScrollProgress);
  }, []);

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

  // Dynamic Browser Tab Title Motion
  useEffect(() => {
    const titles = [
      'Chalana Jayod | Network & Cloud Security',
      'Chalana Jayod | UoVT B.Tech Student',
      'Chalana Jayod | Cybersecurity Enthusiast',
      'Chalana Jayod | Portfolio'
    ];
    let count = 0;
    const interval = setInterval(() => {
      count = (count + 1) % titles.length;
      document.title = titles[count];
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  // Automatically cycle themes once every 15 seconds
  useEffect(() => {
    const themes = ['coral', 'emerald', 'liquid', 'nebula'];
    const interval = setInterval(() => {
      setTheme((currentTheme) => {
        const currentIndex = themes.indexOf(currentTheme);
        const nextIndex = (currentIndex + 1) % themes.length;
        return themes[nextIndex];
      });
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  // Scrollspy navigation handler to identify active section
  useEffect(() => {
    const handleScrollSpy = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 250;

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

  const handleOpenProject = (project: ProjectDetail) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <div className="app-shell">
      {/* High-Tech Custom Cyber Cursor */}
      <CustomCursor />

      {/* Top Motion Scroll Progress Indicator Bar */}
      <div 
        className="scroll-progress-bar" 
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Interactive Background Canvas Particles & Ambient Orbs */}
      <BackgroundParticles />
      <div className="spotlight-layer" />
      <div className="ambient-orb orb-1" />
      <div className="ambient-orb orb-2" />
      <div className="ambient-orb orb-3" />

      {/* Navigation Header */}
      <Header activeSection={activeSection} />

      <div className="portfolio-two-column-layout">
        {/* Main Content Pane */}
        <main className="content-pane">
          {/* Hero Section */}
          <Hero />

          {/* About Me & CV Section */}
          <About />

          {/* Tech Stack Skills Section */}
          <Skills />

          {/* Projects Showcase Section */}
          <Projects onSelectProject={handleOpenProject} />

          {/* Direct Contact Section */}
          <Contact />
        </main>
      </div>

      {/* Footer Branding Links */}
      <footer className="footer-wrap">
        <div className="footer-content">
          <p className="copyright">
            © {new Date().getFullYear()} CJ. Built with premium custom components & motion framework.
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
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        project={selectedProject} 
      />
    </div>
  );
}

export default App;
