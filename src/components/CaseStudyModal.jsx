import React, { useState, useEffect } from 'react';
import {
  X, ExternalLink, ArrowRight, Check, Target, Users, AlertTriangle,
  Layers, Share2, ZoomIn, Award, TrendingUp, Sparkles, LayoutGrid, FileText
} from 'lucide-react';
import DynastyShopCaseStudy from './DynastyShopCaseStudy';
import TinyTownCaseStudy from './TinyTownCaseStudy';
import SharraeLyonCaseStudy from './SharraeLyonCaseStudy';
import NmcdCaseStudy from './NmcdCaseStudy';

export default function CaseStudyModal({ caseStudy, onClose }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [lightboxImage, setLightboxImage] = useState(null);
  const [linkCopied, setLinkCopied] = useState(false);

  // Keyboard shortcut listener for Esc key & body scroll lock
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxImage) {
          setLightboxImage(null);
        } else {
          onClose();
        }
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxImage, onClose]);

  // Copy Direct Share Link for recruiters
  const handleShareLink = () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}?project=${caseStudy.id}`;
    navigator.clipboard.writeText(shareUrl);
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2500);
  };

  // Dedicated layout rendering for NMCD Internship
  if (caseStudy?.id === 'nmcd-internship') {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div
          className="modal-container"
          onClick={(e) => e.stopPropagation()}
          style={{
            background: '#FAF8F5',
            color: '#1E293B',
            borderRadius: '20px',
            width: '96vw',
            maxWidth: '1200px',
            maxHeight: '92vh',
            display: 'flex',
            flexDirection: 'column',
            overflowY: 'auto',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.65)',
            position: 'relative',
          }}
        >
          <NmcdCaseStudy onClose={onClose} />
        </div>
      </div>
    );
  }

  // Dedicated layout rendering for Sharrae Lyon CRO
  if (caseStudy?.id === 'sharrae-lyon') {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div
          className="modal-container"
          onClick={(e) => e.stopPropagation()}
          style={{
            background: '#FAF8F5',
            color: '#1E293B',
            borderRadius: '20px',
            width: '96vw',
            maxWidth: '1200px',
            maxHeight: '92vh',
            display: 'flex',
            flexDirection: 'column',
            overflowY: 'auto',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.65)',
            position: 'relative',
          }}
        >
          <SharraeLyonCaseStudy onClose={onClose} />
        </div>
      </div>
    );
  }

  // Dedicated layout rendering for Tiny Town AR
  if (caseStudy?.id === 'tiny-town-ar') {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div
          className="modal-container"
          onClick={(e) => e.stopPropagation()}
          style={{
            background: '#14151C',
            color: '#F8FAFC',
            borderRadius: '20px',
            width: '96vw',
            maxWidth: '1200px',
            maxHeight: '92vh',
            display: 'flex',
            flexDirection: 'column',
            overflowY: 'auto',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.65)',
            position: 'relative',
          }}
        >
          <TinyTownCaseStudy onClose={onClose} />
        </div>
      </div>
    );
  }

  // Dedicated layout rendering for Dynasty Shop
  if (caseStudy?.id === 'the-dynasty-shop') {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div
          className="modal-container"
          onClick={(e) => e.stopPropagation()}
          style={{
            background: '#FFF5F7',
            color: '#1E293B',
            borderRadius: '20px',
            width: '96vw',
            maxWidth: '1200px',
            maxHeight: '92vh',
            display: 'flex',
            flexDirection: 'column',
            overflowY: 'auto',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.65)',
            position: 'relative',
          }}
        >
          <DynastyShopCaseStudy onClose={onClose} />
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'The Challenge & HMW', icon: <Target size={16} /> },
    { id: 'flows', label: '3 Core Flows & Solution', icon: <Layers size={16} /> },
    { id: 'personas', label: 'Who We Designed For', icon: <Users size={16} /> },
    { id: 'pivots', label: 'Usability Pivots & Audits', icon: <AlertTriangle size={16} /> },
    { id: 'strategy', label: 'Strategy & Figma Artifacts', icon: <ExternalLink size={16} /> },
  ];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-container"
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#14151C',
          color: '#F8FAFC',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          borderRadius: '20px',
          width: '95vw',
          maxWidth: '1100px',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.65)',
          position: 'relative',
        }}
      >
        {/* Modal Top Header Bar */}
        <div
          style={{
            padding: '24px 32px 18px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px',
            background: '#1C1D26',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '12px',
                  color: 'var(--coral)',
                  fontWeight: '600',
                  letterSpacing: '0.04em',
                }}
              >
                {caseStudy.num || '// CASE STUDY'}
              </span>
              <span style={{ fontSize: '12px', color: '#94A3B8' }}>•</span>
              <span style={{ fontSize: '12px', color: '#CBD5E1', fontFamily: "'Space Grotesk', sans-serif" }}>
                {caseStudy.category}
              </span>
            </div>

            <h2 style={{ fontSize: 'clamp(20px, 2.5vw, 28px)', color: '#F8FAFC', fontWeight: 500 }}>
              {caseStudy.title}
            </h2>
          </div>

          {/* Action Header Control Icons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              onClick={handleShareLink}
              title="Copy Direct Link to Case Study"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 14px',
                borderRadius: '100px',
                border: '1px solid rgba(255, 90, 60, 0.3)',
                background: linkCopied ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255, 90, 60, 0.1)',
                color: linkCopied ? 'var(--emerald)' : 'var(--coral)',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '12px',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
              }}
            >
              {linkCopied ? <Check size={14} /> : <Share2 size={14} />}
              <span>{linkCopied ? 'Direct Link Copied!' : 'Share URL'}</span>
            </button>

            <button
              onClick={onClose}
              aria-label="Close modal"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                color: '#F8FAFC',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Tab Navigation Strip */}
        <div
          style={{
            display: 'flex',
            overflowX: 'auto',
            gap: '8px',
            padding: '14px 32px',
            background: '#181922',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '9px 18px',
                borderRadius: '100px',
                border: activeTab === tab.id ? '1px solid var(--coral)' : '1px solid transparent',
                background: activeTab === tab.id ? 'rgba(255, 90, 60, 0.15)' : 'transparent',
                color: activeTab === tab.id ? 'var(--coral)' : '#CBD5E1',
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: '600',
                fontSize: '13.5px',
                whiteSpace: 'nowrap',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Modal Main Scrollable Content */}
        <div style={{ padding: '32px', overflowY: 'auto', flexGrow: 1, color: '#E2E8F0' }}>
          {/* TAB 1: THE CHALLENGE & HMW */}
          {activeTab === 'overview' && (
            <div style={{ display: 'grid', gap: '32px' }}>
              {/* How Might We Banner */}
              {caseStudy.hmwStatement && (
                <div
                  style={{
                    background: 'linear-gradient(135deg, rgba(255, 90, 60, 0.12), rgba(91, 61, 245, 0.12))',
                    border: '1px solid rgba(255, 90, 60, 0.3)',
                    borderRadius: '16px',
                    padding: '24px',
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '12px',
                      color: 'var(--coral)',
                      fontWeight: '700',
                      textTransform: 'uppercase',
                      marginBottom: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    <Sparkles size={16} />
                    <span>How Might We Statement</span>
                  </div>
                  <p
                    style={{
                      fontFamily: "'Fraunces', serif",
                      fontStyle: 'italic',
                      fontSize: '1.25rem',
                      lineHeight: '1.5',
                      color: '#F8FAFC',
                    }}
                  >
                    "{caseStudy.hmwStatement}"
                  </p>
                </div>
              )}

              {/* 3-Column Problem / Solution / Impact */}
              {caseStudy.overview && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                  <div className="glass-card" style={{ background: '#1E202B', border: '1px solid rgba(255,255,255,0.1)' }}>
                    <div style={{ fontSize: '0.85rem', color: '#94A3B8', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', marginBottom: '8px' }}>
                      // 01 THE PROBLEM
                    </div>
                    <p style={{ fontSize: '0.98rem', color: '#E2E8F0', lineHeight: '1.65' }}>
                      {caseStudy.overview.problem}
                    </p>
                  </div>

                  <div className="glass-card" style={{ background: '#1E202B', border: '1px solid rgba(255,255,255,0.1)' }}>
                    <div style={{ fontSize: '0.85rem', color: 'var(--coral)', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', marginBottom: '8px' }}>
                      // 02 THE UX SOLUTION
                    </div>
                    <p style={{ fontSize: '0.98rem', color: '#E2E8F0', lineHeight: '1.65' }}>
                      {caseStudy.overview.solution}
                    </p>
                  </div>

                  <div className="glass-card" style={{ background: '#1E202B', border: '1px solid rgba(255,255,255,0.1)' }}>
                    <div style={{ fontSize: '0.85rem', color: 'var(--emerald)', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', marginBottom: '8px' }}>
                      // 03 MEASURABLE IMPACT
                    </div>
                    <p style={{ fontSize: '0.98rem', color: '#E2E8F0', lineHeight: '1.65' }}>
                      {caseStudy.overview.impact}
                    </p>
                  </div>
                </div>
              )}

              {/* Project Meta Information */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '20px',
                  background: '#181922',
                  padding: '24px',
                  borderRadius: '16px',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <div>
                  <div style={{ fontSize: '12px', color: '#94A3B8', fontFamily: "'JetBrains Mono', monospace" }}>ROLE</div>
                  <div style={{ fontSize: '15px', color: '#F8FAFC', fontWeight: '600', marginTop: '4px' }}>{caseStudy.role}</div>
                </div>
                {caseStudy.team && (
                  <div>
                    <div style={{ fontSize: '12px', color: '#94A3B8', fontFamily: "'JetBrains Mono', monospace" }}>TEAM</div>
                    <div style={{ fontSize: '14px', color: '#E2E8F0', marginTop: '4px' }}>{caseStudy.team}</div>
                  </div>
                )}
                {caseStudy.course && (
                  <div>
                    <div style={{ fontSize: '12px', color: '#94A3B8', fontFamily: "'JetBrains Mono', monospace" }}>COURSE / CONTEXT</div>
                    <div style={{ fontSize: '14px', color: '#E2E8F0', marginTop: '4px' }}>{caseStudy.course}</div>
                  </div>
                )}
                {caseStudy.tools && (
                  <div>
                    <div style={{ fontSize: '12px', color: '#94A3B8', fontFamily: "'JetBrains Mono', monospace" }}>TOOLS USED</div>
                    <div style={{ fontSize: '14px', color: '#E2E8F0', marginTop: '4px' }}>{caseStudy.tools}</div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: 3 CORE FLOWS & SOLUTION */}
          {activeTab === 'flows' && (
            <div style={{ display: 'grid', gap: '36px' }}>
              <p style={{ color: '#CBD5E1', fontSize: '1rem', lineHeight: '1.6' }}>
                Each core user flow features high-fidelity Figma UI screens designed to resolve spatial ambiguity and guide city explorers through 3D architectural overlays. Click any screen to view up close.
              </p>

              {caseStudy.coreFlows?.map((flow, fIdx) => (
                <div
                  key={fIdx}
                  style={{
                    background: '#1E202B',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '18px',
                    padding: '28px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
                    <span
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        background: 'var(--coral)',
                        color: '#ffffff',
                        fontWeight: '800',
                        fontSize: '14px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {flow.num || `0${fIdx + 1}`}
                    </span>
                    <h3 style={{ fontSize: '1.3rem', color: '#F8FAFC' }}>{flow.title}</h3>
                  </div>

                  <p style={{ color: '#CBD5E1', fontSize: '0.96rem', marginBottom: '22px', lineHeight: '1.6' }}>
                    {flow.description}
                  </p>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                      gap: '20px',
                    }}
                  >
                    {flow.flowScreens ? (
                      flow.flowScreens.map((screen, sIdx) => (
                        <div
                          key={sIdx}
                          onClick={() => setLightboxImage(screen.image)}
                          style={{
                            background: '#14151C',
                            border: '1px solid rgba(255, 255, 255, 0.12)',
                            borderRadius: '14px',
                            overflow: 'hidden',
                            cursor: 'pointer',
                            transition: 'transform 0.3s var(--ease), border-color 0.3s var(--ease)',
                            position: 'relative',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-4px)';
                            e.currentTarget.style.borderColor = 'var(--coral)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)';
                          }}
                        >
                          <div style={{ position: 'relative', aspectRatio: '16/10', overflow: 'hidden' }}>
                            <img
                              src={screen.image}
                              alt={screen.caption}
                              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                            <div
                              style={{
                                position: 'absolute',
                                top: '8px',
                                right: '8px',
                                background: 'rgba(20, 21, 28, 0.75)',
                                backdropFilter: 'blur(4px)',
                                padding: '4px 8px',
                                borderRadius: '100px',
                                color: '#ffffff',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '4px',
                                fontSize: '11px',
                              }}
                            >
                              <ZoomIn size={12} />
                              <span>Expand</span>
                            </div>
                          </div>

                          <div
                            style={{
                              padding: '12px 14px',
                              fontFamily: "'JetBrains Mono', monospace",
                              fontSize: '12px',
                              color: '#94A3B8',
                              borderTop: '1px solid rgba(255,255,255,0.08)',
                              background: '#181922',
                            }}
                          >
                            {screen.caption}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div
                        onClick={() => setLightboxImage(caseStudy.mediaUrl || caseStudy.heroImage)}
                        style={{
                          background: '#14151C',
                          border: '1px solid rgba(255, 255, 255, 0.12)',
                          borderRadius: '14px',
                          overflow: 'hidden',
                          cursor: 'pointer',
                          aspectRatio: '16/9',
                        }}
                      >
                        <img src={caseStudy.mediaUrl || caseStudy.heroImage} alt={flow.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: WHO WE DESIGNED FOR */}
          {activeTab === 'personas' && (
            <div style={{ display: 'grid', gap: '28px' }}>
              <p style={{ color: '#CBD5E1', fontSize: '1rem', lineHeight: '1.6' }}>
                We conducted user interviews to map motivations across primary explorers, secondary research students, and urban city planners.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                {caseStudy.personas?.map((persona, idx) => (
                  <div
                    key={idx}
                    className="glass-card"
                    style={{
                      background: '#1E202B',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      padding: '26px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '18px' }}>
                        <img
                          src={persona.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                          alt={persona.name}
                          style={{
                            width: '54px',
                            height: '54px',
                            borderRadius: '50%',
                            objectFit: 'cover',
                            border: '2px solid var(--coral)',
                          }}
                        />
                        <div>
                          <div style={{ fontSize: '11px', color: 'var(--coral)', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700' }}>
                            {persona.tag}
                          </div>
                          <h4 style={{ fontSize: '1.2rem', color: '#F8FAFC', marginTop: '2px' }}>{persona.name}</h4>
                        </div>
                      </div>

                      <blockquote
                        style={{
                          fontFamily: "'Fraunces', serif",
                          fontStyle: 'italic',
                          fontSize: '1rem',
                          color: '#E2E8F0',
                          lineHeight: '1.5',
                          marginBottom: '20px',
                          paddingLeft: '14px',
                          borderLeft: '3px solid var(--coral)',
                        }}
                      >
                        "{persona.quote}"
                      </blockquote>

                      <div style={{ fontSize: '0.92rem', display: 'grid', gap: '12px' }}>
                        <div>
                          <strong style={{ color: 'var(--emerald)', display: 'block', marginBottom: '2px' }}>✓ User Needs:</strong>
                          <span style={{ color: '#CBD5E1' }}>{persona.needs}</span>
                        </div>
                        <div>
                          <strong style={{ color: '#ef4444', display: 'block', marginBottom: '2px' }}>✕ Frustrations &amp; Pain Points:</strong>
                          <span style={{ color: '#CBD5E1' }}>{persona.painPoints}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: USABILITY PIVOTS & AUDITS */}
          {activeTab === 'pivots' && (
            <div style={{ display: 'grid', gap: '28px' }}>
              <div
                style={{
                  background: 'rgba(16, 185, 129, 0.12)',
                  border: '1px solid rgba(16, 185, 129, 0.35)',
                  borderRadius: '16px',
                  padding: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                  flexWrap: 'wrap',
                }}
              >
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '14px',
                    background: 'rgba(16, 185, 129, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <TrendingUp size={28} color="var(--emerald)" />
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: 'var(--emerald)', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase' }}>
                    // QUANTITATIVE IMPACT SUMMARY
                  </div>
                  <div style={{ fontSize: '1.4rem', color: '#F8FAFC', fontWeight: '700', marginTop: '2px' }}>
                    {caseStudy.quantitativeImpact?.metric || '94% Task Completion Rate'}
                  </div>
                  <div style={{ fontSize: '0.92rem', color: '#CBD5E1', marginTop: '2px' }}>
                    {caseStudy.quantitativeImpact?.details || 'Post-audit completion rate achieved across 8 usability testing sessions.'}
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gap: '20px' }}>
                {caseStudy.keyPivots?.map((pivot, pIdx) => {
                  const isSeverity5 = pivot.severity.includes('5');
                  return (
                    <div
                      key={pIdx}
                      style={{
                        background: '#1E202B',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '16px',
                        padding: '24px',
                        display: 'grid',
                        gridTemplateColumns: '120px 1fr 1fr',
                        gap: '20px',
                        alignItems: 'center',
                      }}
                    >
                      <div>
                        <span
                          style={{
                            padding: '6px 12px',
                            borderRadius: '100px',
                            background: isSeverity5 ? 'rgba(239, 68, 68, 0.15)' : 'rgba(249, 115, 22, 0.15)',
                            color: isSeverity5 ? '#ef4444' : '#f97316',
                            border: `1px solid ${isSeverity5 ? 'rgba(239, 68, 68, 0.3)' : 'rgba(249, 115, 22, 0.3)'}`,
                            fontSize: '12px',
                            fontFamily: "'JetBrains Mono', monospace",
                            fontWeight: '700',
                          }}
                        >
                          {pivot.severity}
                        </span>
                      </div>

                      <div>
                        <h4 style={{ fontSize: '1.05rem', color: '#F8FAFC', marginBottom: '4px' }}>{pivot.issue}</h4>
                        <p style={{ fontSize: '0.88rem', color: '#CBD5E1', lineHeight: '1.5' }}>{pivot.detail}</p>
                      </div>

                      <div
                        style={{
                          background: 'rgba(16, 185, 129, 0.08)',
                          border: '1px solid rgba(16, 185, 129, 0.2)',
                          padding: '14px',
                          borderRadius: '12px',
                        }}
                      >
                        <strong style={{ color: 'var(--emerald)', fontSize: '0.85rem', display: 'block', marginBottom: '2px' }}>
                          ✓ Iterative Fix Implemented:
                        </strong>
                        <span style={{ color: '#E2E8F0', fontSize: '0.88rem' }}>{pivot.fix}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 5: STRATEGY & FIGMA ARTIFACTS */}
          {activeTab === 'strategy' && (
            <div style={{ display: 'grid', gap: '28px' }}>
              <div
                style={{
                  background: '#1E202B',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '18px',
                  padding: '28px',
                }}
              >
                <h3 style={{ fontSize: '1.3rem', color: '#F8FAFC', marginBottom: '12px' }}>
                  Visual Design System &amp; Palette
                </h3>
                <p style={{ color: '#CBD5E1', fontSize: '0.96rem', lineHeight: '1.6', marginBottom: '20px' }}>
                  {caseStudy.visualSystem?.description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
                  {caseStudy.visualSystem?.swatches?.map((s, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        background: '#14151C',
                        padding: '10px 16px',
                        borderRadius: '12px',
                        border: '1px solid rgba(255,255,255,0.08)',
                      }}
                    >
                      <span style={{ width: '28px', height: '28px', borderRadius: '6px', background: s.hex }} />
                      <div>
                        <div style={{ fontSize: '13px', fontWeight: '600', color: '#F8FAFC' }}>{s.name}</div>
                        <div style={{ fontSize: '11px', color: '#94A3B8', fontFamily: "'JetBrains Mono', monospace" }}>{s.hex}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {caseStudy.reflection && (
                <div
                  style={{
                    background: '#181922',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '18px',
                    padding: '28px',
                  }}
                >
                  <h4 style={{ fontSize: '1.1rem', color: 'var(--coral)', marginBottom: '8px', fontFamily: "'JetBrains Mono', monospace" }}>
                    // DESIGN REFLECTION &amp; ROADMAP
                  </h4>
                  <p style={{ color: '#E2E8F0', fontSize: '1rem', lineHeight: '1.65', marginBottom: '14px' }}>
                    {caseStudy.reflection.text}
                  </p>
                  <div style={{ color: 'var(--cyan)', fontSize: '0.92rem', fontFamily: "'JetBrains Mono', monospace" }}>
                    {caseStudy.reflection.roadmap}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Actionable Footer CTAs */}
        <div
          style={{
            padding: '20px 32px',
            borderTop: '1px solid rgba(255, 255, 255, 0.12)',
            background: '#1C1D26',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px',
            flexWrap: 'wrap',
          }}
        >
          {/* Left Secondary Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
            {caseStudy.figmaFile && (
              <a
                href={caseStudy.figmaFile}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ fontSize: '13px', padding: '9px 18px' }}
              >
                <LayoutGrid size={15} />
                <span>Figma Design File ↗</span>
              </a>
            )}

            {caseStudy.miroBoard && (
              <a
                href={caseStudy.miroBoard}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ fontSize: '13px', padding: '9px 18px' }}
              >
                <FileText size={15} />
                <span>Miro Sketches Board ↗</span>
              </a>
            )}
          </div>

          {/* Primary Actionable CTA Button */}
          {caseStudy.figmaPrototype && (
            <a
              href={caseStudy.figmaPrototype}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{
                fontSize: '14px',
                padding: '11px 24px',
                background: 'var(--coral)',
                color: '#ffffff',
                boxShadow: '0 6px 24px rgba(255, 90, 60, 0.4)',
              }}
            >
              <span>Launch Figma Interactive Prototype ↗</span>
              <ArrowRight size={16} />
            </a>
          )}
        </div>
      </div>

      {/* Lightbox High-Res Image Modal */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.92)',
            backdropFilter: 'blur(16px)',
            zIndex: 2000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px',
          }}
        >
          <button
            onClick={() => setLightboxImage(null)}
            style={{
              position: 'absolute',
              top: '24px',
              right: '24px',
              background: 'rgba(255,255,255,0.15)',
              border: 'none',
              borderRadius: '50%',
              width: '44px',
              height: '44px',
              color: '#ffffff',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={24} />
          </button>

          <img
            src={lightboxImage}
            alt="Expanded High-Res Figma Frame"
            style={{
              maxWidth: '92vw',
              maxHeight: '88vh',
              borderRadius: '16px',
              boxShadow: '0 20px 60px rgba(0,0,0,0.8)',
              objectFit: 'contain',
            }}
          />
        </div>
      )}
    </div>
  );
}
