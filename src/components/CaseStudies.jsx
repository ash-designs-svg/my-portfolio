import React from 'react';
import { Eye, Tag } from 'lucide-react';

export default function CaseStudies({ data, onSelectCaseStudy }) {
  const caseStudies = (data?.caseStudies || []).filter((item) => !item.hidden);

  return (
    <section id="work">
      <div className="wrap">
        <div className="section-head reveal">
          <div>
            <div className="eyebrow">01 / selected work</div>
            <h2 style={{ fontSize: 'clamp(34px,4.5vw,56px)', fontWeight: 500, lineHeight: 1.05, color: 'var(--text-main)' }}>
              Real clients, real<br />constraints.
            </h2>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.6 }}>
            Accessibility audits and redesigns for a coaching company, two small businesses and a non-profit, from research to handoff.
          </p>
        </div>

        {/* Selected Work Items List */}
        <div className="work-list" style={{ display: 'flex', flexDirection: 'column' }}>
          {caseStudies.map((item, index) => {
            const isEven = index % 2 === 1;
            const tags = item.tags || [item.category];

            return (
              <div
                key={item.id}
                className="work-item reveal"
                style={{
                  display: 'grid',
                  gridTemplateColumns: isEven ? '1.1fr 0.9fr' : '0.9fr 1.1fr',
                  gap: '50px',
                  alignItems: 'center',
                  padding: '48px 0',
                  borderTop: '1px solid var(--line)',
                  borderBottom: index === caseStudies.length - 1 ? '1px solid var(--line)' : 'none',
                }}
              >
                {/* Copy Column */}
                <div className="work-copy" style={{ order: isEven ? 2 : 1 }}>
                  <span
                    className="work-num"
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '12px',
                      color: 'var(--coral)',
                      fontWeight: '600',
                      marginBottom: '10px',
                      display: 'block',
                      letterSpacing: '0.04em',
                    }}
                  >
                    {item.num || `Case Study 0${index + 1}`}
                  </span>

                  <h3 style={{ fontSize: 'clamp(26px,3vw,36px)', marginBottom: '14px', color: 'var(--text-main)', fontWeight: 500, lineHeight: 1.15 }}>
                    {item.title}
                  </h3>

                  {/* High-Contrast Dynamic Theme Tag / Badge Pills */}
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '8px',
                      marginBottom: '20px',
                    }}
                  >
                    {tags.map((tagText, tIdx) => (
                      <span
                        key={tIdx}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '5px 13px',
                          borderRadius: '100px',
                          background: 'rgba(184, 64, 31, 0.08)',
                          border: '1px solid rgba(184, 64, 31, 0.25)',
                          color: 'var(--coral)',
                          fontSize: '12px',
                          fontFamily: "'JetBrains Mono', monospace",
                          fontWeight: 500,
                        }}
                      >
                        <Tag size={12} color="var(--coral)" />
                        {tagText}
                      </span>
                    ))}
                  </div>

                  <p
                    className="desc"
                    style={{
                      color: 'var(--text-muted)',
                      fontSize: '15.5px',
                      maxWidth: '440px',
                      marginBottom: item.outcomeLine ? '16px' : '24px',
                      lineHeight: '1.65',
                    }}
                  >
                    {item.desc || item.subtitle}
                  </p>

                  {item.outcomeLine && (
                    <div style={{ marginBottom: '18px' }}>
                      <p
                        className="work-outcome"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '8px',
                          fontSize: '13.5px',
                          fontWeight: 600,
                          color: 'var(--text-main)',
                          background: 'rgba(184, 64, 31, 0.08)',
                          borderLeft: '3px solid var(--coral)',
                          borderRadius: '0 8px 8px 0',
                          padding: '6px 12px',
                          margin: 0,
                          maxWidth: '460px',
                          lineHeight: 1.45,
                        }}
                      >
                        {item.outcomeLine}
                      </p>
                    </div>
                  )}

                  <a
                    href={`/?project=${item.id}`}
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                        e.preventDefault();
                        onSelectCaseStudy(item, e.currentTarget);
                      }
                    }}
                    className="work-link"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      minHeight: '24px',
                      padding: '4px 0',
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: '14px',
                      fontWeight: 600,
                      background: 'none',
                      border: 'none',
                      borderBottom: '2px solid var(--coral)',
                      color: 'var(--text-main)',
                      cursor: 'pointer',
                      transition: 'all 0.25s ease',
                    }}
                  >
                    <Eye size={15} color="var(--coral)" />
                    <span>Explore Case Study →</span>
                  </a>
                </div>

                {/* Media Image Column */}
                <div
                  className="work-media"
                  style={{
                    order: isEven ? 1 : 2,
                    borderRadius: '16px',
                    overflow: 'hidden',
                    aspectRatio: '16 / 10.5',
                    position: 'relative',
                    background: 'var(--ink-soft)',
                    border: '1px solid var(--line)',
                    cursor: 'pointer',
                    boxShadow: '0 12px 36px rgba(0,0,0,0.25)',
                  }}
                  onClick={() => onSelectCaseStudy(item)}
                >
                  <img
                    src={item.cardImage || item.mediaUrl || item.heroImage}
                    alt={item.cardImageAlt || item.heroImageAlt || item.title}
                    width={item.mediaWidth || undefined}
                    height={item.mediaHeight || undefined}
                    loading={index > 0 ? 'lazy' : undefined}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'top center',
                      transition: 'transform .7s var(--ease)',
                    }}
                    onMouseEnter={(e) => (e.target.style.transform = 'scale(1.06)')}
                    onMouseLeave={(e) => (e.target.style.transform = 'scale(1)')}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
