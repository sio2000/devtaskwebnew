import type { ContentPage } from '../types';

const page: ContentPage = {
  path: '/services/booking-systems',
  kind: 'service',
  title: 'Appointment and Booking Systems | DevTaskHub',
  description:
    'Online appointment and booking systems for clinics, holiday rentals and professionals: availability, confirmations, deposits. Get a free quote.',
  crumb: 'Appointment & Booking Systems',
  parents: [{ name: 'Services', path: '/services' }],
  eyebrow: 'Service',
  h1: 'Online appointment and booking systems',
  lead:
    'A booking system shows your customers which times or dates are free and lets them book on their own, at any hour. We build it into your own website, around the way you work.',
  published: '2026-12-24',
  updated: '2026-12-24',
  facts: [
    { k: 'Who it is for', v: 'clinics, psychologists, hair salons, gyms, holiday rentals, restaurants' },
    { k: 'Technologies', v: 'React, Next.js, TypeScript, PostgreSQL, Stripe' },
    { k: 'Our work', v: '[Hournook](https://www.hournook.com/), [Leonidion Houses](https://www.leonidionhouses.com/)' },
  ],
  sections: [
    {
      h2: 'Three ways to take bookings',
      blocks: [
        { p: 'Not every business needs the same thing. Together we pick the simplest option that covers your work.' },
        {
          table: {
            head: ['Option', 'How it works', 'When it fits'],
            rows: [
              ['Availability request', 'the customer sees a calendar and sends a request, you confirm it', 'few bookings and personal contact, as with [Leonidion Houses](https://www.leonidionhouses.com/)'],
              ['Instant booking', 'the customer picks a time and the appointment is booked at once', 'many appointments a day: clinics, hair salons, gyms'],
              ['Booking with payment', 'the time is held once the full amount or a deposit is paid', 'when cancellations are costly or the service is delivered online'],
            ],
          },
        },
      ],
    },
    {
      h2: 'What it can include',
      blocks: [
        {
          list: [
            { t: 'Availability calendar', d: 'with opening hours, days off, a duration per service and a gap between appointments.' },
            { t: 'Confirmations and reminders', d: 'by email, to the customer and to you.' },
            { t: 'Cancelling or changing the time', d: 'by the customers themselves, on the terms you set.' },
            { t: 'Card payment', d: 'through Stripe, for the full amount or a deposit.' },
            { t: 'Admin panel', d: 'to view, change and add bookings that come in by phone.' },
            { t: 'Several languages', d: 'when your customers come from abroad too.' },
          ],
        },
      ],
    },
    {
      h2: 'Ready-made platform or your own system?',
      blocks: [
        {
          p: 'If you only want a booking page for yourself or a small team, a ready-made platform is often enough. One of them is [Hournook](https://www.hournook.com/), which we built. Your own system is worth it when your rules do not fit a ready-made product, when bookings must connect to other software, or when you want the whole experience to happen on your own website.',
        },
      ],
    },
    {
      h2: 'How we go about it',
      blocks: [
        {
          list: [
            { t: 'We write down the rules', d: 'services, durations, opening hours, cancellations, who books and who confirms.' },
            { t: 'We design the flow', d: 'you see the booking screens before any code is written.' },
            { t: 'We test it together', d: 'you book, change and cancel test appointments. Payments are checked with test cards first.' },
            { t: 'It opens to the public', d: 'we stay close for fixes and changes to the rules.' },
          ],
          ordered: true,
        },
        { p: 'The cost depends on the rules, the payments, the languages and the connections to other systems. You get a free written quote before any work starts.' },
      ],
    },
  ],
  faq: [
    { q: 'Can a booking system be added to the website I already have?', a: 'Usually yes, as a new page or as a link. It depends on how your website is built, so we check it before we quote.' },
    { q: 'How are double bookings avoided?', a: 'All bookings, online and by phone, go into the same calendar. Once a time is taken, it no longer appears as free.' },
    { q: 'Does the customer have to pay online?', a: 'No. Payment is optional. Many businesses start with simple booking or requests and add a deposit later.' },
    { q: 'What about my customers\' personal data?', a: 'We ask only for what the appointment needs, Stripe handles the card details, and the admin panel is behind a password. The data belongs to you.' },
  ],
  related: [
    { href: '/services/web-development', label: 'Website development', desc: 'The website your booking page belongs to.' },
    { href: '/services/saas-development', label: 'SaaS development', desc: 'When you want to offer bookings to many clients.' },
    { href: '/portfolio', label: 'Our work', desc: 'Websites, platforms and apps you can open.' },
  ],
  cta: {
    title: 'Tell us how you take bookings today',
    text: 'We will suggest the simplest way that fits your work, with a free quote.',
    button: 'Get a free quote',
  },
};

export default page;
