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

export const Process = ({ lead, children }) => (
  <section className="case-part" aria-labelledby="process">
    <div className="shell">
      <h2 id="process">Process</h2>
      <p className="case-statement">{lead}</p>
      <ol className="steps">{children}</ol>
    </div>
  </section>
);

export const Step = ({ title, text, children }) => (
  <li className="step">
    <div className="step-copy">
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
    <div className="step-visual">{children}</div>
  </li>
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

export const Result = ({ stat, lead, text, quote, by, learned, next }) => (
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
        <h3>What I learned</h3>
        <p>{learned}</p>
        <h3>What I’d do next</h3>
        <p>{next}</p>
      </div>
    </div>
  </section>
);

export const Shot = ({ src, alt, w, h, className }) => (
  <img className={`shot ${className || ''}`} src={src} alt={alt} width={w} height={h} loading="lazy" />
);

// Smaller pieces from the same job that sit outside the main story.
export const More = ({ title, children }) => (
  <section className="case-part more" aria-labelledby="more">
    <div className="shell">
      <h2 id="more">{title}</h2>
      <div className="more-grid">{children}</div>
    </div>
  </section>
);

export const MoreItem = ({ title, image, children }) => (
  <div>
    <img src={image.src} alt={image.alt} width={image.w} height={image.h} loading="lazy" />
    <h3>{title}</h3>
    <p>{children}</p>
  </div>
);
