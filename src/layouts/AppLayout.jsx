import { Outlet } from 'react-router-dom';
import { UiActionsProvider } from '../app/UiActionsProvider.jsx';
import { BackgroundFx } from '../components/layout/BackgroundFx.jsx';
import { Footer } from '../components/layout/Footer.jsx';
import { SiteHeader } from '../components/layout/SiteHeader.jsx';
import { TawkChat } from '../components/chat';
import { useHashScroll } from '../hooks/useHashScroll.js';

/** Shared page chrome: fixed navbar, mobile drawer, footer around every route. */
export function AppLayout() {
  useHashScroll();

  return (
    <UiActionsProvider>
    <div className="min-h-screen">
      <a className="skip" href="#main">
        Skip to main content
      </a>
      <BackgroundFx />
      <SiteHeader />
      <main id="main">
        <span id="top" className="sr-only" tabIndex={-1} />
        <Outlet />
      </main>
      <Footer />
      <TawkChat />
    </div>
    </UiActionsProvider>
  );
}