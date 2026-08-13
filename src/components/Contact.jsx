import React, { useState } from 'react';
import { Mail, Check, Send } from 'lucide-react';

export default function Contact({ data }) {
  const personalInfo = data?.personalInfo || {};
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div
          className="contact-inner reveal"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 0.8fr',
            gap: '60px',
            alignItems: 'end',
            paddingBottom: '70px',
            borderBottom: '1px solid var(--line)',
          }}
        >
          {/* Headline Column */}
          <div>
            <div className="eyebrow">04 / get in touch</div>
            <h2 style={{ fontSize: 'clamp(38px,6vw,84px)', lineHeight: 1, color: 'var(--ink)' }}>
              Need a UX<br />
              <a
                href={`mailto:${personalInfo.email}`}
                style={{
                  color: 'var(--ink)',
                  backgroundImage: 'linear-gradient(var(--ink), var(--ink))',
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'bottom left',
                  backgroundSize: '100% 2px',
                  transition: 'all .4s var(--ease)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--coral)';
                  e.currentTarget.style.backgroundImage = 'linear-gradient(var(--coral), var(--coral))';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--ink)';
                  e.currentTarget.style.backgroundImage = 'linear-gradient(var(--ink), var(--ink))';
                }}
              >
                designer? Let's talk →
              </a>
            </h2>
          </div>

          {/* Links & Copy Column */}
          <div className="contact-side" style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
            <div>
              <div style={{ fontSize: '12px', color: 'var(--grey)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: '6px' }}>
                Email
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <a
                  href={`mailto:${personalInfo.email}`}
                  style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '15px', fontWeight: '500' }}
                >
                  {personalInfo.email}
                </a>

                <button
                  onClick={handleCopyEmail}
                  style={{
                    padding: '4px 10px',
                    borderRadius: '100px',
                    border: '1px solid var(--line)',
                    background: copied ? 'rgba(16, 185, 129, 0.15)' : 'transparent',
                    color: copied ? 'var(--accent-emerald)' : 'var(--coral)',
                    fontSize: '11px',
                    fontFamily: "'JetBrains Mono', monospace",
                    cursor: 'pointer',
                  }}
                >
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>

            <div>
              <div style={{ fontSize: '12px', color: 'var(--grey)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: '6px' }}>
                Resume / LinkedIn
              </div>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '14px', color: 'var(--ink)' }}
              >
                linkedin.com/in/ashdeepsehmbi ↗
              </a>
            </div>

            <div>
              <div style={{ fontSize: '12px', color: 'var(--grey)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: '6px' }}>
                Instagram
              </div>
              <a
                href={personalInfo.instagram || 'https://www.instagram.com/ashdeepdesigns/'}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '14px', color: 'var(--ink)' }}
              >
                @ashdeepdesigns ↗
              </a>
            </div>
          </div>
        </div>

        {/* Interactive Direct Message Form Drawer */}
        <div style={{ marginTop: '50px' }} className="reveal">
          <form
            onSubmit={handleSubmit}
            style={{
              background: 'var(--porcelain-dim)',
              border: '1px solid var(--line)',
              borderRadius: '16px',
              padding: '32px',
              maxWidth: '700px',
            }}
          >
            <h3 style={{ fontSize: '1.25rem', marginBottom: '20px', color: 'var(--ink)' }}>
              Or Send a Quick Direct Message
            </h3>

            {submitted && (
              <div
                style={{
                  padding: '12px 16px',
                  borderRadius: '100px',
                  background: 'rgba(16, 185, 129, 0.15)',
                  color: 'var(--accent-emerald)',
                  fontSize: '0.88rem',
                  fontWeight: '600',
                  marginBottom: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <Check size={16} />
                <span>Thank you! Your message has been prepared for Ashdeep.</span>
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
              <input
                type="text"
                required
                placeholder="Your Name *"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: '100px',
                  border: '1px solid var(--line)',
                  background: 'var(--porcelain)',
                  color: 'var(--ink)',
                  outline: 'none',
                  fontSize: '0.9rem',
                }}
              />

              <input
                type="email"
                required
                placeholder="Your Email *"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: '100px',
                  border: '1px solid var(--line)',
                  background: 'var(--porcelain)',
                  color: 'var(--ink)',
                  outline: 'none',
                  fontSize: '0.9rem',
                }}
              />
            </div>

            <textarea
              required
              rows={3}
              placeholder="Hi Ashdeep, I'd love to discuss..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              style={{
                width: '100%',
                padding: '12px 16px',
                borderRadius: '14px',
                border: '1px solid var(--line)',
                background: 'var(--porcelain)',
                color: 'var(--ink)',
                outline: 'none',
                fontSize: '0.9rem',
                marginBottom: '20px',
                resize: 'vertical',
              }}
            />

            <button type="submit" className="btn-primary">
              <Send size={16} />
              <span>Send Message</span>
            </button>
          </form>
        </div>

        {/* Site Footer Row */}
        <div
          className="footer-row"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '30px 0 10px',
            fontSize: '13px',
            color: 'var(--grey)',
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          <span>© Ashdeep Designs • all rights reserved</span>
          <div className="socials" style={{ display: 'flex', gap: '20px' }}>
            <a href="https://www.instagram.com/ashdeepdesigns/" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://www.linkedin.com/in/ashdeepsehmbi/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
  );
}
