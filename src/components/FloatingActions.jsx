import React, { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';
import './FloatingActions.css';

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="floating-actions">
      {showTop && (
        <button
          type="button"
          className="floating-btn floating-btn--top"
          aria-label="Scroll back to top"
          onClick={scrollToTop}
        >
          <ArrowUp size={20} />
        </button>
      )}
      <a
        href={CONTACT_INFO.phones[0].whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-btn floating-btn--whatsapp"
        aria-label="Chat with CreativeHub on WhatsApp"
        title="Chat on WhatsApp"
      >
        <MessageCircle size={23} />
      </a>
    </div>
  );
}
