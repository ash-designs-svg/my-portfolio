import { skills, tools } from '../content.js';

const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.5, strokeLinecap: 'round', strokeLinejoin: 'round' };

// Simple line icons drawn for this site. The parts with a class move on hover.
const ICONS = {
  testing: (
    <>
      <circle cx="17" cy="15" r="6" />
      <path d="M6 39c0-8 5-13 11-13 3 0 6 1 8 4" />
      <path className="move" d="M27 12h15v11H34l-5 5v-5h-2z" />
    </>
  ),
  access: (
    <>
      <circle cx="24" cy="24" r="17" />
      <path className="move" d="M24 7a17 17 0 0 1 0 34z" fill="currentColor" />
    </>
  ),
  structure: (
    <>
      <rect className="move" x="17" y="6" width="14" height="10" rx="2" />
      <path d="M24 16v8M10 32v-4a4 4 0 0 1 4-4h20a4 4 0 0 1 4 4v4M24 24v8" />
      <rect x="4" y="32" width="12" height="9" rx="2" />
      <rect x="18" y="32" width="12" height="9" rx="2" />
      <rect x="32" y="32" width="12" height="9" rx="2" />
    </>
  ),
  system: (
    <>
      <rect x="6" y="6" width="15" height="15" rx="3" />
      <circle className="move" cx="34.500" cy="13.500" r="7.500" />
      <path d="M13.500 27 22 42H5z" />
      <rect x="27" y="27" width="15" height="15" rx="3" fill="currentColor" />
    </>
  ),
  interface: (
    <>
      <rect x="5" y="8" width="38" height="28" rx="4" />
      <path d="M5 16h38M12 24h10M12 30h6" />
      <path className="move" d="m28 22 13 6-6 2-2 6z" fill="currentColor" />
    </>
  ),
  workshop: (
    <>
      <path d="M6 7h36M9 7v20h30V7" />
      <path className="move" d="m16 21 6-6 4 4 7-7" />
      <path d="M24 27v6M14 41l10-8 10 8" />
    </>
  ),
  design: <path className="move" d="m8 40 3-11L32 8l8 8-21 21zM27 13l8 8" />,
  research: (
    <>
      <circle className="move" cx="21" cy="21" r="13" />
      <path d="m31 31 10 10" />
    </>
  ),
  build: (
    <>
      <path d="M15 14 5 24l10 10M33 14l10 10-10 10" />
      <path className="move" d="m27 9-6 30" />
    </>
  ),
};

const Icon = ({ name }) => (
  <svg viewBox="0 0 48 48" aria-hidden="true" {...line}>{ICONS[name]}</svg>
);

export default function Skills() {
  return (
    <section id="skills" className="skills" aria-labelledby="skills-title">
      <div className="shell">
        <h2 id="skills-title">Skills, with proof</h2>
        <ul className="skill-grid">
          {skills.map((s) => (
            <li key={s.name}>
              <span className="skill-icon" style={{ background: s.tint }}><Icon name={s.icon} /></span>
              <h3>{s.name}</h3>
              <p>{s.proof}</p>
              <a href={s.href}>{s.link}</a>
            </li>
          ))}
        </ul>
        <h3 className="tools-title">Tools I use</h3>
        <div className="tools">
          {tools.map((t) => (
            <div key={t.name}>
              <h4><Icon name={t.icon} />{t.name}</h4>
              <ul>{t.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
