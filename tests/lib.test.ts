import { describe, expect, it } from 'vitest';
import { bags, departures, flights, pages, skillFilters } from '../src/content';
import { daysToLanding, dubaiDate, earliestDay, hasLanded } from '../src/lib/arrival';
import { boardName, plainName } from '../src/lib/guest';
import { compose, type Request } from '../src/lib/mail';

describe('arrival date', () => {
  it('uses Dubai time: midnight there is 20:00 UTC the day before', () => {
    expect(hasLanded(new Date('2027-01-14T19:59:59Z'))).toBe(false);
    expect(hasLanded(new Date('2027-01-14T20:00:00Z'))).toBe(true);
    expect(dubaiDate(new Date('2026-12-31T21:00:00Z'))).toBe('2027-01-01');
  });
  it('offers in-person days only after arrival, and video calls from tomorrow', () => {
    const now = new Date('2026-12-22T08:00:00Z');
    expect(earliestDay(true, now)).toBe('2027-01-15');
    expect(earliestDay(false, now)).toBe('2026-12-23');
    expect(earliestDay(true, new Date('2027-02-01T08:00:00Z'))).toBe('2027-02-02');
  });
});

describe('company on the board', () => {
  it('keeps only what the board can show, in one row', () => {
    expect(boardName('  Emirates   NBD ')).toBe('EMIRATES NBD');
    expect(boardName('Nestlé & Co.')).toBe('NESTLE & CO.');
    expect(boardName('<img src=x onerror=1>')).toBe('IMG SRCX ONERROR1');
    expect(boardName('شركة')).toBe('');
    expect(boardName('A Very Long Company Name LLC')).toHaveLength(19);
    expect(plainName('x'.repeat(99))).toHaveLength(40);
  });
  it('counts whole days to landing in Dubai time', () => {
    expect(daysToLanding(new Date('2026-12-22T08:00:00Z'))).toBe(24);
    expect(daysToLanding(new Date('2027-01-13T21:00:00Z'))).toBe(1);
    expect(daysToLanding(new Date('2027-02-01T08:00:00Z'))).toBe(0);
  });
});

describe('interview email', () => {
  const request: Request = { mode: 'Video call', day: '2027-01-18', time: 'Morning', name: ' Noor & Co\r\nBcc: x@y.z ', company: 'Désert + Sea', email: 'noor@example.com', role: '', note: 'Is 100% remote ok? #1' };
  const mail = compose(request);
  it('carries every detail through each link unchanged', () => {
    const mailto = new URL(mail.mailto);
    expect(mailto.pathname).toBe('surajchelani012@gmail.com');
    expect(mailto.searchParams.get('subject')).toBe(mail.subject);
    expect(mailto.searchParams.get('body')).toContain('Is 100% remote ok? #1');
    expect(new URL(mail.gmail).searchParams.get('body')).toBe(mail.body);
    expect(new URL(mail.outlook).searchParams.get('subject')).toBe(mail.subject);
    expect(mail.body).toMatch(/Day: Monday,? 18 January 2027/);
  });
  it('cannot be used to add extra recipients or subject lines', () => {
    expect(mail.subject).not.toMatch(/[\r\n]/);
    expect([...new URL(mail.mailto).searchParams.keys()]).toEqual(['subject', 'body']);
  });
  it('leaves out optional fields that are empty', () => expect(mail.body).not.toContain('Role:'));
});

describe('content', () => {
  it('fits the board and points at real pages', () => {
    for (const d of departures) {
      expect(d.destination.length).toBeLessThanOrEqual(20);
      expect(d.when.length).toBeLessThanOrEqual(6);
      expect(d.status.length).toBeLessThanOrEqual(9);
      expect(pages.map((p) => p.path)).toContain(d.to);
    }
  });
  it('has at least one stop for every skill filter, and proof for every suitcase', () => {
    for (const s of skillFilters) expect(departures.some((d) => d.skills.includes(s.id)), s.id).toBe(true);
    for (const b of bags) expect(b.proof.length).toBeGreaterThan(0);
    expect(flights).toHaveLength(2);
  });
});
