import { useRef, useState } from 'react';
import { photos } from '../content.js';

export default function Photos() {
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  const photo = photos[index];
  const step = (by) => setIndex((index + by + photos.length) % photos.length);

  return (
    <>
      <ul className="photos">
        {photos.map((p, i) => (
          <li key={p.src}>
            <button
              type="button"
              aria-label={`View larger: ${p.caption}`}
              onClick={() => {
                setIndex(i);
                dialog.current.showModal();
              }}
            >
              <img src={p.src} alt={p.alt} width="800" height="800" loading="lazy" />
            </button>
            <p>{p.caption}</p>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Photo"
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1);
          if (e.key === 'ArrowLeft') step(-1);
        }}
      >
        <div>
          <img src={photo.src} alt={photo.alt} width="800" height="800" loading="lazy" />
          <p aria-live="polite">{photo.caption}</p>
          <div className="lightbox-actions">
            <button type="button" onClick={() => step(-1)}>Previous</button>
            <button type="button" onClick={() => step(1)}>Next</button>
            <button type="button" onClick={() => dialog.current.close()}>Close</button>
          </div>
        </div>
      </dialog>
    </>
  );
}
