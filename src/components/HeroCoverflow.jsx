import React, { useCallback, useEffect, useRef, useState } from 'react';
import './HeroCoverflow.css';

const COVERFLOW_SLIDES = [
  {
    id: 'hero-agency',
    src: '/images/hero-agency.jpg',
    title: 'Software & UI Engineering',
    category: 'CreativeHub Studio',
    alt: 'CreativeHub software engineering and modern UI/UX design workspace',
  },
  {
    id: 'work-campusflow',
    src: '/images/work-campusflow.jpg',
    title: 'CampusFlow Academic Portal',
    category: 'Academic Projects',
    alt: 'CampusFlow Academic Portal dashboard displayed on a modern laptop',
  },
  {
    id: 'work-medisync',
    src: '/images/work-medisync.jpg',
    title: 'MediSync Clinic Web App',
    category: 'Web Applications',
    alt: 'MediSync clinic appointment scheduling web application interface',
  },
  {
    id: 'work-greenleaf',
    src: '/images/work-greenleaf.jpg',
    title: 'GreenLeaf Organic Storefront',
    category: 'Website Development',
    alt: 'GreenLeaf organic e-commerce storefront on laptop and mobile',
  },
  {
    id: 'work-smarttrack',
    src: '/images/work-smarttrack.jpg',
    title: 'SmartTrack Budget System',
    category: 'Final Year Projects',
    alt: 'SmartTrack expense and budget analytics dashboard in dark emerald UI',
  },
  {
    id: 'work-finpulse',
    src: '/images/work-finpulse.jpg',
    title: 'FinPulse UI Design System',
    category: 'UI/UX Design',
    alt: 'FinPulse mobile and web UI/UX design system components',
  },
  {
    id: 'work-craftspace',
    src: '/images/work-craftspace.jpg',
    title: 'CraftSpace Studio Website',
    category: 'Website Development',
    alt: 'CraftSpace architecture and interior design portfolio website',
  },
  {
    id: 'about-studio',
    src: '/images/about-studio.jpg',
    title: 'Clean Architecture & Craft',
    category: 'CreativeHub Studio',
    alt: 'CreativeHub collaborative software engineering and design architecture',
  },
];

const AUTOPLAY_MS = 3000;
const LERP_FACTOR = 0.085;

export function HeroCoverflow() {
  const total = COVERFLOW_SLIDES.length;
  const [activeIndex, setActiveIndex] = useState(0);

  const stageRef = useRef(null);
  const rafIdRef = useRef(null);
  const targetRef = useRef({ x: 0, y: 0, active: 0 });
  const currentRef = useRef({ x: 0, y: 0, active: 0 });

  // Continuous automatic 3-second infinite loop starting immediately on load
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTOPLAY_MS);

    return () => window.clearInterval(timer);
  }, [total]);

  useEffect(() => {
    return () => {
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  const canUsePointer3D = () => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    if (window.matchMedia('(pointer: coarse)').matches) return false;
    return true;
  };

  // Smooth 60 FPS lerp loop for subtle mouse-following 3D tilt & parallax
  const startLerpLoop = useCallback(() => {
    if (rafIdRef.current !== null) return;

    const tick = () => {
      const stage = stageRef.current;
      if (!stage) {
        rafIdRef.current = null;
        return;
      }

      const target = targetRef.current;
      const curr = currentRef.current;

      curr.x += (target.x - curr.x) * LERP_FACTOR;
      curr.y += (target.y - curr.y) * LERP_FACTOR;
      curr.active += (target.active - curr.active) * LERP_FACTOR;

      stage.style.setProperty('--mx', curr.x.toFixed(4));
      stage.style.setProperty('--my', curr.y.toFixed(4));
      stage.style.setProperty('--gx', `${(50 + curr.x * 42).toFixed(1)}%`);
      stage.style.setProperty('--gy', `${(50 + curr.y * 42).toFixed(1)}%`);
      stage.style.setProperty('--sheen', curr.active.toFixed(3));

      const settled =
        Math.abs(target.x - curr.x) < 0.001 &&
        Math.abs(target.y - curr.y) < 0.001 &&
        Math.abs(target.active - curr.active) < 0.002;

      if (settled) {
        curr.x = target.x;
        curr.y = target.y;
        curr.active = target.active;
        stage.style.setProperty('--mx', curr.x.toFixed(4));
        stage.style.setProperty('--my', curr.y.toFixed(4));
        stage.style.setProperty('--sheen', curr.active.toFixed(3));
        rafIdRef.current = null;
        return;
      }

      rafIdRef.current = window.requestAnimationFrame(tick);
    };

    rafIdRef.current = window.requestAnimationFrame(tick);
  }, []);

  const handleStageMouseMove = (e) => {
    if (!canUsePointer3D()) return;
    const stage = stageRef.current;
    if (!stage) return;

    const rect = stage.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

    targetRef.current.x = Math.max(-1, Math.min(1, nx));
    targetRef.current.y = Math.max(-1, Math.min(1, ny));
    targetRef.current.active = 1;
    startLerpLoop();
  };

  const handleStageMouseLeave = () => {
    targetRef.current.x = 0;
    targetRef.current.y = 0;
    targetRef.current.active = 0;
    startLerpLoop();
  };

  const getCircularOffset = (index) => {
    let diff = (index - activeIndex + total) % total;
    if (diff > Math.floor(total / 2)) {
      diff -= total;
    }
    return diff;
  };

  const getPositionClass = (offset) => {
    if (offset === 0) return 'is-center';
    if (offset === -1) return 'is-left-1';
    if (offset === 1) return 'is-right-1';
    if (offset === -2) return 'is-left-2';
    if (offset === 2) return 'is-right-2';
    return offset < 0 ? 'is-hidden-left' : 'is-hidden-right';
  };

  return (
    <div
      className="coverflow"
      role="region"
      aria-roledescription="carousel"
      aria-label="CreativeHub 3D Project Showcase"
      onMouseLeave={handleStageMouseLeave}
      onMouseMove={handleStageMouseMove}
    >
      <div ref={stageRef} className="coverflow__stage">
        {/* Soft 3D Ground Shadow beneath floating center glass card */}
        <div className="coverflow__floor-shadow" aria-hidden="true" />

        {COVERFLOW_SLIDES.map((slide, index) => {
          const offset = getCircularOffset(index);
          const posClass = getPositionClass(offset);
          const isCenter = offset === 0;

          return (
            <div
              key={slide.id}
              className={`coverflow__slide ${posClass}`}
              aria-hidden={!isCenter}
            >
              <div className="coverflow__parallax">
                <div className="coverflow__float">
                  <div className="coverflow__card">
                    <img
                      src={slide.src}
                      alt={slide.alt}
                      className="coverflow__img"
                      width="960"
                      height="540"
                      loading={index === 0 ? 'eager' : 'lazy'}
                      fetchPriority={index === 0 ? 'high' : 'auto'}
                      decoding="async"
                      draggable="false"
                    />
                    <span className="coverflow__sheen" aria-hidden="true" />
                    <div className="coverflow__caption">
                      <span className="coverflow__category">{slide.category}</span>
                      <strong className="coverflow__title">{slide.title}</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
