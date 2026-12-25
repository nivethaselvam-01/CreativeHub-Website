import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Works } from './components/Works';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { useScrollReveal } from './hooks/useScrollReveal';
import { NAV_LINKS } from './data/siteData';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [prefillRequest, setPrefillRequest] = useState(null);

  useScrollReveal();

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, progress)));

      const offset = 140;
      let current = 'home';
      const atBottom =
        window.innerHeight + scrollTop >= document.documentElement.scrollHeight - 40;

      if (atBottom) {
        current = NAV_LINKS[NAV_LINKS.length - 1].id;
      } else {
        for (const link of NAV_LINKS) {
          const el = document.getElementById(link.id);
          if (el && el.offsetTop - offset <= scrollTop) {
            current = link.id;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToProjectForm = () => {
    requestAnimationFrame(() => {
      const formEl =
        document.getElementById('start-project-form') ||
        document.getElementById('contact');
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleStartProject = () => {
    setPrefillRequest({
      service: '',
      note: '',
      resetSuccess: true,
      focusForm: true,
      id: Date.now(),
    });
    scrollToProjectForm();
  };

  const handleSelectService = (serviceTitle) => {
    setPrefillRequest({
      service: serviceTitle,
      note: '',
      resetSuccess: true,
      focusForm: true,
      id: Date.now(),
    });
    scrollToProjectForm();
  };

  const handleRequestSimilar = (work) => {
    const categoryToService = {
      Websites: 'Website Development',
      'Web Apps': 'Web Applications',
      'Academic Projects': 'Final Year Projects',
      'UI/UX': 'UI/UX Design',
    };
    setPrefillRequest({
      service: categoryToService[work.category] || 'Other / Custom Project',
      note: `I am interested in building a project similar to "${work.title}". Here are my requirements: `,
      resetSuccess: true,
      focusForm: true,
      id: Date.now(),
    });
    scrollToProjectForm();
  };

  return (
    <>
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />
      <Navbar
        activeSection={activeSection}
        onStartProject={handleStartProject}
      />
      <main>
        <Hero onStartProject={handleStartProject} />
        <About />
        <Services onSelectService={handleSelectService} />
        <Works onRequestSimilar={handleRequestSimilar} />
        <WhyChooseUs onStartProject={handleStartProject} />
        <Contact prefillRequest={prefillRequest} />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
