import React from 'react';
import { Award, Sparkles, TrendingUp } from 'lucide-react';

export default function About({ data, onOpenHobby }) {
  const aboutBio = data?.aboutBio || [];
  const milestones = data?.milestones || [];
  const hobbies = data?.hobbies || [];
  const educationList = data?.educationList || [];

  const milestoneIcons = [
    <Sparkles size={20} color="var(--coral)" />,
    <TrendingUp size={20} color="var(--violet)" />,
    <Award size={20} color="var(--emerald)" />,
  ];

  return (
    <section id="about">
      <div className="wrap">
        <div className="section-head reveal">
          <div>
            <div className="eyebrow">02 / about</div>
            <h2>Structured thinking,<br />designed with care.</h2>
          </div>
          <p>
            A UX designer and computer programmer based in Toronto, combining technical precision with strategic creative leadership.
          </p>
        </div>

        {/* Row 1: Bio (left) & Academic Background (right) */}
        <div
          className="about-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 0.9fr',
            gap: '60px',
            alignItems: 'start',
          }}
        >
          <div className="about-bio reveal">
            {aboutBio.map((paragraph, idx) => (
              <p
                key={idx}
                style={{
                  fontSize: '17px',
                  lineHeight: 1.75,
                  color: 'var(--text-main)',
                  marginBottom: idx === aboutBio.length - 1 ? 0 : '22px',
                }}
              >
                {paragraph}
              </p>
            ))}
          </div>

          {educationList.length > 0 && (
            <div className="reveal">
              <h3
                style={{
                  fontSize: '15px',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: 500,
                  color: 'var(--grey)',
                  marginBottom: '16px',
                }}
              >
                // academic background
              </h3>
              <ul
                className="edu-list"
                style={{
                  listStyle: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  borderTop: '1px solid var(--line)',
                }}
              >
                {educationList.map((edu, idx) => (
                  <li key={idx} className="edu-item">
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '1.05rem', color: 'var(--text-main)' }}>
                        {edu.degree}
                      </div>
                      <div style={{ color: 'var(--grey)', fontSize: '0.9rem', marginTop: '2px' }}>
                        {edu.school}
                      </div>
                    </div>
                    <div className="edu-year">{edu.year}</div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Row 2: Measurable Impact & Milestones (Full Content Width, 3 Cards in One Line) */}
        {milestones.length > 0 && (
          <div className="about-subsection reveal" style={{ marginTop: '60px' }}>
            <h3
              style={{
                fontSize: '15px',
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 500,
                color: 'var(--grey)',
                marginBottom: '18px',
              }}
            >
              // measurable impact &amp; milestones
            </h3>

            <div className="milestones-grid">
              {milestones.map((m, idx) => (
                <div
                  key={idx}
                  className="glass-card milestone-card"
                  style={{
                    padding: '22px',
                    borderRadius: '14px',
                    background: 'var(--bg-card)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                    <span style={{ flexShrink: 0, display: 'inline-flex' }}>
                      {milestoneIcons[idx % milestoneIcons.length]}
                    </span>
                    <h4 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-main)', lineHeight: 1.3 }}>
                      {m.title}
                    </h4>
                  </div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.55' }}>
                    {m.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Row 3: Outside of Design (Full Content Width, 4 Columns on Desktop) */}
        {hobbies.length > 0 && (
          <div className="hobby-strip reveal" style={{ marginTop: '60px' }}>
            <h3
              style={{
                fontSize: '15px',
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 500,
                marginBottom: '18px',
                color: 'var(--grey)',
              }}
            >
              // outside of design
            </h3>

            <div className="hobby-imgs">
              {hobbies.map((hobby, idx) => {
                const labelText = hobby.caption || hobby.title;
                return (
                  <button
                    key={hobby.title || idx}
                    type="button"
                    className="hobby-tile-btn"
                    aria-label={`View larger photo: ${labelText}`}
                    onClick={(e) => onOpenHobby?.(idx, e.currentTarget)}
                  >
                    <span className="hobby-tile-thumb">
                      <img
                        src={hobby.image}
                        alt={hobby.alt || hobby.title}
                        width={800}
                        height={800}
                        loading="lazy"
                      />
                    </span>
                    <span className="hobby-tile-text">
                      <span className="hobby-tile-caption">{labelText}</span>
                      {hobby.subCaption && (
                        <span className="hobby-tile-subcaption">{hobby.subCaption}</span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
