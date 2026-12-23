const MOUTHS = {
  squint: 'M88 128 q6 -7 12 0 t12 0',
  unsure: 'M88 127 L112 127',
  happy: 'M82 120 Q100 142 118 120',
  curious: 'M95 127 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0',
  dizzy: 'M84 130 q8 -10 16 0 t16 0',
  sleepy: 'M92 128 Q100 133 108 128',
};

// The brand companion. Moods: curious, unsure, squint, dizzy, sleepy, happy.
export default function PetFace({ mood, eyesRef, className }) {
  return (
    <svg viewBox="0 0 200 200" className={`pet-svg pet-${mood} ${className || ''}`} aria-hidden="true">
      <rect x="189" y="84" width="9" height="32" rx="4" className="pet-crown" />
      <circle cx="100" cy="100" r="92" className="pet-case" />
      <circle cx="100" cy="100" r="80" className="pet-screen" />
      <g className="pet-cheeks">
        <ellipse cx="54" cy="118" rx="10" ry="6" />
        <ellipse cx="146" cy="118" rx="10" ry="6" />
      </g>
      <g ref={eyesRef} className="pet-look">
        {mood === 'dizzy' ? (
          <path className="pet-cross" d="M59 78 L81 100 M81 78 L59 100 M119 78 L141 100 M141 78 L119 100" />
        ) : (
          <g className="pet-eyes">
            <rect x="60" y="72" width="20" height="34" rx="10" />
            <rect x="120" y="72" width="20" height="34" rx="10" />
          </g>
        )}
        <path d={MOUTHS[mood]} className="pet-mouth" />
      </g>
    </svg>
  );
}
