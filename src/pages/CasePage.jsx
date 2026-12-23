import Footer from '../components/Footer.jsx';
import Header from '../components/Header.jsx';
import PetFace from '../components/PetFace.jsx';
import { cases } from '../cases/index.js';
import { work } from '../content.js';

export default function CasePage({ id }) {
  const at = work.findIndex((w) => w.id === id);
  const w = work[at];
  const next = work[(at + 1) % work.length];
  const Body = cases[id];
  return (
    <div className="case" style={{ '--hero': w.tint, '--on-hero': '#08383d' }}>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <section className="case-hero">
          <div className="shell">
            <p className="case-client">{w.client}</p>
            <h1>{w.title}</h1>
            <p className="case-role">{w.role}</p>
            <div className="case-final">
              <img src={w.final.src} alt={w.final.alt} width={w.final.w} height={w.final.h} fetchPriority="high" />
              {w.phone && (
                <span className="case-phone"><img src={w.phone.src} alt={w.phone.alt} /></span>
              )}
            </div>
            <p className="case-caption">
              {w.final.caption}
              {w.live && (
                <>
                  {' '}
                  <a href={w.live} target="_blank" rel="noopener noreferrer">{w.liveLabel || 'Visit the site'}</a>
                </>
              )}
            </p>
          </div>
        </section>
        <Body />
      </main>
      <aside className="next-project" aria-label="Next case study">
        <div className="shell">
          <div>
            <p>Next: {next.client}</p>
            <a href={`/work/${next.id}`}>{next.title}</a>
          </div>
          <PetFace mood="curious" className="next-pet" />
        </div>
      </aside>
      <Footer />
    </div>
  );
}
