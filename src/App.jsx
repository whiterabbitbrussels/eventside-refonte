import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { CursorGlow, Header, StageBackdrop } from './components/Chrome.jsx';
import { Home } from './pages/Home.jsx';
import { ShowDetail } from './pages/ShowDetail.jsx';
import { Venues } from './pages/Venues.jsx';
import { LanguageProvider } from './i18n/LanguageContext.jsx';
import { useScrollFx } from './hooks/useScrollFx.js';
import { useScrollTopOnRoute } from './hooks/useTilt.js';
import './styles/global.css';

function Shell() {
  const { pathname, state } = useLocation();
  useScrollFx(pathname);
  // une route qui porte une intention de scroll (ex. "aller à la mission")
  // gère elle-même sa position : on ne la ramène pas en haut.
  useScrollTopOnRoute(pathname, !state?.scrollTo);

  return (
    <>
      <StageBackdrop />
      <CursorGlow />
      <Header />
      <main className="stage" key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/spectacle/:slug" element={<ShowDetail />} />
          <Route path="/salles" element={<Venues />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <HashRouter>
        <Shell />
      </HashRouter>
    </LanguageProvider>
  );
}
