import { Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollManager from './components/ScrollManager';
import CookieBanner from './consent/CookieBanner';
import { ConsentProvider } from './consent/Consent';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import WhatWeDo from './pages/WhatWeDo';
import SectorDetail from './pages/SectorDetail';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import NotFound from './pages/NotFound';
import { LANGS, to, useT } from './i18n';

/** Serbian routes live at the root (/usluge/...), English ones under /en (/en/services/...). */
const routes = LANGS.flatMap((lang) => [
  { path: to(lang, 'home'), element: <Home /> },
  { path: to(lang, 'about'), element: <About /> },
  { path: to(lang, 'services'), element: <Services /> },
  { path: to(lang, 'services', ':slug'), element: <ServiceDetail /> },
  { path: to(lang, 'sectors'), element: <WhatWeDo /> },
  { path: to(lang, 'sectors', ':slug'), element: <SectorDetail /> },
  { path: to(lang, 'projects'), element: <Projects /> },
  { path: to(lang, 'projects', ':slug'), element: <ProjectDetail /> },
  { path: to(lang, 'contact'), element: <Contact /> },
  { path: to(lang, 'privacy'), element: <Privacy /> },
]);

/** Hidden "skip to content" link for keyboard users - visible only on focus. */
function SkipLink() {
  const { t } = useT();
  return <a href="#main" className="skip-link">{t({ sr: 'Preskoči na sadržaj', en: 'Skip to content' })}</a>;
}

/** App shell: cookie consent context, header, the current page, footer and cookie banner. */
export default function App() {
  return (
    <ConsentProvider>
      <SkipLink />
      {/* Scroll reset / #hash scrolling on every route change */}
      <ScrollManager />
      <Header />
      <main id="main">
        <Routes>
          {routes.map((r) => <Route key={r.path} path={r.path} element={r.element} />)}
          {/* Unknown URLs (both languages) show the 404 page */}
          <Route path="/en/*" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <CookieBanner />
    </ConsentProvider>
  );
}
