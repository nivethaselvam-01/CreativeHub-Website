import React from 'react';
import { Layers, Sparkles, Target, Users } from 'lucide-react';
import { PROCESS_STEPS } from '../data/siteData';
import { AboutIllustration } from './Illustrations';
import './About.css';

const PILLARS = [
  {
    icon: Target,
    title: 'Purpose-Built Solutions',
    text: 'Every project starts with your exact goals—no bloated code or generic one-size-fits-all templates.',
  },
  {
    icon: Layers,
    title: 'Modern Tech & Clean UI',
    text: 'We combine responsive interfaces with maintainable frontend and backend engineering.',
  },
  {
    icon: Users,
    title: 'Built for Businesses & Students',
    text: 'From startup websites to well-documented final year projects, we guide you at every step.',
  },
];

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about__grid">
          <div className="about__visual reveal">
            <AboutIllustration />
          </div>

          <div className="about__content reveal reveal-delay-1">
            <div className="section-badge">
              <Sparkles size={14} />
              <span>About CreativeHub</span>
            </div>

            <h2 className="section-title">
              A Dedicated Software Team Focused on Clarity, Craft &amp; Delivery
            </h2>

            <p className="about__lead">
              CreativeHub is a project and software development team built to bridge the gap
              between great ideas and working digital products. Whether you are a business
              launching an online presence or a college student building a capstone system,
              we treat your project with professional engineering standards.
            </p>

            <p className="about__body">
              We believe great software should be visually refined, responsive on every
              screen, and easy to understand. From initial brainstorming and UI/UX wireframes
              to full-stack coding and final walkthroughs, our team works closely with you to
              turn concepts into dependable reality.
            </p>

            <div className="about__pillars">
              {PILLARS.map(({ icon: Icon, title, text }) => (
                <div key={title} className="about__pillar">
                  <div className="about__pillar-icon">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* How We Work Process Strip */}
        <div className="process reveal">
          <div className="process__header">
            <h3>How We Bring Your Project to Life</h3>
            <p>A transparent, four-step workflow designed for smooth collaboration.</p>
          </div>
          <div className="process__grid">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="process__card">
                <span className="process__step">{item.step}</span>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
