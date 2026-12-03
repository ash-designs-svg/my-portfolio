import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const MONOGRAM_ACCENTS = [
  { bg: 'rgba(255, 90, 60, 0.16)', border: 'rgba(255, 90, 60, 0.45)', text: '#ff856e' },
  { bg: 'rgba(91, 61, 245, 0.18)', border: 'rgba(91, 61, 245, 0.48)', text: '#a594ff' },
  { bg: 'rgba(56, 189, 248, 0.15)', border: 'rgba(56, 189, 248, 0.42)', text: '#7dd3fc' },
  { bg: 'rgba(16, 185, 129, 0.16)', border: 'rgba(16, 185, 129, 0.42)', text: '#6ee7b7' },
  { bg: 'rgba(255, 90, 60, 0.14)', border: 'rgba(91, 61, 245, 0.45)', text: '#f6f2ec' },
];

export default function Testimonials({ data }) {
  const testimonials = data?.testimonials || [];
  const [cardsPerView, setCardsPerView] = useState(2);
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleResize = () => {
      setCardsPerView(window.innerWidth < 860 ? 1 : 2);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, testimonials.length - cardsPerView);
  const activeIndex = Math.min(currentIndex, maxIndex);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) >= 45) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  if (testimonials.length === 0) return null;

  const cardGap = 24;
  const totalStops = maxIndex + 1;

  return (
    <section
      className="testi-section"
      id="testimonials"
      style={{
        background: 'var(--ink-soft)',
        color: '#f6f2ec',
        borderTop: '1px solid var(--line)',
      }}
    >
      <div className="wrap">
        <div className="section-head reveal" style={{ marginBottom: '44px' }}>
          <div>
            <div className="eyebrow" style={{ color: 'var(--coral)' }}>
              05 / testimonials
            </div>
            <h2 style={{ color: '#ffffff' }}>
              What people say<br />after working together.
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'flex-start' }}>
            <p style={{ color: 'rgba(246,242,236,0.72)' }}>
              Verified recommendations from UX internship supervisors, venture clients, and collaborators.
            </p>

            {/* Carousel Controls */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(246, 242, 236, 0.18)',
                  color: '#f6f2ec',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.25s var(--ease)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--coral)';
                  e.currentTarget.style.color = 'var(--coral)';
                  e.currentTarget.style.background = 'rgba(255, 90, 60, 0.12)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(246, 242, 236, 0.18)';
                  e.currentTarget.style.color = '#f6f2ec';
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                }}
              >
                <ChevronLeft size={19} />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(246, 242, 236, 0.18)',
                  color: '#f6f2ec',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.25s var(--ease)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--coral)';
                  e.currentTarget.style.color = 'var(--coral)';
                  e.currentTarget.style.background = 'rgba(255, 90, 60, 0.12)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(246, 242, 236, 0.18)';
                  e.currentTarget.style.color = '#f6f2ec';
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                }}
              >
                <ChevronRight size={19} />
              </button>

              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '12px',
                  color: 'rgba(246,242,236,0.72)',
                  marginLeft: '6px',
                }}
              >
                {String(activeIndex + 1).padStart(2, '0')} / {String(totalStops).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>

        {/* Horizontal Slide Viewport */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Client and collaborator testimonials"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="reveal"
          style={{
            overflow: 'hidden',
            width: '100%',
            outline: 'none',
          }}
        >
          <div
            style={{
              display: 'flex',
              gap: `${cardGap}px`,
              transform: `translateX(calc(-${activeIndex} * ((100% + ${cardGap}px) / ${cardsPerView})))`,
              transition: 'transform 0.5s var(--ease)',
            }}
          >
            {testimonials.map((t, idx) => {
              const accent = MONOGRAM_ACCENTS[idx % MONOGRAM_ACCENTS.length];
              const isGoogle = t.source?.toLowerCase().includes('google');

              return (
                <article
                  key={idx}
                  className="testi-card"
                  style={{
                    flex: `0 0 calc((100% - ${(cardsPerView - 1) * cardGap}px) / ${cardsPerView})`,
                    minHeight: '280px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(246, 242, 236, 0.12)',
                    borderRadius: '16px',
                    padding: '32px',
                    transition: 'border-color 0.35s var(--ease), background 0.35s var(--ease)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--coral)';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(246, 242, 236, 0.12)';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                  }}
                >
                  <div>
                    <div style={{ marginBottom: '16px', opacity: 0.9 }}>
                      <Quote size={24} color="var(--coral)" />
                    </div>

                    <p
                      className="quote"
                      style={{
                        fontFamily: "'Fraunces', serif",
                        fontStyle: 'italic',
                        fontSize: '16.5px',
                        lineHeight: 1.62,
                        color: 'rgba(246, 242, 236, 0.92)',
                      }}
                    >
                      “{t.quote}”
                    </p>
                  </div>

                  {/* Card Footer: Monogram, Name, Role/Org & Verified Source Pill */}
                  <div
                    className="testi-person"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '12px',
                      marginTop: '28px',
                      paddingTop: '20px',
                      borderTop: '1px solid rgba(246, 242, 236, 0.09)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                      <div
                        aria-hidden="true"
                        style={{
                          width: '44px',
                          height: '44px',
                          borderRadius: '50%',
                          background: accent.bg,
                          border: `1px solid ${accent.border}`,
                          color: accent.text,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: '14px',
                          fontWeight: '700',
                          flexShrink: 0,
                        }}
                      >
                        {t.initials}
                      </div>

                      <div style={{ minWidth: 0 }}>
                        <div
                          style={{
                            fontFamily: "'Space Grotesk', sans-serif",
                            fontSize: '15px',
                            fontWeight: '600',
                            color: '#ffffff',
                            lineHeight: 1.3,
                          }}
                        >
                          {t.name}
                        </div>
                        <div
                          style={{
                            fontSize: '12.5px',
                            color: 'rgba(246, 242, 236, 0.68)',
                            lineHeight: 1.4,
                            marginTop: '2px',
                          }}
                        >
                          {t.role}
                        </div>
                      </div>
                    </div>

                    {t.source && (
                      <span
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: '12px',
                          fontWeight: '500',
                          padding: '4px 10px',
                          borderRadius: '100px',
                          whiteSpace: 'nowrap',
                          background: isGoogle ? 'rgba(16, 185, 129, 0.12)' : 'rgba(56, 189, 248, 0.12)',
                          border: isGoogle
                            ? '1px solid rgba(16, 185, 129, 0.35)'
                            : '1px solid rgba(56, 189, 248, 0.32)',
                          color: isGoogle ? '#6ee7b7' : '#7dd3fc',
                        }}
                      >
                        {t.source}
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Pagination Dots */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '4px',
            marginTop: '24px',
          }}
        >
          {Array.from({ length: totalStops }).map((_, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={idx}
                type="button"
                className="testi-dot-btn"
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to testimonial slide ${idx + 1}`}
                aria-current={isActive ? 'true' : 'false'}
                style={{
                  minWidth: '28px',
                  minHeight: '28px',
                  background: 'transparent',
                  border: 'none',
                  padding: '4px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: isActive ? '28px' : '8px',
                    height: '8px',
                    borderRadius: '100px',
                    background: isActive ? 'var(--coral)' : 'rgba(246, 242, 236, 0.32)',
                    transition: 'all 0.3s var(--ease)',
                    display: 'block',
                  }}
                />
              </button>
            );
          })}
        </div>

        <div style={{ textAlign: 'center', marginTop: '28px' }}>
          <a href="#contact" className="testi-contact-link">
            Want to work together? Get in touch →
          </a>
        </div>
      </div>
    </section>
  );
}
