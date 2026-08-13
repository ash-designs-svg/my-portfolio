import React from 'react';
import { Eye } from 'lucide-react';

export default function CaseStudies({ data, onSelectCaseStudy }) {
  const caseStudies = data?.caseStudies || [];

  return (
    <section id="work">
      <div className="wrap">
        <div className="section-head reveal">
          <div>
            <div className="eyebrow">02 / selected work</div>
            <h2>Case studies in<br />context.</h2>
          </div>
          <p>
            A few of the projects where research, wireframes and visual design came together to solve a real problem.
          </p>
        </div>

        {/* Selected Work Items List */}
        <div className="work-list" style={{ display: 'flex', flexDirection: 'column' }}>
          {caseStudies.map((item, index) => {
            const isEven = index % 2 === 1;

            return (
              <div
                key={item.id}
                className="work-item reveal"
                style={{
                  display: 'grid',
                  gridTemplateColumns: isEven ? '1.1fr 0.9fr' : '0.9fr 1.1fr',
                  gap: '50px',
                  alignItems: 'center',
                  padding: '46px 0',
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
                      fontSize: '13px',
                      color: 'var(--coral)',
                      marginBottom: '10px',
                      display: 'block',
                    }}
                  >
                    {item.num || `Case Study 0${index + 1}`}
                  </span>

                  <h3 style={{ fontSize: 'clamp(26px,3vw,36px)', marginBottom: '12px', color: 'var(--text-main)' }}>
                    {item.title}
                  </h3>

                  <p
                    className="desc"
                    style={{
                      color: 'var(--grey)',
                      fontSize: '15px',
                      maxWidth: '380px',
                      marginBottom: '22px',
                      lineHeight: '1.6',
                    }}
                  >
                    {item.desc || item.subtitle}
                  </p>

                  <button
                    onClick={() => onSelectCaseStudy(item)}
                    className="work-link"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '13px',
                      background: 'none',
                      border: 'none',
                      borderBottom: '1px solid var(--ink)',
                      paddingBottom: '3px',
                      color: 'var(--ink)',
                      cursor: 'pointer',
                    }}
                  >
                    <Eye size={14} />
                    <span>View case study →</span>
                  </button>
                </div>

                {/* Media Image Column */}
                <div
                  className="work-media"
                  style={{
                    order: isEven ? 1 : 2,
                    borderRadius: '14px',
                    overflow: 'hidden',
                    aspectRatio: '16 / 10.5',
                    position: 'relative',
                    background: 'var(--ink)',
                    cursor: 'pointer',
                  }}
                  onClick={() => onSelectCaseStudy(item)}
                >
                  <img
                    src={item.mediaUrl || item.heroImage}
                    alt={item.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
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
