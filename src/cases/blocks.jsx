export const Problem = ({ lead, children }) => (
  <section className="case-part" aria-labelledby="problem">
    <div className="shell">
      <h2 id="problem">Problem</h2>
      <p className="case-statement">{lead}</p>
      {children}
    </div>
  </section>
);

export const Solution = ({ children }) => (
  <section className="case-part" aria-labelledby="solution">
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

export const Result = ({ lead, text, quote, by, next }) => (
  <section className="case-result" aria-labelledby="result">
    <div className="shell">
      <h2 id="result">Result</h2>
      <p className="case-statement">{lead}</p>
      <p className="case-result-text">{text}</p>
      <figure>
        <blockquote>“{quote}”</blockquote>
        <figcaption>{by}</figcaption>
      </figure>
      <h3>What I’d do next</h3>
      <p className="case-result-text">{next}</p>
    </div>
  </section>
);

export const Shot = ({ src, alt, w, h, className }) => (
  <img className={`shot ${className || ''}`} src={src} alt={alt} width={w} height={h} loading="lazy" />
);
