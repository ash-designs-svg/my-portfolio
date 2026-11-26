import React, { useState, useEffect } from 'react';
import {
  ArrowLeft, Check, Share2, Target, AlertTriangle, Layers, Users,
  TrendingUp, Sparkles, RefreshCw, Eye, Award, ExternalLink, ChevronRight,
  ShieldCheck, LayoutGrid, FileText, X
} from 'lucide-react';

export default function DynastyShopCaseStudy({ onClose }) {
  const [activeSection, setActiveSection] = useState('overview');
  const [activeFilter, setActiveFilter] = useState('All');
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
    const shareUrl = `${window.location.origin}${window.location.pathname}?project=the-dynasty-shop`;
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

  return (
    <article
      className="dynasty-case-study-single-column"
      style={{
        background: '#FFF5F7',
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
          background: 'rgba(255, 245, 247, 0.9)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(251, 207, 232, 0.8)',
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
              color: '#831843',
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
                    border: isActive ? '1px solid #831843' : '1px solid transparent',
                    background: isActive ? 'rgba(131, 24, 67, 0.12)' : 'transparent',
                    color: isActive ? '#831843' : '#475569',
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
                background: '#831843',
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
                background: 'rgba(131, 24, 67, 0.08)',
                border: '1px solid rgba(131, 24, 67, 0.2)',
                color: '#831843',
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
              The Dynasty Shop — Usability &amp; WCAG 2.1 Accessibility Overhaul
            </h1>

            <p style={{ fontSize: '1.25rem', color: '#334155', lineHeight: 1.65, fontWeight: '400' }}>
              An end-to-end usability and WCAG 2.1 accessibility overhaul of The Dynasty Shop web platform to eliminate conversion friction, resolve navigation loops, and streamline service booking flows without requiring a costly total platform migration.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '20px',
              background: '#FFFFFF',
              border: '1px solid #FBCFE8',
              borderRadius: '18px',
              padding: '28px',
              boxShadow: '0 10px 30px rgba(131, 24, 67, 0.06)',
              width: '100%',
            }}
          >
            <div>
              <div style={{ fontSize: '11px', color: '#831843', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // MY ROLE
              </div>
              <div style={{ fontWeight: '700', color: '#0F172A', fontSize: '15px' }}>Lead UX Designer &amp; Usability Evaluator</div>
            </div>

            <div>
              <div style={{ fontSize: '11px', color: '#831843', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // TEAM &amp; STAKEHOLDERS
              </div>
              <div style={{ fontSize: '14px', color: '#334155' }}>
                Business Founder (Monique), Supervisor (Nik-Keisha), NMCD Venture Team
              </div>
            </div>

            <div>
              <div style={{ fontSize: '11px', color: '#831843', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // TIMELINE
              </div>
              <div style={{ fontSize: '14px', color: '#334155', fontWeight: '600' }}>4 Weeks (July – August 2026)</div>
            </div>

            <div>
              <div style={{ fontSize: '11px', color: '#831843', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // TOOLS USED
              </div>
              <div style={{ fontSize: '14px', color: '#334155' }}>
                Figma, NN/g Framework, WebAIM, HTML5/CSS3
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
                background: 'rgba(131, 24, 67, 0.08)',
                border: '1px solid rgba(131, 24, 67, 0.2)',
                color: '#831843',
                fontSize: '12px',
                fontWeight: '800',
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: '14px',
              }}
            >
              02. DISCOVERY &amp; RESEARCH
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: '#0F172A', fontWeight: '600' }}>
              Heuristic Audit &amp; User Intent
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '32px' }}>
            <div style={{ background: '#FFFFFF', border: '1px solid #FBCFE8', borderRadius: '16px', padding: '24px' }}>
              <strong style={{ color: '#991B1B', display: 'block', fontSize: '0.95rem', marginBottom: '6px' }}>
                1. Low Contrast &amp; Inaccessibility
              </strong>
              <p style={{ fontSize: '0.92rem', color: '#334155', margin: 0 }}>
                Light pink text over white backgrounds (1.4:1 ratio) caused visitors to miss key CTA buttons.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', border: '1px solid #FBCFE8', borderRadius: '16px', padding: '24px' }}>
              <strong style={{ color: '#991B1B', display: 'block', fontSize: '0.95rem', marginBottom: '6px' }}>
                2. Disorienting Navigation Loops
              </strong>
              <p style={{ fontSize: '0.92rem', color: '#334155', margin: 0 }}>
                The product grid contained an unlinked "HOME PAGE" tile that routed users backward.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', border: '1px solid #FBCFE8', borderRadius: '16px', padding: '24px' }}>
              <strong style={{ color: '#991B1B', display: 'block', fontSize: '0.95rem', marginBottom: '6px' }}>
                3. Fragmented Booking Architecture
              </strong>
              <p style={{ fontSize: '0.92rem', color: '#334155', margin: 0 }}>
                Split sections with competing CTAs pointing to the exact same scheduler created decision friction.
              </p>
            </div>
          </div>

          {/* JTBD Box */}
          <div
            style={{
              background: 'linear-gradient(135deg, #831843, #9D174D)',
              color: '#FFFFFF',
              borderRadius: '18px',
              padding: '32px',
              boxShadow: '0 12px 36px rgba(131, 24, 67, 0.18)',
              width: '100%',
            }}
          >
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', marginBottom: '12px', opacity: 0.9 }}>
              💡 TARGET USER PROFILE // JOB-TO-BE-DONE (JTBD)
            </div>
            <blockquote style={{ fontSize: '1.2rem', fontFamily: "'Fraunces', serif", fontStyle: 'italic', lineHeight: 1.5, margin: 0 }}>
              "When seeking natural feminine wellness remedies or booking holistic care treatments, I want to quickly evaluate product benefits, verify safety information, and reserve appointments with confidence, so that I can maintain my wellness routine without navigating confusing steps or deciphering hard-to-read text."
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
                background: 'rgba(131, 24, 67, 0.08)',
                border: '1px solid rgba(131, 24, 67, 0.2)',
                color: '#831843',
                fontSize: '12px',
                fontWeight: '800',
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: '14px',
              }}
            >
              03. TAXONOMY &amp; CONSTRAINTS
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: '#0F172A', fontWeight: '600' }}>
              E-Commerce Taxonomy Reorganization
            </h2>
          </div>

          <div style={{ background: '#FFFFFF', border: '2px solid #831843', borderRadius: '18px', padding: '28px', width: '100%' }}>
            <div style={{ fontSize: '12px', color: '#831843', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '12px' }}>
              // CONSTRAINTS &amp; PRAGMATIC PIVOTS
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
              <div>
                <strong style={{ color: '#991B1B', display: 'block', marginBottom: '4px' }}>Technical Constraint:</strong>
                <span style={{ fontSize: '0.92rem', color: '#334155' }}>
                  Client relies on a standard website builder template without dedicated backend engineering support.
                </span>
              </div>
              <div>
                <strong style={{ color: '#831843', display: 'block', marginBottom: '4px' }}>Pragmatic UX Pivot:</strong>
                <span style={{ fontSize: '0.92rem', color: '#334155' }}>
                  Avoided complex dynamic widgets; used CSS-level visual hierarchy, tag pills, and centralized scheduling CTAs maintainable natively.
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
                background: 'rgba(131, 24, 67, 0.08)',
                border: '1px solid rgba(131, 24, 67, 0.2)',
                color: '#831843',
                fontSize: '12px',
                fontWeight: '800',
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: '14px',
              }}
            >
              04. BEFORE VS. AFTER BREAKDOWN
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: '#0F172A', fontWeight: '600' }}>
              Interface Comparison Breakdown
            </h2>
          </div>

          <div style={{ display: 'grid', gap: '24px', width: '100%' }}>
            <div style={{ background: '#FFFFFF', border: '1px solid #FBCFE8', borderRadius: '18px', padding: '28px' }}>
              <h3 style={{ fontSize: '1.2rem', color: '#0F172A', fontWeight: '700', marginBottom: '16px' }}>
                1. Homepage Hero &amp; Product Grid
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
                <div style={{ background: '#FFF0F4', border: '1px solid #FCA5A5', borderRadius: '12px', padding: '18px' }}>
                  <span style={{ color: '#991B1B', fontWeight: '700', fontSize: '12px' }}>BEFORE REFACTORING</span>
                  <p style={{ fontSize: '0.9rem', color: '#475569', marginTop: '6px', margin: 0 }}>
                    Low-contrast white text overlaid on photos (1.4:1 ratio); unlabelled video tiles in product grids.
                  </p>
                </div>
                <div style={{ background: '#F0FDF4', border: '1px solid #86EFAC', borderRadius: '12px', padding: '18px' }}>
                  <span style={{ color: '#166534', fontWeight: '700', fontSize: '12px' }}>AFTER REFACTORING</span>
                  <p style={{ fontSize: '0.9rem', color: '#166534', marginTop: '6px', margin: 0 }}>
                    Added 20% tonal gradient overlay, berry CTA buttons (<code>#831843</code>), and content-type pill badges.
                  </p>
                </div>
              </div>
            </div>

            <div style={{ background: '#FFFFFF', border: '1px solid #FBCFE8', borderRadius: '18px', padding: '28px' }}>
              <h3 style={{ fontSize: '1.2rem', color: '#0F172A', fontWeight: '700', marginBottom: '16px' }}>
                2. Shop Collection &amp; Category Filters
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
                <div style={{ background: '#FFF0F4', border: '1px solid #FCA5A5', borderRadius: '12px', padding: '18px' }}>
                  <span style={{ color: '#991B1B', fontWeight: '700', fontSize: '12px' }}>BEFORE REFACTORING</span>
                  <p style={{ fontSize: '0.9rem', color: '#475569', marginTop: '6px', margin: 0 }}>
                    Dead-end looping "HOME PAGE" tile inside shop grid routing users backward.
                  </p>
                </div>
                <div style={{ background: '#F0FDF4', border: '1px solid #86EFAC', borderRadius: '12px', padding: '18px' }}>
                  <span style={{ color: '#166534', fontWeight: '700', fontSize: '12px' }}>AFTER REFACTORING</span>
                  <p style={{ fontSize: '0.9rem', color: '#166534', marginTop: '6px', margin: 0 }}>
                    Eliminated dead-end loop card; added horizontal filter pills (<code>Cleansers</code>, <code>Oils</code>, <code>Herbal Steams</code>).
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
                background: 'rgba(131, 24, 67, 0.08)',
                border: '1px solid rgba(131, 24, 67, 0.2)',
                color: '#831843',
                fontSize: '12px',
                fontWeight: '800',
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: '14px',
              }}
            >
              05. FINAL SOLUTION &amp; KPI IMPACT
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: '#0F172A', fontWeight: '600' }}>
              Measurable Project Impact
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '32px', width: '100%' }}>
            <div
              style={{
                background: '#FFFFFF',
                border: '2px solid #831843',
                borderRadius: '18px',
                padding: '28px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '3rem', fontFamily: "'Fraunces', serif", color: '#831843', fontWeight: '700', lineHeight: 1 }}>
                100%
              </div>
              <div style={{ fontSize: '1rem', fontWeight: '700', color: '#0F172A', marginTop: '8px', marginBottom: '4px' }}>
                WCAG 2.1 AA Compliance
              </div>
              <p style={{ fontSize: '0.88rem', color: '#475569', margin: 0 }}>
                Raised contrast ratios from 1.4:1 to 7.8:1 across all site templates.
              </p>
            </div>

            <div
              style={{
                background: '#FFFFFF',
                border: '2px solid #831843',
                borderRadius: '18px',
                padding: '28px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '3rem', fontFamily: "'Fraunces', serif", color: '#831843', fontWeight: '700', lineHeight: 1 }}>
                0%
              </div>
              <div style={{ fontSize: '1rem', fontWeight: '700', color: '#0F172A', marginTop: '8px', marginBottom: '4px' }}>
                Navigation Loops
              </div>
              <p style={{ fontSize: '0.88rem', color: '#475569', margin: 0 }}>
                Eliminated dead-end shop grid links causing customer bounce.
              </p>
            </div>

            <div
              style={{
                background: '#FFFFFF',
                border: '2px solid #831843',
                borderRadius: '18px',
                padding: '28px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '3rem', fontFamily: "'Fraunces', serif", color: '#831843', fontWeight: '700', lineHeight: 1 }}>
                100%
              </div>
              <div style={{ fontSize: '1rem', fontWeight: '700', color: '#0F172A', marginTop: '8px', marginBottom: '4px' }}>
                Stakeholder Buy-In
              </div>
              <p style={{ fontSize: '0.88rem', color: '#475569', margin: 0 }}>
                Delivered documented heuristic evaluation and CSS deployment guide.
              </p>
            </div>
          </div>

          <div
            style={{
              background: '#FFF0F4',
              borderLeft: '4px solid #831843',
              borderRadius: '14px',
              padding: '24px',
              width: '100%',
            }}
          >
            <h4 style={{ fontSize: '1.1rem', color: '#831843', fontWeight: '700', marginBottom: '6px' }}>
              Key Tactical Takeaway
            </h4>
            <p style={{ fontSize: '0.95rem', color: '#334155', lineHeight: 1.65, marginBottom: '14px' }}>
              Tactical UX diagnostics often unlock significantly greater business ROI than costly site rebuilds. By fixing contrast and taxonomy, bottlenecks were resolved swiftly.
            </p>
            <div style={{ fontSize: '0.9rem', color: '#831843', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700' }}>
              🚀 Next Phase: A/B testing on PDP layouts and dynamic cart drawers.
            </div>
          </div>
        </section>
      </main>
    </article>
  );
}
