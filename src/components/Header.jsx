import { useEffect, useState } from 'react';
import Cursor from './Cursor.jsx';
import Logo from './Logo.jsx';

const LINKS = [
  ['Work', '/#work'],
  ['Skills', '/#skills'],
  ['Play', '/#play'],
  ['About', '/#about'],
  ['Contact', '/#contact'],
];

export default function Header() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === 'dark');
  }, []);

  const toggle = () => {
    const next = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('ashdeep_theme', next);
    } catch {
      // Private browsing: the choice just won't be remembered.
    }
    setDark(!dark);
  };

  return (
    <header className="site-header">
      <div className="shell site-header-row">
        <a className="logo" href="/"><Logo /></a>
        <nav aria-label="Main">
          {LINKS.map(([name, href]) => (
            <a key={name} href={href}>{name}</a>
          ))}
        </nav>
        <button type="button" className="theme" aria-pressed={dark} onClick={toggle}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
          </svg>
          <span className="sr-only">Dark mode</span>
        </button>
      </div>
      <Cursor />
    </header>
  );
}
