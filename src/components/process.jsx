import { useEffect, useRef, useState } from 'react';

// Adds a class the first time something scrolls into view, so a diagram can play once.
function useSeen() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        watch.disconnect();
      },
      { threshold: 0.45 }
    );
    watch.observe(ref.current);
    return () => watch.disconnect();
  }, []);
  return [ref, seen];
}

// A screenshot with numbered findings. Pick a number to read it.
export function Pins({ src, alt, ratio, pins }) {
  const [at, setAt] = useState(0);
  const [ref, seen] = useSeen();
  return (
    <div ref={ref} className={`pins ${seen ? 'seen' : ''}`}>
      <div className="pins-shot" style={{ aspectRatio: ratio }}>
        <img src={src} alt={alt} loading="lazy" />
        {pins.map((p, i) => (
          <button
            key={p.text}
            type="button"
            aria-pressed={i === at}
            aria-label={`Finding ${i + 1}: ${p.text}`}
            style={{ left: `${p.x}%`, top: `${p.y}%`, '--i': i }}
            onClick={() => setAt(i)}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setAt(i)}
          >
            <span>{i + 1}</span>
          </button>
        ))}
      </div>
      <p aria-live="polite"><strong>{at + 1}</strong> {pins[at].text}</p>
    </div>
  );
}

// What people said, on sticky notes.
export function Notes({ notes }) {
  const [ref, seen] = useSeen();
  return (
    <ul ref={ref} className={`sticky ${seen ? 'seen' : ''}`}>
      {notes.map((n, i) => (
        <li key={n} style={{ '--i': i }}>{n}</li>
      ))}
    </ul>
  );
}

// Every version of one screen, in order.
export function Versions({ versions, ratio }) {
  const [at, setAt] = useState(versions.length - 1);
  return (
    <div className="versions">
      <div className="versions-frame" style={{ aspectRatio: ratio }}>
        {versions.map((v, i) => (
          <img key={v.src} src={v.src} alt={v.alt} aria-hidden={i !== at} className={i === at ? 'on' : ''} loading="lazy" />
        ))}
      </div>
      <div className="versions-tabs" role="group" aria-label="Versions">
        {versions.map((v, i) => (
          <button key={v.name} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>{v.name}</button>
        ))}
      </div>
      <p aria-live="polite">{versions[at].note}</p>
    </div>
  );
}

// Fixes plotted by effort and impact.
export function Matrix({ fixes }) {
  const [ref, seen] = useSeen();
  return (
    <figure ref={ref} className={`matrix ${seen ? 'seen' : ''}`}>
      <div className="matrix-plot">
        {fixes.map((f, i) => (
          <span key={f.name} className={f.first ? 'first' : ''} style={{ left: `${f.x}%`, top: `${f.y}%`, '--i': i }}>{f.name}</span>
        ))}
      </div>
      <figcaption><span>Less effort</span><span>More effort</span></figcaption>
    </figure>
  );
}

// Two directions, with the one that went ahead marked.
export function Options({ options }) {
  return (
    <div className="options">
      {options.map((o) => (
        <figure key={o.name} className={o.chosen ? 'chosen' : ''}>
          <div tabIndex={0} role="group" aria-label={`${o.name}, scrollable screenshot`}>
            <img src={o.src} alt={o.alt} loading="lazy" />
          </div>
          <figcaption><strong>{o.name}</strong> {o.note}</figcaption>
        </figure>
      ))}
    </div>
  );
}

// Old pages gather into the new ones.
// One version of a site map. Filled or outlined boxes are pages, plain text is a section on that page.
export const SiteTree = ({ title, note, rows, after }) => (
  <figure className={`tree ${after ? 'tree-after' : ''}`}>
    <figcaption><strong>{title}</strong> {note}</figcaption>
    <ul>
      {rows.map(([name, items]) => (
        <li key={name}>
          <span className={after || !items ? 'page' : 'group'}>{name}</span>
          {items && <ul>{items.map((x) => <li key={x} className={after ? '' : 'page'}>{x}</li>)}</ul>}
        </li>
      ))}
    </ul>
  </figure>
);

// A long phone page cut at every screen, so anyone can count them.
export const Screens = ({ title, src, height, screen = 844 }) => {
  const count = Math.ceil(height / screen);
  return (
    <figure className="screens">
      <figcaption><strong>{title}</strong> {count} screens</figcaption>
      <ol aria-label={`${title}, shown as ${count} phone screens`}>
        {Array.from({ length: count }, (_, n) => (
          <li key={n}>
            <svg viewBox={`0 ${n * screen} 390 ${screen}`} aria-hidden="true"><image href={src} width="390" height={height} /></svg>
            {n + 1}
          </li>
        ))}
      </ol>
    </figure>
  );
};

export function Hours({ phases }) {
  const most = Math.max(...phases.map(([, h]) => h));
  const [ref, seen] = useSeen();
  return (
    <ul ref={ref} className={`hours ${seen ? 'seen' : ''}`}>
      {phases.map(([name, hours], i) => (
        <li key={name} style={{ '--h': hours / most, '--i': i }}><span>{name}</span><b><i>{hours} h</i></b></li>
      ))}
    </ul>
  );
}

// What testers or the audit found, how serious it was, and what changed.
export const Findings = ({ caption, rows }) => (
  <table className="findings">
    <caption>{caption}</caption>
    <thead><tr><th scope="col">What happened</th><th scope="col">How serious</th><th scope="col">What I did</th></tr></thead>
    <tbody>
      {rows.map(([what, level, did]) => (
        <tr key={what}><th scope="row">{what}</th><td>{level}</td><td>{did}</td></tr>
      ))}
    </tbody>
  </table>
);

export const Contrast = ({ label, items }) => (
  <ul className="contrast">
    {items.map((c) => (
      <li key={c.hex}>
        <span style={{ background: c.hex }}>{label}</span>
        <b>{c.ratio}</b>
        {c.verdict}
      </li>
    ))}
  </ul>
);
