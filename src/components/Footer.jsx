import React from 'react';
import { ArrowUp, Mail, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_INFO, NAV_LINKS, SERVICES } from '../data/siteData';
import { CreativeHubLogo } from './CreativeHubLogo';
import './Footer.css';

export function Footer() {
  const scrollToSection = (e, id) => {
    e.preventDefault();
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          {/* Brand Column */}
          <div className="footer__brand-col">
            <a
              href="#home"
              className="footer__brand"
              onClick={(e) => scrollToSection(e, 'home')}
              aria-label="CreativeHub Home"
            >
              <CreativeHubLogo variant="dark" />
            </a>
            <p className="footer__tagline">
              Turning Ideas Into Reality. We build clean, responsive websites, full-stack
              web applications, UI/UX designs, and college &amp; final year projects.
            </p>
            <a
              href={CONTACT_INFO.phones[0].whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--mint footer__wa-btn"
            >
              <MessageCircle size={17} />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Quick Links */}
          <div className="footer__col">
            <h4>Navigation</h4>
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => scrollToSection(e, link.id)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="footer__col">
            <h4>Services</h4>
            <ul>
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    onClick={(e) => scrollToSection(e, 'services')}
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="footer__col">
            <h4>Get in Touch</h4>
            <ul className="footer__contact-list">
              <li>
                <Mail size={16} />
                <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
              </li>
              {CONTACT_INFO.phones.map((phone) => (
                <li key={phone.raw}>
                  <Phone size={16} />
                  <a href={phone.tel}>{phone.display}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} CreativeHub. All rights reserved.</p>
          <a
            href="#home"
            className="footer__top-link"
            onClick={(e) => scrollToSection(e, 'home')}
          >
            <span>Back to top</span>
            <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
