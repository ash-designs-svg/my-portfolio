import { useState } from 'react';

const NOTES = [
  { x: -70, r: -18, d: 0 },
  { x: -20, r: 12, d: 0.12 },
  { x: 34, r: -8, d: 0.24 },
  { x: 82, r: 20, d: 0.36 },
];

export default function Play() {
  const [plays, setPlays] = useState(0);
  return (
    <section id="play" className="play" aria-labelledby="play-title">
      <div className="shell">
        <h2 id="play-title">Things I make to see if I can</h2>
        <div className="play-grid">
          <article className="petpal">
            <div className="petpal-photo">
              <div className="arch">
              <img
                key={plays}
                className={plays ? 'dance' : ''}
                src="/images/hobbies/exploring.webp"
                alt="PetPal in my hand: a small round screen showing a music player"
                width="800"
                height="800"
                loading="lazy"
              />
              </div>
              {plays > 0 && (
                <span key={`n${plays}`} className="notes" aria-hidden="true">
                  {NOTES.map((n) => (
                    <svg key={n.x} viewBox="0 0 24 24" style={{ '--x': `${n.x}px`, '--r': `${n.r}deg`, animationDelay: `${n.d}s` }}>
                      <path d="M9 4v11.200A3.500 3.500 0 1 0 11 18.300V8h7V4z" fill="currentColor" />
                    </svg>
                  ))}
                </span>
              )}
              <button type="button" onClick={() => setPlays(plays + 1)}>Play it a song</button>
            </div>
            <h3>PetPal</h3>
            <p>
              A pocket companion with a fish that sloshes when you tilt it and naps when
              you leave it alone. It tracks habits and runs your music. I built it on an ESP32-S3.
            </p>
            <a
              className="text-link"
              href="https://medium.com/@ashdeep.humber/tamogatchi-cd0d6e3054a9"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read how I built it<span className="sr-only"> on Medium (opens in a new tab)</span>
            </a>
            <a className="text-link" href="https://youtube.com/shorts/xpiRuIIIF9k" target="_blank" rel="noopener noreferrer">
              Watch it move<span className="sr-only"> on YouTube (opens in a new tab)</span>
            </a>
          </article>

          <article className="portal">
            <a className="arch" href="https://arrival.space/30884739_7009" target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
              <img src="/images/play-portal.webp" alt="" width="1200" height="630" loading="lazy" />
            </a>
            <h3>Stepping into Indian Craftsmanship</h3>
            <p>
              A 3D world in your browser. Leave a modern city through a time portal and climb down to
              a jade-coloured stepwell. Built in Arrival.Space.
            </p>
            <a className="text-link" href="https://arrival.space/30884739_7009" target="_blank" rel="noopener noreferrer">
              Step through the portal<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
