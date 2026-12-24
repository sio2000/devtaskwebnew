import type { ContentPage } from '../types';

const page: ContentPage = {
  path: '/services/saas-development',
  kind: 'service',
  title: 'Développement SaaS et applications web | DevTaskHub',
  description:
    'Développement SaaS et applications web : comptes utilisateurs, abonnements Stripe, panneau de gestion, plusieurs langues. DevTaskHub, Thessalonique.',
  crumb: 'Développement SaaS',
  parents: [{ name: 'Services', path: '/services' }],
  eyebrow: 'Service',
  h1: 'Développement SaaS et applications web',
  lead:
    'Un SaaS (Software as a Service) est un logiciel que vos clients utilisent depuis un navigateur ou un téléphone, le plus souvent par abonnement. Nous concevons et développons ces plateformes de l’idée au premier paiement, comme [Hournook](https://www.hournook.com/) et [Lumora Predictions](https://lumorapredictions.com/).',
  published: '2026-12-24',
  updated: '2026-12-24',
  facts: [
    { k: 'Pour qui', v: 'startups, entreprises avec des processus internes, idées de produits par abonnement' },
    { k: 'Technologies', v: 'Next.js, React, TypeScript, PostgreSQL, Stripe' },
    { k: 'Exemples', v: '[Hournook](https://www.hournook.com/), [Lumora](https://lumorapredictions.com/)' },
  ],
  sections: [
    {
      h2: 'Quand choisir un SaaS plutôt qu’un simple site',
      blocks: [
        { p: 'Un site présente votre entreprise. Un SaaS travaille pour ses utilisateurs : il prend des rendez-vous, conserve des données, envoie des notifications, facture des abonnements. Il mérite réflexion quand :' },
        {
          list: [
            'vous voulez vendre un outil ou un service à de nombreux clients, par abonnement mensuel ou annuel,',
            'chaque utilisateur a besoin de son compte, de ses données et de ses réglages,',
            'un processus interne repose sur Excel et les e-mails et a atteint ses limites,',
            'vous avez une idée de produit et voulez une première version (MVP) à essayer avec de vrais utilisateurs.',
          ],
        },
      ],
    },
    {
      h2: 'Ce que comprend une plateforme SaaS',
      blocks: [
        {
          list: [
            { t: 'Comptes utilisateurs', d: 'inscription, connexion par e-mail ou Google, réinitialisation du mot de passe, rôles (administrateur, membre, client).' },
            { t: 'Abonnements et paiements', d: 'formules, période d’essai, paiement par carte via Stripe, reçus et gestion de l’abonnement par l’utilisateur.' },
            { t: 'Le cœur du produit', d: 'la fonction pour laquelle vos utilisateurs paient : réservations, rapports, création de contenu, gestion de clients.' },
            { t: 'Panneau de gestion', d: 'pour vous : utilisateurs, abonnements, revenus et réglages, sans ouvrir une base de données.' },
            { t: 'E-mails et notifications', d: 'confirmations, rappels et alertes, bien configurés pour ne pas finir dans les spams.' },
            { t: 'Plusieurs langues', d: 'quand vous visez plus d’un pays. Hournook, par exemple, fonctionne en 15 langues.' },
            { t: 'Sécurité et RGPD', d: 'HTTPS, mots de passe chiffrés, contrôle des droits à chaque requête, conditions d’utilisation et politique de confidentialité.' },
          ],
        },
      ],
    },
    {
      h2: 'Comment nous construisons un SaaS',
      blocks: [
        {
          list: [
            { t: 'Définir la première version', d: 'nous séparons ensemble l’indispensable de ce qui peut attendre. Une première version plus petite sort plus tôt et vous apprenez de vrais utilisateurs.' },
            { t: 'Dessiner les parcours', d: 'nous dessinons les écrans d’inscription, de paiement et de la fonction principale, et vous les validez avant tout code.' },
            { t: 'Développer par cycles', d: 'tous les quelques jours, vous voyez une version qui fonctionne à une adresse de test et donnez votre avis.' },
            { t: 'Paiements en mode test', d: 'tout le parcours de paiement est essayé avec les cartes de test de Stripe avant le premier vrai paiement.' },
            { t: 'Lancement et suite', d: 'la plateforme est mise en ligne et nous continuons à l’améliorer selon l’usage réel.' },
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
            head: ['Partie', 'Ce que nous utilisons', 'Pourquoi'],
            rows: [
              ['Application', 'Next.js, React, TypeScript', 'pages rapides, bon SEO pour les pages publiques, un seul code pour l’interface et l’API'],
              ['Données', 'PostgreSQL (Supabase ou Neon)', 'une base relationnelle fiable, avec sauvegardes, qui peut grandir'],
              ['Paiements', 'Stripe', 'cartes, Apple Pay, Google Pay, abonnements et factures sans que nous touchions aux données de carte'],
              ['Hébergement', 'Netlify ou Vercel', 'HTTPS, CDN et mise à jour automatique à chaque nouvelle version'],
              ['Application mobile (si besoin)', 'React Native (Expo) ou Capacitor', 'la même logique et le même compte sur le web et le téléphone'],
            ],
          },
        },
      ],
    },
    {
      h2: 'Ce qui influence le coût et le délai',
      blocks: [
        { p: 'Le délai et le coût dépendent du nombre de rôles, de la complexité de la fonction principale, du modèle de facturation, des connexions à des systèmes externes, des langues et du besoin éventuel d’une application mobile. C’est pourquoi nous ne donnons pas de prix « à partir de », mais un devis écrit et gratuit une fois votre projet compris.' },
      ],
    },
  ],
  faq: [
    { q: 'Peut-on commencer par une petite première version ?', a: 'Oui, et c’est généralement ce que nous proposons. Une première version avec l’essentiel permet de tester l’idée avec de vrais utilisateurs avant d’investir dans le reste.' },
    { q: 'À qui appartiennent le code et les données ?', a: 'Les données et les comptes (domaine, hébergement, Stripe) vous appartiennent. Les droits exacts sur le code sont convenus par écrit dans le devis.' },
    { q: 'Peut-il y avoir aussi une application mobile ?', a: 'Oui. La même plateforme peut avoir une application iOS et Android qui utilise les mêmes comptes. Voir notre service [applications mobiles](/services/mobile-app-development).' },
  ],
  related: [
    { href: '/services/booking-systems', label: 'Systèmes de rendez-vous et de réservation', desc: 'Pour les réservations de votre propre entreprise.' },
    { href: '/services/web-development', label: 'Sites et applications web', desc: 'Quand il vous faut plus simple qu’un SaaS.' },
    { href: '/services/ai-integration-applications', label: 'Intégration de l’IA', desc: 'Des fonctions d’IA dans votre plateforme.' },
    { href: '/portfolio', label: 'Nos réalisations', desc: 'Plateformes, sites et applications que vous pouvez ouvrir.' },
  ],
  cta: {
    title: 'Vous avez une idée de SaaS ?',
    text: 'Décrivez-nous ce que vous voulez construire. Nous vous proposerons une première version et un calendrier, avec un devis gratuit.',
    button: 'Parlons-en',
  },
};

export default page;
