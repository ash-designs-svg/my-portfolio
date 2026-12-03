import React, { useState } from 'react';
import { Check, Send, Loader2, AlertCircle } from 'lucide-react';
import { CONTACT_EMAIL } from '../data/portfolioData';

export default function Contact({ data }) {
  const personalInfo = data?.personalInfo || {};

  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [honeypot, setHoneypot] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('idle'); // 'idle' | 'success' | 'error'
  const [errorDetail, setErrorDetail] = useState('');

  const mailtoSubject = encodeURIComponent(
    formData.name ? `Portfolio Inquiry from ${formData.name}` : 'New portfolio message'
  );
  const mailtoBody = encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
  );
  const mailtoFallbackHref = `mailto:${CONTACT_EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT_EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    if (honeypot) {
      setStatus('success');
      return;
    }

    setLoading(true);
    setStatus('idle');
    setErrorDetail('');

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 10000);

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _honey: honeypot,
          _subject: 'New portfolio message',
          _template: 'table',
        }),
      });

      const payload = await res.json().catch(() => null);
      const isAccepted =
        res.ok && payload?.success !== false && payload?.success !== 'false';

      if (isAccepted) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setErrorDetail(payload?.message || '');
        setStatus('error');
      }
    } catch (err) {
      setErrorDetail(err?.name === 'AbortError' ? 'The form service took too long to respond.' : '');
      setStatus('error');
    } finally {
      window.clearTimeout(timeoutId);
      setLoading(false);
    }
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
            <div className="eyebrow">07 / get in touch</div>
            <h2 style={{ fontSize: 'clamp(38px,6vw,84px)', lineHeight: 1, color: 'var(--text-main)' }}>
              Need a UX<br />
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                style={{
                  color: 'var(--text-main)',
                  backgroundImage: 'linear-gradient(var(--text-main), var(--text-main))',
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
                  e.currentTarget.style.color = 'var(--text-main)';
                  e.currentTarget.style.backgroundImage = 'linear-gradient(var(--text-main), var(--text-main))';
                }}
              >
                designer? Let's talk →
              </a>
            </h2>
          </div>

          {/* Links & Copy Column */}
          <div className="contact-side" style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
            <div>
              <div style={{ fontSize: '12px', color: 'var(--grey)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: '6px', fontWeight: '600' }}>
                Email Direct
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '15px', fontWeight: '500', color: 'var(--text-main)', minHeight: '24px', display: 'inline-flex', alignItems: 'center' }}
                >
                  {CONTACT_EMAIL}
                </a>

                <button
                  type="button"
                  className="contact-copy-btn"
                  onClick={handleCopyEmail}
                  style={{
                    padding: '4px 12px',
                    minHeight: '28px',
                    minWidth: '52px',
                    borderRadius: '100px',
                    border: '1px solid var(--line)',
                    background: copied ? 'rgba(16, 185, 129, 0.15)' : 'transparent',
                    color: copied ? 'var(--emerald)' : 'var(--coral)',
                    fontSize: '12px',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: '600',
                    cursor: 'pointer',
                  }}
                >
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>

            <div>
              <div style={{ fontSize: '12px', color: 'var(--grey)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: '6px', fontWeight: '600' }}>
                Resume / LinkedIn
              </div>
              <a
                href={personalInfo.linkedin || 'https://www.linkedin.com/in/ashdeepsehmbi/'}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '14px', color: 'var(--text-main)', minHeight: '24px', display: 'inline-flex', alignItems: 'center' }}
              >
                linkedin.com/in/ashdeepsehmbi ↗
              </a>
            </div>

            <div>
              <div style={{ fontSize: '12px', color: 'var(--grey)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: '6px', fontWeight: '600' }}>
                Instagram
              </div>
              <a
                href={personalInfo.instagram || 'https://www.instagram.com/ashdeepdesigns/'}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '14px', color: 'var(--text-main)', minHeight: '24px', display: 'inline-flex', alignItems: 'center' }}
              >
                @ashdeepdesigns ↗
              </a>
            </div>
          </div>
        </div>

        {/* Accessible Direct Message Form */}
        <div style={{ marginTop: '50px' }} className="reveal">
          <form
            onSubmit={handleSubmit}
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--glass-border)',
              borderRadius: '18px',
              padding: '36px',
              maxWidth: '720px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.06)',
            }}
          >
            <h3 style={{ fontSize: '1.35rem', marginBottom: '8px', color: 'var(--text-main)', fontWeight: 500 }}>
              Send a Quick Direct Message
            </h3>
            <p style={{ fontSize: '0.94rem', color: 'var(--text-muted)', marginBottom: '28px', lineHeight: 1.6 }}>
              Have a project in mind or want to collaborate? Fill in the details below and I'll respond directly to your inbox.
            </p>

            {/* Hidden honeypot field against automated spam */}
            <input
              type="text"
              name="_honey"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ display: 'none' }}
            />

            {status === 'success' && (
              <div
                role="status"
                aria-live="polite"
                style={{
                  padding: '14px 18px',
                  borderRadius: '12px',
                  background: 'rgba(16, 185, 129, 0.15)',
                  border: '1px solid rgba(16, 185, 129, 0.35)',
                  color: 'var(--text-main)',
                  fontSize: '0.92rem',
                  fontWeight: '600',
                  marginBottom: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <Check size={18} color="var(--emerald)" aria-hidden="true" />
                <span>Thank you! Your message has been sent. I&apos;ll reach back to you within 24 hours.</span>
              </div>
            )}

            {status === 'error' && (
              <div
                role="status"
                aria-live="polite"
                style={{
                  padding: '14px 18px',
                  borderRadius: '12px',
                  background: 'rgba(180, 35, 24, 0.12)',
                  border: '1px solid rgba(180, 35, 24, 0.38)',
                  color: 'var(--text-main)',
                  fontSize: '0.92rem',
                  fontWeight: '500',
                  marginBottom: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  flexWrap: 'wrap',
                }}
              >
                <AlertCircle size={18} color="var(--coral)" aria-hidden="true" />
                <span>
                  {errorDetail ? `${errorDetail} ` : 'Something went wrong sending the form. '}
                  You can{' '}
                  <a
                    href={mailtoFallbackHref}
                    style={{ color: 'var(--coral)', textDecoration: 'underline', fontWeight: 600 }}
                  >
                    email {CONTACT_EMAIL} directly
                  </a>
                  .
                </span>
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '20px' }}>
              {/* Name Field with Visible Label */}
              <div>
                <label
                  htmlFor="contact-name"
                  style={{
                    display: 'block',
                    fontSize: '13px',
                    fontWeight: '600',
                    color: 'var(--text-main)',
                    marginBottom: '6px',
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}
                >
                  Name <span style={{ color: 'var(--coral)' }}>*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  placeholder="e.g., Sarah Jenkins"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="contact-input"
                />
              </div>

              {/* Email Field with Visible Label */}
              <div>
                <label
                  htmlFor="contact-email"
                  style={{
                    display: 'block',
                    fontSize: '13px',
                    fontWeight: '600',
                    color: 'var(--text-main)',
                    marginBottom: '6px',
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}
                >
                  Email Address <span style={{ color: 'var(--coral)' }}>*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  placeholder="e.g., sarah@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="contact-input"
                />
              </div>
            </div>

            {/* Message Field with Visible Label */}
            <div style={{ marginBottom: '28px' }}>
              <label
                htmlFor="contact-message"
                style={{
                  display: 'block',
                  fontSize: '13px',
                  fontWeight: '600',
                  color: 'var(--text-main)',
                  marginBottom: '6px',
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
              >
                Message <span style={{ color: 'var(--coral)' }}>*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={4}
                placeholder="Hi Ashdeep, I'd love to discuss a UX design opportunity..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="contact-input"
                style={{ resize: 'vertical' }}
              />
            </div>

            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
              style={{
                padding: '12px 28px',
                fontSize: '14.5px',
              }}
            >
              {loading ? <Loader2 size={16} className="spin" /> : <Send size={16} />}
              <span>{loading ? 'Sending Message...' : 'Send Message'}</span>
            </button>
          </form>
        </div>

        {/* High-Contrast Footer Row */}
        <div
          className="footer-row"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '36px 0 16px',
            fontSize: '13.5px',
            color: 'var(--text-muted)',
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: '500',
          }}
        >
          <span style={{ color: 'var(--text-muted)' }}>© 2026 Ashdeep Kaur Sehmbi • All rights reserved</span>
          <div className="socials" style={{ display: 'flex', gap: '24px' }}>
            <a
              href="https://www.instagram.com/ashdeepdesigns/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--text-muted)', transition: 'color 0.2s ease', minHeight: '24px', display: 'inline-flex', alignItems: 'center' }}
              onMouseEnter={(e) => (e.target.style.color = 'var(--coral)')}
              onMouseLeave={(e) => (e.target.style.color = 'var(--text-muted)')}
            >
              Instagram ↗
            </a>
            <a
              href="https://www.linkedin.com/in/ashdeepsehmbi/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--text-muted)', transition: 'color 0.2s ease', minHeight: '24px', display: 'inline-flex', alignItems: 'center' }}
              onMouseEnter={(e) => (e.target.style.color = 'var(--coral)')}
              onMouseLeave={(e) => (e.target.style.color = 'var(--text-muted)')}
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
