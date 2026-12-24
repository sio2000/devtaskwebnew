import type { ContentPage } from '../types';

const page: ContentPage = {
  path: '/services/booking-systems',
  kind: 'service',
  title: 'Systèmes de rendez-vous et de réservation | DevTaskHub',
  description:
    'Systèmes de rendez-vous et de réservation en ligne pour cabinets, locations et professionnels : disponibilités, confirmations, acompte. Devis gratuit.',
  crumb: 'Systèmes de Rendez-vous & Réservation',
  parents: [{ name: 'Services', path: '/services' }],
  eyebrow: 'Service',
  h1: 'Systèmes de rendez-vous et de réservation en ligne',
  lead:
    'Un système de réservation montre à vos clients les heures ou les dates libres et leur permet de réserver seuls, à toute heure. Nous l’intégrons à votre propre site, selon votre façon de travailler.',
  published: '2026-12-24',
  updated: '2026-12-24',
  facts: [
    { k: 'Pour qui', v: 'cabinets, psychologues, salons de coiffure, salles de sport, locations de vacances, restaurants' },
    { k: 'Technologies', v: 'React, Next.js, TypeScript, PostgreSQL, Stripe' },
    { k: 'Nos réalisations', v: '[Hournook](https://www.hournook.com/), [Leonidion Houses](https://www.leonidionhouses.com/)' },
  ],
  sections: [
    {
      h2: 'Trois façons de recevoir des réservations',
      blocks: [
        { p: 'Toutes les entreprises n’ont pas les mêmes besoins. Nous choisissons ensemble l’option la plus simple qui couvre votre activité.' },
        {
          table: {
            head: ['Option', 'Fonctionnement', 'Quand la choisir'],
            rows: [
              ['Demande de disponibilité', 'le client voit un calendrier et envoie une demande, vous confirmez', 'peu de réservations et un contact personnel, comme pour [Leonidion Houses](https://www.leonidionhouses.com/)'],
              ['Réservation immédiate', 'le client choisit une heure et le rendez-vous est pris aussitôt', 'beaucoup de rendez-vous par jour : cabinets, salons, salles de sport'],
              ['Réservation avec paiement', 'l’heure est réservée après paiement total ou acompte', 'quand les annulations coûtent cher ou que le service se fait en ligne'],
            ],
          },
        },
      ],
    },
    {
      h2: 'Ce que le système peut comprendre',
      blocks: [
        {
          list: [
            { t: 'Calendrier des disponibilités', d: 'avec horaires, congés, durée par service et pause entre les rendez-vous.' },
            { t: 'Confirmations et rappels', d: 'par e-mail, au client et à vous.' },
            { t: 'Annulation ou changement d’heure', d: 'par le client lui-même, selon vos conditions.' },
            { t: 'Paiement par carte', d: 'via Stripe, pour le montant total ou un acompte.' },
            { t: 'Panneau de gestion', d: 'pour consulter, modifier et ajouter les réservations reçues par téléphone.' },
            { t: 'Plusieurs langues', d: 'quand vos clients viennent aussi de l’étranger.' },
          ],
        },
      ],
    },
    {
      h2: 'Plateforme existante ou système sur mesure ?',
      blocks: [
        {
          p: 'Si vous voulez seulement une page de rendez-vous pour vous ou une petite équipe, une plateforme existante suffit souvent. L’une d’elles est [Hournook](https://www.hournook.com/), que nous avons développée. Un système à vous se justifie quand vos règles n’entrent pas dans un produit existant, quand les réservations doivent se connecter à un autre logiciel ou quand tout doit se passer sur votre propre site.',
        },
      ],
    },
    {
      h2: 'Comment nous procédons',
      blocks: [
        {
          list: [
            { t: 'Nous notons les règles', d: 'services, durées, horaires, annulations, qui réserve et qui confirme.' },
            { t: 'Nous dessinons le parcours', d: 'vous voyez les écrans de réservation avant l’écriture du code.' },
            { t: 'Nous testons ensemble', d: 'vous réservez, modifiez et annulez des rendez-vous d’essai. Les paiements sont d’abord vérifiés avec des cartes de test.' },
            { t: 'Ouverture au public', d: 'nous restons à vos côtés pour les corrections et les changements de règles.' },
          ],
          ordered: true,
        },
        { p: 'Le coût dépend des règles, des paiements, des langues et des connexions à d’autres systèmes. Vous recevez un devis écrit et gratuit avant tout travail.' },
      ],
    },
  ],
  faq: [
    { q: 'Peut-on ajouter un système de réservation à mon site actuel ?', a: 'En général oui, sous forme de nouvelle page ou de lien. Cela dépend de la construction de votre site, nous le vérifions donc avant le devis.' },
    { q: 'Comment éviter les doubles réservations ?', a: 'Toutes les réservations, en ligne et par téléphone, vont dans le même calendrier. Une heure prise n’apparaît plus comme libre.' },
    { q: 'Le client doit-il payer en ligne ?', a: 'Non. Le paiement est facultatif. Beaucoup d’entreprises commencent par une simple réservation ou une demande et ajoutent un acompte plus tard.' },
    { q: 'Qu’en est-il des données personnelles de mes clients ?', a: 'Nous demandons seulement ce qui est nécessaire au rendez-vous, Stripe traite les données de carte et la gestion est protégée par mot de passe. Les données vous appartiennent.' },
  ],
  related: [
    { href: '/services/web-development', label: 'Développement de sites web', desc: 'Le site auquel votre page de réservation appartient.' },
    { href: '/services/saas-development', label: 'Développement SaaS', desc: 'Pour proposer la réservation à de nombreux clients.' },
    { href: '/portfolio', label: 'Nos réalisations', desc: 'Sites, plateformes et applications que vous pouvez ouvrir.' },
  ],
  cta: {
    title: 'Dites-nous comment vous prenez vos rendez-vous aujourd’hui',
    text: 'Nous vous proposerons la solution la plus simple pour votre activité, avec un devis gratuit.',
    button: 'Demander un devis gratuit',
  },
};

export default page;
