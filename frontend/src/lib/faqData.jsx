/** FAQ copy — answers may include <b> for emphasis. */

export const FAQ_ITEMS = [
  {
    id: 'ip',
    question: 'Who owns the code and IP after launch?',
    answer: (
      <>
        <b>You do.</b> Project repositories, domains, and cloud accounts are created in your name or
        transferred at handover. Any third-party licences are listed clearly before work begins.
      </>
    ),
  },
  {
    id: 'after',
    question: 'What happens after launch? Do you disappear?',
    answer: (
      <>
        You receive documentation and a clear handover. If you need continued help, AlkaraTech can
        provide ongoing development or fractional CTO support under a separate monthly agreement.
      </>
    ),
  },
  {
    id: 'stack',
    question: 'How do you choose between Next.js, Vue, PHP and C# for my project?',
    answer: (
      <>
        We choose the technology after reviewing your product, team, budget, and existing systems.{' '}
        <b>Next.js and React</b> work well for many SaaS products, <b>Vue</b> may suit an existing Vue
        team, and <b>C#/.NET or PHP</b> can be a strong choice for backends and integrations.
      </>
    ),
  },
  {
    id: 'rescue',
    question: 'Can you really rescue my Lovable, Bolt, or Replit prototype?',
    answer: (
      <>
        <b>Yes.</b> We first review the app, database, security, and code quality. Then we explain
        what can be kept, what should be improved, and what may need to be rebuilt. You receive a
        clear plan before development begins.
      </>
    ),
  },
  {
    id: 'seo-migrate',
    question: 'Will migrating my legacy PHP app to Next.js destroy my SEO rankings?',
    answer: (
      <>
        A migration always carries some search risk, so we plan it carefully. We preserve useful URLs
        and metadata, create redirect maps, test the new site before launch, and monitor search data
        after release when that support is included.
      </>
    ),
  },
  {
    id: '14-days',
    question: "What if 14 days isn't enough for my scope?",
    answer: (
      <>
        Then we recommend a longer timeline or divide the work into smaller phases. You will see the
        planned features, milestones, price, and expected delivery dates before you approve the
        project.
      </>
    ),
  },
  {
    id: 'lighthouse',
    question: 'Do you guarantee a 99+ Lighthouse SEO score?',
    answer: (
      <>
        We build with performance, accessibility, and technical SEO in mind, then test the deployed
        site. A specific score depends on content, analytics tools, third-party scripts, hosting, and
        the final feature set, so it is confirmed during scoping rather than promised for every
        project.
      </>
    ),
  },
  {
    id: 'payment',
    question: 'How does payment work?',
    answer: (
      <>
        Payment terms are written in your proposal before work begins. Small services may be paid in
        full when booked. Larger projects normally use agreed milestones. Monthly support is billed
        according to the retainer agreement.
      </>
    ),
  },
];