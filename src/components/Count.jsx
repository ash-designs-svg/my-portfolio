import { useEffect, useRef, useState } from 'react';

// Counts up to a result the first time it's seen. The real value is always in the page.
export default function Count({ from = 0, to, decimals = 1 }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(to);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let frame;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min((now - start) / 1100, 1);
        setShown(from + (to - from) * (1 - (1 - t) ** 3));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    seen.observe(ref.current);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [from, to]);

  return (
    <>
      <span ref={ref} aria-hidden="true">{shown.toFixed(decimals)}</span>
      <span className="sr-only">{to.toFixed(decimals)}</span>
    </>
  );
}
