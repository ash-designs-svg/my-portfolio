import React, { useState, useEffect } from 'react';
import {
  ArrowLeft, Check, Share2, Target, AlertTriangle, Layers, Users,
  TrendingUp, Sparkles, RefreshCw, Eye, Award, ExternalLink, ChevronRight,
  ShieldCheck, LayoutGrid, FileText, X
} from 'lucide-react';

export default function SharraeLyonCaseStudy({ onClose }) {
  const [activeSection, setActiveSection] = useState('overview');
  const [linkCopied, setLinkCopied] = useState(false);

  const navPills = [
    { id: 'overview', num: '01', label: 'Overview' },
    { id: 'research', num: '02', label: 'Research & JTBD' },
    { id: 'strategy', num: '03', label: 'Strategy' },
    { id: 'before-after', num: '04', label: 'Before & After' },
    { id: 'impact', num: '05', label: 'Impact' },
  ];

  // IntersectionObserver JS to highlight current section pill dynamically as user scrolls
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
    const shareUrl = `${window.location.origin}${window.location.pathname}?project=sharrae-lyon`;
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

  const funnelSteps = [
    { num: '01', stage: 'Hero Value Hook', desc: 'Direct outcome headline, bulleted benefits & immediate CTA' },
    { num: '02', stage: 'Problem / Empathy', desc: 'Framing client pain points & validating wellness challenges' },
    { num: '03', stage: 'The Methodology', desc: 'Clear 3-pillar coaching service breakdown' },
    { num: '04', stage: 'Social Proof', desc: 'Scannable testimonial cards & transformation outcome badges' },
    { num: '05', stage: 'Frictionless Lead Capture', desc: 'Streamlined 3-field consultation intake form' },
  ];

  return (
    <article
      className="sharrae-case-study-single-column"
      style={{
        background: '#FAF8F5',
        color: '#1E293B',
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
          background: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid #E2E8F0',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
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
              color: '#C2410C',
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
                    border: isActive ? '1px solid #C2410C' : '1px solid transparent',
                    background: isActive ? 'rgba(194, 65, 12, 0.12)' : 'transparent',
                    color: isActive ? '#C2410C' : '#475569',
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

            {/* Share Link CTA */}
            <button
              onClick={handleShareLink}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 14px',
                borderRadius: '100px',
                background: '#C2410C',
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
                background: 'rgba(194, 65, 12, 0.08)',
                border: '1px solid rgba(194, 65, 12, 0.25)',
                color: '#C2410C',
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
                color: '#0F172A',
                fontWeight: '600',
                lineHeight: 1.15,
                marginBottom: '20px',
              }}
            >
              Sharrae Lyon — Creative Wellness Landing Page &amp; Funnel Redesign
            </h1>

            <p style={{ fontSize: '1.25rem', color: '#334155', lineHeight: 1.65, fontWeight: '400' }}>
              A conversion-focused landing page and lead generation funnel redesign for creative wellness entrepreneur Sharrae Lyon, transforming a low-converting digital touchpoint into a structured, high-trust acquisition channel.
            </p>
          </div>

          {/* 4-Column Structured Metadata Card */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '20px',
              background: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: '18px',
              padding: '28px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.03)',
              width: '100%',
            }}
          >
            <div>
              <div style={{ fontSize: '11px', color: '#C2410C', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // MY ROLE
              </div>
              <div style={{ fontWeight: '700', color: '#0F172A', fontSize: '15px' }}>Lead UX &amp; UI Designer</div>
            </div>

            <div>
              <div style={{ fontSize: '11px', color: '#C2410C', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // TEAM &amp; STAKEHOLDERS
              </div>
              <div style={{ fontSize: '14px', color: '#334155' }}>
                Client Founder (Sharrae Lyon), Supervisor (Nik-Keisha), NMCD Venture Team
              </div>
            </div>

            <div>
              <div style={{ fontSize: '11px', color: '#C2410C', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // TIMELINE
              </div>
              <div style={{ fontSize: '14px', color: '#334155', fontWeight: '600' }}>3 Weeks (May – June 2026)</div>
            </div>

            <div>
              <div style={{ fontSize: '11px', color: '#C2410C', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // TOOLS USED
              </div>
              <div style={{ fontSize: '14px', color: '#334155' }}>
                Figma, Whimsical, GoHighLevel, WCAG Tools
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
                background: 'rgba(194, 65, 12, 0.08)',
                border: '1px solid rgba(194, 65, 12, 0.25)',
                color: '#C2410C',
                fontSize: '12px',
                fontWeight: '800',
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: '14px',
              }}
            >
              02. DISCOVERY &amp; RESEARCH
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: '#0F172A', fontWeight: '600' }}>
              Key Friction Points &amp; User Intent
            </h2>
          </div>

          <p style={{ fontSize: '1.05rem', color: '#334155', lineHeight: 1.7, marginBottom: '24px' }}>
            High bounce rates and low lead capture were driven by abstract above-the-fold headlines, buried client proof, competing CTA links, and non-mobile-optimized form controls.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '32px' }}>
            <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
              <strong style={{ color: '#991B1B', display: 'block', fontSize: '0.95rem', marginBottom: '6px' }}>
                1. Above-the-Fold Ambiguity
              </strong>
              <p style={{ fontSize: '0.92rem', color: '#475569', margin: 0 }}>
                Abstract messaging caused prospective clients to bounce within the first 5 seconds.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
              <strong style={{ color: '#991B1B', display: 'block', fontSize: '0.95rem', marginBottom: '6px' }}>
                2. Competing CTA Hierarchy
              </strong>
              <p style={{ fontSize: '0.92rem', color: '#475569', margin: 0 }}>
                Fragmented secondary links distracted visitors from booking consultation calls.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
              <strong style={{ color: '#991B1B', display: 'block', fontSize: '0.95rem', marginBottom: '6px' }}>
                3. Buried Social Proof
              </strong>
              <p style={{ fontSize: '0.92rem', color: '#475569', margin: 0 }}>
                Client testimonials and outcome metrics were placed at the very bottom beneath dense text blocks.
              </p>
            </div>
          </div>

          {/* Job-To-Be-Done Blockquote Container */}
          <div
            style={{
              background: 'linear-gradient(135deg, #C2410C, #EA580C)',
              color: '#FFFFFF',
              borderRadius: '18px',
              padding: '32px',
              boxShadow: '0 12px 36px rgba(194, 65, 12, 0.2)',
              width: '100%',
            }}
          >
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', marginBottom: '12px', opacity: 0.9 }}>
              💡 TARGET USER PROFILE // JOB-TO-BE-DONE (JTBD)
            </div>
            <blockquote style={{ fontSize: '1.2rem', fontFamily: "'Fraunces', serif", fontStyle: 'italic', lineHeight: 1.5, margin: 0 }}>
              "When looking for personalized wellness and creative coaching services, I want to quickly understand the practitioner’s approach, evaluate credibility through past client results, and easily book an introductory session without getting overwhelmed by excessive text or confusing options."
            </blockquote>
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
                background: 'rgba(194, 65, 12, 0.08)',
                border: '1px solid rgba(194, 65, 12, 0.25)',
                color: '#C2410C',
                fontSize: '12px',
                fontWeight: '800',
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: '14px',
              }}
            >
              03. CONVERSION STRATEGY &amp; ARCHITECTURE
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: '#0F172A', fontWeight: '600' }}>
              5-Stage Conversion Framework
            </h2>
          </div>

          {/* Embedded 5-Stage Conversion Flow Visualizer */}
          <div
            style={{
              background: '#FFFFFF',
              border: '2px solid #C2410C',
              borderRadius: '20px',
              padding: '32px',
              marginBottom: '32px',
              boxShadow: '0 10px 30px rgba(194, 65, 12, 0.08)',
              width: '100%',
            }}
          >
            <div style={{ fontSize: '12px', color: '#C2410C', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '16px' }}>
              // 5-STAGE CONVERSION ARCHITECTURE FLOW
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px' }}>
              {funnelSteps.map((step, sIdx) => (
                <div
                  key={sIdx}
                  style={{
                    background: '#FFF7ED',
                    border: '1px solid rgba(194, 65, 12, 0.25)',
                    borderRadius: '14px',
                    padding: '16px',
                  }}
                >
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#C2410C', fontWeight: '800', display: 'block', marginBottom: '4px' }}>
                    STAGE {step.num}
                  </span>
                  <h4 style={{ fontSize: '0.98rem', color: '#0F172A', fontWeight: '700', marginBottom: '4px' }}>{step.stage}</h4>
                  <p style={{ fontSize: '0.82rem', color: '#475569', margin: 0, lineHeight: 1.4 }}>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Platform Constraints Container */}
          <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '18px', padding: '28px', width: '100%' }}>
            <div style={{ fontSize: '12px', color: '#C2410C', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '12px' }}>
              // PLATFORM CONSTRAINTS &amp; PRAGMATIC PIVOTS
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
              <div>
                <strong style={{ color: '#991B1B', display: 'block', fontSize: '0.95rem', marginBottom: '4px' }}>Technical Constraint:</strong>
                <span style={{ fontSize: '0.92rem', color: '#475569' }}>
                  Client relies on GoHighLevel with fixed containers and limited custom script flexibility.
                </span>
              </div>
              <div>
                <strong style={{ color: '#C2410C', display: 'block', fontSize: '0.95rem', marginBottom: '4px' }}>Pragmatic CRO Pivot:</strong>
                <span style={{ fontSize: '0.92rem', color: '#475569' }}>
                  Avoided fragile custom code; developed a modular design kit fully compatible with native platform blocks.
                </span>
              </div>
            </div>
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
                background: 'rgba(194, 65, 12, 0.08)',
                border: '1px solid rgba(194, 65, 12, 0.25)',
                color: '#C2410C',
                fontSize: '12px',
                fontWeight: '800',
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: '14px',
              }}
            >
              04. TESTING &amp; BEFORE-VS-AFTER BREAKDOWN
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: '#0F172A', fontWeight: '600' }}>
              Interface Optimization Cards
            </h2>
          </div>

          <div style={{ display: 'grid', gap: '24px', width: '100%' }}>
            {/* Hero Card */}
            <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '18px', padding: '28px' }}>
              <h3 style={{ fontSize: '1.2rem', color: '#0F172A', fontWeight: '700', marginBottom: '16px' }}>
                1. Above-the-Fold Hero Section
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
                <div style={{ background: '#FFF0F4', border: '1px solid #FCA5A5', borderRadius: '12px', padding: '18px' }}>
                  <span style={{ color: '#991B1B', fontWeight: '700', fontSize: '12px' }}>BEFORE REDESIGN</span>
                  <p style={{ fontSize: '0.9rem', color: '#475569', marginTop: '6px', margin: 0 }}>
                    Generic headline copy, no clear CTA button, off-center visual pushing content below the fold.
                  </p>
                </div>
                <div style={{ background: '#F0FDF4', border: '1px solid #86EFAC', borderRadius: '12px', padding: '18px' }}>
                  <span style={{ color: '#166534', fontWeight: '700', fontSize: '12px' }}>AFTER REDESIGN</span>
                  <p style={{ fontSize: '0.9rem', color: '#166534', marginTop: '6px', margin: 0 }}>
                    Direct outcome-driven headline, bulleted key benefits, prominent terracotta CTA button (<code>#C2410C</code>).
                  </p>
                </div>
              </div>
            </div>

            {/* Social Proof Card */}
            <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '18px', padding: '28px' }}>
              <h3 style={{ fontSize: '1.2rem', color: '#0F172A', fontWeight: '700', marginBottom: '16px' }}>
                2. Social Proof &amp; Credibility Hierarchy
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
                <div style={{ background: '#FFF0F4', border: '1px solid #FCA5A5', borderRadius: '12px', padding: '18px' }}>
                  <span style={{ color: '#991B1B', fontWeight: '700', fontSize: '12px' }}>BEFORE REDESIGN</span>
                  <p style={{ fontSize: '0.9rem', color: '#475569', marginTop: '6px', margin: 0 }}>
                    Text-only quotes placed after lengthy body copy, low scannability and high drop-off rate.
                  </p>
                </div>
                <div style={{ background: '#F0FDF4', border: '1px solid #86EFAC', borderRadius: '12px', padding: '18px' }}>
                  <span style={{ color: '#166534', fontWeight: '700', fontSize: '12px' }}>AFTER REDESIGN</span>
                  <p style={{ fontSize: '0.9rem', color: '#166534', marginTop: '6px', margin: 0 }}>
                    High-visibility 3-card testimonial layout placed directly beneath core offering with client outcome badges.
                  </p>
                </div>
              </div>
            </div>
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
                background: 'rgba(194, 65, 12, 0.08)',
                border: '1px solid rgba(194, 65, 12, 0.25)',
                color: '#C2410C',
                fontSize: '12px',
                fontWeight: '800',
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: '14px',
              }}
            >
              05. MEASURABLE IMPACT &amp; ROADMAP
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: '#0F172A', fontWeight: '600' }}>
              Project Outcomes &amp; Key KPIs
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '32px', width: '100%' }}>
            <div
              style={{
                background: '#FFFFFF',
                border: '2px solid #C2410C',
                borderRadius: '18px',
                padding: '28px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '3rem', fontFamily: "'Fraunces', serif", color: '#C2410C', fontWeight: '700', lineHeight: 1 }}>
                57%
              </div>
              <div style={{ fontSize: '1rem', fontWeight: '700', color: '#0F172A', marginTop: '8px', marginBottom: '4px' }}>
                Form Friction Reduction
              </div>
              <p style={{ fontSize: '0.88rem', color: '#475569', margin: 0 }}>
                Cut consultation form steps from 7 to 3 essential fields.
              </p>
            </div>

            <div
              style={{
                background: '#FFFFFF',
                border: '2px solid #C2410C',
                borderRadius: '18px',
                padding: '28px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '3rem', fontFamily: "'Fraunces', serif", color: '#C2410C', fontWeight: '700', lineHeight: 1 }}>
                100%
              </div>
              <div style={{ fontSize: '1rem', fontWeight: '700', color: '#0F172A', marginTop: '8px', marginBottom: '4px' }}>
                Mobile Touch Parity
              </div>
              <p style={{ fontSize: '0.88rem', color: '#475569', margin: 0 }}>
                Standardized 48px touch targets and optimized viewport hierarchy.
              </p>
            </div>

            <div
              style={{
                background: '#FFFFFF',
                border: '2px solid #C2410C',
                borderRadius: '18px',
                padding: '28px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '3rem', fontFamily: "'Fraunces', serif", color: '#C2410C', fontWeight: '700', lineHeight: 1 }}>
                Modular
              </div>
              <div style={{ fontSize: '1rem', fontWeight: '700', color: '#0F172A', marginTop: '8px', marginBottom: '4px' }}>
                GoHighLevel Handoff
              </div>
              <p style={{ fontSize: '0.88rem', color: '#475569', margin: 0 }}>
                Maintainable component system for self-sustained client updates.
              </p>
            </div>
          </div>

          <div
            style={{
              background: '#FFF7ED',
              borderLeft: '4px solid #C2410C',
              borderRadius: '14px',
              padding: '24px',
              width: '100%',
            }}
          >
            <h4 style={{ fontSize: '1.1rem', color: '#C2410C', fontWeight: '700', marginBottom: '6px' }}>
              Key Strategic Takeaway
            </h4>
            <p style={{ fontSize: '0.95rem', color: '#334155', lineHeight: 1.65, marginBottom: '14px' }}>
              Clear message hierarchy and immediate social proof consistently outperform decorative complexity in lead conversion. Streamlining decision paths unlocks immediate conversion ROI.
            </p>
            <div style={{ fontSize: '0.9rem', color: '#C2410C', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700' }}>
              🚀 Next Phase: Google Analytics heatmap tracking &amp; seasonal A/B headline testing.
            </div>
          </div>
        </section>
      </main>
    </article>
  );
}
