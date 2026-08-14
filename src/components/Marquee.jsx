import React from 'react';

export default function Marquee({ skills }) {
  const list = skills || [];

  if (list.length === 0) return null;

  // Duplicate items 4 times to ensure seamless infinite looping on all screen sizes
  const tracks = [1, 2, 3, 4];

  return (
    <div
      className="marquee-wrap"
      style={{
        background: 'var(--porcelain-dim)',
        borderTop: '1px solid var(--line)',
        borderBottom: '1px solid var(--line)',
        overflow: 'hidden',
        padding: '24px 0',
        width: '100%',
      }}
    >
      <div
        className="marquee"
        style={{
          display: 'flex',
          width: 'max-content',
          animation: 'scroll 55s linear infinite',
        }}
      >
        {tracks.map((trackNum) => (
          <div
            key={trackNum}
            className="marquee-track"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '64px',
              paddingRight: '64px',
              flexShrink: 0,
            }}
          >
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
                  fontWeight: '500',
                  color: 'var(--grey)',
                  whiteSpace: 'nowrap',
                }}
              >
                <img src={skill.icon} alt={skill.name} style={{ height: '28px', width: 'auto', opacity: 0.85 }} />
                {skill.name}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
