import Footer from '../components/Footer.jsx';
import Header from '../components/Header.jsx';
import PetFace from '../components/PetFace.jsx';
import { work } from '../content.js';

export default function NotFound() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" className="lost shell">
        <PetFace mood="dizzy" className="lost-pet" />
        <div>
          <h1>This page isn’t here</h1>
          <p>The link may be old, or have a typo. My work is still where I left it:</p>
          <ul>
            {work.map((w) => (
              <li key={w.id}><a href={`/work/${w.id}`}>{w.client}</a></li>
            ))}
          </ul>
          <a className="button" href="/">Go to the home page</a>
        </div>
      </main>
      <Footer />
    </>
  );
}
