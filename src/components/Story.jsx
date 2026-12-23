import { useEffect, useRef, useState } from 'react';
import PetFace from './PetFace.jsx';

// The visitor's side of the story, one line at a time. The stage stays put while the
// captions scroll past, and the companion reacts to what the visitor runs into.
export default function Story({ beats, frame = 'browser', ratio }) {
  const [at, setAt] = useState(0);
  const lines = useRef([]);

  useEffect(() => {
    const watch = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setAt(Number(e.target.dataset.beat));
        });
      },
      // Phones keep the stage on top, so the reading line sits lower there.
      { rootMargin: window.innerWidth < 861 ? '-72% 0px -26% 0px' : '-50% 0px -48% 0px' }
    );
    lines.current.forEach((el) => watch.observe(el));
    return () => watch.disconnect();
  }, []);

  return (
    <div className="story">
      <div className="story-lines">
        {beats.map((b, i) => (
          <p
            key={b.line}
            ref={(el) => {
              lines.current[i] = el;
            }}
            data-beat={i}
            className={i === at ? 'on' : ''}
          >
            {b.line}
          </p>
        ))}
      </div>
      <div className="story-stage">
        <div className={`story-frame story-${frame}`} style={{ aspectRatio: ratio }}>
          <div className="story-view">
            {beats.map((b, i) =>
              b.src ? (
                <img
                  key={b.line}
                  src={b.src}
                  alt={b.alt}
                  aria-hidden={i !== at}
                  className={i === at ? 'on' : ''}
                  style={{ '--zoom': b.zoom || 1, '--at': b.focus || '50% 0%', '--fit': b.fit || 'cover' }}
                />
              ) : (
                <div key={b.line} className={`story-custom ${i === at ? 'on' : ''}`} aria-hidden={i !== at}>
                  {b.scene}
                </div>
              )
            )}
          </div>
        </div>
        <span className="story-pet" key={at}>
          <PetFace mood={beats[at].mood} className="hop" />
        </span>
      </div>
    </div>
  );
}
