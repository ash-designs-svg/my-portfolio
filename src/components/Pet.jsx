import { useEffect, useRef, useState } from 'react';

const MOUTHS = {
  squint: 'M88 128 q6 -7 12 0 t12 0',
  unsure: 'M88 127 L112 127',
  happy: 'M82 120 Q100 142 118 120',
};

// A little round-screen companion. Its eyes follow the pointer; tap it to say hi.
export default function Pet({ mood }) {
  const ref = useRef(null);
  const eyes = useRef(null);
  const [hops, setHops] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const look = (e) => {
      const box = ref.current?.getBoundingClientRect();
      if (!box || !eyes.current) return;
      const dx = e.clientX - (box.left + box.width / 2);
      const dy = e.clientY - (box.top + box.height / 2);
      const far = Math.hypot(dx, dy) || 1;
      const pull = Math.min(far / 25, 9);
      eyes.current.style.transform = `translate(${(dx / far) * pull}px, ${(dy / far) * pull}px)`;
    };
    window.addEventListener('pointermove', look, { passive: true });
    return () => window.removeEventListener('pointermove', look);
  }, []);

  return (
    <button ref={ref} type="button" className={`pet pet-${mood}`} aria-label="Say hi to the pet" onClick={() => setHops(hops + 1)}>
      <svg key={`${mood}-${hops}`} viewBox="0 0 200 200" className={hops || mood === 'happy' ? 'hop' : ''} aria-hidden="true">
        <rect x="191" y="84" width="8" height="32" rx="4" className="pet-crown" />
        <circle cx="100" cy="100" r="94" className="pet-case" />
        <circle cx="100" cy="100" r="80" className="pet-screen" />
        <g className="pet-cheeks">
          <ellipse cx="54" cy="118" rx="10" ry="6" />
          <ellipse cx="146" cy="118" rx="10" ry="6" />
        </g>
        <g ref={eyes} className="pet-look">
          <g className="pet-eyes">
            <rect x="60" y="72" width="20" height="34" rx="10" />
            <rect x="120" y="72" width="20" height="34" rx="10" />
          </g>
          <path d={MOUTHS[mood]} className="pet-mouth" />
        </g>
      </svg>
      {hops > 0 && (
        <span key={hops} className="pet-heart" aria-hidden="true">
          <svg viewBox="0 0 24 22" width="28"><path d="M12 21 2.6 11.6A6 6 0 0 1 11 3l1 1 1-1a6 6 0 0 1 8.400 8.600z" fill="currentColor" /></svg>
        </span>
      )}
    </button>
  );
}
