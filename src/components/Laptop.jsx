import { useState } from 'react';

// A laptop with a real page on its screen.
// On the home page, hovering scrolls it. With `scroll`, visitors scroll inside the screen themselves.
export default function Laptop({ screen, phone, scroll }) {
  const [moved, setMoved] = useState(false);
  const travel = Math.max(screen.h / screen.w - 0.625, 0); // page length beyond the first screen
  const canScroll = scroll && travel > 0.05;
  const area = (label) => ({ tabIndex: 0, role: 'region', 'aria-label': label });
  const loading = scroll ? { fetchPriority: 'high' } : { loading: 'lazy' };

  return (
    <div className={`laptop-set ${canScroll ? 'laptop-scroll' : ''}`}>
      <div className="laptop" style={{ '--time': `${(0.6 + travel * 2.4).toFixed(1)}s` }}>
        <div className="laptop-lid">
          <div
            className="laptop-screen"
            {...(canScroll ? { ...area('Full page, scrollable'), onScroll: () => setMoved(true) } : {})}
          >
            <img src={screen.src} alt={screen.alt} width={screen.w} height={screen.h} {...loading} />
          </div>
          {canScroll && <span className={`scroll-hint ${moved ? 'gone' : ''}`} aria-hidden="true">Scroll me</span>}
        </div>
        <div className="laptop-base" />
      </div>
      {phone && (
        <div className="mini-phone" {...(scroll ? area('Phone version, scrollable') : {})}>
          <img src={phone.src} alt={phone.alt} loading={scroll ? undefined : 'lazy'} />
        </div>
      )}
    </div>
  );
}
