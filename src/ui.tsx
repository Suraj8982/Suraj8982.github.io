import { type ReactNode, useEffect, useState } from 'react';
import { hasLanded } from './lib/arrival';

export function Plane({ size = 28, turn = 0 }: { size?: number; turn?: number }) {
  return (
    <svg aria-hidden="true" className="plane" width={size} height={size} viewBox="-52 -46 106 92" style={{ transform: `rotate(${turn}deg)` }}>
      <path fill="currentColor" d="M50 0 42-6 14-7-12-42-22-42-8-7-32-6-42-19-49-19-43 0-49 19-42 19-32 6-8 7-22 42-12 42 14 7 42 6Z" />
    </svg>
  );
}

export const Title = ({ children, sub }: { children: ReactNode; sub: string }) => (
  <div className="title"><h1>{children}</h1><p>{sub}</p></div>
);

export const Chips = ({ items }: { items: string[] }) => <ul className="chips">{items.map((i) => <li key={i}>{i}</li>)}</ul>;

export const Fact = ({ label, children }: { label: string; children: ReactNode }) => <div className="fact"><dt>{label}</dt><dd>{children}</dd></div>;

/** False while the page is pre-rendered, then correct for today's date in Dubai. */
export function useLanded() {
  const [landed, setLanded] = useState(false);
  useEffect(() => setLanded(hasLanded()), []);
  return landed;
}
