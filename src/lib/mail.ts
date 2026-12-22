import { me } from '../content';
import { longDate } from './arrival';

export type Request = { mode: string; day: string; time: string; name: string; company: string; email: string; role: string; note: string };

export function compose(r: Request) {
  const clean = (s: string) => s.trim();
  const subject = `Interview request from ${clean(r.name)}, ${clean(r.company)}`.replace(/\s+/g, ' ');
  const lines = [
    'Hi Suraj,', '', 'I would like to arrange an interview.', '',
    `How: ${r.mode}`, `Day: ${longDate(r.day)}`, `Time: ${r.time} (Dubai time)`,
    ...(clean(r.role) ? [`Role: ${clean(r.role)}`] : []), '',
    `Name: ${clean(r.name)}`, `Company: ${clean(r.company)}`, `Email: ${clean(r.email)}`,
    ...(clean(r.note) ? ['', clean(r.note)] : []),
  ];
  const body = lines.join('\n');
  const e = encodeURIComponent;
  return {
    subject, body,
    // Mail programs expect CRLF line breaks in mailto links.
    mailto: `mailto:${me.email}?subject=${e(subject)}&body=${e(lines.join('\r\n'))}`,
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${e(me.email)}&su=${e(subject)}&body=${e(body)}`,
    outlook: `https://outlook.office.com/mail/deeplink/compose?to=${e(me.email)}&subject=${e(subject)}&body=${e(body)}`,
  };
}
