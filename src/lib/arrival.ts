import { me } from '../content';

/** Today's date in Dubai as YYYY-MM-DD, whatever the visitor's own time zone is. */
export function dubaiDate(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dubai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}

export const hasLanded = (now = new Date()) => dubaiDate(now) >= me.arrival;

/** Whole days until arrival in Dubai, or 0 once landed. */
export const daysToLanding = (now = new Date()) => Math.max(0, Math.round((Date.parse(me.arrival) - Date.parse(dubaiDate(now))) / 86_400_000));

/** The first day worth offering: tomorrow, but not before arrival when meeting in person. */
export function earliestDay(inPerson: boolean, now = new Date()): string {
  const tomorrow = dubaiDate(new Date(now.getTime() + 86_400_000));
  return inPerson && tomorrow < me.arrival ? me.arrival : tomorrow;
}

export const longDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
