import React, { useState } from 'react';
import {
  CheckCircle2, AlertTriangle, ArrowRight, ShieldCheck, Layers, Eye,
  Sparkles, RefreshCw, Zap, ExternalLink, HelpCircle, Filter, BookOpen,
  Calendar, Award, ChevronRight, Share2, Check, X, ZoomIn, LayoutGrid, FileText, TrendingUp, Target, Users
} from 'lucide-react';

export default function TinyTownCaseStudy({ onClose }) {
  const [lightboxImage, setLightboxImage] = useState(null);
  const [linkCopied, setLinkCopied] = useState(false);

  const handleShareLink = () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}?project=tiny-town-ar`;
    navigator.clipboard.writeText(shareUrl);
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2500);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const personas = [
    {
      tag: "PRIMARY / EXPLORER",
      name: "Nisha",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      quote: "I need to find a neighborhood that balances my budget with a short commute, so I can finally feel settled.",
      needs: "Fast, visual insight into neighborhoods and transit routes without burning her whole day walking to find out.",
      painPoints: "Overwhelmed by Toronto's scale and struggling to navigate busy districts."
    },
    {
      tag: "SECONDARY / STUDENT",
      name: "Leo Chan",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      quote: "I want to know the story behind the buildings I see every day. Finding quiet spots with history makes study sessions inspiring.",
      needs: "Interactive facts about historic buildings plus quiet study cafes & libraries.",
      painPoints: "Boring static history texts and difficulty finding quiet study spots."
    },
    {
      tag: "TERTIARY / CITY PLANNER",
      name: "Marcus Rig",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      quote: "I need to imagine future urban developments and how new infrastructure will integrate with existing neighborhoods.",
      needs: "Visualizing future urban development scenarios in 3D space.",
      painPoints: "Static 2D blueprints fail to show future growth scenarios."
    }
  ];

  const coreFlows = [
    {
      num: "01",
      title: "Point, scan & discover",
      description: "Marker calibration → Live scanning state → Building detail pop-up (Gooderham & CN Tower)",
      flowScreens: [
        {
          image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
          caption: "01 — Live Camera Calibration State"
        },
        {
          image: "https://images.unsplash.com/photo-1517090504586-fde19ea6066f?auto=format&fit=crop&w=800&q=80",
          caption: "02 — Holographic 3D Wireframe Overlay View"
        },
        {
          image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
          caption: "03 — Building History & Info Card State"
        }
      ]
    },
    {
      num: "02",
      title: "Present vs. future view",
      description: "Present construction in progress → Completed 3D rendered high-rise view",
      flowScreens: [
        {
          image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
          caption: "01 — Present Day Construction View"
        },
        {
          image: "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&w=800&q=80",
          caption: "02 — 3D Rendered Future Skyrise Overlay"
        }
      ]
    },
    {
      num: "03",
      title: "Save & wayfinding route",
      description: "Saved landmarks hub → Walking route map → In-AR landmark annotations",
      flowScreens: [
        {
          image: "https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?auto=format&fit=crop&w=800&q=80",
          caption: "01 — Saved Landmarks Hub Screen"
        },
        {
          image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80",
          caption: "02 — Spatial AR Walking Route Guidance"
        }
      ]
    }
  ];

  const keyPivots = [
    {
      severity: "Severity 5",
      issue: "No way to exit an active AR overlay",
      detail: "Testers got stuck inside building detail cards with no obvious way back to the live camera view.",
      fix: "Added a high-contrast exit / close button to every overlay"
    },
    {
      severity: "Severity 5",
      issue: "Map & search bar crowding camera view",
      detail: "Search bar and menu chrome ate too much screen space, making the AR camera view feel cramped.",
      fix: "Reduced UI footprint and added a collapsible toggle"
    },
    {
      severity: "Severity 4",
      issue: "'Newcomer' label read as exclusionary",
      detail: "Testers felt singled out by the category name during onboarding.",
      fix: "Renamed onboarding category to 'Explorer / Explore Hub'"
    }
  ];

  return (
    <article
      className="tinytown-case-study"
      style={{
        background: '#14151C',
        color: '#F8FAFC',
        fontFamily: "'Space Grotesk', sans-serif",
        minHeight: '100vh',
        width: '100%',
        position: 'relative',
        lineHeight: 1.6,
      }}
    >
      {/* 1. Sticky Mini-Nav & Breadcrumb Bar */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 90,
          background: 'rgba(20, 21, 28, 0.94)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
          padding: '12px 24px',
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            flexWrap: 'wrap',
          }}
        >
          {/* Breadcrumb Line */}
          <nav aria-label="Breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#94A3B8' }}>
            <span>Case Studies</span>
            <ChevronRight size={14} />
            <span>Spatial Computing &amp; AR</span>
            <ChevronRight size={14} />
            <span style={{ color: 'var(--coral)', fontWeight: '600' }}>Tiny Town AR</span>
          </nav>

          {/* Quick Anchor Jump Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', overflowX: 'auto' }}>
            <button
              onClick={() => scrollToSection('tt-overview')}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--coral)',
                fontWeight: '600',
                fontSize: '13px',
                cursor: 'pointer',
                padding: '4px 8px',
                borderRadius: '6px',
              }}
            >
              Overview
            </button>
            <button
              onClick={() => scrollToSection('tt-research')}
              style={{
                background: 'none',
                border: 'none',
                color: '#CBD5E1',
                fontWeight: '600',
                fontSize: '13px',
                cursor: 'pointer',
                padding: '4px 8px',
              }}
            >
              Research &amp; Personas
            </button>
            <button
              onClick={() => scrollToSection('tt-flows')}
              style={{
                background: 'none',
                border: 'none',
                color: '#CBD5E1',
                fontWeight: '600',
                fontSize: '13px',
                cursor: 'pointer',
                padding: '4px 8px',
              }}
            >
              Core Flows (Figma)
            </button>
            <button
              onClick={() => scrollToSection('tt-pivots')}
              style={{
                background: 'none',
                border: 'none',
                color: '#CBD5E1',
                fontWeight: '600',
                fontSize: '13px',
                cursor: 'pointer',
                padding: '4px 8px',
              }}
            >
              Pivots &amp; Testing
            </button>
            <button
              onClick={() => scrollToSection('tt-impact')}
              style={{
                background: 'none',
                border: 'none',
                color: '#CBD5E1',
                fontWeight: '600',
                fontSize: '13px',
                cursor: 'pointer',
                padding: '4px 8px',
              }}
            >
              Impact
            </button>

            {/* Share / Close Controls */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginLeft: '12px' }}>
              <button
                onClick={handleShareLink}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 12px',
                  borderRadius: '100px',
                  border: '1px solid rgba(255, 90, 60, 0.3)',
                  background: linkCopied ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255, 90, 60, 0.1)',
                  color: linkCopied ? 'var(--emerald)' : 'var(--coral)',
                  fontSize: '12px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                }}
              >
                {linkCopied ? <Check size={13} /> : <Share2 size={13} />}
                <span>{linkCopied ? 'Copied!' : 'Share'}</span>
              </button>

              {onClose && (
                <button
                  onClick={onClose}
                  aria-label="Close Case Study"
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    color: '#F8FAFC',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <X size={18} />
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main style={{ maxWidth: '1140px', margin: '0 auto', padding: '40px 24px 80px' }}>
        {/* 2. Project Meta Hero Banner */}
        <section id="tt-overview" style={{ marginBottom: '60px' }}>
          <div style={{ marginBottom: '24px' }}>
            <span
              style={{
                display: 'inline-block',
                padding: '4px 14px',
                borderRadius: '100px',
                background: 'rgba(255, 90, 60, 0.1)',
                border: '1px solid rgba(255, 90, 60, 0.25)',
                color: 'var(--coral)',
                fontSize: '12px',
                fontWeight: '700',
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: '14px',
                letterSpacing: '0.04em',
              }}
            >
              // CASE STUDY 04 | AUGMENTED REALITY UX
            </span>
            <h1
              style={{
                fontSize: 'clamp(32px, 4.5vw, 54px)',
                fontFamily: "'Fraunces', serif",
                color: '#F8FAFC',
                fontWeight: '600',
                lineHeight: 1.1,
                marginBottom: '20px',
              }}
            >
              Tiny Town AR | Bridging Architecture &amp; Storytelling
            </h1>
            <p style={{ fontSize: '1.2rem', color: '#CBD5E1', maxWidth: '880px', lineHeight: 1.6 }}>
              An AR companion app turning a scale model of Toronto into an interactive city, letting visitors scan, explore, and time-travel through buildings.
            </p>
          </div>

          {/* 4-Column Structured Metadata Card */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '20px',
              background: '#1E202B',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '18px',
              padding: '28px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
            }}
          >
            <div>
              <div style={{ fontSize: '12px', color: 'var(--coral)', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // MY ROLE
              </div>
              <div style={{ fontWeight: '700', color: '#F8FAFC', fontSize: '15px' }}>UX/UI Lead Designer</div>
            </div>

            <div>
              <div style={{ fontSize: '12px', color: 'var(--coral)', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // TEAM &amp; STAKEHOLDERS
              </div>
              <div style={{ fontSize: '14px', color: '#CBD5E1' }}>
                4 Designers (Ashdeep Kaur Sehmbi, Leander Fenol, Raadiyah Ladakhi, Supissara Putthiworachart)
              </div>
            </div>

            <div>
              <div style={{ fontSize: '12px', color: 'var(--coral)', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // TIMELINE &amp; CONTEXT
              </div>
              <div style={{ fontSize: '14px', color: '#CBD5E1', fontWeight: '600' }}>April 2026 | Humber Interaction Design 2</div>
            </div>

            <div>
              <div style={{ fontSize: '12px', color: 'var(--coral)', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // TOOLS USED
              </div>
              <div style={{ fontSize: '14px', color: '#CBD5E1' }}>
                Figma, Miro, Paper Sketching, WebAR Calibration
              </div>
            </div>
          </div>

          {/* Core Problem Callout Box */}
          <div
            style={{
              marginTop: '28px',
              background: '#1C1D26',
              borderLeft: '4px solid var(--coral)',
              borderRadius: '12px',
              padding: '24px',
              border: '1px solid rgba(255, 90, 60, 0.2)',
              borderLeftWidth: '4px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--coral)', fontWeight: '700', fontSize: '14px', marginBottom: '6px' }}>
              <AlertTriangle size={18} />
              <span>CORE PROBLEM &amp; VISITOR ENGAGEMENT FRICTION</span>
            </div>
            <p style={{ color: '#E2E8F0', fontSize: '1rem', lineHeight: 1.65 }}>
              Static city scale models look impressive, but they are passive. Visitors see physical buildings, but miss the rich history, transit connections, and future urban developments layered on top, leading to shallow, short visits.
            </p>
          </div>
        </section>

        {/* 3. Discovery & Research (HMW & Personas) */}
        <section id="tt-research" style={{ marginBottom: '60px' }}>
          <div style={{ marginBottom: '28px' }}>
            <span style={{ fontSize: '12px', color: 'var(--coral)', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700' }}>
              02 / DISCOVERY &amp; RESEARCH
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: '#F8FAFC', fontWeight: '600', marginTop: '4px' }}>
              How Might We &amp; Persona Strategy
            </h2>
          </div>

          {/* How Might We Banner */}
          <div
            style={{
              background: 'linear-gradient(135deg, rgba(255, 90, 60, 0.14), rgba(91, 61, 245, 0.14))',
              border: '1px solid rgba(255, 90, 60, 0.3)',
              borderRadius: '18px',
              padding: '28px',
              marginBottom: '36px',
            }}
          >
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', color: 'var(--coral)', fontWeight: '700', textTransform: 'uppercase', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Sparkles size={16} />
              <span>HOW MIGHT WE STATEMENT</span>
            </div>
            <p style={{ fontFamily: "'Fraunces', serif", fontStyle: 'italic', fontSize: '1.25rem', lineHeight: 1.5, color: '#F8FAFC', margin: 0 }}>
              "How might we help people engage with a static city model in a way that reveals its history, context, and future, without requiring them to leave the model to look anything up?"
            </p>
          </div>

          {/* User Personas Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {personas.map((persona, idx) => (
              <div
                key={idx}
                style={{
                  background: '#1E202B',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  borderRadius: '18px',
                  padding: '26px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '18px' }}>
                    <img
                      src={persona.avatar}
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
                      fontSize: '0.98rem',
                      color: '#E2E8F0',
                      lineHeight: '1.5',
                      marginBottom: '20px',
                      paddingLeft: '14px',
                      borderLeft: '3px solid var(--coral)',
                    }}
                  >
                    "{persona.quote}"
                  </blockquote>

                  <div style={{ fontSize: '0.9rem', display: 'grid', gap: '12px' }}>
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
        </section>

        {/* 4. Core User Flows (Figma PNG Showcase & Lightbox) */}
        <section id="tt-flows" style={{ marginBottom: '60px' }}>
          <div style={{ marginBottom: '28px' }}>
            <span style={{ fontSize: '12px', color: 'var(--coral)', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700' }}>
              03 / 3 CORE USER FLOWS &amp; FIGMA SHOWCASE
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: '#F8FAFC', fontWeight: '600', marginTop: '4px' }}>
              Interactive Spatial Interfaces
            </h2>
            <p style={{ color: '#CBD5E1', fontSize: '1rem', marginTop: '6px' }}>
              High-fidelity Figma UI screens designed to resolve spatial ambiguity and guide city explorers through 3D architectural overlays. Click any screen to view up close in Lightbox mode.
            </p>
          </div>

          <div style={{ display: 'grid', gap: '36px' }}>
            {coreFlows.map((flow, fIdx) => (
              <div
                key={fIdx}
                style={{
                  background: '#1E202B',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '20px',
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
                    {flow.num}
                  </span>
                  <h3 style={{ fontSize: '1.3rem', color: '#F8FAFC', fontWeight: '600' }}>{flow.title}</h3>
                </div>

                <p style={{ color: '#CBD5E1', fontSize: '0.96rem', marginBottom: '22px', lineHeight: '1.6' }}>
                  {flow.description}
                </p>

                {/* Responsive Figma PNG Frame Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
                  {flow.flowScreens.map((screen, sIdx) => (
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
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Usability Pivots & Testing Breakdown */}
        <section id="tt-pivots" style={{ marginBottom: '60px' }}>
          <div style={{ marginBottom: '28px' }}>
            <span style={{ fontSize: '12px', color: 'var(--coral)', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700' }}>
              04 / USABILITY TESTING &amp; HEURISTIC PIVOTS
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: '#F8FAFC', fontWeight: '600', marginTop: '4px' }}>
              Iterative Usability Fixes
            </h2>
          </div>

          <div style={{ display: 'grid', gap: '20px' }}>
            {keyPivots.map((pivot, pIdx) => {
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
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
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
        </section>

        {/* 6. Impact Metrics Grid & Actionable CTAs */}
        <section id="tt-impact" style={{ marginBottom: '60px' }}>
          <div style={{ marginBottom: '28px' }}>
            <span style={{ fontSize: '12px', color: 'var(--coral)', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700' }}>
              05 / FINAL SOLUTION &amp; MEASURABLE IMPACT
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: '#F8FAFC', fontWeight: '600', marginTop: '4px' }}>
              Measurable Outcomes
            </h2>
          </div>

          {/* 3 Prominent KPI Counters */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '40px' }}>
            <div
              style={{
                background: '#1E202B',
                border: '1px solid rgba(255, 90, 60, 0.3)',
                borderRadius: '20px',
                padding: '32px',
                textAlign: 'center',
                boxShadow: '0 12px 36px rgba(0,0,0,0.3)',
              }}
            >
              <div style={{ fontSize: '3rem', fontFamily: "'Fraunces', serif", color: 'var(--coral)', fontWeight: '700', lineHeight: 1 }}>
                94%
              </div>
              <div style={{ fontSize: '1.1rem', fontWeight: '700', color: '#F8FAFC', marginTop: '8px', marginBottom: '6px' }}>
                Task Completion Rate
              </div>
              <p style={{ fontSize: '0.9rem', color: '#CBD5E1', margin: 0 }}>
                Post-audit task completion rate achieved across 8 usability testing sessions (up from 62% in initial prototype).
              </p>
            </div>

            <div
              style={{
                background: '#1E202B',
                border: '1px solid rgba(255, 90, 60, 0.3)',
                borderRadius: '20px',
                padding: '32px',
                textAlign: 'center',
                boxShadow: '0 12px 36px rgba(0,0,0,0.3)',
              }}
            >
              <div style={{ fontSize: '3rem', fontFamily: "'Fraunces', serif", color: 'var(--coral)', fontWeight: '700', lineHeight: 1 }}>
                3
              </div>
              <div style={{ fontSize: '1.1rem', fontWeight: '700', color: '#F8FAFC', marginTop: '8px', marginBottom: '6px' }}>
                Severity Pivots Resolved
              </div>
              <p style={{ fontSize: '0.9rem', color: '#CBD5E1', margin: 0 }}>
                Successfully eliminated stuck overlay views and reduced camera search bar UI footprint.
              </p>
            </div>

            <div
              style={{
                background: '#1E202B',
                border: '1px solid rgba(255, 90, 60, 0.3)',
                borderRadius: '20px',
                padding: '32px',
                textAlign: 'center',
                boxShadow: '0 12px 36px rgba(0,0,0,0.3)',
              }}
            >
              <div style={{ fontSize: '3rem', fontFamily: "'Fraunces', serif", color: 'var(--coral)', fontWeight: '700', lineHeight: 1 }}>
                100%
              </div>
              <div style={{ fontSize: '1.1rem', fontWeight: '700', color: '#F8FAFC', marginTop: '8px', marginBottom: '6px' }}>
                Spatial Alignment
              </div>
              <p style={{ fontSize: '0.9rem', color: '#CBD5E1', margin: 0 }}>
                Validated 3D holographic wireframe overlays aligning accurately with scale model markers.
              </p>
            </div>
          </div>

          {/* Actionable Bottom CTAs Bar */}
          <div
            style={{
              padding: '24px',
              borderRadius: '18px',
              background: '#1E202B',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '20px',
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
              <a
                href="https://www.figma.com/design/SmaDmxCdNKzUYdFj66WPVo/AR-project--Copy-?node-id=0-1"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ fontSize: '13px', padding: '9px 18px' }}
              >
                <LayoutGrid size={15} />
                <span>Figma Design File ↗</span>
              </a>

              <a
                href="https://miro.com/app/board/uXjVGoixhYE="
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ fontSize: '13px', padding: '9px 18px' }}
              >
                <FileText size={15} />
                <span>Miro Sketches Board ↗</span>
              </a>
            </div>

            <a
              href="https://www.figma.com/proto/SmaDmxCdNKzUYdFj66WPVo/Sehmbi_AshdeepKaur_ARProject_Tiny-Town?node-id=2-2"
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
          </div>
        </section>
      </main>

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
    </article>
  );
}
