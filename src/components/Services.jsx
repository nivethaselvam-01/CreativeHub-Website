import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Globe,
  GraduationCap,
  Layers,
  MessageCircle,
  Palette,
  Sparkles,
} from 'lucide-react';
import { CONTACT_INFO, SERVICES } from '../data/siteData';
import { Tilt3D } from './Tilt3D';
import './Services.css';

const ICON_MAP = {
  Globe,
  Layers,
  BookOpen,
  GraduationCap,
  Palette,
};

export function Services({ onSelectService }) {
  const handleDiscuss = (serviceTitle) => {
    if (onSelectService) {
      onSelectService(serviceTitle);
      return;
    }
    const target =
      document.getElementById('start-project-form') ||
      document.getElementById('contact');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="services" className="section section--surface">
      <div className="container">
        <div className="section-header section-header--center reveal">
          <div className="section-badge">
            <Sparkles size={14} />
            <span>Our Services</span>
          </div>
          <h2 className="section-title">
            End-to-End Software &amp; Project Solutions
          </h2>
          <p className="section-subtitle">
            From high-performing business websites and custom web applications to
            complete college and final year projects—crafted with precision and care.
          </p>
        </div>

        <div className="services__grid">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.icon] || Globe;
            return (
              <Tilt3D
                key={service.id}
                as="article"
                maxTilt={5}
                scale={1.015}
                className={`service-card reveal reveal-delay-${(index % 3) + 1}`}
              >
                <div className="service-card__top">
                  <div className="service-card__icon">
                    <Icon size={24} />
                  </div>
                  <span className="service-card__index">0{index + 1}</span>
                </div>

                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__desc">{service.description}</p>

                <ul className="service-card__list">
                  {service.highlights.map((item) => (
                    <li key={item}>
                      <Check size={15} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="service-card__link"
                  onClick={() => handleDiscuss(service.title)}
                >
                  <span>Inquire About This</span>
                  <ArrowRight size={16} />
                </button>
              </Tilt3D>
            );
          })}

          {/* Featured Custom Project CTA Card to balance the 3x2 grid */}
          <Tilt3D
            as="article"
            maxTilt={5}
            scale={1.015}
            className="service-card service-card--cta reveal reveal-delay-3"
          >
            <div className="service-card__cta-badge">Custom Build</div>
            <h3 className="service-card__title">Have a Unique Project Idea?</h3>
            <p className="service-card__desc">
              Share your requirements, syllabus guidelines, or product concept with our
              team. We will help you choose the right stack and plan a clear roadmap.
            </p>
            <div className="service-card__cta-actions">
              <button
                type="button"
                className="btn btn--mint"
                onClick={() => handleDiscuss('Other / Custom Project')}
              >
                <span>Request a Quote</span>
                <ArrowRight size={17} />
              </button>
              <a
                href={CONTACT_INFO.phones[0].whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost-light"
              >
                <MessageCircle size={17} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </Tilt3D>
        </div>
      </div>
    </section>
  );
}
