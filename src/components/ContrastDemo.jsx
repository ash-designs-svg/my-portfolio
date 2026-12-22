import { useState } from 'react';
import Pet from './Pet.jsx';

// White text at the before (2.0:1) and after (9.6:1) contrast from the Dynasty Shop audit.
const FROM = [244, 154, 204];
const TO = [131, 24, 67];

const channel = (v) => {
  const c = v / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const contrastWithWhite = ([r, g, b]) =>
  1.05 / (0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b) + 0.05);

const verdict = (ratio) => {
  if (ratio < 3) return { mood: 'squint', text: 'Too faint. It fails WCAG AA.' };
  if (ratio < 4.5) return { mood: 'unsure', text: 'Only enough for large text.' };
  if (ratio < 7) return { mood: 'happy', text: 'Readable. It passes WCAG AA.' };
  return { mood: 'happy', text: 'Easy to read. It passes WCAG AAA.' };
};

export default function ContrastDemo({ title = 'Help my pet read this button', source = true }) {
  const [value, setValue] = useState(0);
  const rgb = FROM.map((c, i) => Math.round(c + ((TO[i] - c) * value) / 100));
  const ratio = contrastWithWhite(rgb);
  const { mood, text } = verdict(ratio);
  const shown = (Math.floor(ratio * 10) / 10).toFixed(1);

  return (
    <section className="demo" aria-labelledby="demo-title">
      <div className="shell demo-row">
        <Pet mood={mood} />
        <div className="demo-control">
          <h2 id="demo-title">{title}</h2>
          <input
            type="range"
            min="0"
            max="100"
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            aria-label="Button contrast"
            aria-valuetext={`${shown} to 1. ${text}`}
          />
          {source && (
            <p className="demo-source">
              The numbers are real: 2.0:1 before and 9.6:1 after, from{' '}
              <a href="/work/the-dynasty-shop">my Dynasty Shop audit</a>.
            </p>
          )}
        </div>
        <div className="demo-result">
          <span className="demo-button" aria-hidden="true" style={{ background: `rgb(${rgb.join(',')})` }}>
            Book your experience
          </span>
          <p>
            <strong>{shown}:1</strong> {text}
          </p>
        </div>
      </div>
    </section>
  );
}
