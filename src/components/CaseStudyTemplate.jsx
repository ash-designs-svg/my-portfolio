import React, { useState, useEffect } from 'react';
import {
  ArrowLeft, Check, Share2, AlertTriangle, Target, Search, Layers,
  Lightbulb, RefreshCw, Sparkles, TrendingUp, Compass, Quote,
  ExternalLink, ZoomIn, X, ShieldCheck, XCircle, CheckCircle2
} from 'lucide-react';
import { caseStudiesDeepDive } from '../data/caseStudiesDeepDive';

const NAV_ITEMS = [
  { id: 'overview', label: '01. Hero & Overview' },
  { id: 'problem', label: '02. Problem & Context' },
  { id: 'research', label: '03. Research & Discovery' },
  { id: 'define', label: '04. Define' },
  { id: 'ideation', label: '05. Ideation & Process' },
  { id: 'testing', label: '06. Testing & Iteration' },
  { id: 'solution', label: '07. Final Solution' },
  { id: 'impact', label: '08. Impact & Results' },
  { id: 'reflection', label: '09. Reflection' },
];

const SURFACE = '#1c1c21';
const SURFACE_ALT = '#18181d';
const BORDER = 'rgba(255, 255, 255, 0.1)';
const TEXT_MAIN = '#f8fafc';
const TEXT_MUTED = '#cbd5e1';
const TEXT_DIM = '#94a3b8';

function SectionEyebrow({ step, label, accent }) {
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '4px 12px',
        borderRadius: '100px',
        background: `${accent}18`,
        border: `1px solid ${accent}44`,
        color: accent,
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '11.5px',
        fontWeight: 700,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        marginBottom: '12px',
      }}
    >
      {step} / {label}
    </span>
  );
}

export default function CaseStudyTemplate({ caseStudyId, onClose }) {
  const cs = caseStudiesDeepDive[caseStudyId] || caseStudiesDeepDive['nmcd-internship'];
  const accent = cs.accent || 'var(--coral)';

  const [activeSection, setActiveSection] = useState('overview');
  const [linkCopied, setLinkCopied] = useState(false);
  const [lightboxImage, setLightboxImage] = useState(null);

  useEffect(() => {
    if (!lightboxImage) return;
    const handleLightboxEsc = (e) => {
      if (e.key === 'Escape') {
        e.stopImmediatePropagation();
        setLightboxImage(null);
      }
    };
    window.addEventListener('keydown', handleLightboxEsc, true);
    return () => window.removeEventListener('keydown', handleLightboxEsc, true);
  }, [lightboxImage]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: '-18% 0px -62% 0px',
        threshold: 0,
      }
    );

    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [caseStudyId]);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleShare = () => {
    const url = `${window.location.origin}${window.location.pathname}?project=${cs.id}`;
    navigator.clipboard.writeText(url);
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2500);
  };

  const cardStyle = {
    background: SURFACE,
    border: `1px solid ${BORDER}`,
    borderRadius: '16px',
    padding: '24px',
  };

  return (
    <article className="cs-shell">
      {/* Mobile / Tablet Horizontal Sticky Top Pill Bar (< 1024px) */}
      <div className="cs-mobile-bar">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
          <button
            type="button"
            onClick={onClose}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'none',
              border: 'none',
              color: accent,
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: '13.5px',
              cursor: 'pointer',
              padding: 0,
            }}
          >
            <ArrowLeft size={15} />
            <span>Back to All Projects</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '5px 12px',
              borderRadius: '100px',
              background: accent,
              color: '#141417',
              fontSize: '12px',
              fontWeight: 700,
              border: 'none',
              cursor: 'pointer',
            }}
          >
            {linkCopied ? <Check size={13} /> : <Share2 size={13} />}
            <span>{linkCopied ? 'Copied' : 'Share'}</span>
          </button>
        </div>

        <nav aria-label="Mobile section navigation" className="cs-mobile-pills">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollToSection(e, item.id)}
                style={{
                  padding: '5px 12px',
                  borderRadius: '100px',
                  border: isActive ? `1px solid ${accent}` : `1px solid ${BORDER}`,
                  background: isActive ? `${accent}20` : SURFACE,
                  color: isActive ? accent : TEXT_MUTED,
                  fontSize: '12px',
                  fontWeight: isActive ? 700 : 500,
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>

      {/* Desktop 2-Column Non-Overlapping Grid (240px Sidebar + Reading Column) */}
      <div className="cs-layout">
        {/* Left Sticky Navigation Panel */}
        <aside className="cs-sidebar">
          <button
            type="button"
            onClick={onClose}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              width: '100%',
              padding: '10px 14px',
              marginBottom: '20px',
              borderRadius: '12px',
              background: SURFACE,
              border: `1px solid ${BORDER}`,
              color: TEXT_MAIN,
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '13.5px',
              fontWeight: 600,
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'border-color 0.2s ease',
            }}
          >
            <ArrowLeft size={15} color={accent} />
            <span>← Back to All Projects</span>
          </button>

          <nav aria-label="Case study sections" className="cs-nav">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => scrollToSection(e, item.id)}
                  style={{
                    display: 'block',
                    padding: '7px 12px',
                    borderRadius: '8px',
                    background: isActive ? `${accent}1a` : 'transparent',
                    color: isActive ? accent : TEXT_DIM,
                    fontSize: '13px',
                    fontWeight: isActive ? 700 : 500,
                    lineHeight: 1.4,
                    transition: 'all 0.2s ease',
                  }}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div style={{ marginTop: '24px', display: 'grid', gap: '10px' }}>
            <button
              type="button"
              onClick={handleShare}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                width: '100%',
                padding: '10px 14px',
                borderRadius: '100px',
                background: accent,
                color: '#141417',
                fontSize: '13px',
                fontWeight: 700,
                border: 'none',
                cursor: 'pointer',
              }}
            >
              {linkCopied ? <Check size={14} /> : <Share2 size={14} />}
              <span>{linkCopied ? 'Link Copied' : 'Share Case Study'}</span>
            </button>

            {cs.externalLinks?.map((ext, i) => (
              <a
                key={i}
                href={ext.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  width: '100%',
                  padding: '8px 12px',
                  borderRadius: '100px',
                  background: SURFACE,
                  border: `1px solid ${BORDER}`,
                  color: TEXT_MUTED,
                  fontSize: '12.5px',
                  fontWeight: 600,
                }}
              >
                <span>{ext.label}</span>
                <ExternalLink size={12} />
              </a>
            ))}
          </div>
        </aside>

        {/* Main Reading Column (max-w-3xl, space-y-24) */}
        <main className="cs-main">
          {/* 01. HERO / OVERVIEW */}
          <section id="overview" className="cs-section">
            <SectionEyebrow step="01" label="Hero & Overview" accent={accent} />
            <h1
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: 'clamp(30px, 4vw, 46px)',
                fontWeight: 600,
                lineHeight: 1.12,
                color: TEXT_MAIN,
                marginBottom: '16px',
              }}
            >
              {cs.overview.title}
            </h1>
            <p style={{ fontSize: '1.15rem', color: TEXT_MUTED, lineHeight: 1.6, marginBottom: '28px' }}>
              <strong style={{ color: TEXT_MAIN }}>{cs.overview.outcomeHeadline}</strong>
            </p>

            {/* Hero Mockup Container */}
            <div
              onClick={() => setLightboxImage(cs.heroImage)}
              style={{
                background: SURFACE,
                border: `1px solid ${BORDER}`,
                borderRadius: '18px',
                overflow: 'hidden',
                marginBottom: '24px',
                cursor: 'pointer',
              }}
            >
              <div style={{ position: 'relative', aspectRatio: '16 / 9', overflow: 'hidden' }}>
                <img
                  src={cs.heroImage}
                  alt={cs.overview.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <span
                  style={{
                    position: 'absolute',
                    bottom: '12px',
                    right: '12px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 12px',
                    borderRadius: '100px',
                    background: 'rgba(20, 20, 23, 0.85)',
                    border: `1px solid ${BORDER}`,
                    color: TEXT_MAIN,
                    fontSize: '12px',
                    fontFamily: "'JetBrains Mono', monospace",
                  }}
                >
                  <ZoomIn size={13} color={accent} /> UI Mockup Preview
                </span>
              </div>
              <div
                style={{
                  padding: '12px 18px',
                  fontSize: '12.5px',
                  color: TEXT_DIM,
                  fontFamily: "'JetBrains Mono', monospace",
                  borderTop: `1px solid ${BORDER}`,
                }}
              >
                {cs.heroMockupCaption}
              </div>
            </div>

            {/* 5-Column Quick-Facts Strip */}
            <div className="cs-facts-grid" style={{ ...cardStyle, marginBottom: '24px' }}>
              {cs.overview.quickFacts.map((fact, idx) => (
                <div key={idx}>
                  <div
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '11px',
                      color: accent,
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      marginBottom: '4px',
                    }}
                  >
                    {fact.label}
                  </div>
                  <div style={{ fontSize: '13.5px', color: TEXT_MAIN, fontWeight: 600, lineHeight: 1.4 }}>
                    {fact.value}
                  </div>
                </div>
              ))}
            </div>

            {/* 2–3 Sentence TL;DR Box */}
            <div
              style={{
                background: SURFACE_ALT,
                border: `1px solid ${accent}40`,
                borderLeft: `4px solid ${accent}`,
                borderRadius: '14px',
                padding: '22px 24px',
              }}
            >
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '11.5px',
                  color: accent,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  marginBottom: '10px',
                }}
              >
                TL;DR: 30-Second Summary
              </div>
              <div style={{ display: 'grid', gap: '8px', fontSize: '0.95rem', color: TEXT_MUTED }}>
                <div><strong style={{ color: TEXT_MAIN }}>Problem:</strong> {cs.overview.tldr.problem}</div>
                <div><strong style={{ color: TEXT_MAIN }}>Solution:</strong> {cs.overview.tldr.solution}</div>
                <div><strong style={{ color: TEXT_MAIN }}>Result:</strong> {cs.overview.tldr.result}</div>
              </div>
            </div>
          </section>

          {/* 02. PROBLEM & CONTEXT */}
          <section id="problem" className="cs-section">
            <SectionEyebrow step="02" label="Problem & Context" accent={accent} />
            <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: '2rem', color: TEXT_MAIN, marginBottom: '20px' }}>
              Users, Business Goals &amp; Constraints
            </h2>

            <div className="cs-two-col">
              <div style={cardStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: accent, fontWeight: 700, marginBottom: '8px' }}>
                  <AlertTriangle size={17} />
                  <span>Users &amp; Broken Experience</span>
                </div>
                <p style={{ fontSize: '0.93rem', color: TEXT_MUTED }}>{cs.problem.usersAndBrokenExperience}</p>
              </div>

              <div style={cardStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: accent, fontWeight: 700, marginBottom: '8px' }}>
                  <Target size={17} />
                  <span>Business / Client Goals</span>
                </div>
                <p style={{ fontSize: '0.93rem', color: TEXT_MUTED }}>{cs.problem.businessGoals}</p>
              </div>

              <div style={cardStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: accent, fontWeight: 700, marginBottom: '8px' }}>
                  <Layers size={17} />
                  <span>Real-World Constraints</span>
                </div>
                <p style={{ fontSize: '0.93rem', color: TEXT_MUTED }}>{cs.problem.constraints}</p>
              </div>

              <div style={cardStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: accent, fontWeight: 700, marginBottom: '8px' }}>
                  <ShieldCheck size={17} />
                  <span>My Specific Responsibility</span>
                </div>
                <p style={{ fontSize: '0.93rem', color: TEXT_MUTED }}>{cs.problem.responsibility}</p>
              </div>
            </div>
          </section>

          {/* 03. RESEARCH & DISCOVERY */}
          <section id="research" className="cs-section">
            <SectionEyebrow step="03" label="Research & Discovery" accent={accent} />
            <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: '2rem', color: TEXT_MAIN, marginBottom: '16px' }}>
              Methods, Findings &amp; Strategic Direction
            </h2>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
              {cs.research.methods.map((method, i) => (
                <span
                  key={i}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '100px',
                    background: SURFACE,
                    border: `1px solid ${BORDER}`,
                    color: TEXT_MAIN,
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '12px',
                  }}
                >
                  {method}
                </span>
              ))}
            </div>

            <div className={cs.impact.kpis.length === 4 ? 'cs-two-col' : 'cs-three-col'} style={{ marginBottom: '24px' }}>
              {cs.research.findings.map((finding, i) => (
                <div key={i} style={cardStyle}>
                  <div
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '13px',
                      color: accent,
                      fontWeight: 700,
                      marginBottom: '6px',
                    }}
                  >
                    {finding.metric}
                  </div>
                  <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.02rem', fontWeight: 700, color: TEXT_MAIN, marginBottom: '8px' }}>
                    {finding.title}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: TEXT_MUTED, lineHeight: 1.55 }}>{finding.detail}</p>
                </div>
              ))}
            </div>

            <div
              style={{
                background: SURFACE_ALT,
                border: `1px solid ${BORDER}`,
                borderLeft: `4px solid ${accent}`,
                borderRadius: '14px',
                padding: '20px 24px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: accent, fontWeight: 700, fontSize: '13px', marginBottom: '6px', fontFamily: "'JetBrains Mono', monospace" }}>
                <Search size={15} />
                <span>ACTIONABLE INSIGHT (&quot;SO WHAT?&quot;)</span>
              </div>
              <p style={{ fontSize: '0.95rem', color: TEXT_MAIN }}>{cs.research.soWhat}</p>
            </div>
          </section>

          {/* 04. DEFINE */}
          <section id="define" className="cs-section">
            <SectionEyebrow step="04" label="Define" accent={accent} />
            <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: '2rem', color: TEXT_MAIN, marginBottom: '20px' }}>
              Persona, HMW &amp; Drop-Off Flow
            </h2>

            {/* Compact Persona & JTBD */}
            <div style={{ ...cardStyle, marginBottom: '20px' }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11.5px', color: accent, fontWeight: 700, marginBottom: '4px' }}>
                USER ARCHETYPE &amp; JOB-TO-BE-DONE
              </div>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.1rem', fontWeight: 700, color: TEXT_MAIN, marginBottom: '6px' }}>
                {cs.define.persona.archetype}
              </h3>
              <p style={{ fontSize: '0.88rem', color: TEXT_DIM, marginBottom: '14px' }}>{cs.define.persona.context}</p>
              <blockquote
                style={{
                  fontFamily: "'Fraunces', serif",
                  fontStyle: 'italic',
                  fontSize: '1.08rem',
                  color: TEXT_MAIN,
                  borderLeft: `3px solid ${accent}`,
                  paddingLeft: '14px',
                  lineHeight: 1.55,
                }}
              >
                &ldquo;{cs.define.persona.jtbd}&rdquo;
              </blockquote>
            </div>

            {/* Problem Statement / HMW */}
            <div
              style={{
                background: `linear-gradient(135deg, ${accent}22, rgba(91, 61, 245, 0.14))`,
                border: `1px solid ${accent}48`,
                borderRadius: '16px',
                padding: '24px',
                marginBottom: '20px',
              }}
            >
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: accent, fontWeight: 700, marginBottom: '8px' }}>
                HOW MIGHT WE STATEMENT
              </div>
              <p style={{ fontFamily: "'Fraunces', serif", fontSize: '1.22rem', fontWeight: 600, color: TEXT_MAIN, lineHeight: 1.45 }}>
                {cs.define.hmw}
              </p>
            </div>

            {/* Visual User Flow Diagram */}
            <div style={{ ...cardStyle, marginBottom: '20px' }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11.5px', color: accent, fontWeight: 700, marginBottom: '14px' }}>
                USER FLOW &amp; FRICTION MAP
              </div>
              <div className="cs-two-col">
                {cs.define.userFlow.map((node, i) => {
                  const isBad = node.status !== 'Smooth';
                  return (
                    <div
                      key={i}
                      style={{
                        padding: '14px 16px',
                        borderRadius: '12px',
                        background: SURFACE_ALT,
                        border: `1px solid ${isBad ? 'rgba(248, 113, 113, 0.35)' : 'rgba(52, 211, 153, 0.35)'}`,
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                        <strong style={{ fontSize: '0.92rem', color: TEXT_MAIN }}>{node.step}</strong>
                        <span
                          style={{
                            fontSize: '11px',
                            fontFamily: "'JetBrains Mono', monospace",
                            padding: '2px 8px',
                            borderRadius: '100px',
                            background: isBad ? 'rgba(248, 113, 113, 0.14)' : 'rgba(52, 211, 153, 0.14)',
                            color: isBad ? '#fca5a5' : '#6ee7b7',
                          }}
                        >
                          {node.status}
                        </span>
                      </div>
                      <p style={{ fontSize: '0.85rem', color: TEXT_MUTED, lineHeight: 1.45 }}>{node.note}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Goals & Success Metrics */}
            <div style={cardStyle}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11.5px', color: accent, fontWeight: 700, marginBottom: '12px' }}>
                GOALS &amp; SUCCESS METRICS
              </div>
              <ul style={{ listStyle: 'none', display: 'grid', gap: '8px' }}>
                {cs.define.goals.map((g, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.92rem', color: TEXT_MUTED }}>
                    <CheckCircle2 size={16} color={accent} style={{ flexShrink: 0, marginTop: '4px' }} />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 05. IDEATION & DESIGN PROCESS */}
          <section id="ideation" className="cs-section">
            <SectionEyebrow step="05" label="Ideation & Process" accent={accent} />
            <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: '2rem', color: TEXT_MAIN, marginBottom: '20px' }}>
              IA, Key Decisions &amp; Design System
            </h2>

            <div style={{ display: 'grid', gap: '20px' }}>
              <div style={cardStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: accent, fontWeight: 700, marginBottom: '8px' }}>
                  <Lightbulb size={17} />
                  <span>Wireframes &amp; Information Architecture</span>
                </div>
                <p style={{ fontSize: '0.93rem', color: TEXT_MUTED }}>{cs.ideation.iaAndWireframes}</p>
              </div>

              <div className="cs-two-col">
                {cs.ideation.keyDecisions.map((item, i) => (
                  <div key={i} style={cardStyle}>
                    <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1rem', fontWeight: 700, color: TEXT_MAIN, marginBottom: '8px' }}>
                      {item.decision}
                    </h3>
                    <p style={{ fontSize: '0.88rem', color: TEXT_MUTED, lineHeight: 1.55 }}>{item.rationale}</p>
                  </div>
                ))}
              </div>

              <div
                style={{
                  background: SURFACE_ALT,
                  border: '1px solid rgba(248, 113, 113, 0.3)',
                  borderRadius: '14px',
                  padding: '20px 24px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fca5a5', fontWeight: 700, fontSize: '13px', marginBottom: '6px', fontFamily: "'JetBrains Mono', monospace" }}>
                  <XCircle size={16} />
                  <span>REJECTED ALTERNATIVE</span>
                </div>
                <p style={{ fontSize: '0.92rem', color: TEXT_MUTED }}>{cs.ideation.rejectedAlternative}</p>
              </div>

              <div style={cardStyle}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11.5px', color: accent, fontWeight: 700, marginBottom: '8px' }}>
                  DESIGN SYSTEM TOKENS &amp; CONTRAST
                </div>
                <p style={{ fontSize: '0.9rem', color: TEXT_MUTED, marginBottom: '16px' }}>{cs.ideation.designSystem.description}</p>
                <div className="cs-three-col">
                  {cs.ideation.designSystem.swatches.map((sw, i) => (
                    <div
                      key={i}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '10px 12px',
                        borderRadius: '10px',
                        background: SURFACE_ALT,
                        border: `1px solid ${BORDER}`,
                      }}
                    >
                      <span
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '8px',
                          background: sw.hex,
                          border: '1px solid rgba(255,255,255,0.25)',
                          flexShrink: 0,
                        }}
                      />
                      <div>
                        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', color: TEXT_MAIN, fontWeight: 700 }}>{sw.hex}</div>
                        <div style={{ fontSize: '11.5px', color: TEXT_DIM }}>{sw.name}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 06. TESTING & ITERATION */}
          <section id="testing" className="cs-section">
            <SectionEyebrow step="06" label="Testing & Iteration" accent={accent} />
            <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: '2rem', color: TEXT_MAIN, marginBottom: '20px' }}>
              Validation, Pivots &amp; Before / After
            </h2>

            <div className="cs-two-col" style={{ marginBottom: '24px' }}>
              <div style={cardStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: accent, fontWeight: 700, marginBottom: '8px' }}>
                  <RefreshCw size={16} />
                  <span>What Was Tested &amp; With Whom</span>
                </div>
                <p style={{ fontSize: '0.91rem', color: TEXT_MUTED }}>{cs.testing.whatTested}</p>
              </div>

              <div style={cardStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: accent, fontWeight: 700, marginBottom: '8px' }}>
                  <AlertTriangle size={16} />
                  <span>What Failed &amp; What Changed</span>
                </div>
                <p style={{ fontSize: '0.91rem', color: TEXT_MUTED }}>{cs.testing.whatChanged}</p>
              </div>
            </div>

            <div style={{ display: 'grid', gap: '20px' }}>
              {cs.testing.comparisons.map((comp, i) => (
                <div key={i} style={cardStyle}>
                  <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.05rem', fontWeight: 700, color: TEXT_MAIN, marginBottom: '14px' }}>
                    {comp.title}
                  </h3>
                  <div className="cs-two-col">
                    <div
                      style={{
                        background: 'rgba(248, 113, 113, 0.08)',
                        border: '1px solid rgba(248, 113, 113, 0.3)',
                        borderRadius: '12px',
                        padding: '16px',
                      }}
                    >
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', fontWeight: 700, color: '#fca5a5' }}>
                        BEFORE
                      </span>
                      <p style={{ fontSize: '0.88rem', color: TEXT_MUTED, marginTop: '6px' }}>{comp.before}</p>
                    </div>

                    <div
                      style={{
                        background: 'rgba(52, 211, 153, 0.08)',
                        border: '1px solid rgba(52, 211, 153, 0.3)',
                        borderRadius: '12px',
                        padding: '16px',
                      }}
                    >
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', fontWeight: 700, color: '#6ee7b7' }}>
                        AFTER
                      </span>
                      <p style={{ fontSize: '0.88rem', color: TEXT_MUTED, marginTop: '6px' }}>{comp.after}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 07. FINAL SOLUTION */}
          <section id="solution" className="cs-section">
            <SectionEyebrow step="07" label="Final Solution" accent={accent} />
            <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: '2rem', color: TEXT_MAIN, marginBottom: '20px' }}>
              Screens, Mapped Features &amp; Accessibility
            </h2>

            <div className="cs-two-col" style={{ marginBottom: '24px' }}>
              {cs.solution.screens.map((scr, i) => (
                <div
                  key={i}
                  onClick={() => setLightboxImage(scr.image)}
                  style={{
                    background: SURFACE,
                    border: `1px solid ${BORDER}`,
                    borderRadius: '14px',
                    overflow: 'hidden',
                    cursor: 'pointer',
                  }}
                >
                  <img src={scr.image} alt={scr.caption} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
                  <div style={{ padding: '10px 14px', fontSize: '12px', color: TEXT_DIM, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                    <span>{scr.caption}</span>
                    <ZoomIn size={13} color={accent} style={{ flexShrink: 0 }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="cs-two-col" style={{ marginBottom: '20px' }}>
              {cs.solution.featuresMapped.map((feat, i) => (
                <div key={i} style={cardStyle}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: accent, fontWeight: 700, fontSize: '0.95rem', marginBottom: '6px' }}>
                    <Sparkles size={15} />
                    <span>{feat.feature}</span>
                  </div>
                  <p style={{ fontSize: '0.87rem', color: TEXT_MUTED }}>{feat.researchLink}</p>
                </div>
              ))}
            </div>

            <div style={cardStyle}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: accent, fontWeight: 700, fontSize: '13px', marginBottom: '6px', fontFamily: "'JetBrains Mono', monospace" }}>
                <ShieldCheck size={16} />
                <span>ACCESSIBILITY CONSIDERATIONS</span>
              </div>
              <p style={{ fontSize: '0.92rem', color: TEXT_MUTED }}>{cs.solution.accessibility}</p>
            </div>
          </section>

          {/* 08. IMPACT & RESULTS */}
          <section id="impact" className="cs-section">
            <SectionEyebrow step="08" label="Impact & Results" accent={accent} />
            <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: '2rem', color: TEXT_MAIN, marginBottom: '20px' }}>
              Measurable Outcomes &amp; Stakeholder Validation
            </h2>

            <div className={cs.impact.kpis.length === 4 ? 'cs-two-col' : 'cs-three-col'} style={{ marginBottom: '24px' }}>
              {cs.impact.kpis.map((kpi, i) => (
                <div key={i} style={{ ...cardStyle, borderColor: `${accent}55`, textAlign: 'center' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: accent, marginBottom: '6px' }}>
                    <TrendingUp size={16} />
                  </div>
                  <div style={{ fontFamily: "'Fraunces', serif", fontSize: '2.4rem', fontWeight: 700, color: accent, lineHeight: 1.05 }}>
                    {kpi.value}
                  </div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 700, color: TEXT_MAIN, marginTop: '8px', marginBottom: '4px' }}>
                    {kpi.label}
                  </div>
                  <p style={{ fontSize: '0.8rem', color: TEXT_DIM, lineHeight: 1.45 }}>{kpi.note}</p>
                </div>
              ))}
            </div>

            <div
              style={{
                background: SURFACE,
                border: `1px solid ${BORDER}`,
                borderLeft: `4px solid ${accent}`,
                borderRadius: '16px',
                padding: '26px',
              }}
            >
              <div style={{ marginBottom: '10px' }}>
                <Quote size={20} color={accent} />
              </div>
              <blockquote style={{ fontFamily: "'Fraunces', serif", fontStyle: 'italic', fontSize: '1.08rem', color: TEXT_MAIN, lineHeight: 1.6, marginBottom: '14px' }}>
                &ldquo;{cs.impact.validationQuote.quote}&rdquo;
              </blockquote>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: TEXT_MAIN }}>{cs.impact.validationQuote.author}</div>
              <div style={{ fontSize: '0.82rem', color: TEXT_DIM }}>{cs.impact.validationQuote.role}</div>
            </div>
          </section>

          {/* 09. REFLECTION */}
          <section id="reflection" className="cs-section">
            <SectionEyebrow step="09" label="Reflection" accent={accent} />
            <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: '2rem', color: TEXT_MAIN, marginBottom: '20px' }}>
              Key Learnings &amp; Next Steps
            </h2>

            <div className="cs-two-col">
              <div style={cardStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: accent, fontWeight: 700, marginBottom: '8px' }}>
                  <Compass size={17} />
                  <span>Key Learnings</span>
                </div>
                <p style={{ fontSize: '0.92rem', color: TEXT_MUTED }}>{cs.reflection.learnings}</p>
              </div>

              <div style={cardStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: accent, fontWeight: 700, marginBottom: '8px' }}>
                  <RefreshCw size={17} />
                  <span>What I&apos;d Do Differently &amp; Next Steps</span>
                </div>
                <p style={{ fontSize: '0.92rem', color: TEXT_MUTED }}>{cs.reflection.nextSteps}</p>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* Lightbox High-Res Preview Modal */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.92)',
            backdropFilter: 'blur(14px)',
            zIndex: 2000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '32px',
          }}
        >
          <button
            type="button"
            aria-label="Close image preview"
            onClick={() => setLightboxImage(null)}
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.14)',
              border: 'none',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={22} />
          </button>
          <img
            src={lightboxImage}
            alt="Expanded UI preview"
            style={{ maxWidth: '92vw', maxHeight: '88vh', borderRadius: '14px', objectFit: 'contain' }}
          />
        </div>
      )}
    </article>
  );
}
