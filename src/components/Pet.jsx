import { useEffect, useRef, useState } from 'react';
import PetFace from './PetFace.jsx';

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
    <button ref={ref} type="button" className="pet" aria-label="Say hi to the pet" onClick={() => setHops(hops + 1)}>
      <PetFace key={`${mood}-${hops}`} mood={mood} eyesRef={eyes} className={hops || mood === 'happy' ? 'hop' : ''} />
      {hops > 0 && (
        <span key={hops} className="pet-heart" aria-hidden="true">
          <svg viewBox="0 0 24 22" width="28"><path d="M12 21 2.6 11.6A6 6 0 0 1 11 3l1 1 1-1a6 6 0 0 1 8.400 8.600z" fill="currentColor" /></svg>
        </span>
      )}
    </button>
  );
}
