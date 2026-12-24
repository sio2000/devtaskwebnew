import type { ContentPage } from '../types';

const page: ContentPage = {
  path: '/about',
  kind: 'about',
  title: 'About us | DevTaskHub, Thessaloniki, Greece',
  description:
    'DevTaskHub has been building software in Thessaloniki, Greece, since 2022. Founder Theocharis Siozos handles design, development and delivery.',
  crumb: 'About us',
  eyebrow: 'About us',
  h1: 'DevTaskHub and the person behind every project',
  lead:
    'DevTaskHub designs and builds websites, e-shops, web apps and mobile apps for iOS and Android. We are based in Thessaloniki, Greece, and have worked with businesses across Greece and abroad since 2022.',
  published: '2026-12-24',
  updated: '2026-12-24',
  facts: [
    { k: 'Founder', v: 'Theocharis Siozos, full-stack developer' },
    { k: 'Founded', v: '2022' },
    { k: 'Based in', v: 'Thessaloniki, Greece' },
    { k: 'We work with', v: 'Clients in Greece and abroad' },
    { k: 'Contact hours', v: 'Monday to Sunday, 09:00 to 21:00 (Greek time)' },
    { k: 'Phone', v: '[+30 697 198 2563](tel:+306971982563)' },
    { k: 'Email', v: '[info@devtaskhub.com](mailto:info@devtaskhub.com)' },
  ],
  sections: [
    {
      h2: 'The founder',
      blocks: [
        { p: 'DevTaskHub was founded in 2022 by Theocharis Siozos, a full-stack developer from Thessaloniki. As founder, he takes on the design, the technical development and the delivery of each project, using modern technologies and fitting every solution to the client.' },
        { p: 'For you this means something simple: from the first call to delivery you talk to the person who designs and writes the code of your project. There are no go-betweens passing answers along, and nothing gets lost between a salesperson and a developer.' },
      ],
    },
    {
      h2: 'What we build',
      blocks: [
        {
          list: [
            { t: 'Websites', d: 'company websites and landing pages that are fast, work well on phones and are set up properly for Google. [Website development](/services/web-development).' },
            { t: 'E-shops and bookings', d: 'online stores and booking pages with an admin panel. [E-shop development](/services/ecommerce-development), [booking systems](/services/booking-systems).' },
            { t: 'Mobile apps', d: 'apps for iPhone and Android, from design to publishing on the App Store and Google Play. [Mobile apps](/services/mobile-app-development).' },
            { t: 'Web apps and SaaS', d: 'platforms with user accounts, subscriptions and administration. [SaaS development](/services/saas-development).' },
            { t: 'AI and automation', d: 'chatbots and AI features inside existing applications. [Chatbots and AI agents](/services/chatbots-ai-agents).' },
            { t: 'SEO', d: 'technical SEO, structured data and preparation for AI search. [SEO](/services/seo-website-optimization).' },
          ],
        },
      ],
    },
    {
      h2: 'Work you can open yourself',
      blocks: [
        { p: 'You do not have to take our word for it. You can try our main projects on your own: the booking platform [Hournook](https://www.hournook.com/), the [LifeMuseum](https://lifemuseumapp.com/) app for iOS and Android, the parking app [T-Parking](https://t-parking.com/), the holiday homes website [Leonidion Houses](https://www.leonidionhouses.com/) and the web app [Lumora Predictions](https://lumorapredictions.com/). Everything is on the [work page](/portfolio).' },
      ],
    },
    {
      h2: 'How we work',
      blocks: [
        {
          list: [
            { t: 'Conversation', d: 'you tell us what you need. You get a free quote and a timeline before any work starts.' },
            { t: 'Design', d: 'you see the design before the first line of code and ask for changes while they are still easy.' },
            { t: 'Development', d: 'we build the project and show you the progress at every step, at a real address you can open on your phone.' },
            { t: 'Delivery and support', d: 'the project goes live and we stay close for updates, improvements and whatever comes up.' },
          ],
          ordered: true,
        },
      ],
    },
    {
      h2: 'Technologies we use',
      blocks: [
        { p: 'We choose the technology for the project, not the other way round. These are the ones running in our projects today:' },
        {
          list: [
            { t: 'Web', d: 'React, Next.js, TypeScript, Tailwind CSS.' },
            { t: 'Mobile apps', d: 'React Native with Expo, and Capacitor when a web app needs to become a mobile app.' },
            { t: 'Back end and data', d: 'Node.js, PostgreSQL (Supabase, Neon), serverless functions.' },
            { t: 'Payments', d: 'Stripe for cards, subscriptions and platform payments.' },
            { t: 'Hosting', d: 'Netlify and Vercel, with HTTPS and a CDN on every project.' },
          ],
        },
      ],
    },
    {
      h2: 'Who we work with',
      blocks: [
        { p: 'We work with small and medium businesses, health professionals, holiday rentals, gyms, shops and startups that want to build their first product. We are based in Thessaloniki, but everything can be done by phone, email and online meetings, so distance does not matter.' },
      ],
    },
    {
      h2: 'Business details',
      blocks: [
        { p: 'DevTaskHub is a sole proprietorship based in Thessaloniki. The full legal details are in the [terms of use and privacy policy](/terms). You will also find us on [Google](https://www.google.com/maps?cid=11768498020634389953), where you can read and write reviews, and on [LinkedIn](https://www.linkedin.com/company/devtaskhub/), [Instagram](https://www.instagram.com/devtaskhub/), [Facebook](https://www.facebook.com/profile.php?id=61594834146080), [TikTok](https://www.tiktok.com/@devtaskhub) and [YouTube](https://www.youtube.com/@Devtaskhub).' },
      ],
    },
  ],
  faq: [
    { q: 'Who will work on my project?', a: 'The founder of DevTaskHub, Theocharis Siozos, is responsible for design, development and delivery. You talk to him directly throughout the project.' },
    { q: 'Do you work with clients outside Greece?', a: 'Yes. We are based in Thessaloniki and work remotely with clients across Greece and abroad.' },
    { q: 'When can I get in touch?', a: 'Monday to Sunday, 09:00 to 21:00 Greek time, on [+30 697 198 2563](tel:+306971982563), at [info@devtaskhub.com](mailto:info@devtaskhub.com) or through the [contact form](/contact).' },
  ],
  related: [
    { href: '/portfolio', label: 'Our work', desc: 'Websites, e-shops, digital menus and apps.' },
    { href: '/services', label: 'Services', desc: 'Everything we take on, described in detail.' },
    { href: '/contact', label: 'Contact', desc: 'Phone, email and contact form.' },
  ],
  cta: {
    title: 'Let\'s talk about your project',
    text: 'Tell us what you need. You will get a free quote and a timeline, with no obligation.',
    button: 'Get a free quote',
  },
};

export default page;
