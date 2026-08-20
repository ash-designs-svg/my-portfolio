import React, { useState } from 'react';
import {
  CheckCircle2, AlertTriangle, ArrowRight, ShieldCheck, Layers, Eye,
  Sparkles, RefreshCw, Zap, ExternalLink, HelpCircle, Filter, BookOpen,
  Calendar, Award, ChevronRight, Share2, Check, X, TrendingUp, Users, Target, LayoutGrid, FileText
} from 'lucide-react';

export default function SharraeLyonCaseStudy({ onClose }) {
  const [linkCopied, setLinkCopied] = useState(false);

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
    { num: '01', stage: 'Hero Value Hook', desc: 'Punchy outcome headline, bulleted benefits & immediate CTA' },
    { num: '02', stage: 'Problem / Empathy', desc: 'Framing client pain points & validating wellness challenges' },
    { num: '03', stage: 'The Methodology', desc: 'Clear 3-pillar coaching service breakdown' },
    { num: '04', stage: 'Social Proof', desc: 'Scannable testimonial cards & transformation outcome badges' },
    { num: '05', stage: 'Frictionless Lead Capture', desc: 'Streamlined 3-field consultation intake form' },
  ];

  return (
    <article
      className="sharrae-case-study"
      style={{
        background: '#FAF8F5',
        color: '#1E293B',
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
          background: 'rgba(250, 248, 245, 0.95)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: '1px solid #E2E8F0',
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
          <nav aria-label="Breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#64748B' }}>
            <span>Case Studies</span>
            <ChevronRight size={14} />
            <span>CRO &amp; Funnel Architecture</span>
            <ChevronRight size={14} />
            <span style={{ color: '#C2410C', fontWeight: '600' }}>Sharrae Lyon</span>
          </nav>

          {/* Quick Anchor Jump Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', overflowX: 'auto' }}>
            <button
              onClick={() => scrollToSection('sl-context')}
              style={{
                background: 'none',
                border: 'none',
                color: '#C2410C',
                fontWeight: '600',
                fontSize: '13px',
                cursor: 'pointer',
                padding: '4px 8px',
                borderRadius: '6px',
              }}
            >
              Context
            </button>
            <button
              onClick={() => scrollToSection('sl-research')}
              style={{
                background: 'none',
                border: 'none',
                color: '#475569',
                fontWeight: '600',
                fontSize: '13px',
                cursor: 'pointer',
                padding: '4px 8px',
              }}
            >
              Research &amp; JTBD
            </button>
            <button
              onClick={() => scrollToSection('sl-funnel')}
              style={{
                background: 'none',
                border: 'none',
                color: '#475569',
                fontWeight: '600',
                fontSize: '13px',
                cursor: 'pointer',
                padding: '4px 8px',
              }}
            >
              Funnel Strategy
            </button>
            <button
              onClick={() => scrollToSection('sl-comparison')}
              style={{
                background: 'none',
                border: 'none',
                color: '#475569',
                fontWeight: '600',
                fontSize: '13px',
                cursor: 'pointer',
                padding: '4px 8px',
              }}
            >
              Before vs After
            </button>
            <button
              onClick={() => scrollToSection('sl-impact')}
              style={{
                background: 'none',
                border: 'none',
                color: '#475569',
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
                  background: linkCopied ? 'rgba(16, 185, 129, 0.15)' : '#C2410C',
                  color: linkCopied ? '#059669' : '#ffffff',
                  fontSize: '12px',
                  fontWeight: '600',
                  border: 'none',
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
                    background: '#FFFFFF',
                    border: '1px solid #CBD5E1',
                    color: '#0F172A',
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
        <section id="sl-context" style={{ marginBottom: '60px' }}>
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
                fontWeight: '700',
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: '14px',
                letterSpacing: '0.04em',
              }}
            >
              // FEATURED CRO &amp; LANDING PAGE REDESIGN
            </span>
            <h1
              style={{
                fontSize: 'clamp(32px, 4.5vw, 54px)',
                fontFamily: "'Fraunces', serif",
                color: '#0F172A',
                fontWeight: '600',
                lineHeight: 1.1,
                marginBottom: '20px',
              }}
            >
              Sharrae Lyon — Creative Wellness Landing Page &amp; Funnel Redesign
            </h1>
            <p style={{ fontSize: '1.2rem', color: '#334155', maxWidth: '880px', lineHeight: 1.6 }}>
              A conversion-focused landing page and lead generation funnel redesign for creative wellness entrepreneur Sharrae Lyon, transforming a low-converting digital touchpoint into a structured, high-trust acquisition channel.
            </p>
          </div>

          {/* 4-Column Structured Metadata Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '20px',
              background: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: '18px',
              padding: '28px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.04)',
            }}
          >
            <div>
              <div style={{ fontSize: '12px', color: '#C2410C', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // MY ROLE
              </div>
              <div style={{ fontWeight: '700', color: '#0F172A', fontSize: '15px' }}>Lead UX &amp; UI Designer</div>
            </div>

            <div>
              <div style={{ fontSize: '12px', color: '#C2410C', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // TEAM &amp; STAKEHOLDERS
              </div>
              <div style={{ fontSize: '14px', color: '#334155' }}>
                Client Founder (Sharrae Lyon), Internship Supervisor (Nik-Keisha), NMCD Venture Team
              </div>
            </div>

            <div>
              <div style={{ fontSize: '12px', color: '#C2410C', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // TIMELINE
              </div>
              <div style={{ fontSize: '14px', color: '#334155', fontWeight: '600' }}>3 Weeks (May – June 2026)</div>
            </div>

            <div>
              <div style={{ fontSize: '12px', color: '#C2410C', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // TOOLS USED
              </div>
              <div style={{ fontSize: '14px', color: '#334155' }}>
                Figma, Whimsical, GoHighLevel, WCAG Contrast Tools
              </div>
            </div>
          </div>

          {/* Core Problem Callout Box */}
          <div
            style={{
              marginTop: '28px',
              background: '#FFF7ED',
              borderLeft: '4px solid #C2410C',
              borderRadius: '12px',
              padding: '24px',
              border: '1px solid rgba(194, 65, 12, 0.2)',
              borderLeftWidth: '4px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#C2410C', fontWeight: '700', fontSize: '14px', marginBottom: '6px' }}>
              <AlertTriangle size={18} />
              <span>CORE PROBLEM &amp; ACQUISITION FRICTION</span>
            </div>
            <p style={{ color: '#1E293B', fontSize: '1rem', lineHeight: 1.65 }}>
              High bounce rates and low lead capture on the primary venture landing page caused by an unclear above-the-fold value proposition, buried social proof, competing call-to-action buttons, and layouts that were not optimized for mobile-first traffic.
            </p>
          </div>
        </section>

        {/* 3. Discovery & Research */}
        <section id="sl-research" style={{ marginBottom: '60px' }}>
          <div style={{ marginBottom: '28px' }}>
            <span style={{ fontSize: '12px', color: '#C2410C', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700' }}>
              02 / DISCOVERY &amp; RESEARCH
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: '#0F172A', fontWeight: '600', marginTop: '4px' }}>
              Key Friction Points &amp; JTBD
            </h2>
          </div>

          {/* Key Friction Points Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '32px' }}>
            <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
              <div style={{ color: '#991B1B', fontWeight: '700', fontSize: '14px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <AlertTriangle size={16} />
                <span>1. Above-the-Fold Ambiguity</span>
              </div>
              <p style={{ fontSize: '0.94rem', color: '#334155' }}>
                Abstract headline messaging without immediate service clarity caused prospective clients to bounce within the first 5 seconds of landing.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
              <div style={{ color: '#991B1B', fontWeight: '700', fontSize: '14px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <RefreshCw size={16} />
                <span>2. Competing CTA Hierarchy</span>
              </div>
              <p style={{ fontSize: '0.94rem', color: '#334155' }}>
                Fragmented secondary links and conflicting buttons distracted visitors from booking qualified consultation calls.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
              <div style={{ color: '#991B1B', fontWeight: '700', fontSize: '14px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Layers size={16} />
                <span>3. Buried Social Proof</span>
              </div>
              <p style={{ fontSize: '0.94rem', color: '#334155' }}>
                Client testimonials and transformation outcomes were placed at the very bottom beneath dense, hard-to-scan walls of text.
              </p>
            </div>
          </div>

          {/* Job-To-Be-Done Blockquote */}
          <div
            style={{
              background: 'linear-gradient(135deg, #C2410C, #EA580C)',
              color: '#FFFFFF',
              borderRadius: '18px',
              padding: '32px',
              boxShadow: '0 12px 36px rgba(194, 65, 12, 0.2)',
              marginBottom: '36px',
            }}
          >
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', marginBottom: '12px', opacity: 0.9 }}>
              💡 TARGET USER PROFILE // JOB-TO-BE-DONE (JTBD)
            </div>
            <blockquote style={{ fontSize: '1.25rem', fontFamily: "'Fraunces', serif", fontStyle: 'italic', lineHeight: 1.5, margin: 0 }}>
              "When looking for personalized wellness and creative coaching services, I want to quickly understand the practitioner’s approach, evaluate credibility through past client results, and easily book an introductory session without getting overwhelmed by excessive text or confusing options."
            </blockquote>
          </div>

          {/* Design Goals Cards */}
          <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '18px', padding: '28px' }}>
            <h3 style={{ fontSize: '1.2rem', color: '#0F172A', fontWeight: '600', marginBottom: '18px' }}>
              Design Goals &amp; CRO Success Metrics
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
              <div>
                <strong style={{ color: '#C2410C', display: 'block', marginBottom: '4px' }}>✓ Clarity &amp; Engagement</strong>
                <span style={{ fontSize: '0.92rem', color: '#334155' }}>Deliver a punchy, outcome-driven value proposition and primary action above the fold.</span>
              </div>
              <div>
                <strong style={{ color: '#C2410C', display: 'block', marginBottom: '4px' }}>✓ Lead Generation</strong>
                <span style={{ fontSize: '0.92rem', color: '#334155' }}>Maximize consultation form starts and qualified email captures.</span>
              </div>
              <div>
                <strong style={{ color: '#C2410C', display: 'block', marginBottom: '4px' }}>✓ Mobile Usability</strong>
                <span style={{ fontSize: '0.92rem', color: '#334155' }}>Ensure 100% responsive parity, readable typography, and effortless touch-target execution.</span>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Conversion Funnel Architecture & Visualizer */}
        <section id="sl-funnel" style={{ marginBottom: '60px' }}>
          <div style={{ marginBottom: '28px' }}>
            <span style={{ fontSize: '12px', color: '#C2410C', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700' }}>
              03 / CONVERSION FUNNEL ARCHITECTURE
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: '#0F172A', fontWeight: '600', marginTop: '4px' }}>
              5-Stage Conversion Framework
            </h2>
          </div>

          {/* Conversion Funnel Visualizer Card */}
          <div
            style={{
              background: '#FFFFFF',
              border: '2px solid #C2410C',
              borderRadius: '20px',
              padding: '32px',
              marginBottom: '32px',
              boxShadow: '0 10px 30px rgba(194, 65, 12, 0.08)',
            }}
          >
            <div style={{ fontSize: '13px', color: '#C2410C', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '16px' }}>
              // VISUAL CONVERSION STAGE FLOW
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
              {funnelSteps.map((step, sIdx) => (
                <div
                  key={sIdx}
                  style={{
                    background: '#FFF7ED',
                    border: '1px solid rgba(194, 65, 12, 0.25)',
                    borderRadius: '14px',
                    padding: '18px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: '11px',
                        color: '#C2410C',
                        fontWeight: '700',
                        display: 'block',
                        marginBottom: '6px',
                      }}
                    >
                      STAGE {step.num}
                    </span>
                    <h4 style={{ fontSize: '1rem', color: '#0F172A', fontWeight: '700', marginBottom: '6px' }}>{step.stage}</h4>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: '#475569', margin: 0, lineHeight: 1.45 }}>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Constraints & Pragmatic Pivots Callout Box */}
          <div
            style={{
              background: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: '18px',
              padding: '28px',
            }}
          >
            <div style={{ fontSize: '13px', color: '#C2410C', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '12px' }}>
              // PLATFORM CONSTRAINTS &amp; PRAGMATIC PIVOTS
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
              <div>
                <strong style={{ color: '#991B1B', display: 'block', fontSize: '0.98rem', marginBottom: '4px' }}>
                  Platform Constraint:
                </strong>
                <p style={{ fontSize: '0.92rem', color: '#334155' }}>
                  The client relies on GoHighLevel with fixed container layouts and limited custom script flexibility.
                </p>
              </div>

              <div>
                <strong style={{ color: '#C2410C', display: 'block', fontSize: '0.98rem', marginBottom: '4px' }}>
                  Pragmatic CRO Pivot:
                </strong>
                <p style={{ fontSize: '0.92rem', color: '#334155' }}>
                  Avoided fragile custom code; developed a modular, component-based design fully compatible with native platform blocks.
                </p>
              </div>

              <div>
                <strong style={{ color: '#059669', display: 'block', fontSize: '0.98rem', marginBottom: '4px' }}>
                  Design Strategy Choice:
                </strong>
                <p style={{ fontSize: '0.92rem', color: '#334155' }}>
                  Rejected a complex multi-page microsite in favor of a focused, friction-free single-page scroll layout.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Before vs After Interactive Comparison */}
        <section id="sl-comparison" style={{ marginBottom: '60px' }}>
          <div style={{ marginBottom: '28px' }}>
            <span style={{ fontSize: '12px', color: '#C2410C', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700' }}>
              04 / TESTING, ITERATION &amp; COMPARISON
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: '#0F172A', fontWeight: '600', marginTop: '4px' }}>
              Before vs. After Optimization
            </h2>
          </div>

          <div style={{ display: 'grid', gap: '32px' }}>
            {/* Card 1: Hero Section */}
            <div
              style={{
                background: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '20px',
                padding: '32px',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.04)',
              }}
            >
              <h3 style={{ fontSize: '1.3rem', color: '#0F172A', fontWeight: '600', marginBottom: '18px' }}>
                1. Above-the-Fold Hero Section
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                {/* Before */}
                <div style={{ background: '#FFF0F4', border: '1px solid #FCA5A5', borderRadius: '14px', padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#991B1B', fontWeight: '700', fontSize: '13px', marginBottom: '10px' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#EF4444' }} />
                    <span>BEFORE REDESIGN</span>
                  </div>
                  <ul style={{ paddingLeft: '20px', fontSize: '0.92rem', color: '#475569', display: 'grid', gap: '6px' }}>
                    <li>Generic headline copy without clear practitioner positioning.</li>
                    <li>No prominent above-the-fold CTA button.</li>
                    <li>Off-center visual image pushing core value content below the fold.</li>
                  </ul>
                </div>

                {/* After */}
                <div style={{ background: '#F0FDF4', border: '1px solid #86EFAC', borderRadius: '14px', padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#166534', fontWeight: '700', fontSize: '13px', marginBottom: '10px' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22C55E' }} />
                    <span>AFTER REDESIGN</span>
                  </div>
                  <ul style={{ paddingLeft: '20px', fontSize: '0.92rem', color: '#166534', display: 'grid', gap: '6px' }}>
                    <li>Direct outcome-driven headline with clear service proposition.</li>
                    <li>Bulleted key benefits paired with prominent terracotta CTA button (<code>#C2410C</code>).</li>
                    <li>High-trust founder imagery anchoring above-the-fold hierarchy.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Card 2: Social Proof & Credibility */}
            <div
              style={{
                background: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '20px',
                padding: '32px',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.04)',
              }}
            >
              <h3 style={{ fontSize: '1.3rem', color: '#0F172A', fontWeight: '600', marginBottom: '18px' }}>
                2. Social Proof &amp; Credibility Hierarchy
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                {/* Before */}
                <div style={{ background: '#FFF0F4', border: '1px solid #FCA5A5', borderRadius: '14px', padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#991B1B', fontWeight: '700', fontSize: '13px', marginBottom: '10px' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#EF4444' }} />
                    <span>BEFORE REDESIGN</span>
                  </div>
                  <ul style={{ paddingLeft: '20px', fontSize: '0.92rem', color: '#475569', display: 'grid', gap: '6px' }}>
                    <li>Text-only quotes placed at the bottom after lengthy body copy.</li>
                    <li>No visual headshots or outcome badges.</li>
                    <li>High drop-off rate prior to reaching proof elements.</li>
                  </ul>
                </div>

                {/* After */}
                <div style={{ background: '#F0FDF4', border: '1px solid #86EFAC', borderRadius: '14px', padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#166534', fontWeight: '700', fontSize: '13px', marginBottom: '10px' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22C55E' }} />
                    <span>AFTER REDESIGN</span>
                  </div>
                  <ul style={{ paddingLeft: '20px', fontSize: '0.92rem', color: '#166534', display: 'grid', gap: '6px' }}>
                    <li>High-visibility 3-card testimonial carousel placed directly beneath offering.</li>
                    <li>Transformed quotes into scannable cards featuring bold takeaways.</li>
                    <li>Added client outcome badges and trust proof logos.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Card 3: Lead Capture Area */}
            <div
              style={{
                background: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '20px',
                padding: '32px',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.04)',
              }}
            >
              <h3 style={{ fontSize: '1.3rem', color: '#0F172A', fontWeight: '600', marginBottom: '18px' }}>
                3. Lead Capture Area &amp; Form Friction
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                {/* Before */}
                <div style={{ background: '#FFF0F4', border: '1px solid #FCA5A5', borderRadius: '14px', padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#991B1B', fontWeight: '700', fontSize: '13px', marginBottom: '10px' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#EF4444' }} />
                    <span>BEFORE REDESIGN</span>
                  </div>
                  <ul style={{ paddingLeft: '20px', fontSize: '0.92rem', color: '#475569', display: 'grid', gap: '6px' }}>
                    <li>Intimidating 7-field form causing severe drop-off.</li>
                    <li>External redirect link to a third-party calendar widget.</li>
                    <li>No privacy reassurance or instant confirmation feedback.</li>
                  </ul>
                </div>

                {/* After */}
                <div style={{ background: '#F0FDF4', border: '1px solid #86EFAC', borderRadius: '14px', padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#166534', fontWeight: '700', fontSize: '13px', marginBottom: '10px' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22C55E' }} />
                    <span>AFTER REDESIGN</span>
                  </div>
                  <ul style={{ paddingLeft: '20px', fontSize: '0.92rem', color: '#166534', display: 'grid', gap: '6px' }}>
                    <li>Streamlined form to 3 essential fields (Name, Email, Primary Challenge), cutting friction by 57%.</li>
                    <li>Embedded, high-contrast lead capture form directly on page.</li>
                    <li>Instant submission confirmation and privacy guarantee badge.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Final Solution & Impact Metrics Grid */}
        <section id="sl-impact" style={{ marginBottom: '60px' }}>
          <div style={{ marginBottom: '28px' }}>
            <span style={{ fontSize: '12px', color: '#C2410C', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700' }}>
              05 / MEASURABLE IMPACT &amp; ROADMAP
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: '#0F172A', fontWeight: '600', marginTop: '4px' }}>
              Measurable Outcomes
            </h2>
          </div>

          {/* 3 Prominent KPI Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '40px' }}>
            <div
              style={{
                background: '#FFFFFF',
                border: '2px solid #C2410C',
                borderRadius: '20px',
                padding: '32px',
                textAlign: 'center',
                boxShadow: '0 12px 36px rgba(194, 65, 12, 0.08)',
              }}
            >
              <div style={{ fontSize: '3rem', fontFamily: "'Fraunces', serif", color: '#C2410C', fontWeight: '700', lineHeight: 1 }}>
                57%
              </div>
              <div style={{ fontSize: '1.1rem', fontWeight: '700', color: '#0F172A', marginTop: '8px', marginBottom: '6px' }}>
                Form Friction Reduction
              </div>
              <p style={{ fontSize: '0.9rem', color: '#475569', margin: 0 }}>
                Streamlined capture form from 7 fields to 3 essential fields, dramatically cutting drop-off risk.
              </p>
            </div>

            <div
              style={{
                background: '#FFFFFF',
                border: '2px solid #C2410C',
                borderRadius: '20px',
                padding: '32px',
                textAlign: 'center',
                boxShadow: '0 12px 36px rgba(194, 65, 12, 0.08)',
              }}
            >
              <div style={{ fontSize: '3rem', fontFamily: "'Fraunces', serif", color: '#C2410C', fontWeight: '700', lineHeight: 1 }}>
                100%
              </div>
              <div style={{ fontSize: '1.1rem', fontWeight: '700', color: '#0F172A', marginTop: '8px', marginBottom: '6px' }}>
                Mobile Touch Parity
              </div>
              <p style={{ fontSize: '0.9rem', color: '#475569', margin: 0 }}>
                Standardized minimum 48px touch targets and optimized viewport hierarchy across mobile screens.
              </p>
            </div>

            <div
              style={{
                background: '#FFFFFF',
                border: '2px solid #C2410C',
                borderRadius: '20px',
                padding: '32px',
                textAlign: 'center',
                boxShadow: '0 12px 36px rgba(194, 65, 12, 0.08)',
              }}
            >
              <div style={{ fontSize: '3rem', fontFamily: "'Fraunces', serif", color: '#C2410C', fontWeight: '700', lineHeight: 1 }}>
                Modular
              </div>
              <div style={{ fontSize: '1.1rem', fontWeight: '700', color: '#0F172A', marginTop: '8px', marginBottom: '6px' }}>
                GoHighLevel Handoff
              </div>
              <p style={{ fontSize: '0.9rem', color: '#475569', margin: 0 }}>
                Delivered a maintainable system allowing the founder to iterate offers independently.
              </p>
            </div>
          </div>

          {/* Solution Pillars */}
          <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '32px', marginBottom: '36px' }}>
            <h3 style={{ fontSize: '1.25rem', color: '#0F172A', fontWeight: '600', marginBottom: '16px' }}>
              Core Solution Pillars
            </h3>
            <ul style={{ paddingLeft: '22px', fontSize: '0.98rem', color: '#334155', display: 'grid', gap: '10px' }}>
              <li>
                <strong>Responsive, Accessible Design System:</strong> Engineered specifically for mobile-first scanning and WCAG AA contrast standards.
              </li>
              <li>
                <strong>Single-Path Funnel Architecture:</strong> Drives qualified consultation bookings and newsletter sign-ups without distracting leaks.
              </li>
              <li>
                <strong>Modular GoHighLevel Design Kit:</strong> Ready for self-sustained future client updates without requiring code changes.
              </li>
            </ul>
          </div>

          {/* Learnings & Future Roadmap */}
          <div style={{ background: '#FFF7ED', borderLeft: '4px solid #C2410C', borderRadius: '14px', padding: '24px' }}>
            <h4 style={{ fontSize: '1.1rem', color: '#C2410C', fontWeight: '700', marginBottom: '6px' }}>
              Key Learnings &amp; Next Steps
            </h4>
            <p style={{ fontSize: '0.95rem', color: '#334155', lineHeight: 1.6, marginBottom: '12px' }}>
              Clear message hierarchy and immediate social proof consistently outperform decorative complexity in lead conversion. Streamlining visitor decision paths produces immediate conversion gains.
            </p>
            <div style={{ fontSize: '0.9rem', color: '#C2410C', fontFamily: "'JetBrains Mono', monospace", fontWeight: '600' }}>
              🚀 Future Phase: Scroll-depth heatmap tracking via Google Analytics &amp; seasonal A/B headline testing.
            </div>
          </div>
        </section>
      </main>
    </article>
  );
}
