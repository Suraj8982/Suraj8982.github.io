import { useState } from 'react';
import { flights, moods } from '../content';
import { Chips, Title } from '../ui';

/** Lets a visitor switch the sentiment fix on and off. */
function MoodDemo() {
  const [fixed, setFixed] = useState(false);
  return (
    <div className="moods">
      <div>
        <h4>Try the fix yourself</h4>
        <div className="pair"><button type="button" aria-pressed={!fixed} onClick={() => setFixed(false)}>Before</button><button type="button" aria-pressed={fixed} onClick={() => setFixed(true)}>After my fix</button></div>
      </div>
      <ul aria-live="polite">{moods.map((m) => { const mood = fixed ? m.after : m.before; return <li key={m.text}><q>{m.text}</q><b key={mood} className={mood === m.after ? 'right' : 'wrong'}>{mood}{mood !== m.after && ', wrong'}</b></li>; })}</ul>
      <p className="muted">These emails are made up to show the idea. They are not client data.</p>
    </div>
  );
}

export default function Flights() {
  return (
    <main className="page">
      <Title sub="My work experience: two companies and three products, newest first.">Flights so far</Title>
      {flights.map((f) => (
        <article className="flight" key={f.company}>
          <header>
            <span className="gate-tag" aria-label={`Gate ${f.gate}`} role="img">{f.gate}</span>
            <div><h2>{f.company}</h2><p>{f.role}, {f.place}</p></div>
            <p>{f.dates}</p>
            <p className={f.active ? 'good' : ''}><b>{f.status}</b></p>
          </header>
          <div className="legs">
            {f.story && (
              <section className="story">
                <h3>{f.story.title}</h3>
                <dl>
                  <div><dt>The problem</dt><dd>{f.story.problem}</dd></div>
                  <div><dt>What I did</dt><dd>{f.story.action}</dd></div>
                  <div><dt>The result</dt><dd><b>{f.story.figure}</b> {f.story.result}</dd></div>
                </dl>
                <MoodDemo />
                <p>{f.story.also}</p>
              </section>
            )}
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
