import React from 'react';
import { Award, Sparkles, TrendingUp, Zap } from 'lucide-react';

export default function About({ data }) {
  const aboutBio = data?.aboutBio || [];
  const milestones = data?.milestones || [];
  const hobbies = data?.hobbies || [];
  const educationList = data?.educationList || [];

  const milestoneIcons = [
    <Sparkles size={20} color="var(--coral)" />,
    <TrendingUp size={20} color="var(--violet)" />,
    <Zap size={20} color="var(--cyan)" />,
    <Award size={20} color="var(--emerald)" />
  ];

  return (
    <section id="about">
      <div className="wrap">
        <div className="section-head reveal">
          <div>
            <div className="eyebrow">01 / about</div>
            <h2>Structured thinking,<br />designed with care.</h2>
          </div>
          <p>
            A UX designer and computer programmer based in Toronto, combining technical precision with strategic creative leadership.
          </p>
        </div>

        <div
          className="about-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 0.9fr',
            gap: '60px',
            marginBottom: '60px',
          }}
        >
          {/* Left Column: Bio & Milestones */}
          <div className="about-bio reveal">
            {aboutBio.map((paragraph, idx) => (
              <p
                key={idx}
                style={{
                  fontSize: '17px',
                  lineHeight: 1.75,
                  color: 'var(--text-main)',
                  marginBottom: '22px',
                }}
              >
                {paragraph}
              </p>
            ))}

            {/* Impact & Milestones Grid */}
            {milestones.length > 0 && (
              <div style={{ marginTop: '36px', display: 'grid', gap: '16px' }}>
                <h3
                  style={{
                    fontSize: '15px',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: 500,
                    color: 'var(--grey)',
                    marginBottom: '8px',
                  }}
                >
                  // measurable impact &amp; milestones
                </h3>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  {milestones.map((m, idx) => (
                    <div
                      key={idx}
                      className="glass-card"
                      style={{
                        padding: '18px',
                        borderRadius: '14px',
                        background: 'var(--bg-card)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                        {milestoneIcons[idx % milestoneIcons.length]}
                        <h4 style={{ fontSize: '0.98rem', fontWeight: 600, color: 'var(--text-main)' }}>{m.title}</h4>
                      </div>
                      <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>{m.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Hobbies Strip */}
            {hobbies.length > 0 && (
              <div className="hobby-strip" style={{ marginTop: '44px' }}>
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

                <div
                  className="hobby-imgs"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '14px',
                  }}
                >
                  {hobbies.map((hobby, idx) => (
                    <figure
                      key={idx}
                      style={{
                        borderRadius: '12px',
                        overflow: 'hidden',
                        position: 'relative',
                        aspectRatio: '1 / 1.1',
                      }}
                    >
                      <img
                        src={hobby.image}
                        alt={hobby.title}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          transition: 'transform .6s var(--ease)',
                        }}
                        onMouseEnter={(e) => (e.target.style.transform = 'scale(1.08)')}
                        onMouseLeave={(e) => (e.target.style.transform = 'scale(1)')}
                      />
                      <figcaption
                        style={{
                          position: 'absolute',
                          bottom: '8px',
                          left: '10px',
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: '11px',
                          color: '#ffffff',
                          background: 'rgba(20,21,28,0.65)',
                          padding: '3px 8px',
                          borderRadius: '100px',
                          backdropFilter: 'blur(4px)',
                        }}
                      >
                        {hobby.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Education List */}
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
                  <li
                    key={idx}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '20px',
                      padding: '22px 0',
                      borderBottom: '1px solid var(--line)',
                      fontSize: '15px',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '1.05rem', color: 'var(--text-main)' }}>{edu.degree}</div>
                      <div style={{ color: 'var(--grey)', fontSize: '0.9rem', marginTop: '2px' }}>{edu.school}</div>
                    </div>
                    <div
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: '12.5px',
                        color: 'var(--coral)',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {edu.year}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
