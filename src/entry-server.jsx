import { renderToString } from 'react-dom/server';
import Home from './pages/Home.jsx';
import CasePage from './pages/CasePage.jsx';

export { work, SITE } from './content.js';

export const renderHome = () => renderToString(<Home />);
export const renderCase = (id) => renderToString(<CasePage id={id} />);
