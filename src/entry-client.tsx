import '@fontsource/barlow/latin-400.css';
import '@fontsource/barlow/latin-600.css';
import '@fontsource/barlow/latin-700.css';
import './site.css';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

// Static hosts serve /flights as /flights/. The app's own addresses have no slash at the end.
if (/.\/$/.test(location.pathname)) history.replaceState(null, '', location.pathname.replace(/\/+$/, '') + location.search + location.hash);

const root = document.getElementById('root')!;
const app = <BrowserRouter><App /></BrowserRouter>;
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
