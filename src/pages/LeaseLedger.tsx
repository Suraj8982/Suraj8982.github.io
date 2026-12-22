import { Fragment } from 'react';
import { leaseLedger } from '../content';
import { Title } from '../ui';

const steps = [['React app', 'CloudFront'], ['Spring Boot', 'API'], ['PostgreSQL', 'Status and outbox'], ['Amazon SQS', 'Message queue'], ['Worker', 'Prepares the email']];

export default function LeaseLedger() {
  return (
    <main className="page">
      <div className="project">
        <div>
          <Title sub="Rent management built for the UAE, where a year of rent is often paid in post-dated cheques. Managers track leases and payments. Tenants pay online and report repairs.">LeaseLedger</Title>
          <div className="actions">
            <a className="btn yellow" href={leaseLedger.live} target="_blank" rel="noreferrer">Open the live app</a>
            <a className="btn" href={leaseLedger.code} target="_blank" rel="noreferrer">View the code</a>
          </div>
          <p className="muted">The free server sleeps when idle, so allow a few minutes. Card payments run in test mode.</p>
        </div>
        <img src="/leaseledger.webp" alt="The LeaseLedger payments page, with sample data: security deposits and rent payments, some paid and some overdue" width="1536" height="960" />
      </div>
      <section className="route">
        <h2>How a repair update reaches the tenant</h2>
        <ol>{steps.map(([a, b], i) => (
          <Fragment key={a}>
            {i > 0 && <li className="arrow" aria-hidden="true"><svg width="30" height="16" viewBox="0 0 30 16"><path d="M0 8h26M19 2l7 6-7 6" fill="none" stroke="currentColor" strokeWidth="3" /></svg></li>}
            <li className="stop"><b>{a}</b>{b}</li>
          </Fragment>))}
        </ol>
        <p>The status change and its email are saved together, so an outage cannot lose the message. The worker records what it has sent, so nobody gets it twice.</p>
      </section>
      <div className="cards">
        <section className="card"><h3>One unit, one tenant</h3><p>Eight people try to lease the same unit at once. A database lock lets exactly one succeed, and <a href={leaseLedger.lockTest} target="_blank" rel="noreferrer">a test proves it</a>.</p></section>
        <section className="card"><h3>No double charges</h3><p>Card details stay with Stripe. Each payment event is applied once, and the app checks with Stripe before charging again.</p></section>
        <section className="card"><h3>94 automated tests</h3><p>They run on every push. Then the app deploys itself, with no AWS keys stored in GitHub.</p></section>
      </div>
    </main>
  );
}
