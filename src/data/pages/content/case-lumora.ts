import type { ContentPage } from '../types';

const page: ContentPage = {
  path: '/portfolio/lumora',
  kind: 'case',
  title: 'Lumora Predictions: web εφαρμογή | DevTaskHub',
  description:
    'Η Lumora Predictions είναι web εφαρμογή με λογαριασμούς χρηστών, σύνδεση με Google, online πληρωμές και admin panel. Χτισμένη με Next.js, Supabase και Stripe.',
  crumb: 'Lumora Predictions',
  parents: [{ name: 'Έργα', path: '/portfolio' }],
  eyebrow: 'Έργο · Web εφαρμογή',
  h1: 'Lumora Predictions: web εφαρμογή από την ιδέα μέχρι τις πληρωμές',
  lead:
    'Η Lumora Predictions είναι web εφαρμογή ψυχαγωγίας με ταρώ, φλιτζάνι και κρυστάλλινη σφαίρα. Πίσω από το θέμα της βρίσκονται όλα τα κομμάτια ενός σύγχρονου ψηφιακού προϊόντος: λογαριασμοί, πληρωμές, διαχείριση.',
  image: '/og/lumora.jpg',
  published: '2026-12-03',
  updated: '2026-12-24',
  facts: [
    { k: 'Τύπος', v: 'Δικό μας προϊόν, web εφαρμογή' },
    { k: 'Πλατφόρμα', v: 'Web, για υπολογιστή και κινητό' },
    { k: 'Τεχνολογίες', v: 'Next.js, React, Supabase, Stripe' },
    { k: 'Live', v: '[lumorapredictions.com](https://lumorapredictions.com/)' },
  ],
  links: [{ href: 'https://lumorapredictions.com/', label: 'Δείτε τη Lumora live' }],
  sections: [
    {
      h2: 'Τι φτιάξαμε',
      blocks: [
        {
          list: [
            { t: 'Λογαριασμοί χρηστών', d: 'εγγραφή με email ή σύνδεση με λογαριασμό Google.' },
            { t: 'Τρεις εμπειρίες', d: 'ταρώ, φλιτζάνι και κρυστάλλινη σφαίρα, η καθεμία με τη δική της ροή και τον δικό της σχεδιασμό.' },
            { t: 'Online πληρωμές', d: 'με κάρτα μέσω Stripe, χωρίς να φεύγει ο χρήστης από την εφαρμογή.' },
            { t: 'Admin panel', d: 'για χρήστες, πληρωμές και περιεχόμενο.' },
            { t: 'Όροι και απόρρητο', d: 'όροι χρήσης, πολιτική απορρήτου και καθαρή περιγραφή της υπηρεσίας.' },
          ],
        },
      ],
    },
    {
      h2: 'Τεχνικές επιλογές',
      blocks: [
        {
          p: 'Η εφαρμογή είναι χτισμένη με Next.js. Οι δημόσιες σελίδες φορτώνουν γρήγορα και διαβάζονται από μηχανές αναζήτησης, ενώ οι σελίδες του χρήστη προστατεύονται από τον λογαριασμό του. Το Supabase παρέχει τη βάση δεδομένων και την αυθεντικοποίηση, και το Stripe τις πληρωμές.',
        },
      ],
    },
    {
      h2: 'Τι σημαίνει για τη δική σας επιχείρηση',
      blocks: [
        {
          p: 'Κάθε ψηφιακό προϊόν που πουλάει πρόσβαση, υπηρεσία ή περιεχόμενο χρειάζεται τα ίδια θεμέλια: λογαριασμούς, πληρωμές και διαχείριση. Δείτε την υπηρεσία [ανάπτυξη SaaS και web εφαρμογών](/services/saas-development).',
        },
      ],
    },
  ],
  related: [
    { href: '/services/saas-development', label: 'Ανάπτυξη SaaS', desc: 'Λογαριασμοί, συνδρομές και πληρωμές.' },
    { href: '/portfolio/hournook', label: 'Hournook', desc: 'Πλατφόρμα online ραντεβού σε 15 γλώσσες.' },
    { href: '/services/web-development', label: 'Κατασκευή ιστοσελίδων και web εφαρμογών' },
    { href: '/portfolio', label: 'Όλα τα έργα' },
  ],
  cta: {
    title: 'Έχετε ιδέα για ψηφιακό προϊόν;',
    text: 'Πείτε μας τι θέλετε να φτιάξετε. Θα σας προτείνουμε την πρώτη έκδοση και θα πάρετε δωρεάν προσφορά.',
    button: 'Ζητήστε προσφορά',
  },
  schema: [
    {
      '@type': 'WebApplication',
      '@id': 'https://devtaskhub.com/portfolio/lumora#work',
      name: 'Lumora Predictions',
      url: 'https://lumorapredictions.com/',
      applicationCategory: 'EntertainmentApplication',
      operatingSystem: 'Web',
      description: 'Web εφαρμογή με ταρώ, φλιτζάνι και κρυστάλλινη σφαίρα, με λογαριασμούς και online πληρωμές.',
      creator: { '@id': 'https://devtaskhub.com/#organization' },
    },
  ],
};

export default page;
