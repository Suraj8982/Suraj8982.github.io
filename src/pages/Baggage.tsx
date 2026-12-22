import { type CSSProperties, useState } from 'react';
import { alsoWorkedWith, bags } from '../content';
import { Chips, Title } from '../ui';

export default function Baggage() {
  const [open, setOpen] = useState(0);
  const bag = bags[open];
  return (
    <main className="page">
      <Title sub="My skills, packed by type. Open a suitcase to see what is inside and where I used it.">Baggage claim</Title>
      <div className="belt">
        {bags.map((b, i) => (
          <button key={b.name} type="button" className="bag" aria-pressed={i === open} aria-controls="contents" style={{ background: b.color, color: b.ink, '--i': i } as CSSProperties} onClick={() => setOpen(i)}>{b.name}</button>
        ))}
      </div>
      <section id="contents" className="card contents" aria-live="polite">
        <div key={bag.name} className="unpack"><h2>{bag.name}</h2><Chips items={bag.items} /></div>
        <div>
          <h3>Where I used it</h3>
          <dl>{bag.proof.map(([where, what]) => <div key={where}><dt>{where}</dt><dd>{what}</dd></div>)}</dl>
        </div>
      </section>
      <section className="also"><h2>Also worked with</h2><Chips items={alsoWorkedWith} /></section>
    </main>
  );
}
