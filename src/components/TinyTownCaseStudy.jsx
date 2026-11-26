import React, { useState, useEffect } from 'react';
import {
  ArrowLeft, Check, Share2, Target, AlertTriangle, Layers, Users,
  TrendingUp, Sparkles, RefreshCw, Eye, Award, ExternalLink, ChevronRight,
  ShieldCheck, LayoutGrid, FileText, X, ZoomIn
} from 'lucide-react';

export default function TinyTownCaseStudy({ onClose }) {
  const [activeSection, setActiveSection] = useState('overview');
  const [lightboxImage, setLightboxImage] = useState(null);
  const [linkCopied, setLinkCopied] = useState(false);

  const navPills = [
    { id: 'overview', num: '01', label: 'Overview' },
    { id: 'research', num: '02', label: 'Research & JTBD' },
    { id: 'strategy', num: '03', label: 'Strategy' },
    { id: 'before-after', num: '04', label: 'Before & After' },
    { id: 'impact', num: '05', label: 'Impact' },
  ];

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -55% 0px',
      threshold: 0,
    };

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    navPills.forEach((pill) => {
      const el = document.getElementById(pill.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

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
      needs: "Fast visual insight into neighborhoods without burning her whole day walking.",
      painPoints: "Overwhelmed by Toronto scale and busy transit districts."
    },
    {
      tag: "SECONDARY / STUDENT",
      name: "Leo Chan",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      quote: "I want to know the story behind the buildings I see every day.",
      needs: "Interactive facts about historic buildings plus study spots.",
      painPoints: "Boring static history texts and hard-to-find study spots."
    }
  ];

  const coreFlows = [
    {
      num: "01",
      title: "Point, scan & discover",
      description: "Marker calibration → Live scanning state → Building detail pop-up (Gooderham & CN Tower)",
      flowScreens: [
        { image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80", caption: "01 — Live Camera Calibration State" },
        { image: "https://images.unsplash.com/photo-1517090504586-fde19ea6066f?auto=format&fit=crop&w=800&q=80", caption: "02 — Holographic 3D Wireframe Overlay View" },
        { image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80", caption: "03 — Building History Info Card" }
      ]
    },
    {
      num: "02",
      title: "Present vs. future view",
      description: "Present construction view → Completed 3D rendered skyrise view",
      flowScreens: [
        { image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80", caption: "01 — Present Day Construction View" },
        { image: "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&w=800&q=80", caption: "02 — 3D Rendered Future Skyrise Overlay" }
      ]
    }
  ];

  return (
    <article
      className="tinytown-case-study-single-column"
      style={{
        background: '#14151C',
        color: '#F8FAFC',
        fontFamily: "'Space Grotesk', sans-serif",
        minHeight: '100vh',
        width: '100%',
        lineHeight: 1.7,
        position: 'relative',
      }}
    >
      {/* Permanent Persistent Top Sticky Navigation Bar (sticky top-0 z-50 w-full) */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          left: 0,
          width: '100%',
          zIndex: 50,
          background: 'rgba(20, 21, 28, 0.9)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.3)',
          padding: '14px 24px',
        }}
      >
        <div
          style={{
            maxWidth: '1152px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            flexWrap: 'wrap',
          }}
        >
          {/* Left Side: Minimalist "← Back to Projects" return link */}
          <button
            onClick={onClose}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'none',
              border: 'none',
              color: 'var(--coral)',
              fontWeight: '700',
              fontSize: '14px',
              cursor: 'pointer',
              padding: 0,
            }}
          >
            <ArrowLeft size={16} />
            <span>← Back to Projects</span>
          </button>

          {/* Right Side / Center: Horizontal Quick-Jump Anchor Pills */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflowX: 'auto', flexWrap: 'nowrap' }}>
            {navPills.map((pill) => {
              const isActive = activeSection === pill.id;
              return (
                <button
                  key={pill.id}
                  onClick={() => scrollToSection(pill.id)}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '100px',
                    border: isActive ? '1px solid var(--coral)' : '1px solid transparent',
                    background: isActive ? 'rgba(255, 90, 60, 0.15)' : 'transparent',
                    color: isActive ? 'var(--coral)' : '#CBD5E1',
                    fontSize: '13px',
                    fontWeight: isActive ? '700' : '600',
                    whiteSpace: 'nowrap',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <span style={{ opacity: 0.7, marginRight: '4px', fontFamily: "'JetBrains Mono', monospace", fontSize: '11px' }}>
                    {pill.num}.
                  </span>
                  <span>{pill.label}</span>
                </button>
              );
            })}

            <button
              onClick={handleShareLink}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 14px',
                borderRadius: '100px',
                background: 'var(--coral)',
                color: '#FFFFFF',
                fontSize: '12px',
                fontWeight: '600',
                border: 'none',
                cursor: 'pointer',
                marginLeft: '8px',
              }}
            >
              {linkCopied ? <Check size={13} /> : <Share2 size={13} />}
              <span>{linkCopied ? 'Copied' : 'Share'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Canvas (Single-Column & Centered max-w-4xl / 896px mx-auto pt-10 pb-24) */}
      <main style={{ maxWidth: '896px', margin: '0 auto', padding: '40px 24px 96px' }}>
        {/* SECTION 1: OVERVIEW */}
        <section id="overview" style={{ marginBottom: '80px', scrollMarginTop: '100px' }}>
          <div style={{ marginBottom: '28px' }}>
            <span
              style={{
                display: 'inline-block',
                padding: '4px 14px',
                borderRadius: '100px',
                background: 'rgba(255, 90, 60, 0.1)',
                border: '1px solid rgba(255, 90, 60, 0.25)',
                color: 'var(--coral)',
                fontSize: '12px',
                fontWeight: '800',
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: '16px',
                letterSpacing: '0.04em',
              }}
            >
              01. OVERVIEW &amp; PROJECT META
            </span>

            <h1
              style={{
                fontSize: 'clamp(32px, 4.5vw, 52px)',
                fontFamily: "'Fraunces', serif",
                color: '#F8FAFC',
                fontWeight: '600',
                lineHeight: 1.15,
                marginBottom: '20px',
              }}
            >
              Tiny Town AR | Bridging Architecture &amp; Storytelling
            </h1>

            <p style={{ fontSize: '1.25rem', color: '#CBD5E1', lineHeight: 1.65, fontWeight: '400' }}>
              An AR companion app turning a scale model of Toronto into an interactive city, letting visitors scan, explore, and time-travel through buildings.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '20px',
              background: '#1E202B',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '18px',
              padding: '28px',
              width: '100%',
            }}
          >
            <div>
              <div style={{ fontSize: '11px', color: 'var(--coral)', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // MY ROLE
              </div>
              <div style={{ fontWeight: '700', color: '#F8FAFC', fontSize: '15px' }}>UX/UI Lead Designer</div>
            </div>

            <div>
              <div style={{ fontSize: '11px', color: 'var(--coral)', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // TEAM &amp; STAKEHOLDERS
              </div>
              <div style={{ fontSize: '14px', color: '#CBD5E1' }}>
                4 Designers (Ashdeep Kaur Sehmbi, Leander Fenol, Raadiyah Ladakhi, Supissara Putthiworachart)
              </div>
            </div>

            <div>
              <div style={{ fontSize: '11px', color: 'var(--coral)', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // TIMELINE
              </div>
              <div style={{ fontSize: '14px', color: '#CBD5E1', fontWeight: '600' }}>April 2026 | Humber BDES-2503</div>
            </div>

            <div>
              <div style={{ fontSize: '11px', color: 'var(--coral)', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // TOOLS USED
              </div>
              <div style={{ fontSize: '14px', color: '#CBD5E1' }}>
                Figma, Miro, Paper Sketching, WebAR Calibration
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: RESEARCH & JTBD */}
        <section id="research" style={{ marginBottom: '80px', scrollMarginTop: '100px' }}>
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
                fontWeight: '800',
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: '14px',
              }}
            >
              02. DISCOVERY &amp; RESEARCH
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: '#F8FAFC', fontWeight: '600' }}>
              How Might We &amp; Personas
            </h2>
          </div>

          <div
            style={{
              background: 'linear-gradient(135deg, rgba(255, 90, 60, 0.14), rgba(91, 61, 245, 0.14))',
              border: '1px solid rgba(255, 90, 60, 0.3)',
              borderRadius: '18px',
              padding: '28px',
              marginBottom: '32px',
              width: '100%',
            }}
          >
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: 'var(--coral)', fontWeight: '800', textTransform: 'uppercase', marginBottom: '8px' }}>
              HOW MIGHT WE STATEMENT
            </div>
            <p style={{ fontFamily: "'Fraunces', serif", fontStyle: 'italic', fontSize: '1.2rem', lineHeight: 1.5, color: '#F8FAFC', margin: 0 }}>
              "How might we help people engage with a static city model in a way that reveals its history, context, and future, without requiring them to leave the model to look anything up?"
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
            {personas.map((persona, idx) => (
              <div key={idx} style={{ background: '#1E202B', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '16px', padding: '24px' }}>
                <div style={{ fontSize: '11px', color: 'var(--coral)', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700' }}>{persona.tag}</div>
                <h4 style={{ fontSize: '1.1rem', color: '#F8FAFC', marginTop: '2px' }}>{persona.name}</h4>
                <blockquote style={{ fontSize: '0.9rem', fontStyle: 'italic', color: '#CBD5E1', margin: '8px 0 12px', borderLeft: '2px solid var(--coral)', paddingLeft: '10px' }}>
                  "{persona.quote}"
                </blockquote>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 3: STRATEGY */}
        <section id="strategy" style={{ marginBottom: '80px', scrollMarginTop: '100px' }}>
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
                fontWeight: '800',
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: '14px',
              }}
            >
              03. SPATIAL STRATEGY &amp; 3 CORE AR FLOWS
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: '#F8FAFC', fontWeight: '600' }}>
              Spatial Interface Wireframes
            </h2>
          </div>

          <div style={{ display: 'grid', gap: '28px', width: '100%' }}>
            {coreFlows.map((flow, fIdx) => (
              <div key={fIdx} style={{ background: '#1E202B', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '18px', padding: '24px' }}>
                <h3 style={{ fontSize: '1.2rem', color: '#F8FAFC', fontWeight: '600', marginBottom: '8px' }}>
                  Flow {flow.num}: {flow.title}
                </h3>
                <p style={{ fontSize: '0.92rem', color: '#CBD5E1', marginBottom: '16px' }}>{flow.description}</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                  {flow.flowScreens.map((scr, sIdx) => (
                    <div key={sIdx} onClick={() => setLightboxImage(scr.image)} style={{ cursor: 'pointer', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
                      <img src={scr.image} alt={scr.caption} style={{ width: '100%', height: '140px', objectFit: 'cover' }} />
                      <div style={{ padding: '8px 10px', fontSize: '11px', color: '#94A3B8', background: '#14151C' }}>{scr.caption}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4: BEFORE & AFTER */}
        <section id="before-after" style={{ marginBottom: '80px', scrollMarginTop: '100px' }}>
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
                fontWeight: '800',
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: '14px',
              }}
            >
              04. USABILITY TESTING &amp; PIVOTS
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: '#F8FAFC', fontWeight: '600' }}>
              Usability Severity Fixes
            </h2>
          </div>

          <div style={{ background: '#1E202B', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '18px', padding: '24px', width: '100%' }}>
            <strong style={{ color: '#ef4444', display: 'block', fontSize: '0.95rem', marginBottom: '4px' }}>Severity 5 Fix: Exit Overlay Trigger</strong>
            <p style={{ fontSize: '0.92rem', color: '#CBD5E1', margin: 0 }}>
              Added high-contrast exit buttons on all building cards to prevent users getting trapped inside active AR viewports. Reduced search bar footprint by 40%.
            </p>
          </div>
        </section>

        {/* SECTION 5: IMPACT */}
        <section id="impact" style={{ marginBottom: '40px', scrollMarginTop: '100px' }}>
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
                fontWeight: '800',
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: '14px',
              }}
            >
              05. MEASURABLE IMPACT &amp; ROADMAP
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: '#F8FAFC', fontWeight: '600' }}>
              Measurable Project Impact
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', width: '100%', marginBottom: '32px' }}>
            <div style={{ background: '#1E202B', border: '2px solid var(--coral)', borderRadius: '18px', padding: '28px', textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', fontFamily: "'Fraunces', serif", color: 'var(--coral)', fontWeight: '700', lineHeight: 1 }}>94%</div>
              <div style={{ fontSize: '1rem', fontWeight: '700', color: '#F8FAFC', marginTop: '8px' }}>Task Completion Rate</div>
            </div>
            <div style={{ background: '#1E202B', border: '2px solid var(--coral)', borderRadius: '18px', padding: '28px', textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', fontFamily: "'Fraunces', serif", color: 'var(--coral)', fontWeight: '700', lineHeight: 1 }}>3</div>
              <div style={{ fontSize: '1rem', fontWeight: '700', color: '#F8FAFC', marginTop: '8px' }}>Severity Pivots Fixed</div>
            </div>
          </div>

          <div style={{ background: '#1C1D26', borderLeft: '4px solid var(--coral)', borderRadius: '14px', padding: '24px', width: '100%' }}>
            <p style={{ fontSize: '0.95rem', color: '#CBD5E1', margin: 0 }}>
              Designing for an AR viewport means designing for unpredictable light and camera angles. Next step: field testing at museum installations.
            </p>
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
