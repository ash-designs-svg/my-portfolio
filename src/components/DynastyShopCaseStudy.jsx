import React, { useState } from 'react';
import {
  CheckCircle2, AlertTriangle, ArrowRight, ShieldCheck, Layers, Eye,
  Sparkles, RefreshCw, Zap, ExternalLink, HelpCircle, Filter, BookOpen,
  Calendar, Award, ChevronRight, Share2, Check, X
} from 'lucide-react';

export default function DynastyShopCaseStudy({ onClose }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [activeFilter, setActiveFilter] = useState('All');
  const [linkCopied, setLinkCopied] = useState(false);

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
      className="dynasty-case-study"
      style={{
        background: '#FFF5F7',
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
          background: 'rgba(255, 255, 255, 0.94)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: '1px solid #FBCFE8',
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
            <span>E-Commerce Accessibility</span>
            <ChevronRight size={14} />
            <span style={{ color: '#831843', fontWeight: '600' }}>The Dynasty Shop</span>
          </nav>

          {/* Quick Anchor Jump Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', overflowX: 'auto' }}>
            <button
              onClick={() => scrollToSection('ds-overview')}
              style={{
                background: 'none',
                border: 'none',
                color: '#831843',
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
              onClick={() => scrollToSection('ds-research')}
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
              Research
            </button>
            <button
              onClick={() => scrollToSection('ds-solutions')}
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
              Solutions &amp; Pivots
            </button>
            <button
              onClick={() => scrollToSection('ds-comparison')}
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
              onClick={() => scrollToSection('ds-impact')}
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
                  background: linkCopied ? 'rgba(16, 185, 129, 0.15)' : '#831843',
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
                    background: '#F1F5F9',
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
        <section id="ds-overview" style={{ marginBottom: '60px' }}>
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
                fontWeight: '700',
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: '14px',
                letterSpacing: '0.04em',
              }}
            >
              // FEATURED UX &amp; ACCESSIBILITY CASE STUDY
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
              The Dynasty Shop — Usability &amp; WCAG 2.1 Accessibility Overhaul
            </h1>
            <p style={{ fontSize: '1.2rem', color: '#334155', maxWidth: '880px', lineHeight: 1.6 }}>
              An end-to-end usability and WCAG 2.1 accessibility overhaul of The Dynasty Shop web platform to eliminate conversion friction, resolve navigation loops, and streamline service booking flows without requiring a costly total platform migration.
            </p>
          </div>

          {/* 4-Column Structured Metadata Card */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '20px',
              background: '#FFFFFF',
              border: '1px solid #FBCFE8',
              borderRadius: '18px',
              padding: '28px',
              boxShadow: '0 10px 30px rgba(131, 24, 67, 0.06)',
            }}
          >
            <div>
              <div style={{ fontSize: '12px', color: '#831843', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // MY ROLE
              </div>
              <div style={{ fontWeight: '700', color: '#0F172A', fontSize: '15px' }}>Lead UX Designer &amp; Usability Evaluator</div>
            </div>

            <div>
              <div style={{ fontSize: '12px', color: '#831843', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // TEAM &amp; STAKEHOLDERS
              </div>
              <div style={{ fontSize: '14px', color: '#334155' }}>
                Business Founder (Monique), UX Internship Supervisor (Nik-Keisha), NMCD Venture Team
              </div>
            </div>

            <div>
              <div style={{ fontSize: '12px', color: '#831843', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // TIMELINE
              </div>
              <div style={{ fontSize: '14px', color: '#334155', fontWeight: '600' }}>4 Weeks (July – August 2026)</div>
            </div>

            <div>
              <div style={{ fontSize: '12px', color: '#831843', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '6px' }}>
                // TOOLS USED
              </div>
              <div style={{ fontSize: '14px', color: '#334155' }}>
                Figma, NN/g Usability Framework, WebAIM Contrast Checker, HTML5/CSS3
              </div>
            </div>
          </div>

          {/* Core Problem Callout Box */}
          <div
            style={{
              marginTop: '28px',
              background: '#FFF0F4',
              borderLeft: '4px solid #831843',
              borderRadius: '12px',
              padding: '24px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#831843', fontWeight: '700', fontSize: '14px', marginBottom: '6px' }}>
              <AlertTriangle size={18} />
              <span>CORE PROBLEM &amp; CONVERSION FRICTION</span>
            </div>
            <p style={{ color: '#1E293B', fontSize: '1rem', lineHeight: 1.65 }}>
              High traffic drop-offs across catalog and booking funnels caused by low-contrast UI elements failing WCAG accessibility standards (e.g. 1.4:1 contrast ratios), misleading navigation loops (such as an unlinked "Home Page" card embedded inside the product grid), and fragmented service booking paths causing customer decision paralysis.
            </p>
          </div>
        </section>

        {/* 3. Discovery & Research */}
        <section id="ds-research" style={{ marginBottom: '60px' }}>
          <div style={{ marginBottom: '28px' }}>
            <span style={{ fontSize: '12px', color: '#831843', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700' }}>
              02 / DISCOVERY &amp; RESEARCH
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: '#0F172A', fontWeight: '600', marginTop: '4px' }}>
              Audit Findings &amp; User Intent
            </h2>
          </div>

          {/* Key Friction Points Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '32px' }}>
            <div style={{ background: '#FFFFFF', border: '1px solid #FBCFE8', borderRadius: '16px', padding: '24px' }}>
              <div style={{ color: '#991B1B', fontWeight: '700', fontSize: '14px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <AlertTriangle size={16} />
                <span>1. Low Contrast &amp; Inaccessibility</span>
              </div>
              <p style={{ fontSize: '0.94rem', color: '#334155' }}>
                Light pink backgrounds paired with thin white text resulted in a failing 1.4:1 contrast ratio. Unreadable all-caps condensed typography caused visitors to overlook primary call-to-action buttons.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', border: '1px solid #FBCFE8', borderRadius: '16px', padding: '24px' }}>
              <div style={{ color: '#991B1B', fontWeight: '700', fontSize: '14px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <RefreshCw size={16} />
                <span>2. Disorienting Navigation Loops</span>
              </div>
              <p style={{ fontSize: '0.94rem', color: '#334155' }}>
                The main product grid contained a dead-end "HOME PAGE" tile that routed users backward. Educational articles were intermixed with physical products without visual distinguishing badges.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', border: '1px solid #FBCFE8', borderRadius: '16px', padding: '24px' }}>
              <div style={{ color: '#991B1B', fontWeight: '700', fontSize: '14px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Layers size={16} />
                <span>3. Fragmented Booking Architecture</span>
              </div>
              <p style={{ fontSize: '0.94rem', color: '#334155' }}>
                Wellness services were split across competing sections with redundant CTAs pointing to the exact same scheduler, causing confusion and drop-offs prior to checkout.
              </p>
            </div>
          </div>

          {/* Job-To-Be-Done Blockquote */}
          <div
            style={{
              background: 'linear-gradient(135deg, #831843, #9D174D)',
              color: '#FFFFFF',
              borderRadius: '18px',
              padding: '32px',
              boxShadow: '0 12px 36px rgba(131, 24, 67, 0.18)',
              marginBottom: '36px',
            }}
          >
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', marginBottom: '12px', opacity: 0.9 }}>
              💡 TARGET USER PROFILE // JOB-TO-BE-DONE (JTBD)
            </div>
            <blockquote style={{ fontSize: '1.25rem', fontFamily: "'Fraunces', serif", fontStyle: 'italic', lineHeight: 1.5, marginBottom: '0' }}>
              "When seeking natural feminine wellness remedies or booking holistic care treatments, I want to quickly evaluate product benefits, verify safety information, and reserve appointments with confidence, so that I can maintain my wellness routine without navigating confusing steps or deciphering hard-to-read text."
            </blockquote>
          </div>

          {/* Design Goals Cards */}
          <div style={{ background: '#FFFFFF', border: '1px solid #FBCFE8', borderRadius: '18px', padding: '28px' }}>
            <h3 style={{ fontSize: '1.2rem', color: '#0F172A', fontWeight: '600', marginBottom: '18px' }}>
              Design Goals &amp; Success Metrics
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
              <div>
                <strong style={{ color: '#831843', display: 'block', marginBottom: '4px' }}>✓ Accessibility Standard</strong>
                <span style={{ fontSize: '0.92rem', color: '#334155' }}>100% WCAG 2.1 AA compliance (min 4.5:1 for body copy, 3:1 for UI elements).</span>
              </div>
              <div>
                <strong style={{ color: '#831843', display: 'block', marginBottom: '4px' }}>✓ Navigation Efficiency</strong>
                <span style={{ fontSize: '0.92rem', color: '#334155' }}>Zero circular loops; reduced time-to-cart across primary product lines.</span>
              </div>
              <div>
                <strong style={{ color: '#831843', display: 'block', marginBottom: '4px' }}>✓ Booking Conversion</strong>
                <span style={{ fontSize: '0.92rem', color: '#334155' }}>Consolidated appointment entry points into a single unified service catalog.</span>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Ideation, Exploration & Strategic Pivots */}
        <section id="ds-solutions" style={{ marginBottom: '60px' }}>
          <div style={{ marginBottom: '28px' }}>
            <span style={{ fontSize: '12px', color: '#831843', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700' }}>
              03 / IDEATION &amp; STRATEGIC PIVOTS
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: '#0F172A', fontWeight: '600', marginTop: '4px' }}>
              Taxonomy &amp; Pragmatic Constraints
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', marginBottom: '32px' }}>
            <div style={{ background: '#FFFFFF', border: '1px solid #FBCFE8', borderRadius: '18px', padding: '28px' }}>
              <h3 style={{ fontSize: '1.15rem', color: '#831843', fontWeight: '700', marginBottom: '12px' }}>
                Taxonomy Reorganization
              </h3>
              <p style={{ fontSize: '0.95rem', color: '#334155', lineHeight: 1.65 }}>
                Separated physical product collections from educational blog content. Replaced placeholder links with high-intent categories including <strong>Best Sellers</strong>, <strong>Cleansers</strong>, and <strong>Herbal Steams</strong>.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', border: '1px solid #FBCFE8', borderRadius: '18px', padding: '28px' }}>
              <h3 style={{ fontSize: '1.15rem', color: '#831843', fontWeight: '700', marginBottom: '12px' }}>
                Unified Service Menu
              </h3>
              <p style={{ fontSize: '0.95rem', color: '#334155', lineHeight: 1.65 }}>
                Reorganized treatments by user intent into clear categories: <strong>All Services</strong>, <strong>Yoni Steaming</strong>, <strong>Facials &amp; Skin</strong>, and <strong>Waxing &amp; Body</strong> for frictionless booking.
              </p>
            </div>
          </div>

          {/* Constraints & Pragmatic Pivots Callout Box */}
          <div
            style={{
              background: '#FFFFFF',
              border: '2px solid #831843',
              borderRadius: '18px',
              padding: '32px',
              boxShadow: '0 10px 30px rgba(131, 24, 67, 0.08)',
            }}
          >
            <div style={{ fontSize: '13px', color: '#831843', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textTransform: 'uppercase', marginBottom: '10px' }}>
              // CONSTRAINTS &amp; PRAGMATIC PIVOTS
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
              <div>
                <strong style={{ color: '#991B1B', display: 'block', fontSize: '1rem', marginBottom: '4px' }}>
                  Technical Constraint:
                </strong>
                <p style={{ fontSize: '0.92rem', color: '#334155' }}>
                  The client utilizes a standard website builder template without dedicated backend engineering support.
                </p>
              </div>

              <div>
                <strong style={{ color: '#831843', display: 'block', fontSize: '1rem', marginBottom: '4px' }}>
                  Pragmatic UX Pivot:
                </strong>
                <p style={{ fontSize: '0.92rem', color: '#334155' }}>
                  Avoided complex dynamic widgets; used CSS-level visual hierarchy, tag pills, and centralized scheduling CTAs maintainable natively.
                </p>
              </div>

              <div>
                <strong style={{ color: '#059669', display: 'block', fontSize: '1rem', marginBottom: '4px' }}>
                  Brand Design Choice:
                </strong>
                <p style={{ fontSize: '0.92rem', color: '#334155' }}>
                  Retained signature blush brand aesthetic while injecting a high-contrast deep berry accent (<code>#831843</code>) for full accessibility.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Before vs After Interactive/Comparison Cards */}
        <section id="ds-comparison" style={{ marginBottom: '60px' }}>
          <div style={{ marginBottom: '28px' }}>
            <span style={{ fontSize: '12px', color: '#831843', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700' }}>
              04 / TESTING &amp; BEFORE-VS-AFTER BREAKDOWN
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: '#0F172A', fontWeight: '600', marginTop: '4px' }}>
              Interface Iterations &amp; Fixes
            </h2>
          </div>

          <div style={{ display: 'grid', gap: '32px' }}>
            {/* Card 1: Homepage Hero & Product Grid */}
            <div
              style={{
                background: '#FFFFFF',
                border: '1px solid #FBCFE8',
                borderRadius: '20px',
                padding: '32px',
                boxShadow: '0 10px 30px rgba(131, 24, 67, 0.05)',
              }}
            >
              <h3 style={{ fontSize: '1.3rem', color: '#0F172A', fontWeight: '600', marginBottom: '18px' }}>
                1. Homepage Hero &amp; Product Grid Overhaul
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                {/* Before */}
                <div style={{ background: '#FFF0F4', border: '1px solid #FCA5A5', borderRadius: '14px', padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#991B1B', fontWeight: '700', fontSize: '13px', marginBottom: '10px' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#EF4444' }} />
                    <span>BEFORE REFACTORING</span>
                  </div>
                  <ul style={{ paddingLeft: '20px', fontSize: '0.92rem', color: '#475569', display: 'grid', gap: '6px' }}>
                    <li>Low-contrast white text overlaid directly on bright photographs (1.4:1 ratio).</li>
                    <li>Unlabelled video tiles placed inside product grids confusing shoppers.</li>
                    <li>Failing WCAG AA legibility standards across all mobile devices.</li>
                  </ul>
                </div>

                {/* After */}
                <div style={{ background: '#F0FDF4', border: '1px solid #86EFAC', borderRadius: '14px', padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#166534', fontWeight: '700', fontSize: '13px', marginBottom: '10px' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22C55E' }} />
                    <span>AFTER REFACTORING</span>
                  </div>
                  <ul style={{ paddingLeft: '20px', fontSize: '0.92rem', color: '#166534', display: 'grid', gap: '6px' }}>
                    <li>Added 20% dark tonal gradient overlay ensuring 7.8:1 text contrast ratio.</li>
                    <li>Introduced solid deep berry (<code>#831843</code>) call-to-action buttons.</li>
                    <li>Added content-type pill badges (e.g. <code>Guide</code>, <code>Video</code>) on media items.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Card 2: Shop Collection Page */}
            <div
              style={{
                background: '#FFFFFF',
                border: '1px solid #FBCFE8',
                borderRadius: '20px',
                padding: '32px',
                boxShadow: '0 10px 30px rgba(131, 24, 67, 0.05)',
              }}
            >
              <h3 style={{ fontSize: '1.3rem', color: '#0F172A', fontWeight: '600', marginBottom: '18px' }}>
                2. Shop Collection &amp; Category Filters
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                {/* Before */}
                <div style={{ background: '#FFF0F4', border: '1px solid #FCA5A5', borderRadius: '14px', padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#991B1B', fontWeight: '700', fontSize: '13px', marginBottom: '10px' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#EF4444' }} />
                    <span>BEFORE REFACTORING</span>
                  </div>
                  <ul style={{ paddingLeft: '20px', fontSize: '0.92rem', color: '#475569', display: 'grid', gap: '6px' }}>
                    <li>Generic stock photography with unlabelled items.</li>
                    <li>Dead-end looping "HOME PAGE" tile inside the shop grid routing users backward.</li>
                    <li>No product category filtering or sorting capabilities.</li>
                  </ul>
                </div>

                {/* After */}
                <div style={{ background: '#F0FDF4', border: '1px solid #86EFAC', borderRadius: '14px', padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#166534', fontWeight: '700', fontSize: '13px', marginBottom: '10px' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22C55E' }} />
                    <span>AFTER REFACTORING</span>
                  </div>
                  <ul style={{ paddingLeft: '20px', fontSize: '0.92rem', color: '#166534', display: 'grid', gap: '6px' }}>
                    <li>Eliminated dead-end loop card entirely; introduced high-intent "Best Sellers".</li>
                    <li>Added horizontal filter pills (<code>Cleansers</code>, <code>Oils</code>, <code>Herbal Steams</code>, <code>Bundles</code>).</li>
                    <li>Streamlined product card layout with clear price and add-to-cart triggers.</li>
                  </ul>
                </div>
              </div>

              {/* Live Interactive Category Filter Pill Preview */}
              <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid #F3F4F6' }}>
                <div style={{ fontSize: '12px', color: '#831843', fontWeight: '700', fontFamily: "'JetBrains Mono', monospace", marginBottom: '10px' }}>
                  // LIVE INTERACTIVE CATEGORY FILTER PILLS DEMO
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {['All', 'Best Sellers', 'Cleansers', 'Oils', 'Herbal Steams', 'Bundles'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveFilter(cat)}
                      style={{
                        padding: '6px 16px',
                        borderRadius: '100px',
                        border: activeFilter === cat ? '1px solid #831843' : '1px solid #CBD5E1',
                        background: activeFilter === cat ? '#831843' : '#FFFFFF',
                        color: activeFilter === cat ? '#FFFFFF' : '#334155',
                        fontSize: '12px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Card 3: Our Story Page */}
            <div
              style={{
                background: '#FFFFFF',
                border: '1px solid #FBCFE8',
                borderRadius: '20px',
                padding: '32px',
                boxShadow: '0 10px 30px rgba(131, 24, 67, 0.05)',
              }}
            >
              <h3 style={{ fontSize: '1.3rem', color: '#0F172A', fontWeight: '600', marginBottom: '18px' }}>
                3. Our Story Page &amp; Medical Disclaimer Integration
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                {/* Before */}
                <div style={{ background: '#FFF0F4', border: '1px solid #FCA5A5', borderRadius: '14px', padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#991B1B', fontWeight: '700', fontSize: '13px', marginBottom: '10px' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#EF4444' }} />
                    <span>BEFORE REFACTORING</span>
                  </div>
                  <ul style={{ paddingLeft: '20px', fontSize: '0.92rem', color: '#475569', display: 'grid', gap: '6px' }}>
                    <li>Abrupt text ending with no next-step guidance for readers.</li>
                    <li>Health disclaimer buried inside generic body copy paragraphs.</li>
                    <li>Zero conversion opportunities at the end of the brand narrative.</li>
                  </ul>
                </div>

                {/* After */}
                <div style={{ background: '#F0FDF4', border: '1px solid #86EFAC', borderRadius: '14px', padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#166534', fontWeight: '700', fontSize: '13px', marginBottom: '10px' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22C55E' }} />
                    <span>AFTER REFACTORING</span>
                  </div>
                  <ul style={{ paddingLeft: '20px', fontSize: '0.92rem', color: '#166534', display: 'grid', gap: '6px' }}>
                    <li>Styled medical disclaimer callout box ensuring trust and legal compliance.</li>
                    <li>Added bottom conversion banner: <em>"Experience Our Remedies — Shop Founder's Favorites"</em>.</li>
                    <li>Direct link connecting readers to high-converting best sellers.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Final Solution & Impact Metrics Grid */}
        <section id="ds-impact" style={{ marginBottom: '60px' }}>
          <div style={{ marginBottom: '28px' }}>
            <span style={{ fontSize: '12px', color: '#831843', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700' }}>
              05 / FINAL SOLUTION &amp; MEASURABLE IMPACT
            </span>
            <h2 style={{ fontSize: '2rem', fontFamily: "'Fraunces', serif", color: '#0F172A', fontWeight: '600', marginTop: '4px' }}>
              Project Outcomes &amp; Key Metrics
            </h2>
          </div>

          {/* 3 Prominent Metric KPI Counters */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '40px' }}>
            <div
              style={{
                background: '#FFFFFF',
                border: '2px solid #831843',
                borderRadius: '20px',
                padding: '32px',
                textAlign: 'center',
                boxShadow: '0 12px 36px rgba(131, 24, 67, 0.08)',
              }}
            >
              <div style={{ fontSize: '3rem', fontFamily: "'Fraunces', serif", color: '#831843', fontWeight: '700', lineHeight: 1 }}>
                100%
              </div>
              <div style={{ fontSize: '1.1rem', fontWeight: '700', color: '#0F172A', marginTop: '8px', marginBottom: '6px' }}>
                WCAG 2.1 AA Compliance
              </div>
              <p style={{ fontSize: '0.9rem', color: '#475569', margin: 0 }}>
                Raised button contrast ratios from a failing 1.4:1 to an accessible 7.8:1 across all site templates.
              </p>
            </div>

            <div
              style={{
                background: '#FFFFFF',
                border: '2px solid #831843',
                borderRadius: '20px',
                padding: '32px',
                textAlign: 'center',
                boxShadow: '0 12px 36px rgba(131, 24, 67, 0.08)',
              }}
            >
              <div style={{ fontSize: '3rem', fontFamily: "'Fraunces', serif", color: '#831843', fontWeight: '700', lineHeight: 1 }}>
                0%
              </div>
              <div style={{ fontSize: '1.1rem', fontWeight: '700', color: '#0F172A', marginTop: '8px', marginBottom: '6px' }}>
                Navigation Loops
              </div>
              <p style={{ fontSize: '0.9rem', color: '#475569', margin: 0 }}>
                100% elimination of circular links and dead-end shop grid cards, preventing user drop-offs.
              </p>
            </div>

            <div
              style={{
                background: '#FFFFFF',
                border: '2px solid #831843',
                borderRadius: '20px',
                padding: '32px',
                textAlign: 'center',
                boxShadow: '0 12px 36px rgba(131, 24, 67, 0.08)',
              }}
            >
              <div style={{ fontSize: '3rem', fontFamily: "'Fraunces', serif", color: '#831843', fontWeight: '700', lineHeight: 1 }}>
                100%
              </div>
              <div style={{ fontSize: '1.1rem', fontWeight: '700', color: '#0F172A', marginTop: '8px', marginBottom: '6px' }}>
                Stakeholder Buy-In
              </div>
              <p style={{ fontSize: '0.9rem', color: '#475569', margin: 0 }}>
                Delivered a fully documented heuristic evaluation report and clean HTML/CSS deployment blueprint.
              </p>
            </div>
          </div>

          {/* Solution Pillars */}
          <div style={{ background: '#FFFFFF', border: '1px solid #FBCFE8', borderRadius: '20px', padding: '32px', marginBottom: '36px' }}>
            <h3 style={{ fontSize: '1.25rem', color: '#0F172A', fontWeight: '600', marginBottom: '16px' }}>
              Core Solution Pillars
            </h3>
            <ul style={{ paddingLeft: '22px', fontSize: '0.98rem', color: '#334155', display: 'grid', gap: '10px' }}>
              <li>
                <strong>High-Contrast Accessible Design System:</strong> Built using solid <code>#831843</code> interactive components, accessible typography scale, and WCAG AA contrast tokens.
              </li>
              <li>
                <strong>Streamlined E-Commerce Taxonomy:</strong> Single-view treatment menu paired with objection-handling FAQ accordions and intuitive product filtering.
              </li>
              <li>
                <strong>Scannable Educational Resource Feed:</strong> Live keyword search and topic tag badges making wellness advice easy to browse.
              </li>
            </ul>
          </div>

          {/* Learnings & Future Roadmap */}
          <div style={{ background: '#FFF0F4', borderLeft: '4px solid #831843', borderRadius: '14px', padding: '24px' }}>
            <h4 style={{ fontSize: '1.1rem', color: '#831843', fontWeight: '700', marginBottom: '6px' }}>
              Key Learnings &amp; Next Steps
            </h4>
            <p style={{ fontSize: '0.95rem', color: '#334155', lineHeight: 1.6, marginBottom: '12px' }}>
              Tactical UX diagnostics often unlock significantly greater business ROI than costly complete platform rebuilds. By focusing on accessibility, visual hierarchy, and navigation flow, conversion bottlenecks were resolved swiftly.
            </p>
            <div style={{ fontSize: '0.9rem', color: '#831843', fontFamily: "'JetBrains Mono', monospace", fontWeight: '600' }}>
              🚀 Next Phase: A/B testing on PDP layouts and dynamic cart drawers.
            </div>
          </div>
        </section>
      </main>
    </article>
  );
}
