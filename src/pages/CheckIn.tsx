import { type FormEvent, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { me } from '../content';
import { earliestDay, longDate } from '../lib/arrival';
import { compose, type Request } from '../lib/mail';
import { Fact, Plane, Title, useLanded } from '../ui';

const IN_PERSON = 'In person, Dubai';
const modes = [IN_PERSON, 'Video call'];
const times = ['Morning', 'Afternoon', 'Evening'];

export default function CheckIn() {
  const landed = useLanded();
  const [mode, setMode] = useState(IN_PERSON);
  const [firstDay, setFirstDay] = useState<string>();
  const [draft, setDraft] = useState<ReturnType<typeof compose> | null>(null);
  const [copied, setCopied] = useState('');
  const [company, setCompany] = useState('');
  // What the boarding pass shows while the form is being filled in.
  const [pass, setPass] = useState({ name: '', day: '', time: times[0] });
  const from = (useLocation().state as { company?: string } | null)?.company;
  useEffect(() => { if (from) setCompany(from); }, [from]);
  const result = useRef<HTMLHeadingElement>(null);
  useEffect(() => setFirstDay(earliestDay(mode === IN_PERSON)), [mode]);
  useEffect(() => { if (draft) result.current?.focus(); }, [draft]);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const mail = compose(Object.fromEntries(new FormData(e.currentTarget)) as Request);
    setCopied('');
    setDraft(mail);
    window.location.href = mail.mailto;
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(`To: ${me.email}\nSubject: ${draft!.subject}\n\n${draft!.body}`);
      setCopied('Copied. Paste it into any email.');
    } catch { setCopied('Copying was blocked. Select the text above instead.'); }
  }

  return (
    <main className="page">
      <Title sub={landed ? 'I am in Dubai and ready to meet. Pick a time that suits you.' : 'I land in Dubai on 15 January 2027. Video calls work before then.'}>Check in for an interview</Title>
      <div className="desk">
        <div>
          <form className="card" onSubmit={submit} onChange={(e) => { setDraft(null); const f = new FormData(e.currentTarget); setPass({ name: String(f.get('name')), day: String(f.get('day')), time: String(f.get('time')) }); }}>
            <fieldset><legend>How shall we meet?</legend><div className="pills">
              {modes.map((m) => <label key={m}><input type="radio" name="mode" value={m} checked={mode === m} onChange={() => setMode(m)} /><span>{m}</span></label>)}
            </div></fieldset>
            <div className="field"><label htmlFor="day">Day</label><input id="day" name="day" type="date" required min={firstDay} /></div>
            <fieldset><legend>Time in Dubai</legend><div className="pills">
              {times.map((t, i) => <label key={t}><input type="radio" name="time" value={t} defaultChecked={i === 0} /><span>{t}</span></label>)}
            </div></fieldset>
            <div className="fields">
              <div className="field"><label htmlFor="name">Your name</label><input id="name" name="name" autoComplete="name" required maxLength={80} /></div>
              <div className="field"><label htmlFor="company">Company</label><input id="company" name="company" autoComplete="organization" required maxLength={80} value={company} onChange={(e) => setCompany(e.target.value)} /></div>
              <div className="field"><label htmlFor="email">Work email</label><input id="email" name="email" type="email" autoComplete="email" required maxLength={120} /></div>
              <div className="field"><label htmlFor="role">Role (optional)</label><input id="role" name="role" maxLength={100} /></div>
            </div>
            <div className="field"><label htmlFor="note">Anything I should know? (optional)</label><textarea id="note" name="note" rows={3} maxLength={600} /></div>
            <button type="submit" className="btn">Prepare email</button>
            <p className="muted">This opens your email app with everything filled in. Nothing is sent until you press send there.</p>
          </form>
          {draft && (
            <section className="card draft">
              <h2 ref={result} tabIndex={-1}>Your email is ready to send</h2>
              <p>If your email app did not open, use one of these instead.</p>
              <div className="actions">
                <a className="btn" href={draft.gmail} target="_blank" rel="noreferrer">Open in Gmail</a>
                <a className="btn" href={draft.outlook} target="_blank" rel="noreferrer">Open in Outlook</a>
                <button type="button" className="btn quiet" onClick={copy}>Copy the text</button>
              </div>
              <pre>{draft.body}</pre>
              <p role="status">{copied}</p>
            </section>
          )}
        </div>
        <aside>
          <section className="pass">
            <div className="strip"><h2>Boarding pass</h2><Plane size={30} /></div>
            <div className="trip"><p><b>IDR</b>Indore</p><Plane size={44} /><p><b>DXB</b>Dubai</p></div>
            <dl><Fact label="Passenger">{me.name}</Fact><Fact label="Class">{me.role}</Fact><Fact label={landed ? 'Landed' : 'Lands'}>15 January 2027</Fact><Fact label="Notice">{me.notice}</Fact></dl>
            <dl className="live">
              <Fact label="Meeting"><span key={pass.name + company}>{[pass.name.trim(), company.trim()].filter(Boolean).join(', ') || 'Your name goes here'}</span></Fact>
              <Fact label="Boarding"><span key={pass.day + pass.time + mode}>{pass.day ? `${longDate(pass.day)}, ${pass.time.toLowerCase()}` : 'Pick a day'}</span></Fact>
              <Fact label="How"><span key={mode}>{mode}</span></Fact>
            </dl>
            <div className="stub"><a className="btn" href={me.cv} download>Download CV (PDF)</a></div>
          </section>
          <a className="btn quiet" href={me.whatsapp} target="_blank" rel="noreferrer">Message me on WhatsApp</a>
        </aside>
      </div>
    </main>
  );
}
