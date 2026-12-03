import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function HobbyLightbox({ hobbies, activeIndex, onClose, onSelectIndex }) {
  const closeBtnRef = useRef(null);
  const dialogRef = useRef(null);

  const count = hobbies?.length || 0;
  const activeHobby = count > 0 && activeIndex !== null ? hobbies[activeIndex] : null;

  useEffect(() => {
    if (!activeHobby) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'ArrowLeft' && count > 1) {
        e.preventDefault();
        onSelectIndex((activeIndex - 1 + count) % count);
        return;
      }
      if (e.key === 'ArrowRight' && count > 1) {
        e.preventDefault();
        onSelectIndex((activeIndex + 1) % count);
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const firstEl = focusable[0];
        const lastEl = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [activeHobby, activeIndex, count, onClose, onSelectIndex]);

  if (!activeHobby) return null;

  const displayCaption = activeHobby.lightboxCaption || activeHobby.caption || activeHobby.title;

  return (
    <div
      className="hobby-lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="hobby-lightbox-caption"
      ref={dialogRef}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="hobby-lightbox-panel">
        <button
          ref={closeBtnRef}
          type="button"
          className="hobby-lightbox-close"
          onClick={onClose}
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <div className="hobby-lightbox-media">
          {count > 1 && (
            <button
              type="button"
              className="hobby-lightbox-nav hobby-lightbox-prev"
              onClick={() => onSelectIndex((activeIndex - 1 + count) % count)}
              aria-label="Previous photo"
            >
              <ChevronLeft size={22} />
            </button>
          )}

          <img
            src={activeHobby.image}
            alt={activeHobby.alt || activeHobby.title}
            width={800}
            height={800}
            className="hobby-lightbox-img"
          />

          {count > 1 && (
            <button
              type="button"
              className="hobby-lightbox-nav hobby-lightbox-next"
              onClick={() => onSelectIndex((activeIndex + 1) % count)}
              aria-label="Next photo"
            >
              <ChevronRight size={22} />
            </button>
          )}
        </div>

        <div className="hobby-lightbox-meta">
          <p id="hobby-lightbox-caption" className="hobby-lightbox-caption">
            {displayCaption}
          </p>
          {count > 1 && (
            <span className="hobby-lightbox-counter" aria-live="polite">
              {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
