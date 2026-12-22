import { useState } from 'react';

// Opens on the finished design. One button flips to the old version and back.
export default function Swap({ before, after, ratio }) {
  const [old, setOld] = useState(false);
  return (
    <div className="swap">
      <div className="swap-frame" style={{ aspectRatio: ratio }}>
        <img src={after.src} alt={after.alt} aria-hidden={old} className={old ? 'off' : ''} loading="lazy" />
        <img src={before.src} alt={before.alt} aria-hidden={!old} className={old ? '' : 'off'} loading="lazy" />
      </div>
      <button type="button" onClick={() => setOld(!old)}>
        {old ? 'Back to the new version' : 'Show the old version'}
      </button>
    </div>
  );
}
