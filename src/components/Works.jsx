import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Eye, MessageCircle, Sparkles, X } from 'lucide-react';
import { CONTACT_INFO, WORK_CATEGORIES, WORKS } from '../data/siteData';
import { Tilt3D } from './Tilt3D';
import './Works.css';

export function Works({ onRequestSimilar }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedWork, setSelectedWork] = useState(null);
  const closeButtonRef = useRef(null);
  const triggerElementRef = useRef(null);

  const filteredWorks =
    activeCategory === 'All'
      ? WORKS
      : WORKS.filter((work) => work.category === activeCategory);

  const openWorkModal = (work) => {
    triggerElementRef.current = document.activeElement;
    setSelectedWork(work);
  };

  const closeWorkModal = () => {
    setSelectedWork(null);
    requestAnimationFrame(() => {
      if (
        triggerElementRef.current &&
        typeof triggerElementRef.current.focus === 'function'
      ) {
        triggerElementRef.current.focus();
      }
      triggerElementRef.current = null;
    });
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeWorkModal();
    };
    if (selectedWork) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
      requestAnimationFrame(() => {
        if (closeButtonRef.current) closeButtonRef.current.focus();
      });
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedWork]);

  const handleRequestSimilar = (work) => {
    document.body.style.overflow = '';
    triggerElementRef.current = null;
    setSelectedWork(null);
    if (onRequestSimilar) {
      onRequestSimilar(work);
      return;
    }
    requestAnimationFrame(() => {
      const target =
        document.getElementById('start-project-form') ||
        document.getElementById('contact');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <section id="works" className="section">
      <div className="container">
        <div className="works__header reveal">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <div className="section-badge">
              <Sparkles size={14} />
              <span>Our Works</span>
            </div>
            <h2 className="section-title">Featured Projects &amp; Solution Builds</h2>
            <p className="section-subtitle">
              Explore a curated selection of web applications, responsive websites,
              academic systems, and UI/UX concepts engineered by the CreativeHub team.
            </p>
          </div>

          <div className="works__filters" role="tablist" aria-label="Filter projects by category">
            {WORK_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`works__filter-btn ${activeCategory === category ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="works__grid">
          {filteredWorks.map((work) => (
            <Tilt3D key={work.id} as="article" maxTilt={4.5} scale={1.012} className="work-card">
              <div
                className="work-card__media"
                onClick={() => openWorkModal(work)}
                role="button"
                tabIndex={0}
                aria-label={`Preview ${work.title}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openWorkModal(work);
                  }
                }}
              >
                <div className="work-card__chrome" aria-hidden="true">
                  <span className="work-card__dot" />
                  <span className="work-card__dot" />
                  <span className="work-card__dot" />
                  <span className="work-card__url">{work.id}.creativehub</span>
                </div>
                <div className="work-card__viewport">
                  <img
                    src={work.image}
                    alt={work.imageAlt || work.title}
                    className="work-mockup-img"
                    width="960"
                    height="540"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="work-card__overlay">
                    <span className="work-card__overlay-pill">
                      <Eye size={15} />
                      <span>Inspect Project</span>
                    </span>
                  </div>
                </div>
                <span className="work-card__category">{work.category}</span>
              </div>

              <div className="work-card__body">
                <h3 className="work-card__title">{work.title}</h3>
                <p className="work-card__summary">{work.summary}</p>

                <div className="work-card__tags">
                  {work.stack.map((tech) => (
                    <span key={tech} className="work-card__tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="work-card__footer">
                  <button
                    type="button"
                    className="work-card__btn"
                    onClick={() => openWorkModal(work)}
                  >
                    <span>View Project Details</span>
                    <ArrowUpRight size={17} />
                  </button>
                </div>
              </div>
            </Tilt3D>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedWork && (
        <div
          className="work-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="work-modal-title"
          onClick={closeWorkModal}
        >
          <div className="work-modal" onClick={(e) => e.stopPropagation()}>
            <button
              ref={closeButtonRef}
              type="button"
              className="work-modal__close"
              aria-label="Close project details"
              onClick={closeWorkModal}
            >
              <X size={20} />
            </button>

            <div className="work-modal__preview">
              <img
                src={selectedWork.image}
                alt={selectedWork.imageAlt || selectedWork.title}
                className="work-mockup-img"
                width="960"
                height="540"
                decoding="async"
              />
            </div>

            <div className="work-modal__content">
              <span className="work-modal__category">{selectedWork.category}</span>
              <h3 id="work-modal-title" className="work-modal__title">
                {selectedWork.title}
              </h3>
              <p className="work-modal__desc">{selectedWork.details}</p>

              <div className="work-modal__section">
                <h4>Key Highlights</h4>
                <ul className="work-modal__features">
                  {selectedWork.features.map((feat) => (
                    <li key={feat}>
                      <CheckCircle2 size={16} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="work-modal__section">
                <h4>Technology Focus</h4>
                <div className="work-card__tags">
                  {selectedWork.stack.map((tech) => (
                    <span key={tech} className="work-card__tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="work-modal__actions">
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => handleRequestSimilar(selectedWork)}
                >
                  <span>Build Something Similar</span>
                </button>
                <a
                  href={`https://wa.me/91${CONTACT_INFO.phones[0].raw}?text=${encodeURIComponent(
                    `Hi CreativeHub Team, I saw "${selectedWork.title}" on your website and would like to discuss a similar project.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--whatsapp"
                >
                  <MessageCircle size={17} />
                  <span>Discuss on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
