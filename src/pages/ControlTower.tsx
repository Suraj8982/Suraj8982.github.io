import { useEffect, useRef, useState } from 'react';
import { leaseLedger } from '../content';
import { canRace, race, RUNNERS, type Stage } from '../lib/race';
import { Title } from '../ui';

const words: Record<Stage, string> = { ready: 'Ready', waiting: 'Waiting', checking: 'Checking seat', booked: 'Booked', refused: 'Seat taken', failed: 'Stopped' };
const start = (): Stage[] => Array(RUNNERS).fill('ready');

export default function ControlTower() {
  const [locked, setLocked] = useState(true);
  const [stages, setStages] = useState(start);
  const [winners, setWinners] = useState<number[] | null>(null);
  const [running, setRunning] = useState(false);
  const [problem, setProblem] = useState('');
  const run = useRef<AbortController | null>(null);
  useEffect(() => () => run.current?.abort(), []);

  async function go() {
    if (!canRace()) { setProblem('This browser does not support the race. The LeaseLedger test linked below shows the same thing.'); return; }
    const control = new AbortController();
    run.current = control;
    setProblem(''); setWinners(null); setStages(start()); setRunning(true);
    try {
      setWinners(await race(locked, (id, s) => setStages((old) => old.map((x, i) => (i === id - 1 ? s : x))), control.signal));
    } catch {
      if (!control.signal.aborted) setProblem('The race stopped early. Please try again.');
    }
    if (!control.signal.aborted) setRunning(false);
  }

  function setLock(next: boolean) { setLocked(next); setWinners(null); setStages(start()); }

  const booked = stages.filter((s) => s === 'booked').length;
  const state = winners ? (winners.length > 1 ? 'clash' : 'won') : booked > 1 ? 'clash' : booked ? 'won' : '';
  const message = winners
    ? winners.length > 1 ? `${winners.length} people hold the same seat` : `Booked by passenger ${winners[0]}`
    : running ? 'Race in progress' : 'One seat left';

  return (
    <main className="page">
      <div className="hero">
        <Title sub="Eight passengers try to book the last seat at the same moment. Only one should get it.">Control Tower</Title>
        <button type="button" className="btn" disabled={running} onClick={go}>{running ? 'Racing' : winners ? 'Race again' : 'Race for seat 1A'}</button>
      </div>
      <fieldset className="switch" disabled={running}>
        <legend>Protect the seat with a lock?</legend>
        <button type="button" aria-pressed={locked} onClick={() => setLock(true)}>Lock on</button>
        <button type="button" aria-pressed={!locked} onClick={() => setLock(false)}>Lock off</button>
        <span>{locked ? 'Passengers check the seat one at a time.' : 'Everyone checks at once. Watch what goes wrong.'}</span>
      </fieldset>
      {problem && <p className="notice" role="alert">{problem}</p>}
      <div className="race">
        <ol>{stages.map((s, i) => <li key={i} className={s}><span><span className="who">Passenger </span>{i + 1}</span><i aria-hidden="true"><i /></i><b>{words[s]}</b></li>)}</ol>
        <section className={`seat ${state}`}>
          <div aria-hidden="true"><b>1A</b><i /></div>
          <p aria-live="polite">{message}</p>
        </section>
      </div>
      <dl className="score">
        <div><dd>{winners?.length ?? booked}</dd><dt>booked</dt></div>
        <div><dd>{stages.filter((s) => s === 'refused').length}</dd><dt>refused</dt></div>
        <div><dd>{Math.max(0, (winners?.length ?? booked) - 1)}</dd><dt>double bookings</dt></div>
      </dl>
      <section className="how">
        <h2>Is this real?</h2>
        <p>Yes, and it runs entirely in your browser. Each passenger is a separate thread, and they compete for one real lock, so the winner can change. Turn the lock off and they all see an empty seat before anyone has booked it.</p>
        <p>LeaseLedger prevents the same mistake on its server, using a row lock in PostgreSQL. <a href={leaseLedger.lockTest} target="_blank" rel="noreferrer">Read the test that proves it</a>.</p>
      </section>
    </main>
  );
}
