import Compare from '../components/Compare.jsx';
import Contact from '../components/Contact.jsx';
import ContrastDemo from '../components/ContrastDemo.jsx';
import Footer from '../components/Footer.jsx';
import Header from '../components/Header.jsx';
import Photos from '../components/Photos.jsx';
import Play from '../components/Play.jsx';
import { education, experience, LINKEDIN, quotes, recognition, skills, work } from '../content.js';

const Entries = ({ items }) => (
  <ul className="entries">
    {items.map((e) => (
      <li key={e.role + e.org}>
        <p className="entry-when">{e.when}</p>
        <div>
          <h4>{e.role}</h4>
          <p className="entry-org">{e.org}</p>
          <p>{e.what}</p>
        </div>
      </li>
    ))}
  </ul>
);

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="shell hero-row">
            <div className="hero-copy">
              <h1 id="hero-title">I fix websites that are hard to read and harder to use.</h1>
              <p>
                I'm Ashdeep Kaur Sehmbi, a UX designer in Toronto who started out as a programmer. I
                audit and redesign sites for small businesses and non‑profits.
              </p>
              <p className="hero-actions">
                <a className="button" href="#work">See my work</a>
                <a className="text-link" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                  Résumé on LinkedIn
                </a>
              </p>
            </div>
            <img
              className="hero-portrait"
              src="/images/hero-portrait.webp"
              alt="Ashdeep smiling, wearing a dark teal blazer"
              width="720"
              height="889"
              fetchPriority="high"
            />
          </div>
        </section>

        <ContrastDemo />

        <section id="work" className="work" aria-labelledby="work-title">
          <div className="shell">
            <h2 id="work-title">Real clients, real constraints</h2>
            <p className="section-lead">Drag across the before and after screens to see what changed.</p>
            {work.map((w) => (
              <article key={w.id} className="project">
                <div className="project-copy">
                  <p className="project-client">{w.client}</p>
                  <h3><a href={`/work/${w.id}`}>{w.title}</a></h3>
                  <p>{w.summary}</p>
                  <p className="project-result">{w.result}</p>
                  <p className="project-role">{w.role}</p>
                  <a className="text-link" href={`/work/${w.id}`}>
                    Read the case study<span className="sr-only">: {w.client}</span>
                  </a>
                </div>
                {w.before ? (
                  <Compare {...w} />
                ) : (
                  <div className="compare" style={{ aspectRatio: w.ratio }}>
                    <img src={w.image.src} alt={w.image.alt} loading="lazy" />
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <Play />

        <section id="about" className="about" aria-labelledby="about-title">
          <div className="shell">
            <h2 id="about-title">Most designers start with a sketch. I started with a compiler.</h2>
            <div className="about-bio">
              <p>
                I studied computer programming at Sheridan, then moved to user experience design at
                Humber because I wanted technology to feel human and work for everyone.
              </p>
              <p>
                I don't just design how an interface looks. I understand the code that makes it run, so I
                can design fixes that small teams can build and maintain with the tools they have.
              </p>
            </div>
            <Photos />

            <div className="record">
              <h3>Experience</h3>
              <Entries items={experience} />
              <h3>Education</h3>
              <Entries items={education} />
              <h3>Skills</h3>
              <dl className="skills">
                {skills.map((s) => (
                  <div key={s.name}>
                    <dt>{s.name}</dt>
                    <dd>{s.items}</dd>
                  </div>
                ))}
              </dl>
              <h3>Recognition and certificates</h3>
              <ul className="recognition">
                {recognition.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section className="quotes" aria-labelledby="quotes-title">
          <div className="shell">
            <h2 id="quotes-title">What clients say</h2>
            <div className="quotes-grid">
              {quotes.map((q) => (
                <figure key={q.name}>
                  <blockquote>{q.text}</blockquote>
                  <figcaption>
                    <strong>{q.name}</strong>
                    {q.role} ({q.source})
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
