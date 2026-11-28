/** SEO defaults — swap SITE_ORIGIN before production deploy. */

export const SITE_ORIGIN = 'https://alkaratech.com';
export const SITE_NAME = 'AlkaraTech';
export const OG_IMAGE = `${SITE_ORIGIN}/assets/images/og-image.jpg`;
export const OG_IMAGE_ALT = 'AlkaraTech — SaaS MVP and AI automation studio';

export const PAGE_SEO = {
  home: {
    path: '/',
    title: 'SaaS MVP & AI Rescue | AlkaraTech',
    description:
      'AlkaraTech helps solo founders and startups ship SaaS MVPs, rescue AI-built apps, and automate growth. Based in Sweden, serving clients worldwide.',
    ogTitle: 'From zero to hero, powered by AI | AlkaraTech',
    ogDescription:
      'SaaS MVP development, Lovable-to-production rescue, legacy migrations, fractional CTO, and AI automation for founders.',
    twitterTitle: 'SaaS MVP & AI Rescue | AlkaraTech',
    twitterDescription:
      'Ship faster with senior full-stack engineering and practical AI workflows. Sweden-based, worldwide clients.',
  },
  about: {
    path: '/about',
    title: 'About AlkaraTech | Senior MVP Studio',
    description:
      'AlkaraTech is a Sweden-based, senior-led software studio. We build SaaS MVPs, rescue prototypes, modernise legacy systems, and ship practical AI automation.',
    ogTitle: 'About AlkaraTech — senior-led MVP delivery',
    ogDescription:
      'A Sweden-based, senior-led studio building SaaS MVPs, rescuing prototypes, and shipping practical AI automation for founders.',
    twitterTitle: 'About AlkaraTech',
    twitterDescription:
      'Senior-led MVP builds, prototype rescue, legacy modernisation, and practical AI automation. Sweden-based, worldwide clients.',
  },
  notFound: {
    path: '',
    title: 'Page not found | AlkaraTech',
    description: 'The page you requested could not be found.',
    robots: 'noindex, follow',
  },
};

function upsertMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  if (!href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/** Apply route meta (title, description, canonical, Open Graph, Twitter). */
export function applyPageSeo(config, { pathname } = {}) {
  const path = config.path ?? pathname ?? '/';
  const canonical = config.canonical ?? `${SITE_ORIGIN}${path === '/' ? '/' : path}`;

  document.title = config.title;
  upsertMeta('name', 'description', config.description);
  upsertMeta('name', 'robots', config.robots ?? 'index, follow, max-image-preview:large');

  upsertLink('canonical', canonical);

  upsertMeta('property', 'og:type', 'website');
  upsertMeta('property', 'og:site_name', SITE_NAME);
  upsertMeta('property', 'og:title', config.ogTitle ?? config.title);
  upsertMeta('property', 'og:description', config.ogDescription ?? config.description);
  upsertMeta('property', 'og:url', canonical);
  upsertMeta('property', 'og:image', OG_IMAGE);
  upsertMeta('property', 'og:image:width', '1200');
  upsertMeta('property', 'og:image:height', '630');
  upsertMeta('property', 'og:image:alt', OG_IMAGE_ALT);
  upsertMeta('property', 'og:locale', 'en_US');

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', config.twitterTitle ?? config.ogTitle ?? config.title);
  upsertMeta(
    'name',
    'twitter:description',
    config.twitterDescription ?? config.ogDescription ?? config.description,
  );
  upsertMeta('name', 'twitter:image', OG_IMAGE);
}