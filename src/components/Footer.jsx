import { INSTAGRAM, LINKEDIN } from '../content.js';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer-row">
        <p>© 2026 Ashdeep Kaur Sehmbi</p>
        <p>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram</a>
        </p>
      </div>
    </footer>
  );
}
