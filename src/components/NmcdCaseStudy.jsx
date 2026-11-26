import React, { useState, useEffect } from 'react';
import {
  ArrowLeft, Check, Share2, Target, AlertTriangle, Layers, Users,
  TrendingUp, Sparkles, RefreshCw, Eye, Award, ExternalLink, ChevronRight,
  ShieldCheck, LayoutGrid, FileText, X
} from 'lucide-react';

export default function NmcdCaseStudy({ onClose }) {
  const [activeSection, setActiveSection] = useState('overview');
  const [linkCopied, setLinkCopied] = useState(false);

  const navPills = [
    { id: 'overview', num: '01', label: 'Overview' },
    { id: 'heuristics', num: '02', label: 'Heuristics & Audits' },
    { id: 'client-redesigns', num: '03', label: 'Client Redesigns' },
    { id: 'workshops', num: '04', label: 'Workshops & Facilitation' },
    { id: 'impact', num: '05', label: 'Impact' },
  ];

  // Lightweight IntersectionObserver JavaScript for active navigation highlighting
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
    const shareUrl = `${window.location.origin}${window.location.pathname}?project=nmcd-internship`;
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
      className="nmcd-case-study-standalone"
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
      {/* 1. PERSISTENT STICKY TOP NAVIGATION BAR (sticky top-0 z-50 w-full with frosted-glass finish) */}
      <header
        className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm"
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
        <nav
          aria-label="Case Study Section Navigation"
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
          {/* Left: "← Back to Projects" */}
          <button
            onClick={onClose}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'none',
              border: 'none',
              color: '#0F172A',
              fontWeight: '700',
              fontSize: '14px',
              cursor: 'pointer',
              padding: 0,
            }}
          >
            <ArrowLeft size={16} />
            <span>← Back to Projects</span>
          </button>

          {/* Right: Horizontal quick-jump anchor pills */}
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
                    border: isActive ? '1px solid #0F172A' : '1px solid transparent',
                    background: isActive ? 'rgba(15, 23, 42, 0.08)' : 'transparent',
                    color: isActive ? '#0F172A' : '#475569',
                    fontSize: '13px',
                    fontWeight: isActive ? '700' : '600',
                    whiteSpace: 'nowrap',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <span style={{ opacity: 0.6, marginRight: '4px', fontFamily: "'JetBrains Mono', monospace", fontSize: '11px' }}>
                    {pill.num}.
                  </span>
                  <span>{pill.label}</span>
                </button>
              );
            })}

            {/* Share CTA */}
            <button
              onClick={handleShareLink}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 14px',
                borderRadius: '100px',
                background: '#0F172A',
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
        </nav>
      </header>

      {/* 2. MAIN CANVAS: Single-Column Reading Flow (max-w-4xl mx-auto px-6 pt-10 pb-24) */}
      <main
        className="max-w-4xl mx-auto px-6 pt-10 pb-24 space-y-20"
        style={{
          maxWidth: '896px',
          margin: '0 auto',
          padding: '40px 24px 96px',
          display: 'flex',
          flexDirection: 'column',
          gap: '80px',
        }}
      >
        {/* SECTION 1: PROJECT OVERVIEW & CONTEXT (#overview) */}
        <section id="overview" className="scroll-mt-24" style={{ scrollMarginTop: '100px' }}>
          <div style={{ marginBottom: '28px' }}>
            <span
              style={{
                display: 'inline-block',
                padding: '4px 14px',
                borderRadius: '100px',
                background: 'rgba(15, 23, 42, 0.06)',
                border: '1px solid rgba(15, 23, 42, 0.15)',
                color: '#0F172A',
                fontSize: '12px',
                fontWeight: '800',
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: '16px',
                letterSpacing: '0.04em',
              }}
            >
              01 / PROJECT OVERVIEW &amp; CONTEXT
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
              NMCD — UX Design Internship &amp; Venture Redesigns
            </h1>

            <p style={{ fontSize: '1.25rem', color: '#334155', lineHeight: 1.65, fontWeight: '400' }}>
              Spearheaded end-to-end user experience diagnostics, website accessibility audits, client landing page redesigns, and collaborative stakeholder workshops for early-stage business ventures across a 4-month design internship.
            </p>
          </div>

          {/* Metadata Card (4-Column Grid) */}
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
              marginBottom: '32px',
            }}
          >
            <div>
              <div style={{ fontSize: '11px', color: '#64748B', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // MY ROLE
              </div>
              <div style={{ fontWeight: '700', color: '#0F172A', fontSize: '15px' }}>UX Design Intern &amp; Lead Usability Evaluator</div>
            </div>

            <div>
              <div style={{ fontSize: '11px', color: '#64748B', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // ORGANIZATION
              </div>
              <div style={{ fontSize: '14px', color: '#334155', fontWeight: '600' }}>NMCD Venture Studio</div>
            </div>

            <div>
              <div style={{ fontSize: '11px', color: '#64748B', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // TIMELINE
              </div>
              <div style={{ fontSize: '14px', color: '#334155', fontWeight: '600' }}>4 Months (May – August 2026)</div>
            </div>

            <div>
              <div style={{ fontSize: '11px', color: '#64748B', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // TOOLS USED
              </div>
              <div style={{ fontSize: '14px', color: '#334155' }}>
                Figma, Nielsen Norman Group Framework, WCAG Contrast Checkers, HTML5/CSS3, Miro
              </div>
            </div>
          </div>

          {/* Core Challenge Callout */}
          <div
            style={{
              background: '#FFFFFF',
              borderLeft: '4px solid #0F172A',
              borderRadius: '14px',
              padding: '24px',
              border: '1px solid #E2E8F0',
              borderLeftWidth: '4px',
              width: '100%',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#0F172A', fontWeight: '700', fontSize: '14px', marginBottom: '8px' }}>
              <AlertTriangle size={18} />
              <span>CORE VENTURE CHALLENGE</span>
            </div>
            <p style={{ color: '#334155', fontSize: '0.98rem', lineHeight: 1.65, margin: 0 }}>
              Early-stage small businesses and founders in the venture studio were facing high traffic drop-offs, accessibility compliance gaps, and fragmented user funnels, but lacked the resources for full-scale platform migrations.
            </p>
          </div>
        </section>

        {/* SECTION 2: HEURISTIC EVALUATIONS & AUDITS (#heuristics) */}
        <section id="heuristics" className="scroll-mt-24" style={{ scrollMarginTop: '100px' }}>
          <div style={{ marginBottom: '24px' }}>
            <span
              style={{
                display: 'inline-block',
                padding: '4px 14px',
                borderRadius: '100px',
                background: 'rgba(15, 23, 42, 0.06)',
                border: '1px solid rgba(15, 23, 42, 0.15)',
                color: '#0F172A',
                fontSize: '12px',
                fontWeight: '800',
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: '14px',
              }}
            >
              02 / HEURISTIC EVALUATIONS &amp; AUDITS
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: '#0F172A', fontWeight: '600' }}>
              Usability Diagnostics &amp; Accessibility Audits
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', width: '100%' }}>
            <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '18px', padding: '24px', boxShadow: '0 4px 16px rgba(0,0,0,0.02)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#0F172A', marginBottom: '12px' }}>
                <ShieldCheck size={20} />
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700', margin: 0 }}>Comprehensive UX Audits</h3>
              </div>
              <p style={{ fontSize: '0.94rem', color: '#475569', margin: 0, lineHeight: 1.6 }}>
                Conducted rigorous heuristic evaluations across client platforms using the Nielsen Norman Group 10 Usability Heuristics to identify friction points and cognitive load traps.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '18px', padding: '24px', boxShadow: '0 4px 16px rgba(0,0,0,0.02)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#0F172A', marginBottom: '12px' }}>
                <Eye size={20} />
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700', margin: 0 }}>Accessibility &amp; Compliance</h3>
              </div>
              <p style={{ fontSize: '0.94rem', color: '#475569', margin: 0, lineHeight: 1.6 }}>
                Audited digital touchpoints for WCAG 2.1 AA standards, identifying critical visual accessibility blockers (e.g., button contrast ratios as low as 1.4:1 and unreadable all-caps typography).
              </p>
            </div>

            <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '18px', padding: '24px', boxShadow: '0 4px 16px rgba(0,0,0,0.02)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#0F172A', marginBottom: '12px' }}>
                <Layers size={20} />
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700', margin: 0 }}>Navigation &amp; Flow Diagnostics</h3>
              </div>
              <p style={{ fontSize: '0.94rem', color: '#475569', margin: 0, lineHeight: 1.6 }}>
                Mapped circular links, navigation loops, and buried CTAs, translating diagnostic findings into actionable, priority-ranked heuristic reports for non-technical venture founders.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 3: CLIENT LANDING PAGE REDESIGNS (#client-redesigns) */}
        <section id="client-redesigns" className="scroll-mt-24" style={{ scrollMarginTop: '100px' }}>
          <div style={{ marginBottom: '24px' }}>
            <span
              style={{
                display: 'inline-block',
                padding: '4px 14px',
                borderRadius: '100px',
                background: 'rgba(15, 23, 42, 0.06)',
                border: '1px solid rgba(15, 23, 42, 0.15)',
                color: '#0F172A',
                fontSize: '12px',
                fontWeight: '800',
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: '14px',
              }}
            >
              03 / CLIENT LANDING PAGE REDESIGNS
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: '#0F172A', fontWeight: '600' }}>
              Venture Deliverables &amp; Refactoring
            </h2>
          </div>

          <div style={{ display: 'grid', gap: '24px', width: '100%' }}>
            {/* The Dynasty Shop */}
            <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '28px', boxShadow: '0 8px 24px rgba(0,0,0,0.03)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
                <div>
                  <span style={{ fontSize: '11px', fontFamily: "'JetBrains Mono', monospace", color: '#831843', fontWeight: '800', textTransform: 'uppercase' }}>
                    E-COMMERCE &amp; HOLISTIC CARE
                  </span>
                  <h3 style={{ fontSize: '1.3rem', color: '#0F172A', fontWeight: '700', marginTop: '2px' }}>
                    The Dynasty Shop — Usability &amp; WCAG AA Overhaul
                  </h3>
                </div>
                <span style={{ padding: '4px 12px', borderRadius: '100px', background: 'rgba(131, 24, 67, 0.1)', color: '#831843', fontSize: '12px', fontWeight: '700' }}>
                  100% WCAG 2.1 AA
                </span>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '10px' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.94rem', color: '#334155' }}>
                  <Check size={16} style={{ color: '#831843', marginTop: '4px', flexShrink: 0 }} />
                  <span>Resolved circular navigation traps in product collection grids that previously routed users backward to dead-end tiles.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.94rem', color: '#334155' }}>
                  <Check size={16} style={{ color: '#831843', marginTop: '4px', flexShrink: 0 }} />
                  <span>Redesigned service menus to eliminate competing CTAs and streamline booking funnels.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.94rem', color: '#334155' }}>
                  <Check size={16} style={{ color: '#831843', marginTop: '4px', flexShrink: 0 }} />
                  <span>Achieved 100% WCAG 2.1 AA contrast compliance with a rich, accessible deep berry interactive palette (<code>#831843</code>).</span>
                </li>
              </ul>
            </div>

            {/* Sharrae Lyon */}
            <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '28px', boxShadow: '0 8px 24px rgba(0,0,0,0.03)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
                <div>
                  <span style={{ fontSize: '11px', fontFamily: "'JetBrains Mono', monospace", color: '#C2410C', fontWeight: '800', textTransform: 'uppercase' }}>
                    CREATIVE COACHING &amp; WELLNESS
                  </span>
                  <h3 style={{ fontSize: '1.3rem', color: '#0F172A', fontWeight: '700', marginTop: '2px' }}>
                    Sharrae Lyon — Conversion Funnel Redesign
                  </h3>
                </div>
                <span style={{ padding: '4px 12px', borderRadius: '100px', background: 'rgba(194, 65, 12, 0.1)', color: '#C2410C', fontSize: '12px', fontWeight: '700' }}>
                  -57% Form Friction
                </span>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '10px' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.94rem', color: '#334155' }}>
                  <Check size={16} style={{ color: '#C2410C', marginTop: '4px', flexShrink: 0 }} />
                  <span>Engineered a 5-stage high-trust conversion funnel (Hero Hook → Empathy → Method → Social Proof → Intake).</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.94rem', color: '#334155' }}>
                  <Check size={16} style={{ color: '#C2410C', marginTop: '4px', flexShrink: 0 }} />
                  <span>Reduced lead capture friction by trimming an intimidating 7-field form down to 3 essential fields.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.94rem', color: '#334155' }}>
                  <Check size={16} style={{ color: '#C2410C', marginTop: '4px', flexShrink: 0 }} />
                  <span>Designed modular components optimized for 100% mobile-first parity inside GoHighLevel.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 4: WORKSHOP FACILITATION & CO-CREATION (#workshops) */}
        <section id="workshops" className="scroll-mt-24" style={{ scrollMarginTop: '100px' }}>
          <div style={{ marginBottom: '24px' }}>
            <span
              style={{
                display: 'inline-block',
                padding: '4px 14px',
                borderRadius: '100px',
                background: 'rgba(15, 23, 42, 0.06)',
                border: '1px solid rgba(15, 23, 42, 0.15)',
                color: '#0F172A',
                fontSize: '12px',
                fontWeight: '800',
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: '14px',
              }}
            >
              04 / WORKSHOP FACILITATION &amp; CO-CREATION
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: '#0F172A', fontWeight: '600' }}>
              Stakeholder Alignment &amp; Handoff
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', width: '100%' }}>
            <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '18px', padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#0F172A', marginBottom: '12px' }}>
                <Users size={20} />
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700', margin: 0 }}>Founder UX Alignment Workshops</h3>
              </div>
              <p style={{ fontSize: '0.94rem', color: '#475569', margin: 0, lineHeight: 1.6 }}>
                Designed and facilitated interactive strategy sessions with venture founders and supervisors to uncover user journeys, establish customer intent, and align on core business KPIs.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '18px', padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#0F172A', marginBottom: '12px' }}>
                <LayoutGrid size={20} />
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700', margin: 0 }}>Low-Code / Maintainable Solutions</h3>
              </div>
              <p style={{ fontSize: '0.94rem', color: '#475569', margin: 0, lineHeight: 1.6 }}>
                Prioritized accessible, maintainable design systems and native template components so non-technical founders could iterate on their sites independently after project handoff.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 5: IMPACT & KEY LEARNINGS (#impact) */}
        <section id="impact" className="scroll-mt-24" style={{ scrollMarginTop: '100px' }}>
          <div style={{ marginBottom: '24px' }}>
            <span
              style={{
                display: 'inline-block',
                padding: '4px 14px',
                borderRadius: '100px',
                background: 'rgba(15, 23, 42, 0.06)',
                border: '1px solid rgba(15, 23, 42, 0.15)',
                color: '#0F172A',
                fontSize: '12px',
                fontWeight: '800',
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: '14px',
              }}
            >
              05 / IMPACT &amp; KEY LEARNINGS
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: '#0F172A', fontWeight: '600' }}>
              Measurable Results &amp; Key Takeaways
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '32px', width: '100%' }}>
            <div style={{ background: '#FFFFFF', border: '2px solid #0F172A', borderRadius: '18px', padding: '24px', textAlign: 'center' }}>
              <div style={{ fontSize: '2.8rem', fontFamily: "'Fraunces', serif", color: '#0F172A', fontWeight: '700', lineHeight: 1 }}>
                100%
              </div>
              <div style={{ fontSize: '0.95rem', fontWeight: '700', color: '#0F172A', marginTop: '8px', marginBottom: '4px' }}>
                WCAG AA Accessibility
              </div>
              <p style={{ fontSize: '0.84rem', color: '#475569', margin: 0 }}>
                Elevated key client touchpoints to full contrast and accessibility compliance.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', border: '2px solid #0F172A', borderRadius: '18px', padding: '24px', textAlign: 'center' }}>
              <div style={{ fontSize: '2.8rem', fontFamily: "'Fraunces', serif", color: '#0F172A', fontWeight: '700', lineHeight: 1 }}>
                &gt;50%
              </div>
              <div style={{ fontSize: '0.95rem', fontWeight: '700', color: '#0F172A', marginTop: '8px', marginBottom: '4px' }}>
                Reduction in Form Friction
              </div>
              <p style={{ fontSize: '0.84rem', color: '#475569', margin: 0 }}>
                Cut input drop-off risk across client lead capture funnels.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', border: '2px solid #0F172A', borderRadius: '18px', padding: '24px', textAlign: 'center' }}>
              <div style={{ fontSize: '2.8rem', fontFamily: "'Fraunces', serif", color: '#0F172A', fontWeight: '700', lineHeight: 1 }}>
                0
              </div>
              <div style={{ fontSize: '0.95rem', fontWeight: '700', color: '#0F172A', marginTop: '8px', marginBottom: '4px' }}>
                Navigation Loops
              </div>
              <p style={{ fontSize: '0.84rem', color: '#475569', margin: 0 }}>
                Eradicated circular bounce paths across active e-commerce catalogs.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', border: '2px solid #0F172A', borderRadius: '18px', padding: '24px', textAlign: 'center' }}>
              <div style={{ fontSize: '2.8rem', fontFamily: "'Fraunces', serif", color: '#0F172A', fontWeight: '700', lineHeight: 1 }}>
                Blueprints
              </div>
              <div style={{ fontSize: '0.95rem', fontWeight: '700', color: '#0F172A', marginTop: '8px', marginBottom: '4px' }}>
                Production-Ready Spec
              </div>
              <p style={{ fontSize: '0.84rem', color: '#475569', margin: 0 }}>
                Delivered developer- and founder-ready documentation &amp; CSS blueprints.
              </p>
            </div>
          </div>

          <div
            style={{
              background: '#F1F5F9',
              borderLeft: '4px solid #0F172A',
              borderRadius: '14px',
              padding: '24px',
              width: '100%',
            }}
          >
            <h4 style={{ fontSize: '1.1rem', color: '#0F172A', fontWeight: '700', marginBottom: '6px' }}>
              Key Strategic Takeaway
            </h4>
            <p style={{ fontSize: '0.95rem', color: '#334155', lineHeight: 1.65, margin: 0 }}>
              High-impact UX often comes from precision diagnostics, content hierarchy, and empathy for platform constraints—empowering clients to achieve enterprise-grade results within their existing tech stack.
            </p>
          </div>
        </section>
      </main>
    </article>
  );
}
