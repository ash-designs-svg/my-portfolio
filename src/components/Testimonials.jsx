import React from 'react';
import { Quote } from 'lucide-react';

const MONOGRAM_ACCENTS = [
  { bg: 'rgba(255, 90, 60, 0.16)', border: 'rgba(255, 90, 60, 0.45)', text: '#ff856e' },
  { bg: 'rgba(91, 61, 245, 0.18)', border: 'rgba(91, 61, 245, 0.48)', text: '#a594ff' },
  { bg: 'rgba(56, 189, 248, 0.15)', border: 'rgba(56, 189, 248, 0.42)', text: '#7dd3fc' },
  { bg: 'rgba(16, 185, 129, 0.16)', border: 'rgba(16, 185, 129, 0.42)', text: '#6ee7b7' },
  { bg: 'rgba(255, 90, 60, 0.14)', border: 'rgba(91, 61, 245, 0.45)', text: '#f6f2ec' },
];

export default function Testimonials({ data }) {
  const testimonials = data?.testimonials || [];

  if (testimonials.length === 0) return null;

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
              02 / testimonials
            </div>
            <h2 style={{ color: '#ffffff' }}>
              What people say<br />after working together.
            </h2>
          </div>

          <p style={{ color: 'rgba(246,242,236,0.72)' }}>
            Verified recommendations from UX internship supervisors, venture clients, and collaborators.
          </p>
        </div>

        {/* Static Responsive Grid (2 cols desktop, 1 col < 768px; final card spans full width) */}
        <div className="testi-grid reveal">
          {testimonials.map((t, idx) => {
            const accent = MONOGRAM_ACCENTS[idx % MONOGRAM_ACCENTS.length];
            const isGoogle = t.source?.toLowerCase().includes('google');
            const isLast = idx === testimonials.length - 1;

            return (
              <article
                key={idx}
                className={isLast ? 'testi-card testi-card--full' : 'testi-card'}
                style={{
                  minHeight: isLast ? 'auto' : '280px',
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
    </section>
  );
}
