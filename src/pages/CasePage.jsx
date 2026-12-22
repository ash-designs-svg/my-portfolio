import Footer from '../components/Footer.jsx';
import Header from '../components/Header.jsx';
import { work } from '../content.js';

export default function CasePage({ id, Study }) {
  const next = work[(work.findIndex((w) => w.id === id) + 1) % work.length];
  const open = (projectId) => window.location.assign(`/work/${projectId}`);
  return (
    <>
      <Header />
      <Study onClose={() => window.location.assign('/#work')} onSelectProjectId={open} />
      <aside className="next-project" aria-label="Next case study">
        <div className="shell">
          <p>Next case study: {next.client}</p>
          <a href={`/work/${next.id}`}>{next.title}</a>
        </div>
      </aside>
      <Footer />
    </>
  );
}
