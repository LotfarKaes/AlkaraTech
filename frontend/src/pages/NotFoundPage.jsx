import { Link } from 'react-router-dom';
import { PageMeta } from '../components/seo/PageMeta.jsx';
import { PAGE_SEO } from '../lib/seo.js';

export function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-6 py-24 text-center">
      <PageMeta config={PAGE_SEO.notFound} />
      <h1 className="display-head text-2xl">Page not found</h1>
      <Link className="mt-4 text-cyan underline" to="/">
        Back home
      </Link>
    </div>
  );
}