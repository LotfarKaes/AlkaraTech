import { Outlet } from 'react-router-dom';
import { Footer } from '../components/layout/Footer.jsx';
import { SiteHeader } from '../components/layout/SiteHeader.jsx';

/** Shared page chrome: fixed navbar, mobile drawer, footer around every route. */
export function AppLayout() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main id="main">
        <span id="top" className="sr-only" tabIndex={-1} />
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}