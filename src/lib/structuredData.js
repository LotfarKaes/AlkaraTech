import { SITE_EMAIL, SITE_LINKEDIN } from './siteContact.js';
import { OG_IMAGE, SITE_ORIGIN } from './seo.js';

/** JSON-LD for the home page (matches static index.html @graph). */
export const HOME_STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_ORIGIN}/#organization`,
      name: 'AlkaraTech',
      url: `${SITE_ORIGIN}/`,
      logo: `${SITE_ORIGIN}/assets/icons/icon.svg`,
      image: OG_IMAGE,
      description:
        'AlkaraTech is a Sweden-based software studio helping solo founders, startups, and individuals go from idea to live product with SaaS MVP builds, AI app rescue, migrations, fractional CTO support, and AI automation.',
      email: SITE_EMAIL,
      areaServed: 'Worldwide',
      address: { '@type': 'PostalAddress', addressCountry: 'SE' },
      slogan: 'From zero to hero, powered by AI',
      sameAs: [SITE_LINKEDIN, 'https://github.com/[GITHUB_ORG]'],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_ORIGIN}/#website`,
      url: `${SITE_ORIGIN}/`,
      name: 'AlkaraTech',
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
      inLanguage: 'en',
    },
    {
      '@type': 'OfferCatalog',
      '@id': `${SITE_ORIGIN}/#catalog`,
      name: 'AlkaraTech Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Build & Launch',
            description:
              '14-day SaaS MVP, AI-to-production rescue, micro-SaaS, startup websites, and client portals.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Upgrade & Rescue',
            description: 'Legacy PHP migrations, C#/.NET APIs, emergency fixes, and cloud DevOps.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Growth & Support',
            description: 'Technical SEO, analytics setup, fractional CTO, and founder strategy calls.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'AI Automation',
            description: 'AI lead gen, sales agents, programmatic SEO, content engines, and CRM automation.',
          },
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Who owns the code and IP after launch?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'You do. Project repositories, domains, and cloud accounts are created in your name or transferred at handover. Any third-party licences are listed clearly before work begins.',
          },
        },
        {
          '@type': 'Question',
          name: 'What happens after launch? Do you disappear?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'You receive documentation and a clear handover. If you need continued help, AlkaraTech can provide ongoing development or fractional CTO support under a separate monthly agreement.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do you choose between Next.js, Vue, PHP and C# for my project?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We choose the technology after reviewing your product, team, budget, and existing systems. Next.js and React work well for many SaaS products, Vue may suit an existing Vue team, and C#/.NET or PHP can be a strong choice for backends and integrations.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can you really rescue my Lovable, Bolt, or Replit prototype?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. We first review the app, database, security, and code quality. Then we explain what can be kept, what should be improved, and what may need to be rebuilt. You receive a clear plan before development begins.',
          },
        },
        {
          '@type': 'Question',
          name: 'Will migrating my legacy PHP app to Next.js destroy my SEO rankings?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A migration always carries some search risk, so we plan it carefully. We preserve useful URLs and metadata, create redirect maps, test the new site before launch, and monitor search data after release when that support is included.',
          },
        },
        {
          '@type': 'Question',
          name: "What if 14 days isn't enough for my scope?",
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Then we recommend a longer timeline or divide the work into smaller phases. You will see the planned features, milestones, price, and expected delivery dates before you approve the project.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do you guarantee a 99+ Lighthouse SEO score?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We build with performance, accessibility, and technical SEO in mind, then test the deployed site. A specific score depends on content, analytics tools, third-party scripts, hosting, and the final feature set, so it is confirmed during scoping rather than promised for every project.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does payment work?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Payment terms are written in your proposal before work begins. Small services may be paid in full when booked. Larger projects normally use agreed milestones. Monthly support is billed according to the retainer agreement.',
          },
        },
      ],
    },
  ],
};