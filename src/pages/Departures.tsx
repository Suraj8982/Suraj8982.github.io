import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { bags, careerPath, type Departure, departures, me, results, type Skill, skillFilters } from '../content';
import { Fact, Plane, useLanded } from '../ui';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const LAST_TICK = 28;
const blank: Departure = { when: '', destination: '', gate: '', status: '', to: '', skills: [] };

/** One word on the board. Each letter flips through a few others before it settles. */
function Cells({ text, size, row, offset, tick, kind }: { text: string; size: number; row: number; offset: number; tick: number; kind: string }) {
  return (
    <span className={`cells ${kind}`}>
      {Array.from({ length: size }, (_, i) => {
        const letter = text[i] ?? ' ';
        const flipping = tick < 4 + row * 2 + (offset + i) * 0.3;
        return <span key={i} className={i < text.length ? undefined : 'pad'}>{flipping && (letter !== ' ' || tick < 3) ? LETTERS[(i * 7 + row * 11 + tick * 13) % 36] : letter}</span>;
      })}
    </span>
  );
}

/** The career path as a flight route. `at` is where the plane is: 0 is the first stop, 2.5 is halfway to the last. */
function Route({ at, skill }: { at: number; skill: Skill | null }) {
  const used = (i: number) => !skill || departures.some((d) => d.stop === i && d.skills.includes(skill));
  return (
    <div className="path">
      <div className="track" aria-hidden="true"><i style={{ width: `${(at / 3) * 100}%` }} /><span style={{ left: `${(at / 3) * 100}%` }}><Plane size={34} /></span></div>
      <ol aria-label="Career path">
        {careerPath.map((s, i) => <li key={s.name} className={`${at >= i ? 'reached' : ''} ${used(i) ? '' : 'dim'}`}><i aria-hidden="true" /><span>{s.year}</span> <b>{s.name}</b> <span className="role">{s.role}</span></li>)}
      </ol>
    </div>
  );
}

function Row({ d, row, tick, here }: { d: Departure; row: number; tick: number; here: boolean }) {
  const body = (
    <span className="line" aria-hidden="true">
      <Cells kind="when" text={d.when} size={6} row={row} offset={0} tick={tick} />
      <Cells kind="dest" text={d.destination} size={20} row={row} offset={6} tick={tick} />
      <Cells kind="gate" text={d.gate} size={2} row={row} offset={26} tick={tick} />
      <Cells kind={`status ${d.good ? 'good' : ''}`} text={d.status} size={9} row={row} offset={28} tick={tick} />
      <span className="plain"><b>{d.when}</b><span>{d.gate && `Gate ${d.gate}`}</span><strong className={d.good ? 'good' : ''}>{d.status}</strong></span>
    </span>
  );
  if (!d.to) return <li className="blank" aria-hidden="true">{body}</li>;
  return <li className={here ? 'here' : ''}><Link to={d.to}><span className="sr">{`${d.destination}, ${d.when}, gate ${d.gate}, ${d.status}`.toLowerCase()}</span>{body}</Link></li>;
}

export default function Departures() {
  const landed = useLanded();
  const [skill, setSkill] = useState<Skill | null>(null);
  const [tick, setTick] = useState(LAST_TICK);
  const timer = useRef(0);
  // Which stop the plane is passing while the career path plays, or null when it is parked.
  const [passing, setPassing] = useState<number | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const flight = useRef<number[]>([]);
  // The board flips once when it opens. The finished text is already in the page before that.
  useEffect(() => { choose(null); return () => { clearInterval(timer.current); flight.current.forEach(clearTimeout); }; }, []);

  function choose(next: Skill | null) {
    setSkill(next);
    flip();
    flight.current.forEach(clearTimeout);
    setPassing(null);
    if (next || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Wait for the letters to settle, then fly stop by stop and light up each row on the way.
    setPassing(0);
    flight.current = [1, 2, null].map((stop, i) => window.setTimeout(() => setPassing(stop), 1500 + i * 900));
  }

  function replay() {
    choose(null);
    // On a phone the route is above the screen by now, so bring it back into view.
    if (top.current!.getBoundingClientRect().top < 0) {
      top.current!.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  }

  function flip() {
    clearInterval(timer.current);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setTick(0);
    const start = performance.now();
    timer.current = window.setInterval(() => {
      // Based on the clock, so a slow device skips frames instead of flipping for longer.
      const now = Math.min(LAST_TICK, Math.floor((performance.now() - start) / 50));
      setTick(now);
      if (now === LAST_TICK) clearInterval(timer.current);
    }, 50);
  }

  const all = departures.map((d) => (landed && d.status === 'ARRIVING' ? { ...d, status: 'LANDED' } : d));
  const shown = skill ? all.filter((d) => d.skills.includes(skill)) : all;
  const rows = [...shown, ...Array<Departure>(all.length - shown.length).fill(blank)];

  return (
    <main className="page">
      <div className="hero">
        <div className="intro">
          {me.photo && <img src={me.photo} alt="" width="170" height="215" />}
          <div>
            <p className="from">Indore <Plane size={22} /> <span className="sr">to</span> Dubai</p>
            <h1>{me.name}</h1>
            <p className="role">{me.role}</p>
          </div>
          <p>I build reliable backend systems with Java, Spring Boot and AWS, and I am looking for a senior backend or full-stack role in the UAE.</p>
        </div>
        <div className="actions">
          <a className="btn" href={me.cv} download>Download CV</a>
          <Link className="btn quiet" to="/check-in">Book an interview</Link>
        </div>
      </div>
      <dl className="facts">
        {landed ? <Fact label="In Dubai">Ready to meet</Fact> : <Fact label="Lands in Dubai">15 January 2027</Fact>}
        <Fact label="Notice period">{me.notice}</Fact>
        <Fact label="Experience">{me.experience}</Fact>
        <Fact label="Visa">Sponsorship required</Fact>
      </dl>
      <ul className="proof" aria-label="Results">{results.map((r) => <li key={r.figure}><Link to={r.to}><b>{r.figure}</b> {r.text}</Link></li>)}</ul>
      <div className="above" ref={top}>
      <div>
        <h2>{skill ? `Where I have used ${skillFilters.find((s) => s.id === skill)!.label}` : 'My career path'}</h2>
        <p>{skill ? (departures.some((d) => d.stop && d.skills.includes(skill)) ? 'Highlighted stops are jobs where I used it.' : 'I used it in LeaseLedger, my own project.') : landed ? 'From university to two software companies, and now in Dubai.' : 'From university to two software companies. Next stop, Dubai.'}</p>
      </div>
      <Link className="sign" to="/baggage">
        <svg aria-hidden="true" width="44" height="44" viewBox="0 0 44 44"><path fill="none" stroke="currentColor" strokeWidth="4" d="M15 13V6h14v7" /><rect x="4" y="13" width="36" height="25" rx="4" fill="currentColor" /><path stroke="#212d3b" strokeWidth="3" d="M13 13v25M31 13v25" /></svg>
        <span><b>Baggage claim: the skills I have worked on</b><span>{bags.map((b) => b.name).join(', ')}</span></span>
        <svg aria-hidden="true" className="go" width="34" height="24" viewBox="0 0 34 24"><path d="M0 12h30M20 2l10 10-10 10" fill="none" stroke="currentColor" strokeWidth="4" /></svg>
      </Link>
      </div>
      <Route at={passing ?? (landed ? 3 : 2.5)} skill={skill} />
      <section className="board" aria-label="Departures board">
        <div className="heads" aria-hidden="true"><span className="when">When</span><span className="dest">Destination</span><span className="gate">Gate</span><span className="status">Status</span></div>
        <ul>{rows.map((d, i) => <Row key={i} d={d} row={i} tick={tick} here={passing !== null && d.stop === passing} />)}</ul>
      </section>
      <section className="filter">
        <h2>Choose what the board shows</h2>
        <div>
          <button type="button" aria-pressed={!skill} onClick={replay}>Career path</button>
          {skillFilters.map((s) => <button key={s.id} type="button" aria-pressed={skill === s.id} onClick={() => choose(s.id)}>{s.label}</button>)}
        </div>
        <p aria-live="polite">{skillFilters.find((s) => s.id === skill)?.note ?? 'Every stop so far, newest first. Pick a skill and the board flips to the places I have used it.'}</p>
      </section>
    </main>
  );
}
