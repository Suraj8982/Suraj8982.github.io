import { flights } from '../content';
import { Chips, Title } from '../ui';

export default function Flights() {
  return (
    <main className="page">
      <Title sub="Two companies, three products, newest first.">Flights so far</Title>
      {flights.map((f) => (
        <article className="flight" key={f.company}>
          <header>
            <span className="gate-tag" aria-label={`Gate ${f.gate}`} role="img">{f.gate}</span>
            <div><h2>{f.company}</h2><p>{f.role}, {f.place}</p></div>
            <p>{f.dates}</p>
            <p className={f.active ? 'good' : ''}><b>{f.status}</b></p>
          </header>
          <div className="legs">
            {f.results.length > 0 && <ul className="results">{f.results.map((r) => <li key={r.figure}><b>{r.figure}</b>{r.text}</li>)}</ul>}
            {f.projects.map((p) => (
              <section key={p.name}>
                <h3>{p.name}</h3><p className="muted">{p.dates}</p>
                <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
                <Chips items={p.skills} />
              </section>
            ))}
          </div>
        </article>
      ))}
    </main>
  );
}
