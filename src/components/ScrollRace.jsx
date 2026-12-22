import { useEffect, useRef, useState } from 'react';

const SPEED = 1100; // page pixels per second, the same for both phones
const PAGES = [
  { label: 'New page', note: 'About 4 screens', src: '/images/nmcd/w-mob-after.webp', height: 3335, alt: 'The redesigned mobile page, with one swipeable service card and shorter testimonials.' },
  { label: 'Old page', note: 'About 11 screens', src: '/images/nmcd/w-mob-before.webp', height: 8908, alt: 'The original mobile page, with every card and testimonial stacked.' },
];

// Both pages scroll at the same speed, so the shorter one visibly finishes first.
export default function ScrollRace() {
  const ref = useRef(null);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setRun(1);
        seen.disconnect();
      },
      { threshold: 0.6 }
    );
    seen.observe(ref.current);
    return () => seen.disconnect();
  }, []);

  return (
    <div className="race" ref={ref}>
      <div className="race-phones">
        {PAGES.map((p) => (
          <figure key={p.label}>
            <div className="race-phone">
              <img
                key={run}
                className={run ? 'race-run' : ''}
                style={{ animationDuration: `${p.height / SPEED}s` }}
                src={p.src}
                alt={p.alt}
                width="390"
                height={p.height}
                loading="lazy"
              />
            </div>
            <figcaption><strong>{p.label}</strong> {p.note}</figcaption>
          </figure>
        ))}
      </div>
      <button type="button" onClick={() => setRun(run + 1)}>Scroll them again</button>
    </div>
  );
}
