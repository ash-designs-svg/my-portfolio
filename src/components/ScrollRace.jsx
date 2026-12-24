import { useEffect, useRef, useState } from 'react';

const SPEED = 520; // screen pixels per second, the same for both phones
const PAGES = [
  { label: 'New page', note: 'About 4 screens', src: '/images/nmcd/w-mob-after.webp', height: 3335, alt: 'The redesigned mobile page, with one swipeable service card and shorter testimonials.' },
  { label: 'Old page', note: 'About 11 screens', src: '/images/nmcd/w-mob-before.webp', height: 8908, alt: 'The original mobile page, with every card and testimonial stacked.' },
];

// Visitors scroll each phone themselves. Play scrolls both at the same speed, and touching a phone hands control back.
export default function ScrollRace() {
  const phones = useRef([]);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return undefined;
    let frame;
    let last = performance.now();
    const at = phones.current.map((el) => el.scrollTop);
    const step = (now) => {
      const move = ((now - last) / 1000) * SPEED;
      last = now;
      let moving = false;
      phones.current.forEach((el, i) => {
        const end = el.scrollHeight - el.clientHeight;
        at[i] = Math.min(at[i] + move, end);
        el.scrollTop = at[i];
        if (at[i] < end) moving = true;
      });
      if (moving) frame = requestAnimationFrame(step);
      else setPlaying(false);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  const toggle = () => {
    const done = phones.current.every((el) => el.scrollTop >= el.scrollHeight - el.clientHeight - 2);
    if (!playing && done) phones.current.forEach((el) => { el.scrollTop = 0; });
    setPlaying(!playing);
  };
  const stop = () => setPlaying(false);

  return (
    <div className="race">
      <div className="race-phones">
        {PAGES.map((p, i) => (
          <figure key={p.label}>
            <div
              className="race-phone"
              ref={(el) => { phones.current[i] = el; }}
              tabIndex={0}
              role="region"
              aria-label={`${p.label}, scrollable`}
              onWheel={stop}
              onPointerDown={stop}
              onKeyDown={stop}
            >
              <img src={p.src} alt={p.alt} width="390" height={p.height} loading="lazy" />
            </div>
            <figcaption><strong>{p.label}</strong> {p.note}</figcaption>
          </figure>
        ))}
      </div>
      <p className="race-help">Scroll each phone, or play both at the same speed.</p>
      <button type="button" onClick={toggle}>{playing ? 'Pause' : 'Play both'}</button>
    </div>
  );
}
