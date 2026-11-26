import React, { useState, useEffect } from 'react';
import {
  ArrowLeft, Check, Share2, Target, AlertTriangle, Layers, Users,
  TrendingUp, Sparkles, RefreshCw, Eye, Award, ExternalLink, ChevronRight,
  ShieldCheck, LayoutGrid, FileText, X
} from 'lucide-react';

export default function StandaloneCaseStudyPage({ caseStudy, onClose }) {
  const [activeSection, setActiveSection] = useState('overview');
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
    const shareUrl = window.location.href;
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

  const isSharrae = caseStudy?.id === 'sharrae-lyon';
  const isDynasty = caseStudy?.id === 'the-dynasty-shop';

  const accentColor = isSharrae ? '#C2410C' : isDynasty ? '#831843' : 'var(--coral)';
  const bgCanvas = isSharrae ? '#FAF8F5' : isDynasty ? '#FFF5F7' : '#14151C';
  const cardBg = isSharrae || isDynasty ? '#FFFFFF' : '#1E202B';
  const textColor = isSharrae || isDynasty ? '#1E293B' : '#F8FAFC';
  const textMuted = isSharrae || isDynasty ? '#475569' : '#CBD5E1';
  const borderStroke = isSharrae ? '#E2E8F0' : isDynasty ? '#FBCFE8' : 'rgba(255, 255, 255, 0.12)';

  return (
    <div
      className="standalone-case-study-single-column"
      style={{
        background: bgCanvas,
        color: textColor,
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
          background: isSharrae || isDynasty ? 'rgba(255, 255, 255, 0.9)' : 'rgba(20, 21, 28, 0.9)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: `1px solid ${borderStroke}`,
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
              color: accentColor,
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
                    border: isActive ? `1px solid ${accentColor}` : '1px solid transparent',
                    background: isActive ? `${accentColor}18` : 'transparent',
                    color: isActive ? accentColor : textMuted,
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
                background: accentColor,
                color: '#ffffff',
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
                background: `${accentColor}15`,
                border: `1px solid ${accentColor}40`,
                color: accentColor,
                fontSize: '12px',
                fontWeight: '800',
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: '16px',
              }}
            >
              01. OVERVIEW &amp; PROJECT META
            </span>

            <h1
              style={{
                fontSize: 'clamp(32px, 4.5vw, 52px)',
                fontFamily: "'Fraunces', serif",
                color: textColor,
                fontWeight: '600',
                lineHeight: 1.15,
                marginBottom: '20px',
              }}
            >
              {caseStudy?.title || 'Sharrae Lyon — Creative Wellness Landing Page & Funnel Redesign'}
            </h1>

            <p style={{ fontSize: '1.25rem', color: textMuted, lineHeight: 1.65 }}>
              {caseStudy?.summary ||
                'A conversion-focused landing page and lead generation funnel redesign transforming a low-converting digital touchpoint into a structured, high-trust acquisition channel.'}
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '20px',
              background: cardBg,
              border: `1px solid ${borderStroke}`,
              borderRadius: '18px',
              padding: '28px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.03)',
              width: '100%',
            }}
          >
            <div>
              <div style={{ fontSize: '11px', color: accentColor, fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // MY ROLE
              </div>
              <div style={{ fontWeight: '700', color: textColor, fontSize: '15px' }}>{caseStudy?.role || 'Lead UX & UI Designer'}</div>
            </div>

            <div>
              <div style={{ fontSize: '11px', color: accentColor, fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // TEAM &amp; STAKEHOLDERS
              </div>
              <div style={{ fontSize: '14px', color: textMuted }}>
                {caseStudy?.team || 'Client Founder, Supervisor, Venture Team'}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '11px', color: accentColor, fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // TIMELINE
              </div>
              <div style={{ fontSize: '14px', color: textMuted, fontWeight: '600' }}>{caseStudy?.date || '3 Weeks (2026)'}</div>
            </div>

            <div>
              <div style={{ fontSize: '11px', color: accentColor, fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // TOOLS USED
              </div>
              <div style={{ fontSize: '14px', color: textMuted }}>
                {caseStudy?.tools || 'Figma, Whimsical, GoHighLevel, WCAG Tools'}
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
                background: `${accentColor}15`,
                border: `1px solid ${accentColor}40`,
                color: accentColor,
                fontSize: '12px',
                fontWeight: '800',
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: '14px',
              }}
            >
              02. DISCOVERY &amp; RESEARCH
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: textColor, fontWeight: '600' }}>
              User Intent &amp; Job-to-be-Done
            </h2>
          </div>

          <div
            style={{
              background: `linear-gradient(135deg, ${accentColor}, ${isSharrae ? '#EA580C' : isDynasty ? '#9D174D' : '#FF5A3C'})`,
              color: '#FFFFFF',
              borderRadius: '18px',
              padding: '32px',
              boxShadow: `0 12px 36px ${accentColor}30`,
              width: '100%',
            }}
          >
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', marginBottom: '12px', opacity: 0.9 }}>
              💡 TARGET USER PROFILE // JOB-TO-BE-DONE (JTBD)
            </div>
            <blockquote style={{ fontSize: '1.2rem', fontFamily: "'Fraunces', serif", fontStyle: 'italic', lineHeight: 1.5, margin: 0 }}>
              "{caseStudy?.hmwStatement ||
                'When seeking services, I want to quickly evaluate benefits, verify credibility, and reserve appointments with confidence.'}"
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
                background: `${accentColor}15`,
                border: `1px solid ${accentColor}40`,
                color: accentColor,
                fontSize: '12px',
                fontWeight: '800',
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: '14px',
              }}
            >
              03. CONVERSION STRATEGY &amp; ARCHITECTURE
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: textColor, fontWeight: '600' }}>
              Conversion Framework &amp; Taxonomy
            </h2>
          </div>

          <div style={{ background: cardBg, border: `2px solid ${accentColor}`, borderRadius: '18px', padding: '28px', width: '100%' }}>
            <div style={{ fontSize: '12px', color: accentColor, fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '10px' }}>
              // PLATFORM CONSTRAINTS &amp; PIVOTS
            </div>
            <p style={{ fontSize: '0.95rem', color: textMuted, margin: 0 }}>
              Developed a modular, component-based design layout fully compatible with platform constraints without fragile code.
            </p>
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
                background: `${accentColor}15`,
                border: `1px solid ${accentColor}40`,
                color: accentColor,
                fontSize: '12px',
                fontWeight: '800',
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: '14px',
              }}
            >
              04. BEFORE &amp; AFTER BREAKDOWN
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: textColor, fontWeight: '600' }}>
              Interface Optimization Cards
            </h2>
          </div>

          <div style={{ background: cardBg, border: `1px solid ${borderStroke}`, borderRadius: '18px', padding: '28px', width: '100%' }}>
            <p style={{ fontSize: '0.95rem', color: textMuted, margin: 0 }}>
              Refactored layout into high-contrast outcome headlines, bulleted key benefits, and prominent CTAs.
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
                background: `${accentColor}15`,
                border: `1px solid ${accentColor}40`,
                color: accentColor,
                fontSize: '12px',
                fontWeight: '800',
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: '14px',
              }}
            >
              05. MEASURABLE IMPACT &amp; ROADMAP
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: textColor, fontWeight: '600' }}>
              Measurable Project Impact
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', width: '100%' }}>
            <div style={{ background: cardBg, border: `2px solid ${accentColor}`, borderRadius: '18px', padding: '28px', textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', fontFamily: "'Fraunces', serif", color: accentColor, fontWeight: '700', lineHeight: 1 }}>
                {caseStudy?.quantitativeImpact?.metric?.split(' ')[0] || '100%'}
              </div>
              <div style={{ fontSize: '1rem', fontWeight: '700', color: textColor, marginTop: '8px' }}>
                Measured Impact
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
