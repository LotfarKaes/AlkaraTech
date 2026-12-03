import { Link } from 'react-router-dom';
import { PageMeta } from '../components/seo/PageMeta.jsx';
import { PAGE_SEO } from '../lib/seo.js';

/** Friendly 404 — explains the mistake and offers clear next steps. */
export function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-6 py-24 text-center">
      <PageMeta config={PAGE_SEO.notFound} />
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-3)]">Error 404</p>
      <h1 className="display-head mt-3 text-2xl">This page does not exist</h1>
      <p className="lead-sub mt-3 text-[var(--ink-2)]">
        The link may be outdated or typed incorrectly. Use the buttons below to continue browsing.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link className="text-cyan underline" to="/">
          Back to home
        </Link>
        <Link className="text-cyan underline" to="/about">
          About AlkaraTech
        </Link>
      </div>
    </div>
  );
}