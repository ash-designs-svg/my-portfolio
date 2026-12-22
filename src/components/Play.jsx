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
              <img
                key={plays}
                className={plays ? 'dance' : ''}
                src="/images/hobbies/exploring.webp"
                alt="PetPal in my hand: a small round screen showing a music player"
                width="800"
                height="800"
                loading="lazy"
              />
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
              A Tamagotchi-style companion I built on an ESP32-S3 board with a small round screen. This
              is its music player, in my hand.
            </p>
          </article>

          <article className="portal">
            <a href="https://arrival.space/30884739_7009" target="_blank" rel="noopener noreferrer">
              <span className="portal-arch">
                <img
                  src="/images/play-portal.webp"
                  alt="A modern street ending in a carved orange archway with a glowing circular portal inside it"
                  width="1200"
                  height="630"
                  loading="lazy"
                />
              </span>
              <h3>Stepping into Indian Craftsmanship</h3>
              <span className="portal-cta">Step through the portal<span className="sr-only"> (opens in a new tab)</span></span>
            </a>
            <p>
              A 3D world you can walk through in your browser. You leave a modern city through a time
              portal, pass carved timber havelis and royal pavilions, and end at the bottom of a
              jade-coloured stepwell. I made it in Arrival.Space for a third-year course at Humber.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
