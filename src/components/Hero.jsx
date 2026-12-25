import React from 'react';
import {
  ArrowRight,
  Code2,
  GraduationCap,
  Layers,
  MessageCircle,
  Palette,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';
import { HeroIllustration } from './Illustrations';
import './Hero.css';

const CAPABILITY_STRIP = [
  {
    icon: Code2,
    title: 'Websites & Landing Pages',
    subtitle: 'Fast, SEO-ready & modern',
  },
  {
    icon: Layers,
    title: 'Full-Stack Web Apps',
    subtitle: 'Scalable APIs & dashboards',
  },
  {
    icon: GraduationCap,
    title: 'College & Final Year',
    subtitle: 'Complete code & guidance',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    subtitle: 'Clean, user-first interfaces',
  },
];

export function Hero({ onStartProject }) {
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleStartProjectClick = (e) => {
    e.preventDefault();
    if (onStartProject) {
      onStartProject();
      return;
    }
    const target =
      document.getElementById('start-project-form') ||
      document.getElementById('contact');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="hero">
      <div className="hero__bg-pattern" aria-hidden="true" />
      <div className="hero__orb hero__orb--top" aria-hidden="true" />
      <div className="hero__orb hero__orb--bottom" aria-hidden="true" />

      <div className="container hero__container">
        <div className="hero__grid">
          <div className="hero__content">
            <div className="hero__badge">
              <span className="hero__badge-dot" aria-hidden="true" />
              <span>Software &amp; Project Development Agency</span>
            </div>

            <h1 className="hero__title">
              Turning Ideas{' '}
              <span className="hero__title-accent">Into Reality</span>
            </h1>

            <p className="hero__description">
              CreativeHub partners with ambitious businesses, startups, and students to
              design and engineer modern websites, custom web applications, and
              standout college &amp; final year software projects—built with clean code
              and dedicated support.
            </p>

            <div className="hero__actions">
              <a
                href="#start-project-form"
                className="btn btn--primary hero__btn-primary"
                onClick={handleStartProjectClick}
              >
                <span>Start Your Project</span>
                <ArrowRight size={18} />
              </a>
              <a
                href="#works"
                className="btn btn--secondary"
                onClick={(e) => scrollToSection(e, 'works')}
              >
                <span>Explore Our Works</span>
              </a>
              <a
                href={CONTACT_INFO.phones[0].whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--whatsapp"
              >
                <MessageCircle size={18} />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          <div className="hero__visual">
            <div className="hero__visual-frame">
              <div className="hero__visual-glow" aria-hidden="true" />
              <div className="hero__visual-card">
                <HeroIllustration />
              </div>

              {/* Floating Agency Engineering Chips */}
              <div className="hero__float-chip hero__float-chip--top" aria-hidden="true">
                <span className="hero__float-icon">
                  <ShieldCheck size={16} />
                </span>
                <div>
                  <strong>Clean Architecture</strong>
                  <span>Modular &amp; maintainable</span>
                </div>
              </div>

              <div className="hero__float-chip hero__float-chip--bottom" aria-hidden="true">
                <span className="hero__float-icon">
                  <Smartphone size={16} />
                </span>
                <div>
                  <strong>Responsive Ready</strong>
                  <span>Mobile, tablet &amp; desktop</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Capability Strip */}
        <div className="hero__strip" aria-label="CreativeHub core capabilities">
          {CAPABILITY_STRIP.map(({ icon: Icon, title, subtitle }) => (
            <div key={title} className="hero__strip-item">
              <div className="hero__strip-icon">
                <Icon size={20} />
              </div>
              <div className="hero__strip-text">
                <strong>{title}</strong>
                <span>{subtitle}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
