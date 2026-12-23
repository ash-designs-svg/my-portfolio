import PetFace from '../components/PetFace.jsx';
import Story from '../components/Story.jsx';

export const Problem = ({ beats, frame, ratio }) => (
  <section className="case-part" aria-labelledby="problem">
    <div className="shell">
      <h2 id="problem">Problem</h2>
      <Story beats={beats} frame={frame} ratio={ratio} />
    </div>
  </section>
);

export const Solution = ({ children }) => (
  <section className="case-part case-solution" aria-labelledby="solution">
    <div className="shell">
      <h2 id="solution">Solution</h2>
      {children}
    </div>
  </section>
);

export const Decision = ({ title, text, layout = 'stack', children }) => (
  <div className={`decision decision-${layout}`}>
    <div className="decision-copy">
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
    <div className="decision-visual">{children}</div>
  </div>
);

export const Result = ({ stat, lead, text, quote, by, next }) => (
  <section className="case-result" aria-labelledby="result">
    <div className="shell case-result-row">
      <div>
        <h2 id="result">Result</h2>
        {stat && <p className="case-stat">{stat}</p>}
        <p className={stat ? 'case-lead' : 'case-statement'}>{lead}</p>
        <p className="case-result-text">{text}</p>
      </div>
      <PetFace mood="happy" className="case-result-pet" />
      <figure>
        <blockquote>“{quote}”</blockquote>
        <figcaption>{by}</figcaption>
      </figure>
      <div className="case-next">
        <h3>What I’d do next</h3>
        <p>{next}</p>
      </div>
    </div>
  </section>
);

export const Shot = ({ src, alt, w, h, className }) => (
  <img className={`shot ${className || ''}`} src={src} alt={alt} width={w} height={h} loading="lazy" />
);
