import React, { useState } from 'react';
import { Briefcase, GraduationCap, Award, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

export default function Experience({ data }) {
  const experience = data?.experience || [];
  const education = data?.education || [];
  const honorsAndCertifications = data?.honorsAndCertifications || [];
  const [activeTab, setActiveTab] = useState('experience');

  return (
    <section id="experience">
      <div className="wrap">
        <div className="section-head reveal">
          <div>
            <div className="eyebrow">05 / experience & honors</div>
            <h2>Track Record &amp;<br />Achievements.</h2>
          </div>
          <p>
            Combining design system leadership, heuristic UX audits, digital marketing operations, and academic honours.
          </p>
        </div>

        {/* Tab Switcher */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '36px' }} className="reveal">
          {[
            { id: 'experience', label: `Work Experience (${experience.length})`, icon: <Briefcase size={16} /> },
            { id: 'education', label: `Education (${education.length})`, icon: <GraduationCap size={16} /> },
            { id: 'honors', label: `Honors & Certifications (${honorsAndCertifications.length})`, icon: <Award size={16} /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 20px',
                borderRadius: '100px',
                border: activeTab === tab.id ? '1px solid var(--coral)' : '1px solid var(--line)',
                background: activeTab === tab.id ? 'rgba(255, 90, 60, 0.15)' : 'transparent',
                color: activeTab === tab.id ? 'var(--coral)' : 'var(--text-muted)',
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
          ))}
        </div>

        {/* WORK EXPERIENCE TAB */}
        {activeTab === 'experience' && (
          <div style={{ display: 'grid', gap: '24px' }}>
            {experience.map((item, idx) => (
              <div key={idx} className="glass-card" style={{ opacity: 1 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginBottom: '12px' }}>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', color: 'var(--text-main)' }}>{item.role}</h3>
                    <div style={{ fontSize: '1rem', color: 'var(--coral)', fontWeight: '600' }}>{item.company}</div>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px', fontSize: '0.85rem', color: 'var(--text-dim)', fontFamily: "'JetBrains Mono', monospace" }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Calendar size={14} /> {item.period}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <MapPin size={14} /> {item.location}
                    </span>
                  </div>
                </div>

                <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: '1.7' }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* EDUCATION TAB */}
        {activeTab === 'education' && (
          <div style={{ display: 'grid', gap: '24px' }}>
            {education.map((item, idx) => (
              <div key={idx} className="glass-card" style={{ opacity: 1 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginBottom: '12px' }}>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', color: 'var(--text-main)' }}>{item.degree}</h3>
                    <div style={{ fontSize: '1rem', color: 'var(--coral)', fontWeight: '600' }}>{item.institution}</div>
                  </div>
                  
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)', fontFamily: "'JetBrains Mono', monospace", display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <Calendar size={14} /> {item.period} • {item.location}
                  </div>
                </div>

                {item.notes && (
                  <div style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: '1.6', display: 'flex', alignItems: 'flex-start', gap: '8px', marginTop: '8px' }}>
                    <CheckCircle2 size={16} color="var(--coral)" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>{item.notes}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* HONORS & ACHIEVEMENTS TAB */}
        {activeTab === 'honors' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
            {honorsAndCertifications.map((item, idx) => (
              <div key={idx} className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', opacity: 1 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                    <Award size={22} color="var(--coral)" />
                    <span style={{ fontSize: '0.78rem', color: 'var(--violet)', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase' }}>
                      {item.category}
                    </span>
                  </div>
                  
                  <h4 style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '8px', lineHeight: '1.3' }}>
                    {item.title}
                  </h4>

                  {item.desc && (
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                      {item.desc}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
