import { useState } from 'react';

export default function Compare({ before, after, ratio, client }) {
  const [split, setSplit] = useState(50);
  return (
    <div className="compare" style={{ aspectRatio: ratio, '--split': `${split}%` }}>
      <img src={after.src} alt={after.alt} loading="lazy" />
      <img className="compare-before" src={before.src} alt={before.alt} loading="lazy" />
      <span className="compare-tag compare-tag-before" aria-hidden="true">Before</span>
      <span className="compare-tag compare-tag-after" aria-hidden="true">After</span>
      <span className="compare-line" aria-hidden="true"><i /></span>
      <input
        type="range"
        min="0"
        max="100"
        value={split}
        onChange={(e) => setSplit(Number(e.target.value))}
        aria-label={`Compare ${client} before and after`}
        aria-valuetext={`${split}% before, ${100 - split}% after`}
      />
    </div>
  );
}
