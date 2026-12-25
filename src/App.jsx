import { lazy, Suspense, useEffect, useRef } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import routes from './data/routes.json';
import { readDoc } from './lib/backend';
import { useRemote } from './lib/useRemote';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import { Maintenance, NotFound } from './pages/Status';

const About = lazy(() => import('./pages/About'));
const Trending = lazy(() => import('./pages/Trending'));
const Store = lazy(() => import('./pages/Store'));
const Donate = lazy(() => import('./pages/Donate'));
const Contact = lazy(() => import('./pages/Contact'));
const PrivateData = lazy(() => import('./pages/PrivateData'));
const Admin = lazy(() => import('./pages/Admin'));

export default function App() {
  const { pathname, hash } = useLocation();
  const main = useRef(null);
  const first = useRef(true);
  const { data: status } = useRemote('status', () => readDoc('controller', 'status'));

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    document.title = routes.find((r) => r.path === path)?.title || 'Page not found | TheDIVINEcasteR';
    if (first.current) { first.current = false; return; }
    if (hash) return;
    window.scrollTo({ top: 0, behavior: 'instant' });
    main.current?.focus({ preventScroll: true });
  }, [pathname, hash]);

  // Admin stays reachable while the site is switched off, otherwise it could never be switched back on.
  const isAdmin = /^\/admin\/?$/.test(pathname);
  if (!isAdmin && status?.run === 'offline') return <Maintenance />;
  if (!isAdmin && status?.run === '404') return <main className="wrap status-page"><NotFound bare /></main>;

  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); main.current?.focus(); }}>Skip to content</a>
      <Header />
      <main id="main" ref={main} tabIndex={-1}>
        <Suspense fallback={<p className="wrap page-loading" role="status">Loading…</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/trending" element={<Trending />} />
            <Route path="/store" element={<Store />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/data" element={<PrivateData />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<div className="wrap status-page"><NotFound /></div>} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
