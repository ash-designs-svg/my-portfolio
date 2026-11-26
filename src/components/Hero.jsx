import React, { useEffect, useState } from 'react';

export default function Hero({ data }) {
  const personalInfo = data?.personalInfo || {};
  const roles = personalInfo.roles || [];
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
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
            className="hero-tag"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '13.5px',
              color: 'var(--coral)',
              fontWeight: '600',
              display: 'flex',
              gap: '10px',
              alignItems: 'center',
              marginBottom: '28px',
              opacity: animated ? 1 : 0,
              transform: animated ? 'translateY(0)' : 'translateY(14px)',
              transition: 'all .9s var(--ease)',
            }}
          >
            <span style={{ fontSize: '9px', color: 'var(--coral)' }}>●</span>
            {personalInfo.status || 'open to ux / product design roles'}
          </div>

          {/* Main Name Headline */}
          <h1
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 'clamp(48px, 6.5vw, 94px)',
              lineHeight: 0.98,
              fontWeight: 500,
              color: 'var(--text-main)',
              opacity: animated ? 1 : 0,
              transform: animated ? 'translateY(0)' : 'translateY(24px)',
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
              className="hero-roles"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '10px',
                marginTop: '28px',
                opacity: animated ? 1 : 0,
                transform: animated ? 'translateY(0)' : 'translateY(20px)',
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
            className="hero-quote"
            style={{
              marginTop: '34px',
              fontFamily: "'Fraunces', serif",
              fontStyle: 'italic',
              fontSize: '20px',
              color: 'var(--text-muted)',
              maxWidth: '440px',
              lineHeight: '1.5',
              opacity: animated ? 1 : 0,
              transform: animated ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all .9s var(--ease)',
            }}
          >
            {personalInfo.tagline || '“Designing intuitive, accessible digital experiences—backed by the technical fluency to bring them to life.”'}
          </p>
        </div>

        {/* Right Visual Headshot */}
        <div
          className="hero-visual"
          style={{
            position: 'relative',
            opacity: animated ? 1 : 0,
            transform: animated ? 'translateY(0) scale(1)' : 'translateY(30px) scale(.96)',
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
              aspectRatio: '3/3.7',
              borderRadius: '16px',
              overflow: 'hidden',
              border: '1px solid var(--line)',
              background: '#242429',
              boxShadow: 'var(--shadow-glow)',
            }}
          >
            <img
              src={personalInfo.headshotUrl || '/images/hero-portrait.png'}
              alt={personalInfo.name || 'Ashdeep Kaur Sehmbi'}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center top',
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
          fontSize: '11px',
          color: 'var(--text-dim)',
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
