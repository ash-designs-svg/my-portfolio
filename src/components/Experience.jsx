import React, { useRef, useState } from 'react';
import { Briefcase, Users, Award } from 'lucide-react';
import RoleCardList from './RoleCardList';

export default function Experience({ data }) {
  const experience = data?.experience || [];
  const leadershipExperience = data?.leadershipExperience || [];
  const honorsAndCertifications = data?.honorsAndCertifications || [];
  const [activeTab, setActiveTab] = useState('experience');
  const tabRefs = useRef([]);

  const tabs = [
    {
      id: 'experience',
      label: `Work Experience (${experience.length})`,
      icon: <Briefcase size={16} aria-hidden="true" />,
    },
    {
      id: 'leadership',
      label: `Leadership & Volunteer (${leadershipExperience.length})`,
      icon: <Users size={16} aria-hidden="true" />,
    },
    {
      id: 'honors',
      label: `Honors & Certifications (${honorsAndCertifications.length})`,
      icon: <Award size={16} aria-hidden="true" />,
    },
  ];

  const handleTabKeyDown = (e, index) => {
    let nextIndex = null;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = tabs.length - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      setActiveTab(tabs[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section id="experience">
      <div className="wrap">
        <div className="section-head reveal">
          <div>
            <div className="eyebrow">03 / experience &amp; leadership</div>
            <h2>
              Experience &amp;
              <br />
              leadership.
            </h2>
          </div>
          <p>
            Combining UX internship execution, accessibility auditing, campus leadership, and academic honours.
          </p>
        </div>

        {/* Accessible ARIA Tablist */}
        <div
          role="tablist"
          aria-label="Experience categories"
          style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '36px' }}
          className="reveal"
        >
          {tabs.map((tab, index) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`exp-tab-${tab.id}`}
                aria-controls={`exp-panel-${tab.id}`}
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 20px',
                  minHeight: '44px',
                  borderRadius: '100px',
                  border: selected ? '1px solid var(--coral)' : '1px solid var(--line)',
                  background: selected ? 'rgba(184, 64, 31, 0.12)' : 'transparent',
                  color: selected ? 'var(--coral)' : 'var(--text-muted)',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* WORK EXPERIENCE PANEL */}
        <div
          role="tabpanel"
          id="exp-panel-experience"
          aria-labelledby="exp-tab-experience"
          tabIndex={0}
          hidden={activeTab !== 'experience'}
        >
          <RoleCardList items={experience} badgeLabel="UX Internship" />
        </div>

        {/* LEADERSHIP & VOLUNTEER PANEL */}
        <div
          role="tabpanel"
          id="exp-panel-leadership"
          aria-labelledby="exp-tab-leadership"
          tabIndex={0}
          hidden={activeTab !== 'leadership'}
        >
          <RoleCardList items={leadershipExperience} badgeLabel="Design Leadership" />
        </div>

        {/* HONORS & CERTIFICATIONS PANEL */}
        <div
          role="tabpanel"
          id="exp-panel-honors"
          aria-labelledby="exp-tab-honors"
          tabIndex={0}
          hidden={activeTab !== 'honors'}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '24px' }}>
            {honorsAndCertifications.map((item, idx) => (
              <div
                key={idx}
                className="glass-card"
                style={{
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  opacity: 1,
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                    <Award size={22} color="var(--coral)" aria-hidden="true" />
                    <span
                      style={{
                        fontSize: '12px',
                        color: 'var(--violet)',
                        fontFamily: "'JetBrains Mono', monospace",
                        fontWeight: '700',
                        textTransform: 'uppercase',
                      }}
                    >
                      {item.category}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '8px', lineHeight: '1.3' }}>
                    {item.title}
                  </h3>

                  {item.issuer && (
                    <div style={{ fontSize: '0.84rem', color: 'var(--coral)', fontWeight: '600', marginBottom: '4px' }}>
                      {item.issuer}
                    </div>
                  )}

                  {item.terms && (
                    <div style={{ fontSize: '12px', color: 'var(--grey)', fontFamily: "'JetBrains Mono', monospace", marginBottom: '8px' }}>
                      {item.terms}
                    </div>
                  )}

                  {item.desc && (
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                      {item.desc}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
