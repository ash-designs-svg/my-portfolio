import { renderToString } from 'react-dom/server';
import Home from './pages/Home.jsx';
import CasePage from './pages/CasePage.jsx';
import { caseLoaders } from './cases/loaders.js';

export { work, SITE } from './content.js';

export const renderHome = () => renderToString(<Home />);

export async function renderCase(id) {
  const { default: Study } = await caseLoaders[id]();
  return renderToString(<CasePage id={id} Study={Study} />);
}
