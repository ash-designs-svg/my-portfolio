import React, { useEffect, useState } from 'react';

export default function Hero({ data }) {
  const personalInfo = data?.personalInfo || {};
  const roles = personalInfo.roles || ['UX Designer', 'Accessibility (WCAG 2.1)', 'Design + Front-End'];
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setAnimated(true);
      return;
    }
    const timer = setTimeout(() => {
      setAnimated(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      className="hero"
      id="home"
      style={{
        position: 'relative',
        color: 'var(--text-main)',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '120px',
        paddingBottom: '60px',
        overflow: 'hidden',
      }}
    >
      <div className="wrap" style={{ width: '100%', display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: '60px', alignItems: 'center', position: 'relative', zIndex: 2 }}>
        {/* Left Copy Column */}
        <div className="hero-copy">
          {/* Status Tag */}
          <div
            className={`hero-tag hero-anim ${animated ? 'in' : ''}`}
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '13.5px',
              color: 'var(--coral)',
              fontWeight: '600',
              display: 'flex',
              gap: '10px',
              alignItems: 'center',
              marginBottom: '28px',
              transition: 'all .9s var(--ease)',
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: 'var(--coral)',
                display: 'inline-block',
                flexShrink: 0,
              }}
            />
            {personalInfo.status || 'open to ux / product design roles'}
          </div>

          {/* Main Name Headline */}
          <h1
            className={`hero-anim ${animated ? 'in' : ''}`}
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 'clamp(48px, 6.5vw, 94px)',
              lineHeight: 0.98,
              fontWeight: 500,
              color: 'var(--text-main)',
              transition: 'all .9s var(--ease)',
            }}
          >
            Ashdeep Kaur<br />
            <em
              style={{
                fontStyle: 'italic',
                fontWeight: 500,
                background: 'linear-gradient(100deg, var(--coral), var(--violet))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Sehmbi
            </em>
          </h1>

          {/* Roles */}
          {roles.length > 0 && (
            <div
              className={`hero-roles hero-anim ${animated ? 'in' : ''}`}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '10px',
                marginTop: '28px',
                transition: 'all .9s var(--ease)',
              }}
            >
              {roles.map((role, idx) => (
                <span
                  key={idx}
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '13px',
                    fontWeight: '500',
                    border: '1px solid var(--line)',
                    padding: '8px 16px',
                    borderRadius: '100px',
                    color: 'var(--text-main)',
                    background: 'var(--bg-card)',
                  }}
                >
                  {role}
                </span>
              ))}
            </div>
          )}

          {/* Quote */}
          <p
            className={`hero-quote hero-anim ${animated ? 'in' : ''}`}
            style={{
              marginTop: '34px',
              fontFamily: "'Fraunces', serif",
              fontStyle: 'italic',
              fontSize: '20px',
              color: 'var(--text-muted)',
              maxWidth: '440px',
              lineHeight: '1.5',
              transition: 'all .9s var(--ease)',
            }}
          >
            {personalInfo.tagline || '“Designing intuitive, accessible digital experiences—backed by the technical fluency to bring them to life.”'}
          </p>

          {/* Primary Actions */}
          <div
            className={`hero-actions hero-anim ${animated ? 'in' : ''}`}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '14px',
              marginTop: '30px',
              transition: 'all .9s var(--ease)',
            }}
          >
            <a href="#work" className="btn-primary">
              See case studies
            </a>
            <a
              href={personalInfo.resumeLink || personalInfo.linkedin || 'https://www.linkedin.com/in/ashdeepsehmbi/'}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              aria-label="View résumé on LinkedIn (opens in a new tab)"
            >
              View résumé on LinkedIn
            </a>
          </div>
        </div>

        {/* Right Visual Headshot */}
        <div
          className={`hero-visual hero-anim ${animated ? 'in' : ''}`}
          style={{
            position: 'relative',
            transition: 'all .9s var(--ease)',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            className="frame"
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '350px',
              aspectRatio: '720 / 889',
              borderRadius: '16px',
              overflow: 'hidden',
              border: '1px solid var(--line)',
              background: 'radial-gradient(circle at 50% 25%, rgba(255, 90, 60, 0.16), rgba(91, 61, 245, 0.14) 55%, var(--bg-secondary) 100%)',
              boxShadow: 'var(--shadow-glow)',
            }}
          >
            <img
              src={personalInfo.headshotUrl || '/images/hero-portrait.webp'}
              alt="Ashdeep Kaur Sehmbi"
              width={720}
              height={889}
              fetchPriority="high"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                objectPosition: 'bottom center',
              }}
            />
          </div>

          <div
            className="tagchip"
            style={{
              position: 'absolute',
              bottom: '-18px',
              left: '-18px',
              background: 'var(--bg-card-hover)',
              color: 'var(--text-main)',
              border: '1px solid var(--line)',
              padding: '12px 18px',
              borderRadius: '12px',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '12.5px',
              fontWeight: '600',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.25)',
            }}
          >
            {personalInfo.currentChip || '// currently building ESP32-S3 Tamagotchi Companion'}
          </div>
        </div>
      </div>

      {/* Animated Scroll Cue */}
      <div
        className="scroll-cue"
        style={{
          position: 'absolute',
          bottom: '30px',
          left: '50%',
          transform: 'translateX(-50%)',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '12px',
          color: 'var(--grey)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          zIndex: 2,
        }}
      >
        <span>scroll</span>
        <span
          className="line"
          style={{
            width: '1px',
            height: '34px',
            background: 'linear-gradient(var(--coral), transparent)',
            animation: 'scrollcue 1.8s infinite',
          }}
        />
      </div>
    </section>
  );
}
