import React, { useState } from 'react';
import { X, ExternalLink, ArrowRight, Layers, Compass, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';

export default function CaseStudyModal({ caseStudy, onClose }) {
  const [activeTab, setActiveTab] = useState('overview');

  if (!caseStudy) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="glass-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '960px',
          maxHeight: '92vh',
          overflowY: 'auto',
          padding: '0',
          position: 'relative',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--glass-border-hover)',
          borderRadius: 'var(--radius-lg)',
        }}
      >
        {/* Sticky Header Bar */}
        <div
          style={{
            position: 'sticky',
            top: 0,
            zIndex: 20,
            background: 'rgba(15, 23, 42, 0.95)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            borderBottom: '1px solid var(--glass-border)',
            padding: '18px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontFamily: 'var(--font-code)', fontSize: '0.78rem', color: 'var(--accent-cyan)', letterSpacing: '0.05em' }}>
              {caseStudy.eyebrow || `// ${caseStudy.category}`}
            </div>
            <h2 style={{ fontSize: '1.35rem', color: 'var(--text-main)', margin: '2px 0 0 0' }}>
              {caseStudy.title}
            </h2>
          </div>

          <button
            onClick={onClose}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid var(--glass-border)',
              color: 'var(--text-main)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Hero Cover */}
        <div style={{ position: 'relative', height: '260px', width: '100%', overflow: 'hidden' }}>
          <img
            src={caseStudy.heroImage}
            alt={caseStudy.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, var(--bg-secondary) 15%, transparent 85%)',
            }}
          />
        </div>

        {/* Meta Bar */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '16px',
            padding: '16px 24px',
            borderBottom: '1px solid var(--glass-border)',
            background: 'rgba(0, 0, 0, 0.15)',
            fontSize: '0.85rem',
          }}
        >
          <div>
            <div style={{ color: 'var(--text-dim)', fontSize: '0.75rem', fontFamily: 'var(--font-code)' }}>ROLE</div>
            <div style={{ color: 'var(--text-main)', fontWeight: '600' }}>{caseStudy.role}</div>
          </div>
          {caseStudy.team && (
            <div>
              <div style={{ color: 'var(--text-dim)', fontSize: '0.75rem', fontFamily: 'var(--font-code)' }}>TEAM</div>
              <div style={{ color: 'var(--text-main)', fontWeight: '600' }}>{caseStudy.team}</div>
            </div>
          )}
          {caseStudy.course && (
            <div>
              <div style={{ color: 'var(--text-dim)', fontSize: '0.75rem', fontFamily: 'var(--font-code)' }}>COURSE</div>
              <div style={{ color: 'var(--text-main)', fontWeight: '600' }}>{caseStudy.course}</div>
            </div>
          )}
          {caseStudy.tools && (
            <div>
              <div style={{ color: 'var(--text-dim)', fontSize: '0.75rem', fontFamily: 'var(--font-code)' }}>TOOLS</div>
              <div style={{ color: 'var(--text-main)', fontWeight: '600' }}>{caseStudy.tools}</div>
            </div>
          )}
        </div>

        {/* Modal Navigation Tabs */}
        <div
          style={{
            display: 'flex',
            gap: '10px',
            padding: '16px 24px',
            borderBottom: '1px solid var(--glass-border)',
            overflowX: 'auto',
          }}
        >
          {[
            { id: 'overview', label: 'The Challenge & HMW' },
            { id: 'personas', label: 'Who We Designed For' },
            ...(caseStudy.keyPivots ? [{ id: 'pivots', label: 'Usability Pivots & Audits' }] : []),
            ...(caseStudy.coreFlows ? [{ id: 'flows', label: '3 Core Flows & Solution' }] : []),
            { id: 'strategy', label: 'Visual System & Prototype Links' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '8px 16px',
                borderRadius: 'var(--radius-md)',
                border: activeTab === tab.id ? '1px solid var(--accent-cyan)' : '1px solid transparent',
                background: activeTab === tab.id ? 'rgba(56, 189, 248, 0.15)' : 'transparent',
                color: activeTab === tab.id ? 'var(--accent-cyan)' : 'var(--text-muted)',
                fontWeight: '600',
                fontSize: '0.88rem',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Modal Body Content */}
        <div style={{ padding: '28px 24px' }}>
          {/* TAB 1: OVERVIEW & HMW */}
          {activeTab === 'overview' && (
            <div>
              <p style={{ fontSize: '1.08rem', lineHeight: '1.8', color: 'var(--text-main)', marginBottom: '28px' }}>
                {caseStudy.summary}
              </p>

              {caseStudy.hmwStatement && (
                <div
                  style={{
                    background: 'linear-gradient(135deg, rgba(20, 21, 28, 0.95), rgba(30, 41, 59, 0.9))',
                    border: '1px solid rgba(255, 90, 60, 0.3)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '32px',
                    marginBottom: '32px',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-code)',
                      fontSize: '0.78rem',
                      color: 'var(--accent-cyan)',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      marginBottom: '12px',
                    }}
                  >
                    // How Might We
                  </div>
                  <p style={{ fontSize: '1.25rem', fontStyle: 'italic', color: '#ffffff', lineHeight: '1.5' }}>
                    "{caseStudy.hmwStatement}"
                  </p>
                </div>
              )}

              {caseStudy.overview && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
                  <div style={{ background: 'rgba(239, 68, 68, 0.08)', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '20px', borderRadius: 'var(--radius-md)' }}>
                    <h4 style={{ color: '#f87171', fontSize: '1rem', marginBottom: '8px' }}>The Core Challenge</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{caseStudy.overview.problem}</p>
                  </div>

                  <div style={{ background: 'rgba(56, 189, 248, 0.08)', border: '1px solid rgba(56, 189, 248, 0.2)', padding: '20px', borderRadius: 'var(--radius-md)' }}>
                    <h4 style={{ color: 'var(--accent-cyan)', fontSize: '1rem', marginBottom: '8px' }}>The AR Solution</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{caseStudy.overview.solution}</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: PERSONAS */}
          {activeTab === 'personas' && caseStudy.personas && (
            <div style={{ display: 'grid', gap: '20px' }}>
              {caseStudy.personas.map((persona, i) => (
                <div
                  key={i}
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: 'var(--radius-md)',
                    padding: '24px',
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-code)', fontSize: '0.78rem', color: 'var(--accent-cyan)', letterSpacing: '0.05em', marginBottom: '6px' }}>
                    {persona.tag}
                  </div>
                  <h4 style={{ fontSize: '1.25rem', color: 'var(--text-main)', marginBottom: '8px' }}>
                    {persona.name}
                  </h4>
                  <blockquote style={{ fontStyle: 'italic', color: 'var(--text-muted)', fontSize: '0.95rem', borderLeft: '3px solid var(--accent-blue)', paddingLeft: '12px', marginBottom: '16px' }}>
                    "{persona.quote}"
                  </blockquote>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', fontSize: '0.88rem' }}>
                    <div>
                      <strong style={{ color: 'var(--accent-emerald)' }}>User Need:</strong>
                      <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>{persona.needs}</p>
                    </div>
                    <div>
                      <strong style={{ color: '#f87171' }}>Pain Point:</strong>
                      <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>{persona.painPoints}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: PIVOTS & USABILITY AUDITS */}
          {activeTab === 'pivots' && caseStudy.keyPivots && (
            <div style={{ display: 'grid', gap: '16px' }}>
              <div style={{ fontSize: '0.92rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
                Key usability testing findings (April 15, 2026) that triggered design pivots prior to final delivery:
              </div>

              {caseStudy.keyPivots.map((pivot, idx) => (
                <div
                  key={idx}
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: 'var(--radius-md)',
                    padding: '20px',
                    display: 'grid',
                    gridTemplateColumns: 'auto 1fr auto',
                    gap: '20px',
                    alignItems: 'center',
                  }}
                  className="pivot-card"
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-code)',
                      fontSize: '0.78rem',
                      fontWeight: '700',
                      padding: '4px 12px',
                      borderRadius: 'var(--radius-full)',
                      background: pivot.severity.includes('5') ? 'rgba(239, 68, 68, 0.2)' : 'rgba(234, 179, 8, 0.2)',
                      color: pivot.severity.includes('5') ? '#f87171' : '#facc15',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {pivot.severity}
                  </span>

                  <div>
                    <h4 style={{ fontSize: '1.05rem', color: 'var(--text-main)', marginBottom: '4px' }}>
                      {pivot.issue}
                    </h4>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                      {pivot.detail}
                    </p>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-cyan)', fontSize: '0.85rem', fontWeight: '600' }}>
                    <ArrowRight size={16} />
                    <span>{pivot.fix}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 4: 3 CORE FLOWS */}
          {activeTab === 'flows' && caseStudy.coreFlows && (
            <div style={{ display: 'grid', gap: '24px' }}>
              {caseStudy.coreFlows.map((flow, idx) => (
                <div
                  key={idx}
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: 'var(--radius-md)',
                    padding: '20px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', marginBottom: '8px' }}>
                    <span style={{ fontFamily: 'var(--font-code)', fontSize: '1.4rem', color: 'var(--accent-cyan)', fontWeight: '800' }}>
                      {flow.num}
                    </span>
                    <h4 style={{ fontSize: '1.2rem', color: 'var(--text-main)' }}>
                      {flow.title}
                    </h4>
                  </div>
                  <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)' }}>
                    {flow.description}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* TAB 5: STRATEGY & PROTOTYPE LINKS */}
          {activeTab === 'strategy' && (
            <div>
              {caseStudy.visualSystem && (
                <div style={{ marginBottom: '28px' }}>
                  <h4 style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '10px' }}>
                    Visual System — {caseStudy.visualSystem.theme}
                  </h4>
                  <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '16px' }}>
                    {caseStudy.visualSystem.description}
                  </p>

                  <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
                    {caseStudy.visualSystem.swatches.map((swatch, i) => (
                      <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <div
                          style={{
                            width: '80px',
                            height: '50px',
                            borderRadius: 'var(--radius-md)',
                            background: swatch.hex,
                            border: '1px solid var(--glass-border)',
                          }}
                        />
                        <span style={{ fontFamily: 'var(--font-code)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {swatch.hex}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {caseStudy.reflection && (
                <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '20px', borderRadius: 'var(--radius-md)', border: '1px solid var(--glass-border)', marginBottom: '28px' }}>
                  <h4 style={{ color: 'var(--text-main)', fontSize: '1rem', marginBottom: '8px' }}>Reflection & Next Steps</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '12px' }}>
                    {caseStudy.reflection.text}
                  </p>
                  <div style={{ fontSize: '0.85rem', color: 'var(--accent-cyan)', fontWeight: '600' }}>
                    🚀 {caseStudy.reflection.roadmap}
                  </div>
                </div>
              )}

              {/* Action Buttons for Figma & Miro */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
                {caseStudy.figmaPrototype && (
                  <a href={caseStudy.figmaPrototype} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    <ExternalLink size={16} />
                    <span>Launch Figma Interactive Prototype ↗</span>
                  </a>
                )}

                {caseStudy.figmaFile && (
                  <a href={caseStudy.figmaFile} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                    <Layers size={16} />
                    <span>View Figma Design File ↗</span>
                  </a>
                )}

                {caseStudy.miroBoard && (
                  <a href={caseStudy.miroBoard} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                    <Compass size={16} />
                    <span>Miro Sketches Board ↗</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
