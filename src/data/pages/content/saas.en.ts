import type { ContentPage } from '../types';

const page: ContentPage = {
  path: '/services/saas-development',
  kind: 'service',
  title: 'SaaS and Web App Development | DevTaskHub',
  description:
    'SaaS and web app development: user accounts, Stripe subscriptions, an admin panel and several languages. From DevTaskHub in Thessaloniki, Greece.',
  crumb: 'SaaS Development',
  parents: [{ name: 'Services', path: '/services' }],
  eyebrow: 'Service',
  h1: 'SaaS and web app development',
  lead:
    'SaaS (Software as a Service) is software your customers use from a browser or a phone, usually with a subscription. We design and build such platforms from the idea to the first payment, like [Hournook](https://www.hournook.com/) and [Lumora Predictions](https://lumorapredictions.com/).',
  published: '2026-12-24',
  updated: '2026-12-24',
  facts: [
    { k: 'Who it is for', v: 'startups, businesses with internal processes, product ideas with a subscription' },
    { k: 'Technologies', v: 'Next.js, React, TypeScript, PostgreSQL, Stripe' },
    { k: 'Examples', v: '[Hournook](https://www.hournook.com/), [Lumora](https://lumorapredictions.com/)' },
  ],
  sections: [
    {
      h2: 'When you need SaaS and not a simple website',
      blocks: [
        { p: 'A website presents your business. A SaaS product does work for its users: it books appointments, keeps data, sends notifications, charges subscriptions. It is worth considering when:' },
        {
          list: [
            'you want to sell a tool or a service to many customers with a monthly or yearly subscription,',
            'every user needs their own account, their own data and their own settings,',
            'an internal process runs on Excel and email and has reached its limits,',
            'you have a product idea and want a first version (MVP) to try with real users.',
          ],
        },
      ],
    },
    {
      h2: 'What a SaaS platform includes',
      blocks: [
        {
          list: [
            { t: 'User accounts', d: 'sign-up, sign-in with email or Google, password reset, roles (administrator, member, customer).' },
            { t: 'Subscriptions and payments', d: 'plans, trial period, card charges through Stripe, receipts, and subscription management by the users themselves.' },
            { t: 'The core of the product', d: 'the feature your users pay for: bookings, reports, content creation, client management.' },
            { t: 'Admin panel', d: 'for you: users, subscriptions, revenue and settings, without opening a database.' },
            { t: 'Email and notifications', d: 'confirmations, reminders and alerts, set up properly so they do not land in spam.' },
            { t: 'Several languages', d: 'when you address more than one country. Hournook, for example, runs in 15 languages.' },
            { t: 'Security and GDPR', d: 'HTTPS, encrypted passwords, a permission check on every request, terms of use and a privacy policy.' },
          ],
        },
      ],
    },
    {
      h2: 'How we build a SaaS product',
      blocks: [
        {
          list: [
            { t: 'Defining the first version', d: 'together we separate what is needed from day one from what can wait. A smaller first version comes out sooner and you learn from real users.' },
            { t: 'Designing the flows', d: 'we design the screens for sign-up, payment and the core feature, and you approve them before any code.' },
            { t: 'Building in cycles', d: 'every few days you see a working version at a test address and give feedback.' },
            { t: 'Payments in test mode', d: 'the whole charging flow is tried with Stripe test cards before the first real charge.' },
            { t: 'Launch and what follows', d: 'the platform goes live and we keep improving it, based on what users actually do.' },
          ],
          ordered: true,
        },
      ],
    },
    {
      h2: 'Technologies',
      blocks: [
        {
          table: {
            head: ['Part', 'What we use', 'Why'],
            rows: [
              ['Application', 'Next.js, React, TypeScript', 'fast pages, good SEO for the public ones, one codebase for front end and API'],
              ['Data', 'PostgreSQL (Supabase or Neon)', 'a reliable relational database with backups that can grow'],
              ['Payments', 'Stripe', 'cards, Apple Pay, Google Pay, subscriptions and invoices without us touching card details'],
              ['Hosting', 'Netlify or Vercel', 'HTTPS, CDN and an automatic update with every new version'],
              ['Mobile app (if needed)', 'React Native (Expo) or Capacitor', 'the same logic and the same user account on web and phone'],
            ],
          },
        },
      ],
    },
    {
      h2: 'What affects cost and time',
      blocks: [
        { p: 'Time and cost depend on the number of user roles, the complexity of the core feature, the pricing model, the connections to external systems, the languages and whether you also need a mobile app. That is why we do not give a "from" price, but a free written quote once we understand what you want to build.' },
      ],
    },
  ],
  faq: [
    { q: 'Can we start with a small first version?', a: 'Yes, and that is usually what we suggest. A first version with the essential features lets you test the idea with real users before you invest in everything else.' },
    { q: 'Who owns the code and the data?', a: 'The data and the accounts (domain, hosting, Stripe) belong to you. The exact rights to the code are agreed in writing in the quote.' },
    { q: 'Can it have a mobile app too?', a: 'Yes. The same platform can have an app for iOS and Android that uses the same accounts. See our [mobile app service](/services/mobile-app-development).' },
  ],
  related: [
    { href: '/services/booking-systems', label: 'Appointment and booking systems', desc: 'When you need bookings for your own business.' },
    { href: '/services/web-development', label: 'Website and web app development', desc: 'When you need something simpler than SaaS.' },
    { href: '/services/ai-integration-applications', label: 'AI integration', desc: 'AI features inside your platform.' },
    { href: '/portfolio', label: 'Our work', desc: 'Platforms, websites and apps you can open.' },
  ],
  cta: {
    title: 'Do you have an idea for a SaaS product?',
    text: 'Describe what you want to build. We will suggest a first version and a timeline, with a free quote.',
    button: 'Let\'s talk about it',
  },
};

export default page;
