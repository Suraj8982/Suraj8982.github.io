import { type CSSProperties, type FormEvent, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { bags, careerPath, type Departure, departures, me, results, type Skill, skillFilters } from '../content';
import { daysToLanding } from '../lib/arrival';
import { boardName, plainName } from '../lib/guest';
import { clack, wake } from '../lib/sound';
import { Fact, Plane, useLanded } from '../ui';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const LAST_TICK = 28;
const LAST_STOP = careerPath.length - 1;
const blank: Departure = { when: '', destination: '', gate: '', status: '', to: '', skills: [] };
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** One word on the board. Each letter flips through a few others before it settles. */
function Cells({ text, size, row, offset, tick, kind }: { text: string; size: number; row: number; offset: number; tick: number; kind: string }) {
  return (
    <span className={`cells ${kind}`}>
      {Array.from({ length: size }, (_, i) => {
        const letter = text[i] ?? ' ';
        const flipping = tick < 4 + row * 2 + (offset + i) * 0.3 && (letter !== ' ' || tick < 3);
        return <span key={i} className={`${i < text.length ? '' : 'pad'} ${flipping ? 'flap' : ''}`} style={{ '--i': i } as CSSProperties}>{flipping ? LETTERS[(i * 7 + row * 11 + tick * 13) % 36] : letter}</span>;
      })}
    </span>
  );
}

/** The career path as a flight route. `at` is where the plane is: 0 is the first stop, 2.5 is halfway to the last. */
function Route({ at, skill, picked, guest, onPick }: { at: number; skill: Skill | null; picked: number | null; guest: string; onPick: (stop: number) => void }) {
  const used = (i: number) => !skill || departures.some((d) => d.stop === i && d.skills.includes(skill));
  return (
    <div className="path">
      <div className="track" aria-hidden="true"><i style={{ width: `${(at / LAST_STOP) * 100}%` }} /><span style={{ left: `${(at / LAST_STOP) * 100}%` }}><Plane size={34} /></span></div>
      <ol aria-label="Career path">
        {careerPath.map((s, i) => (
          <li key={s.name} className={`${at >= i ? 'reached' : ''} ${used(i) ? '' : 'dim'}`}>
            <button type="button" aria-pressed={picked === i} onClick={() => onPick(i)}><i aria-hidden="true" /><span>{s.year}</span> <b>{s.name}</b> <span className="role">{(i === LAST_STOP && guest) || s.role}</span></button>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Row({ d, row, tick, here, company }: { d: Departure; row: number; tick: number; here: boolean; company: string }) {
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
  return <li className={here ? 'here' : ''}><Link to={d.to} state={d.to === '/check-in' && company ? { company } : undefined}><span className="sr">{`${d.destination}, ${d.when}, gate ${d.gate}, ${d.status}`.toLowerCase()}</span>{body}</Link></li>;
}

/** The time in Dubai and the days left, filled in once the page is running. */
function Clock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  if (!now) return <p className="clock">Dubai</p>;
  const days = daysToLanding(now);
  return <p className="clock">Dubai <time>{now.toLocaleTimeString('en-GB', { timeZone: 'Asia/Dubai', hour: '2-digit', minute: '2-digit' })}</time>{days > 0 && <span>{days === 1 ? 'I land tomorrow' : `I land in ${days} days`}</span>}</p>;
}

export default function Departures() {
  const landed = useLanded();
  const { search } = useLocation();
  const navigate = useNavigate();
  const [skill, setSkill] = useState<Skill | null>(null);
  const [tick, setTick] = useState(LAST_TICK);
  const timer = useRef(0);
  // Which stop the plane is passing while the career path plays, or null when it is parked.
  const [passing, setPassing] = useState<number | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const flight = useRef<number[]>([]);
  // The visitor's company, as they typed it. A link such as /?for=Emirates fills it in.
  const [company, setCompany] = useState('');
  const [typed, setTyped] = useState('');
  const [problem, setProblem] = useState('');
  const [sound, setSound] = useState(false);
  const loud = useRef(false);

  // The board flips once when it opens. The finished text is already in the page before that.
  useEffect(() => {
    const invited = plainName(new URLSearchParams(search).get('for') ?? '');
    if (boardName(invited)) { setTyped(invited); setCompany(invited); }
    show(null, true);
    return () => { clearInterval(timer.current); flight.current.forEach(clearTimeout); };
  }, []);

  function show(next: Skill | null, tour = false) {
    setSkill(next);
    setPicked(null);
    flip();
    flight.current.forEach(clearTimeout);
    setPassing(null);
    if (!tour || calm()) return;
    // Wait for the letters to settle, then fly stop by stop and light up each row on the way.
    setPassing(0);
    flight.current = [1, 2, null].map((stop, i) => window.setTimeout(() => setPassing(stop), 1500 + i * 900));
  }

  function pick(stop: number) {
    flight.current.forEach(clearTimeout);
    setPassing(null);
    if (skill) { setSkill(null); flip(); }
    setPicked(stop);
  }

  function invite(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const name = plainName(typed);
    if (name && !boardName(name)) { setProblem('The board only has English letters and numbers.'); return; }
    setProblem('');
    setCompany(name);
    // Closes the phone keyboard, which would hide the board.
    (document.activeElement as HTMLElement | null)?.blur();
    // Keeps the name if the visitor comes back to this page or shares it.
    navigate({ search: name ? `?for=${encodeURIComponent(name)}` : '' }, { replace: true });
    show(null);
  }

  function flip() {
    clearInterval(timer.current);
    if (calm()) return;
    setTick(0);
    const start = performance.now();
    timer.current = window.setInterval(() => {
      // Based on the clock, so a slow device skips frames instead of flipping for longer.
      const now = Math.min(LAST_TICK, Math.floor((performance.now() - start) / 50));
      setTick(now);
      if (loud.current) clack();
      if (now === LAST_TICK) clearInterval(timer.current);
    }, 50);
  }

  function toggleSound() {
    loud.current = !sound;
    setSound(!sound);
    if (!sound) { wake(); flip(); }
  }

  const guest = boardName(company);
  const all = departures.map((d) => {
    if (d.stop === LAST_STOP && guest) return { ...d, destination: guest, status: 'BOARDING' };
    return landed && d.status === 'ARRIVING' ? { ...d, status: 'LANDED' } : d;
  });
  const shown = skill ? all.filter((d) => d.skills.includes(skill)) : all;
  const rows = [...shown, ...Array<Departure>(all.length - shown.length).fill(blank)];
  const lit = passing ?? picked;
  const stop = picked === null ? null : careerPath[picked];

  return (
    <main className="page home">
      <div className="hero">
        <div className="intro">
          {me.photo && <img src={me.photo} alt="" width="170" height="215" />}
          <div>
            <p className="from">Indore <Plane size={16} /> <span className="sr">to</span> Dubai</p>
            <h1>{me.name}</h1>
            <p className="job">{me.role}</p>
          </div>
          <div className="about">
            <p>{me.intro}</p>
            <ul aria-label="Main skills">{me.topSkills.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </div>
        <div className="actions">
          <a className="btn" href={me.cv} download>Download CV</a>
          <Link className="btn quiet" to="/check-in" state={company ? { company } : undefined}>Book an interview</Link>
        </div>
      </div>

      <section className="hall" aria-label="Departures board">
        <div className="over">
          <h2><Plane size={24} turn={-40} /> Departures</h2>
          <Clock />
          <button type="button" className="sound" aria-pressed={sound} onClick={toggleSound}>Sound {sound ? 'on' : 'off'}</button>
        </div>
        <form className="invite" onSubmit={invite}>
          <label htmlFor="company">Where should I fly next? Put your company on the board.</label>
          <div><input id="company" value={typed} maxLength={40} autoComplete="organization" placeholder="Your company" enterKeyHint="go" onChange={(e) => setTyped(e.target.value)} /><button type="submit" className="btn">Flip the board</button></div>
        </form>
        <p className="reply" role="status">{problem || (guest && <>{company} is now boarding at gate C1. <Link to="/check-in" state={{ company }}>Check in for {company}</Link></>)}</p>
        <div className="board">
          <div className="heads" aria-hidden="true"><span className="when">When</span><span className="dest">Destination</span><span className="gate">Gate</span><span className="status">Status</span></div>
          <ul>{rows.map((d, i) => <Row key={i} d={d} row={i} tick={tick} here={lit !== null && d.stop === lit} company={company} />)}</ul>
        </div>
        <div className="filter">
          <h3>Ask the board where I have used a skill</h3>
          <div>
            <button type="button" aria-pressed={!skill} onClick={() => show(null, true)}>Career path</button>
            {skillFilters.map((s) => <button key={s.id} type="button" aria-pressed={skill === s.id} onClick={() => show(s.id)}>{s.label}</button>)}
          </div>
          <p aria-live="polite">{skillFilters.find((s) => s.id === skill)?.note ?? 'Every stop so far, newest first. Tap a row to open it.'}</p>
        </div>
      </section>

      <div className="above">
        <div>
          <h2>{skill ? `Where I have used ${skillFilters.find((s) => s.id === skill)!.label}` : 'My career path'}</h2>
          <p>{skill ? (departures.some((d) => d.stop && d.skills.includes(skill)) ? 'Highlighted stops are jobs where I used it.' : 'I used it in LeaseLedger, my own project.') : 'Tap a stop and I will fly there.'}</p>
        </div>
        <Link className="sign" to="/baggage">
          <svg aria-hidden="true" width="44" height="44" viewBox="0 0 44 44"><path fill="none" stroke="currentColor" strokeWidth="4" d="M15 13V6h14v7" /><rect x="4" y="13" width="36" height="25" rx="4" fill="currentColor" /><path stroke="#212d3b" strokeWidth="3" d="M13 13v25M31 13v25" /></svg>
          <span><b>Baggage claim: the skills I have worked on</b><span>{bags.map((b) => b.name).join(', ')}</span></span>
          <svg aria-hidden="true" className="go" width="34" height="24" viewBox="0 0 34 24"><path d="M0 12h30M20 2l10 10-10 10" fill="none" stroke="currentColor" strokeWidth="4" /></svg>
        </Link>
      </div>
      <div className="journey">
        <Route at={passing ?? picked ?? (landed || guest ? LAST_STOP : 2.5)} skill={skill} picked={picked} guest={company} onPick={pick} />
        <p className="stopover" aria-live="polite">{stop ? <>{stop.about} <Link to={stop.to}>{stop.more}</Link></> : landed ? 'From university to two software companies, and now in Dubai.' : 'From university to two software companies. Next stop, Dubai.'}</p>
      </div>

      <section className="numbers">
        <h2>The numbers</h2>
        <ul className="proof">{results.map((r) => <li key={r.figure}><Link to={r.to}><b>{r.figure}</b> {r.text}</Link></li>)}</ul>
        <dl className="facts">
          {landed ? <Fact label="In Dubai">Ready to meet</Fact> : <Fact label="Lands in Dubai">15 January 2027</Fact>}
          <Fact label="Notice period">{me.notice}</Fact>
          <Fact label="Experience">{me.experience}</Fact>
          <Fact label="Visa">Sponsorship required</Fact>
        </dl>
      </section>
    </main>
  );
}
