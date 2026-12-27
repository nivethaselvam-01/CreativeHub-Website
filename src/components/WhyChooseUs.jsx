import React from 'react';
import {
  ArrowRight,
  Code2,
  Compass,
  FileText,
  MessageCircle,
  MessageSquare,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { CONTACT_INFO, WHY_CHOOSE_US } from '../data/siteData';
import { Tilt3D } from './Tilt3D';
import './WhyChooseUs.css';

const ICON_MAP = {
  Code2,
  Smartphone,
  Compass,
  MessageSquareCheck: MessageSquare,
  FileText,
  ShieldCheck,
};

export function WhyChooseUs({ onStartProject }) {
  const handleStartConversation = (e) => {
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
    <section id="why-us" className="section section--dark why-us">
      <div className="why-us__glow" aria-hidden="true" />
      <div className="container why-us__container">
        <div className="section-header section-header--center reveal">
          <div className="section-badge">
            <Sparkles size={14} />
            <span>Why Choose CreativeHub</span>
          </div>
          <h2 className="section-title">
            Engineering Quality You Can Rely On
          </h2>
          <p className="section-subtitle">
            We focus on clean execution, responsive design, and clear communication—so
            you always know what is being built and how it works.
          </p>
        </div>

        <div className="why-us__grid">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || ShieldCheck;
            return (
              <Tilt3D
                key={item.title}
                maxTilt={5}
                scale={1.015}
                className={`why-card reveal reveal-delay-${(idx % 3) + 1}`}
              >
                <div className="why-card__icon">
                  <Icon size={22} />
                </div>
                <h3 className="why-card__title">{item.title}</h3>
                <p className="why-card__desc">{item.description}</p>
              </Tilt3D>
            );
          })}
        </div>

        <div className="why-us__banner reveal">
          <div className="why-us__banner-text">
            <h3>Ready to turn your idea into a working product?</h3>
            <p>
              Tell us about your website, web app, or academic project and get a clear
              plan from the CreativeHub team.
            </p>
          </div>
          <div className="why-us__banner-actions">
            <a
              href="#start-project-form"
              className="btn btn--mint"
              onClick={handleStartConversation}
            >
              <span>Start a Conversation</span>
              <ArrowRight size={17} />
            </a>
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
        </div>
      </div>
    </section>
  );
}
