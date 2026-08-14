import React, { useState } from 'react';
import { Mail, Check, Send, Loader2 } from 'lucide-react';

export default function Contact({ data }) {
  const personalInfo = data?.personalInfo || {};
  const targetEmail = personalInfo.email || 'ashdeep.humber@gmail.com';

  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(targetEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Submit via FormSubmit AJAX endpoint directly to ashdeep.humber@gmail.com
      const res = await fetch(`https://formsubmit.co/ajax/${targetEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `New Portfolio Inquiry from ${formData.name}`,
          _template: 'table',
        }),
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        triggerMailto();
      }
    } catch (err) {
      triggerMailto();
    } finally {
      setLoading(false);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', email: '', message: '' });
      }, 5000);
    }
  };

  const triggerMailto = () => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
    setSubmitted(true);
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
            <h2 style={{ fontSize: 'clamp(38px,6vw,84px)', lineHeight: 1, color: 'var(--text-main)' }}>
              Need a UX<br />
              <a
                href={`mailto:${targetEmail}`}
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
              <div style={{ fontSize: '12px', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: '6px', fontWeight: '600' }}>
                Email Direct
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <a
                  href={`mailto:${targetEmail}`}
                  style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '15px', fontWeight: '500', color: 'var(--text-main)' }}
                >
                  {targetEmail}
                </a>

                <button
                  onClick={handleCopyEmail}
                  style={{
                    padding: '4px 12px',
                    borderRadius: '100px',
                    border: '1px solid var(--line)',
                    background: copied ? 'rgba(16, 185, 129, 0.15)' : 'transparent',
                    color: copied ? 'var(--emerald)' : 'var(--coral)',
                    fontSize: '11px',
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
              <div style={{ fontSize: '12px', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: '6px', fontWeight: '600' }}>
                Resume / LinkedIn
              </div>
              <a
                href={personalInfo.linkedin || 'https://www.linkedin.com/in/ashdeepsehmbi/'}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '14px', color: 'var(--text-main)' }}
              >
                linkedin.com/in/ashdeepsehmbi ↗
              </a>
            </div>

            <div>
              <div style={{ fontSize: '12px', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: '6px', fontWeight: '600' }}>
                Instagram
              </div>
              <a
                href={personalInfo.instagram || 'https://www.instagram.com/ashdeepdesigns/'}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '14px', color: 'var(--text-main)' }}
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

            {submitted && (
              <div
                style={{
                  padding: '14px 18px',
                  borderRadius: '12px',
                  background: 'rgba(16, 185, 129, 0.15)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  color: 'var(--emerald)',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  marginBottom: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <Check size={18} />
                <span>Thank you! Your message has been sent successfully.</span>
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
                opacity: loading ? 0.7 : 1,
                cursor: loading ? 'wait' : 'pointer',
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
              style={{ color: 'var(--text-muted)', transition: 'color 0.2s ease' }}
              onMouseEnter={(e) => (e.target.style.color = 'var(--coral)')}
              onMouseLeave={(e) => (e.target.style.color = 'var(--text-muted)')}
            >
              Instagram ↗
            </a>
            <a
              href="https://www.linkedin.com/in/ashdeepsehmbi/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--text-muted)', transition: 'color 0.2s ease' }}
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
