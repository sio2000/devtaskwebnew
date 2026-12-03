import type { ContentPage } from '../types';

const page: ContentPage = {
  path: '/portfolio/t-parking',
  kind: 'case',
  title: 'T-Parking: ελεύθερο parking σε πραγματικό χρόνο | Έργο DevTaskHub',
  description:
    'Το T-Parking δείχνει ελεύθερες θέσεις στάθμευσης στον δρόμο σε πραγματικό χρόνο. Εφαρμογή iOS και Android με React Native και Supabase, χάρτη, πλοήγηση, πόντους και κουπόνια.',
  crumb: 'T-Parking',
  parents: [{ name: 'Portfolio', path: '/portfolio' }],
  eyebrow: 'Έργο · Εφαρμογή κινητών',
  h1: 'T-Parking: ελεύθερο parking στον δρόμο, σε πραγματικό χρόνο',
  lead:
    'Το T-Parking είναι δωρεάν εφαρμογή για iPhone και Android που δείχνει σε χάρτη ελεύθερες θέσεις στάθμευσης στον δρόμο. Οι οδηγοί μοιράζονται τις θέσεις που αφήνουν και κερδίζουν πόντους και κουπόνια.',
  published: '2026-12-03',
  updated: '2026-12-03',
  facts: [
    { k: 'Τύπος', v: 'Εφαρμογή κινητών με χάρτη σε πραγματικό χρόνο' },
    { k: 'Πλατφόρμες', v: 'iOS, Android, web' },
    { k: 'Τεχνολογίες', v: 'React Native (Expo), Supabase (PostgreSQL, realtime)' },
    { k: 'Κόστος για τον χρήστη', v: 'Δωρεάν' },
    { k: 'Live', v: '[t-parking.com](https://t-parking.com/)' },
  ],
  links: [
    { href: 'https://apps.apple.com/gr/app/t-parking/id6756634872', label: 'App Store' },
    { href: 'https://play.google.com/store/apps/details?id=com.tparking.app', label: 'Google Play' },
    { href: 'https://t-parking.com/', label: 'Ιστοσελίδα' },
  ],
  sections: [
    {
      h2: 'Τι είναι το T-Parking',
      blocks: [
        {
          p: 'Όποιος οδηγεί σε πόλη ξέρει τον χρόνο που χάνεται ψάχνοντας θέση. Το T-Parking λύνει το πρόβλημα με τους ίδιους τους οδηγούς: όποιος φεύγει από μια θέση τη δηλώνει, και όποιος ψάχνει τη βλέπει αμέσως στον χάρτη.',
        },
      ],
    },
    {
      h2: 'Τι φτιάξαμε',
      blocks: [
        {
          list: [
            { t: 'Χάρτης θέσεων σε πραγματικό χρόνο', d: 'οι ελεύθερες θέσεις εμφανίζονται και εξαφανίζονται στον χάρτη τη στιγμή που αλλάζουν.' },
            { t: 'Πλοήγηση με ένα πάτημα', d: 'από τη θέση στον χάρτη κατευθείαν στην εφαρμογή πλοήγησης.' },
            { t: 'Πόντοι και κουπόνια', d: 'οι χρήστες που μοιράζονται θέσεις κερδίζουν πόντους που εξαργυρώνονται σε κουπόνια.' },
            { t: 'Ειδοποιήσεις', d: 'για ελεύθερες θέσεις κοντά στον χρήστη.' },
            { t: 'Ιστορικό στάθμευσης', d: 'για να θυμάστε πού παρκάρατε.' },
            { t: 'Ιστοσελίδα', d: 'η επίσημη σελίδα της εφαρμογής, με συνδέσμους προς τα stores.' },
          ],
        },
      ],
    },
    {
      h2: 'Τεχνικές επιλογές',
      blocks: [
        {
          p: 'Η εφαρμογή είναι χτισμένη με React Native και Expo, οπότε ένας κώδικας τρέχει σε iOS και Android. Για τα δεδομένα χρησιμοποιούμε Supabase: PostgreSQL για αξιόπιστη αποθήκευση και realtime συνδρομές, ώστε κάθε αλλαγή σε μια θέση να φτάνει αμέσως σε όλους τους χρήστες που βλέπουν την ίδια περιοχή.',
        },
      ],
    },
    {
      h2: 'Τι σημαίνει για τη δική σας επιχείρηση',
      blocks: [
        {
          p: 'Εφαρμογές με χάρτες, τοποθεσία και δεδομένα που αλλάζουν ζωντανά (διανομές, κρατήσεις, διαθεσιμότητα, στόλοι οχημάτων) χρειάζονται ακριβώς αυτά τα κομμάτια. Δείτε την υπηρεσία [κατασκευή εφαρμογών κινητών](/services/mobile-app-development) ή τα [βήματα δημοσίευσης μιας εφαρμογής](/odigoi/efarmogi-app-store-google-play).',
        },
      ],
    },
  ],
  related: [
    { href: '/services/mobile-app-development', label: 'Εφαρμογές κινητών', desc: 'iOS και Android, από την ιδέα στα stores.' },
    { href: '/portfolio/lifemuseum', label: 'LifeMuseum', desc: 'Εφαρμογή που λειτουργεί και offline.' },
    { href: '/services/database-cloud-infrastructure', label: 'Βάσεις δεδομένων και cloud', desc: 'Η υποδομή πίσω από εφαρμογές σε πραγματικό χρόνο.' },
    { href: '/portfolio', label: 'Όλα τα έργα' },
  ],
  cta: {
    title: 'Θέλετε εφαρμογή με χάρτη ή ζωντανά δεδομένα;',
    text: 'Περιγράψτε μας την ιδέα σας και θα πάρετε δωρεάν προσφορά και χρονοδιάγραμμα.',
    button: 'Ζητήστε προσφορά',
  },
  schema: [
    {
      '@type': 'MobileApplication',
      '@id': 'https://devtaskhub.com/portfolio/t-parking#work',
      name: 'T-Parking',
      url: 'https://t-parking.com/',
      operatingSystem: 'iOS, Android',
      applicationCategory: 'TravelApplication',
      description: 'Εφαρμογή που δείχνει ελεύθερες θέσεις στάθμευσης στον δρόμο σε πραγματικό χρόνο.',
      creator: { '@id': 'https://devtaskhub.com/#organization' },
      sameAs: ['https://apps.apple.com/gr/app/t-parking/id6756634872', 'https://play.google.com/store/apps/details?id=com.tparking.app'],
    },
  ],
};

export default page;
