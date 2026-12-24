import type { ContentPage } from '../types';

const page: ContentPage = {
  path: '/about',
  kind: 'about',
  title: 'Qui sommes-nous | DevTaskHub, Thessalonique, Grèce',
  description:
    'DevTaskHub développe des logiciels à Thessalonique, en Grèce, depuis 2022. Son fondateur Theocharis Siozos assure design, développement et livraison.',
  crumb: 'Qui sommes-nous',
  eyebrow: 'Qui sommes-nous',
  h1: 'DevTaskHub et la personne derrière chaque projet',
  lead:
    'DevTaskHub conçoit et développe des sites web, des e-shops, des applications web et des applications mobiles iOS et Android. Nous sommes installés à Thessalonique, en Grèce, et travaillons depuis 2022 avec des entreprises en Grèce et à l’étranger.',
  published: '2026-12-24',
  updated: '2026-12-24',
  facts: [
    { k: 'Fondateur', v: 'Theocharis Siozos, développeur full-stack' },
    { k: 'Création', v: '2022' },
    { k: 'Siège', v: 'Thessalonique, Grèce' },
    { k: 'Nous travaillons avec', v: 'des clients en Grèce et à l’étranger' },
    { k: 'Horaires de contact', v: 'Du lundi au dimanche, de 9h à 21h (heure grecque)' },
    { k: 'Téléphone', v: '[+30 697 198 2563](tel:+306971982563)' },
    { k: 'E-mail', v: '[info@devtaskhub.com](mailto:info@devtaskhub.com)' },
  ],
  sections: [
    {
      h2: 'Le fondateur',
      blocks: [
        { p: 'DevTaskHub a été créée en 2022 par Theocharis Siozos, développeur full-stack de Thessalonique. En tant que fondateur, il prend en charge la conception, le développement technique et la livraison des projets, avec des technologies modernes et des solutions adaptées à chaque client.' },
        { p: 'Pour vous, c’est simple : du premier appel à la livraison, vous parlez à la personne qui conçoit votre projet et en écrit le code. Aucun intermédiaire ne transmet les réponses et rien ne se perd entre un commercial et un développeur.' },
      ],
    },
    {
      h2: 'Ce que nous créons',
      blocks: [
        {
          list: [
            { t: 'Sites web', d: 'sites d’entreprise et landing pages rapides, adaptés au mobile et bien préparés pour Google. [Développement de sites](/services/web-development).' },
            { t: 'E-shops et réservations', d: 'boutiques en ligne et pages de réservation avec panneau de gestion. [E-shops](/services/ecommerce-development), [systèmes de réservation](/services/booking-systems).' },
            { t: 'Applications mobiles', d: 'applications iPhone et Android, du design à la publication sur l’App Store et Google Play. [Applications mobiles](/services/mobile-app-development).' },
            { t: 'Applications web et SaaS', d: 'plateformes avec comptes utilisateurs, abonnements et gestion. [Développement SaaS](/services/saas-development).' },
            { t: 'IA et automatisation', d: 'chatbots et fonctions d’IA dans des applications existantes. [Chatbots et agents IA](/services/chatbots-ai-agents).' },
            { t: 'SEO', d: 'SEO technique, données structurées et préparation à la recherche par IA. [SEO](/services/seo-website-optimization).' },
          ],
        },
      ],
    },
    {
      h2: 'Des projets que vous pouvez ouvrir vous-même',
      blocks: [
        { p: 'Vous n’avez pas à nous croire sur parole. Essayez vous-même nos principaux projets : la plateforme de rendez-vous [Hournook](https://www.hournook.com/), l’application [LifeMuseum](https://lifemuseumapp.com/) pour iOS et Android, l’application de stationnement [T-Parking](https://t-parking.com/), le site de maisons de vacances [Leonidion Houses](https://www.leonidionhouses.com/) et l’application web [Lumora Predictions](https://lumorapredictions.com/). Tout se trouve sur la page [réalisations](/portfolio).' },
      ],
    },
    {
      h2: 'Notre façon de travailler',
      blocks: [
        {
          list: [
            { t: 'Échange', d: 'vous nous dites ce qu’il vous faut. Vous recevez un devis gratuit et un calendrier avant tout travail.' },
            { t: 'Design', d: 'vous voyez le design avant la première ligne de code et demandez des changements tant qu’ils sont faciles.' },
            { t: 'Développement', d: 'nous construisons le projet et vous montrons l’avancement à chaque étape, à une vraie adresse que vous ouvrez sur votre téléphone.' },
            { t: 'Livraison et suivi', d: 'le projet est mis en ligne et nous restons à vos côtés pour les mises à jour et les améliorations.' },
          ],
          ordered: true,
        },
      ],
    },
    {
      h2: 'Les technologies que nous utilisons',
      blocks: [
        { p: 'Nous choisissons la technologie selon le projet, et non l’inverse. Voici celles qui tournent aujourd’hui dans nos projets :' },
        {
          list: [
            { t: 'Web', d: 'React, Next.js, TypeScript, Tailwind CSS.' },
            { t: 'Applications mobiles', d: 'React Native avec Expo, et Capacitor quand une application web doit devenir une application mobile.' },
            { t: 'Back-end et données', d: 'Node.js, PostgreSQL (Supabase, Neon), fonctions serverless.' },
            { t: 'Paiements', d: 'Stripe pour les cartes, les abonnements et les paiements de plateformes.' },
            { t: 'Hébergement', d: 'Netlify et Vercel, avec HTTPS et CDN sur tous les projets.' },
          ],
        },
      ],
    },
    {
      h2: 'Avec qui nous travaillons',
      blocks: [
        { p: 'Nous travaillons avec des petites et moyennes entreprises, des professionnels de santé, des locations de vacances, des salles de sport, des commerces et des startups qui veulent créer leur premier produit. Nous sommes à Thessalonique, mais tout peut se faire par téléphone, e-mail et réunions en ligne : la distance ne compte pas.' },
      ],
    },
    {
      h2: 'Informations légales',
      blocks: [
        { p: 'DevTaskHub est une entreprise individuelle installée à Thessalonique. Toutes les informations légales figurent dans les [conditions d’utilisation et la politique de confidentialité](/terms). Vous nous trouverez aussi sur [Google](https://www.google.com/maps?cid=11768498020634389953), où vous pouvez lire et écrire des avis, et sur [LinkedIn](https://www.linkedin.com/company/devtaskhub/), [Instagram](https://www.instagram.com/devtaskhub/), [Facebook](https://www.facebook.com/profile.php?id=61594834146080), [TikTok](https://www.tiktok.com/@devtaskhub) et [YouTube](https://www.youtube.com/@Devtaskhub).' },
      ],
    },
  ],
  faq: [
    { q: 'Qui travaillera sur mon projet ?', a: 'Le fondateur de DevTaskHub, Theocharis Siozos, est responsable du design, du développement et de la livraison. Vous lui parlez directement pendant tout le projet.' },
    { q: 'Travaillez-vous avec des clients hors de Grèce ?', a: 'Oui. Nous sommes à Thessalonique et travaillons à distance avec des clients dans toute la Grèce et à l’étranger.' },
    { q: 'Quand puis-je vous contacter ?', a: 'Du lundi au dimanche, de 9h à 21h (heure grecque), au [+30 697 198 2563](tel:+306971982563), à [info@devtaskhub.com](mailto:info@devtaskhub.com) ou via le [formulaire de contact](/contact).' },
  ],
  related: [
    { href: '/portfolio', label: 'Nos réalisations', desc: 'Sites, e-shops, menus numériques et applications.' },
    { href: '/services', label: 'Services', desc: 'Tout ce que nous prenons en charge, en détail.' },
    { href: '/contact', label: 'Contact', desc: 'Téléphone, e-mail et formulaire.' },
  ],
  cta: {
    title: 'Parlons de votre projet',
    text: 'Dites-nous ce qu’il vous faut. Vous recevrez un devis gratuit et un calendrier, sans engagement.',
    button: 'Demander un devis gratuit',
  },
};

export default page;
