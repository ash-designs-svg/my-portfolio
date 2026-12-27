import { useState } from 'react';
import { EMAIL, INSTAGRAM, LINKEDIN, RESUME } from '../content.js';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed
  const [failed, setFailed] = useState({ link: `mailto:${EMAIL}`, reason: '' });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const send = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    if (fields._honey) {
      setStatus('sent');
      return;
    }
    setStatus('sending');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({ ...fields, _subject: 'New portfolio message', _template: 'table' }),
      });
      const body = await res.json().catch(() => null);
      if (!res.ok || String(body?.success) === 'false') throw new Error(body?.message || `The form service answered ${res.status}.`);
      form.reset();
      setStatus('sent');
    } catch (err) {
      // Keep what they wrote, so the email link opens with the message already in it.
      const text = `${fields.message}\n\n${fields.name}`;
      setFailed({
        link: `mailto:${EMAIL}?subject=${encodeURIComponent('Message from your portfolio')}&body=${encodeURIComponent(text)}`,
        reason: err.name === 'AbortError' ? 'The form service took longer than 20 seconds.' : err.message,
      });
      setStatus('failed');
    } finally {
      clearTimeout(timer);
    }
  };

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="shell contact-grid">
        <div>
          <h2 id="contact-title">Have a spot on your design team?</h2>
          <p className="contact-lead">
            I’m open to student, internship and co-op roles in 2027. I’d love to hear what your team is working on.
          </p>
          <p className="contact-email">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <button type="button" onClick={copy}>{copied ? 'Copied' : 'Copy email'}</button>
          </p>
          <span className="sr-only" role="status">{copied ? 'Email address copied' : ''}</span>
          <p className="contact-links">
            <a href={RESUME} target="_blank" rel="noopener">Résumé</a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram</a>
          </p>
        </div>
        <form onSubmit={send}>
          <label>
            Your name
            <input name="name" autoComplete="name" required />
          </label>
          <label>
            Your email
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Message
            <textarea name="message" rows="5" required />
          </label>
          <input className="honey" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button type="submit" className="button" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending' : 'Send message'}
          </button>
          <p className="form-note">Your message is sent to my inbox by FormSubmit.</p>
          <p role="status">
            {status === 'sent' && 'Message sent. I’ll reply by email.'}
            {status === 'failed' && (
              <>
                Your message didn’t send. Please <a href={failed.link}>email it to me</a> instead. Your words are already in the email.
                {__SHOW_TODOS__ && <><br />Only on the preview: {failed.reason}</>}
              </>
            )}
          </p>
        </form>
      </div>
    </section>
  );
}
