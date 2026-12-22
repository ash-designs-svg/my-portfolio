import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import Home from './pages/Home.jsx';
import CasePage from './pages/CasePage.jsx';
import { work } from './content.js';
import { caseLoaders } from './cases/loaders.js';

// Links shared before the rebuild looked like /?project=the-dynasty-shop
const legacyId = new URLSearchParams(window.location.search).get('project');

async function start() {
  if (work.some((w) => w.id === legacyId)) {
    window.location.replace(`/work/${legacyId}`);
    return;
  }
  const id = window.location.pathname.match(/^\/work\/([\w-]+)\/?$/)?.[1];
  let page = <Home />;
  if (caseLoaders[id]) {
    const { default: Study } = await caseLoaders[id]();
    page = <CasePage id={id} Study={Study} />;
  }
  const root = document.getElementById('root');
  if (root.hasChildNodes()) hydrateRoot(root, page);
  else createRoot(root).render(page);
}

start();
