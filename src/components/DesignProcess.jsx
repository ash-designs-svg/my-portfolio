import React from 'react';
import { Search, Compass, Cpu, Layers } from 'lucide-react';

export default function DesignProcess({ data }) {
  const designProcess = data?.designProcess || [];

  const icons = [
    <Search size={22} color="var(--coral)" />,
    <Compass size={22} color="var(--violet)" />,
    <Cpu size={22} color="var(--cyan)" />,
    <Layers size={22} color="var(--emerald)" />
  ];

  return (
    <section id="process">
      <div className="wrap">
        <div className="section-head reveal">
          <div>
            <div className="eyebrow">02 / methodology</div>
            <h2>Human-centred<br />UX Framework.</h2>
          </div>
          <p>
            How I turn ambiguous technical challenges into intuitive, accessible, and measurable user experiences.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '24px',
          }}
        >
          {designProcess.map((item, index) => (
            <div
              key={index}
              className="glass-card reveal"
              style={{
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '20px',
                }}
              >
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    background: 'rgba(255, 90, 60, 0.08)',
                    border: '1px solid rgba(255, 90, 60, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {icons[index % icons.length]}
                </div>
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '1.4rem',
                    fontWeight: 800,
                    color: 'var(--coral)',
                    opacity: 0.85,
                  }}
                >
                  {item.step}
                </span>
              </div>

              <h3 style={{ fontSize: '1.2rem', color: 'var(--text-main)', marginBottom: '12px' }}>
                {item.title}
              </h3>

              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.65' }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
