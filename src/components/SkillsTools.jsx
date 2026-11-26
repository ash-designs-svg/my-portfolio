import React from 'react';
import { Search, PenTool, Code, Check } from 'lucide-react';

export default function SkillsTools({ data }) {
  const skills = data?.skills || {};
  const uxResearch = skills.uxResearch || [
    'Usability Testing',
    'Accessibility Auditing (WCAG 2.1 / AODA)',
    'Heuristic Evaluation',
    'Scope & Feature Prioritization',
    'Information Architecture',
    'Interaction Design',
  ];
  const designTools = skills.designTools || [
    'Figma',
    'Figma Make',
    'Adobe Illustrator',
    'Adobe Firefly',
    'Adobe Premiere Pro',
    'Miro',
    'Canva',
  ];
  const aiPrototypingFrontend = skills.aiPrototypingFrontend || [
    'HTML5 / Modern CSS3',
    'Google Antigravity',
    'Lovable',
    'Claude Code',
    'GitHub & Vercel',
  ];

  const categories = [
    {
      title: 'UX Research & Methodology',
      icon: <Search size={22} color="var(--coral)" />,
      items: uxResearch,
      color: 'rgba(255, 90, 60, 0.1)',
      borderColor: 'rgba(255, 90, 60, 0.3)',
    },
    {
      title: 'Design Software & Systems',
      icon: <PenTool size={22} color="var(--violet)" />,
      items: designTools,
      color: 'rgba(91, 61, 245, 0.1)',
      borderColor: 'rgba(91, 61, 245, 0.3)',
    },
    {
      title: 'AI Prototyping & Front-End',
      icon: <Code size={22} color="var(--emerald)" />,
      items: aiPrototypingFrontend,
      color: 'rgba(16, 185, 129, 0.1)',
      borderColor: 'rgba(16, 185, 129, 0.3)',
    },
  ];

  return (
    <section id="skills">
      <div className="wrap">
        <div className="section-head reveal">
          <div>
            <div className="eyebrow">04 / skills &amp; toolkit</div>
            <h2>Technical &amp;<br />Design Toolkit.</h2>
          </div>
          <p>
            A multi-disciplinary UX stack combining human-centred research, design systems, and rapid AI prototyping with front-end fluency.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '28px',
          }}
        >
          {categories.map((cat, idx) => (
            <div key={idx} className="glass-card reveal" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '24px' }}>
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: cat.color,
                    border: `1px solid ${cat.borderColor}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {cat.icon}
                </div>
                <h3 style={{ fontSize: '1.25rem', color: 'var(--text-main)' }}>{cat.title}</h3>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignContent: 'flex-start', flexGrow: 1 }}>
                {cat.items.map((item, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '8px 14px',
                      borderRadius: '100px',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid var(--line)',
                      color: 'var(--text-main)',
                      fontSize: '0.88rem',
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: '500',
                    }}
                  >
                    <Check size={14} color="var(--coral)" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
