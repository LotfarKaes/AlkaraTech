import { useEffect } from 'react';
import { applyPageSeo } from '../../lib/seo.js';

/** Updates document `<head>` meta when a route mounts (SPA SEO). */
export function PageMeta({ config, pathname }) {
  useEffect(() => {
    applyPageSeo(config, { pathname });
  }, [config, pathname]);

  return null;
}