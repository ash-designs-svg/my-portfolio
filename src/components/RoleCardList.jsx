import React from 'react';
import { Calendar, MapPin } from 'lucide-react';

/**
 * Shared card list for Work Experience and Leadership & Volunteer sections
 * to keep card elevation, typography, and badge/date alignment uniform.
 */
export default function RoleCardList({ items = [], badgeLabel }) {
  return (
    <div style={{ display: 'grid', gap: '24px' }}>
      {items.map((item, idx) => (
        <div key={idx} className="glass-card" style={{ opacity: 1 }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: '14px',
              marginBottom: '12px',
            }}
          >
            <div style={{ flex: '1 1 320px' }}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-main)' }}>{item.role}</h3>
              <div style={{ fontSize: '1rem', color: 'var(--coral)', fontWeight: '600', marginTop: '2px' }}>
                {item.company}
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                justifyContent: 'flex-end',
                gap: '10px',
                fontSize: '0.82rem',
                color: 'var(--grey)',
                fontFamily: "'JetBrains Mono', monospace",
                flexShrink: 0,
              }}
            >
              {(item.badge || badgeLabel) && (
                <span
                  style={{
                    padding: '4px 10px',
                    borderRadius: '100px',
                    border: '1px solid rgba(184, 64, 31, 0.3)',
                    background: 'rgba(184, 64, 31, 0.08)',
                    color: 'var(--coral)',
                    fontSize: '12px',
                    fontWeight: '600',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item.badge || badgeLabel}
                </span>
              )}
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '4px 12px',
                  borderRadius: '100px',
                  border: '1px solid var(--line)',
                  background: 'rgba(255, 255, 255, 0.03)',
                  color: 'var(--text-muted)',
                  whiteSpace: 'nowrap',
                }}
              >
                <Calendar size={13} color="var(--coral)" /> {item.period}
              </span>
              {item.location && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', whiteSpace: 'nowrap' }}>
                  <MapPin size={14} /> {item.location}
                </span>
              )}
            </div>
          </div>

          <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: '1.7' }}>
            {item.description}
          </p>
        </div>
      ))}
    </div>
  );
}
