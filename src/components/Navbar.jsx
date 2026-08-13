import React, { useState, useEffect } from 'react';
import { Sun, Moon, Sliders, Menu, X } from 'lucide-react';

export default function Navbar({ data, theme, toggleTheme, openCustomizer }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Case Studies', href: '#work' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      id="siteHeader"
      className={scrolled ? 'scrolled' : ''}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: scrolled ? '14px 0' : '22px 0',
        transition: 'padding .35s var(--ease), background .35s var(--ease), border-color .35s var(--ease)',
        background: scrolled ? 'var(--bg-card)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px) saturate(140%)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(16px) saturate(140%)' : 'none',
        borderBottom: scrolled ? '1px solid var(--line)' : '1px solid transparent',
      }}
    >
      {/* Auto Layout Responsive Container */}
      <nav
        className="wrap"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '24px',
        }}
      >
        {/* Brand Logo */}
        <a
          href="#home"
          className="logo"
          style={{
            fontFamily: "'Fraunces', serif",
            fontSize: '20px',
            fontWeight: '600',
            letterSpacing: '-0.01em',
            color: 'var(--text-main)',
            display: 'flex',
            alignItems: 'center',
            gap: '2px',
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          Ashdeep<span style={{ color: 'var(--coral)' }}>.</span>Designs
        </a>

        {/* Desktop Nav Links & Action Badges Container (VISIBLE ON DESKTOP ONLY) */}
        <div className="desktop-nav">
          <div style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                style={{
                  fontSize: '14px',
                  fontWeight: '500',
                  position: 'relative',
                  padding: '4px 0',
                  color: 'var(--text-main)',
                  whiteSpace: 'nowrap',
                }}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Action Control Badges */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginLeft: '16px' }}>
            <a
              className="resume-btn"
              href={data?.personalInfo?.resumeLink || 'https://www.linkedin.com/in/ashdeepsehmbi/'}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                border: '1px solid var(--text-main)',
                borderRadius: '100px',
                padding: '7px 18px',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '12px',
                color: 'var(--text-main)',
                transition: 'all .3s var(--ease)',
                whiteSpace: 'nowrap',
                display: 'inline-flex',
                alignItems: 'center',
              }}
            >
              Resume ↗
            </a>

            {/* Dark / Light Theme Switcher */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle Dark / Light Theme"
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'rgba(255, 90, 60, 0.1)',
                border: '1px solid rgba(255, 90, 60, 0.3)',
                color: 'var(--coral)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                flexShrink: 0,
              }}
              title={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            {/* Customizer Drawer Button */}
            <button
              onClick={openCustomizer}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 14px',
                borderRadius: '100px',
                background: 'rgba(56, 189, 248, 0.1)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                color: 'var(--cyan)',
                fontSize: '11.5px',
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: '500',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
              title="Customize Portfolio Data"
            >
              <Sliders size={13} />
              <span>Customize</span>
            </button>
          </div>
        </div>

        {/* Mobile Controls & Hamburger Icon (VISIBLE ON MOBILE ONLY) */}
        <div className="mobile-controls">
          <button
            onClick={toggleTheme}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'rgba(255, 90, 60, 0.1)',
              border: '1px solid rgba(255, 90, 60, 0.3)',
              color: 'var(--coral)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Mobile Navigation"
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-main)',
              cursor: 'pointer',
              padding: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {mobileMenuOpen ? <X size={26} color="var(--coral)" /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Drawer Overlay */}
        {mobileMenuOpen && (
          <div className="nav-mobile-drawer">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={handleNavClick}
                style={{
                  fontSize: '18px',
                  fontWeight: '600',
                  color: 'var(--text-main)',
                  padding: '8px 0',
                  borderBottom: '1px solid var(--line)',
                }}
              >
                {link.name}
              </a>
            ))}

            <a
              href={data?.personalInfo?.resumeLink || 'https://www.linkedin.com/in/ashdeepsehmbi/'}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavClick}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '12px 20px',
                borderRadius: '100px',
                border: '1px solid var(--coral)',
                color: 'var(--coral)',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '14px',
                marginTop: '12px',
              }}
            >
              Resume ↗
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openCustomizer();
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '12px 20px',
                borderRadius: '100px',
                background: 'rgba(56, 189, 248, 0.15)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                color: 'var(--cyan)',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '14px',
                cursor: 'pointer',
              }}
            >
              <Sliders size={16} />
              <span>Customize Site</span>
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
