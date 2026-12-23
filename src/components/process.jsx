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
export function Sitemap({ before, after }) {
  const [ref, seen] = useSeen();
  return (
    <div ref={ref} className={`sitemap ${seen ? 'seen' : ''}`}>
      <div>
        <strong>Before</strong>
        <ul>{before.map((p, i) => <li key={p} style={{ '--i': i }}>{p}</li>)}</ul>
      </div>
      <div className="sitemap-new">
        <strong>My plan</strong>
        <ul>{after.map((p, i) => <li key={p} style={{ '--i': i }}>{p}</li>)}</ul>
      </div>
    </div>
  );
}

export function Hours({ phases }) {
  const [ref, seen] = useSeen();
  return (
    <ul ref={ref} className={`hours ${seen ? 'seen' : ''}`}>
      {phases.map(([name, hours], i) => (
        <li key={name} style={{ '--h': hours, '--i': i }}><span>{name}</span><b>{hours} h</b></li>
      ))}
    </ul>
  );
}
