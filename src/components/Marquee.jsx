import React from 'react';

export default function Marquee({ skills }) {
  const list = skills || [];

  if (list.length === 0) return null;

  return (
    <div
      className="marquee-wrap"
      style={{
        background: 'var(--porcelain-dim)',
        borderTop: '1px solid var(--line)',
        borderBottom: '1px solid var(--line)',
        overflow: 'hidden',
        padding: '24px 0',
      }}
    >
      <div
        className="marquee"
        style={{
          display: 'flex',
          width: 'max-content',
          animation: 'scroll 26s linear infinite',
        }}
      >
        {/* Track 1 */}
        <div className="marquee-track" style={{ display: 'flex', alignItems: 'center', gap: '64px', paddingRight: '64px' }}>
          {list.map((skill, idx) => (
            <span
              key={idx}
              className="skill"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '14px',
                color: 'var(--grey)',
                whiteSpace: 'nowrap',
              }}
            >
              <img src={skill.icon} alt={skill.name} style={{ height: '28px', width: 'auto', opacity: 0.85 }} />
              {skill.name}
            </span>
          ))}
        </div>

        {/* Track 2 (Duplicate for smooth loop) */}
        <div className="marquee-track" aria-hidden="true" style={{ display: 'flex', alignItems: 'center', gap: '64px', paddingRight: '64px' }}>
          {list.map((skill, idx) => (
            <span
              key={idx}
              className="skill"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '14px',
                color: 'var(--grey)',
                whiteSpace: 'nowrap',
              }}
            >
              <img src={skill.icon} alt={skill.name} style={{ height: '28px', width: 'auto', opacity: 0.85 }} />
              {skill.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
