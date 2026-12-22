import { certification as cert, me } from '../content';
import { Fact, Plane, Title } from '../ui';

const Star = () => <svg width="34" height="34" viewBox="0 0 24 24"><path fill="currentColor" d="M12 1.8l3.1 6.6 7.1.9-5.2 5 1.3 7.1L12 17.9l-6.3 3.5L7 14.3l-5.2-5 7.1-.9z" /></svg>;

export default function Passport() {
  return (
    <main className="page">
      <Title sub="Checked and stamped: who I am, what I studied and what I am certified in.">Passport</Title>
      <div className="passport">
        <section>
          <div className="identity">
            {me.photo ? <img src={me.photo} alt={me.name} width="170" height="215" /> : <div className="crest" aria-hidden="true"><Plane size={74} turn={-40} /></div>}
            <dl>
              <Fact label="Name">{me.name}</Fact><Fact label="Nationality">Indian</Fact>
              <Fact label="Languages">English (professional), Hindi (native)</Fact><Fact label="Visa">UAE employment sponsorship required</Fact>
            </dl>
          </div>
          <div className="degree"><p className="muted">Degree, 2018 to 2022</p><h2>B.Tech in Information Technology</h2><p>RGPV University, Indore</p></div>
        </section>
        <section>
          <div className="stamp"><p>{cert.issuer}</p><h2>{cert.name}</h2><p>{cert.level}</p></div>
          <dl className="dates"><Fact label="Issued">{cert.issued}</Fact><Fact label="Expires">{cert.expires}</Fact></dl>
          <p>{cert.covers}</p>
          <p><a className="btn" href={cert.verify} target="_blank" rel="noreferrer">Verify on Credly</a></p>
        </section>
      </div>
      <section className="flyer">
        <div><h2>Frequent flyer</h2><div className="stars" role="img" aria-label="Seven stars">{Array.from({ length: 7 }, (_, i) => <Star key={i} />)}</div><p>Star of the Month, seven times at Impetus</p></div>
        <div><h3>Early upgrade</h3><p>Promoted to Software Engineer ahead of the usual timeline</p></div>
        <div><h3>Collaboration Champion</h3><p>Recognised at Bounteous India</p></div>
      </section>
    </main>
  );
}
