import { useState } from 'react';

const LABELS = [
  ['Request a Session For Your Organization', -26, -36, -4],
  ['Book an Experiential Workshop', 25, -30, 3],
  ['Inquire Today!', -32, 0, 5],
  ['Book Your Session Today!', 27, 4, -3],
  ['Apply Today!', -24, 34, -6],
  ['Book Your Discovery Call', 22, 37, 4],
];

const spot = (x, y, r) => ({ '--x': `${50 + x}%`, '--y': `${50 + y}%`, '--r': `${r}deg` });

export const LabelPile = () => (
  <div className="labels-stage" role="img" aria-label={`Six different buttons: ${LABELS.map(([l]) => l).join(', ')}`}>
    {LABELS.map(([label, x, y, r]) => (
      <span key={label} style={spot(x, y, r)}>{label}</span>
    ))}
  </div>
);

export default function OneLabel() {
  const [one, setOne] = useState(false);
  return (
    <div className="labels">
      <div className={`labels-stage ${one ? 'one' : ''}`} role="img" aria-label={one ? 'One button: Book Alignment Call' : `Six buttons: ${LABELS.map(([l]) => l).join(', ')}`}>
        {LABELS.map(([label, x, y, r]) => (
          <span key={label} style={spot(x, y, r)}>{label}</span>
        ))}
        <b>Book Alignment Call</b>
      </div>
      <button type="button" onClick={() => setOne(!one)}>{one ? 'Bring back all six' : 'Make it one'}</button>
    </div>
  );
}
