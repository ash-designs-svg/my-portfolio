import React from 'react';

export default function Testimonials({ data }) {
  const testimonials = data?.testimonials || [];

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
        <div className="section-head reveal">
          <div>
            <div className="eyebrow" style={{ color: 'var(--coral)' }}>
              03 / testimonials
            </div>
            <h2 style={{ color: '#ffffff' }}>
              What people say<br />after working together.
            </h2>
          </div>
          <p style={{ color: 'rgba(246,242,236,0.65)' }}>
            Feedback from collaborators and clients across design and creative projects.
          </p>
        </div>

        <div
          className="testi-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '26px',
          }}
        >
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="testi-card reveal"
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(246,242,236,0.12)',
                borderRadius: '16px',
                padding: '32px',
                transition: 'transform .4s var(--ease), border-color .4s var(--ease)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.borderColor = 'var(--coral)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'rgba(246,242,236,0.12)';
              }}
            >
              <p
                className="quote"
                style={{
                  fontFamily: "'Fraunces', serif",
                  fontStyle: 'italic',
                  fontSize: '17px',
                  lineHeight: 1.55,
                  color: 'rgba(246,242,236,0.92)',
                  marginBottom: '26px',
                }}
              >
                {t.quote}
              </p>

              <div className="testi-person" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img
                  src={t.avatar}
                  alt={t.name}
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '1px solid rgba(246,242,236,0.2)',
                  }}
                />
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '13px',
                    color: 'rgba(246,242,236,0.75)',
                  }}
                >
                  {t.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
