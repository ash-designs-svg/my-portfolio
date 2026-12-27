import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import Home from './pages/Home.jsx';
import CasePage from './pages/CasePage.jsx';
import NotFound from './pages/NotFound.jsx';
import { work } from './content.js';

const known = (id) => work.some((w) => w.id === id);

// Links shared before the rebuild looked like /?project=the-dynasty-shop
const legacyId = new URLSearchParams(window.location.search).get('project');

if (known(legacyId)) {
  window.location.replace(`/work/${legacyId}`);
} else {
  const id = window.location.pathname.match(/^\/work\/([\w-]+)\/?$/)?.[1];
  const isHome = ['/', '/index.html'].includes(window.location.pathname);
  const page = known(id) ? <CasePage id={id} /> : isHome ? <Home /> : <NotFound />;
  const root = document.getElementById('root');
  if (root.hasChildNodes()) hydrateRoot(root, page);
  else createRoot(root).render(page);
}
