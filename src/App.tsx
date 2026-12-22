import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { me, pages } from './content';
import Baggage from './pages/Baggage';
import CheckIn from './pages/CheckIn';
import ControlTower from './pages/ControlTower';
import Departures from './pages/Departures';
import Flights from './pages/Flights';
import LeaseLedger from './pages/LeaseLedger';
import Passport from './pages/Passport';
import { Plane, Title } from './ui';

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  return (
    <header className="top">
      <Link className="brand" to="/"><Plane turn={-40} />{me.name}</Link>
      <button type="button" className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}><i aria-hidden="true" />{open ? 'Close' : 'Menu'}</button>
      <nav id="nav" aria-label="Main" className={open ? 'open' : ''}>
        {pages.slice(0, -1).map((p) => <NavLink key={p.path} to={p.path} end>{p.label}</NavLink>)}
        <NavLink className="cta" to="/check-in">Check in for an interview</NavLink>
      </nav>
    </header>
  );
}

const Missing = () => (
  <main className="page"><Title sub="This gate does not exist. The departures board has every open one.">Wrong gate</Title><p><Link className="btn" to="/">Back to departures</Link></p></main>
);

export default function App() {
  const { pathname } = useLocation();
  const first = useRef(true);
  const content = useRef<HTMLDivElement>(null);
  const path = pathname.replace(/(.)\/$/, '$1');
  useEffect(() => {
    document.title = pages.find((p) => p.path === path)?.title ?? `Page not found, ${me.name}`;
    if (first.current) { first.current = false; return; }
    window.scrollTo(0, 0);
    content.current?.focus({ preventScroll: true });
  }, [path]);
  return (
    <div className={`site ${path === '/' || path === '/control-tower' ? 'dark' : ''}`}>
      <a className="skip" href="#content">Skip to content</a>
      <Header />
      <div id="content" ref={content} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Departures />} />
          <Route path="/flights" element={<Flights />} />
          <Route path="/baggage" element={<Baggage />} />
          <Route path="/passport" element={<Passport />} />
          <Route path="/leaseledger" element={<LeaseLedger />} />
          <Route path="/control-tower" element={<ControlTower />} />
          <Route path="/check-in" element={<CheckIn />} />
          <Route path="*" element={<Missing />} />
        </Routes>
      </div>
    </div>
  );
}
