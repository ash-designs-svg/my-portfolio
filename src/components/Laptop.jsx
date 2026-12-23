// A laptop with a real page on its screen. Hovering or focusing scrolls through the page.
export default function Laptop({ screen, phone, eager }) {
  const travel = Math.max(screen.h / screen.w - 0.625, 0); // page length beyond the first screen
  return (
    <div className="laptop-set">
      <div className="laptop" style={{ '--time': `${(0.6 + travel * 2.4).toFixed(1)}s` }}>
        <div className="laptop-lid">
          <div className="laptop-screen">
            <img src={screen.src} alt={screen.alt} width={screen.w} height={screen.h} {...(eager ? { fetchPriority: 'high' } : { loading: 'lazy' })} />
          </div>
        </div>
        <div className="laptop-base" />
      </div>
      {phone && (
        <div className="mini-phone">
          <img src={phone.src} alt={phone.alt} loading={eager ? undefined : 'lazy'} />
        </div>
      )}
    </div>
  );
}
