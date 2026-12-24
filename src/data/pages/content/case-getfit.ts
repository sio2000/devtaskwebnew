import type { ContentPage } from '../types';

const page: ContentPage = {
  path: '/portfolio/getfit-skg',
  kind: 'case',
  title: 'GetFit SKG: εφαρμογή γυμναστηρίου | Έργο DevTaskHub',
  description:
    'Η εφαρμογή του γυμναστηρίου GetFit στη Θεσσαλονίκη: μέλη, προγράμματα, κράτηση θέσης, πληρωμές και είσοδος με QR. Με React, Capacitor και Supabase.',
  crumb: 'GetFit SKG',
  parents: [{ name: 'Έργα', path: '/portfolio' }],
  eyebrow: 'Έργο · Εφαρμογή γυμναστηρίου',
  h1: 'GetFit SKG: το γυμναστήριο στο κινητό',
  lead:
    'Για το γυμναστήριο GetFit στη Θεσσαλονίκη φτιάξαμε μια εφαρμογή που συγκεντρώνει σε ένα σημείο ό,τι χρειάζονται τα μέλη και το προσωπικό: συνδρομές, προγράμματα, ραντεβού και πληρωμές.',
  image: '/og/getfit-skg.jpg',
  published: '2026-12-03',
  updated: '2026-12-24',
  facts: [
    { k: 'Τύπος', v: 'Εφαρμογή γυμναστηρίου και πίνακας διαχείρισης' },
    { k: 'Πλατφόρμες', v: 'iOS (App Store) και web' },
    { k: 'Τεχνολογίες', v: 'React, TypeScript, Capacitor, Supabase' },
    { k: 'Πόλη', v: 'Θεσσαλονίκη' },
  ],
  links: [
    { href: 'https://apps.apple.com/us/app/getfit-skg/id6753928093', label: 'App Store' },
    { href: 'https://storied-sunshine-4d46b3.netlify.app/', label: 'Web εφαρμογή' },
  ],
  sections: [
    {
      h2: 'Τι χρειάζεται ένα γυμναστήριο από μια εφαρμογή',
      blocks: [
        {
          p: 'Ένα γυμναστήριο διαχειρίζεται κάθε μέρα μέλη με διαφορετικά πακέτα, τμήματα με περιορισμένες θέσεις, ραντεβού με γυμναστές και πληρωμές. Όταν όλα αυτά τρέχουν σε τετράδια, μηνύματα και τηλέφωνα, χάνεται χρόνος και από το προσωπικό και από τα μέλη.',
        },
      ],
    },
    {
      h2: 'Τι φτιάξαμε',
      blocks: [
        {
          list: [
            { t: 'Διαχείριση μελών', d: 'συνδρομές, πακέτα και ιστορικό για κάθε μέλος.' },
            { t: 'Προγράμματα προπόνησης', d: 'τα μέλη βλέπουν τα προγράμματα και τα τμήματα από το κινητό.' },
            { t: 'Σύστημα ραντεβού', d: 'κράτηση θέσης σε τμήμα ή ραντεβού με γυμναστή, με τις διαθέσιμες θέσεις σε πραγματικό χρόνο.' },
            { t: 'Είσοδος με QR', d: 'το μέλος δείχνει τον κωδικό του και το προσωπικό τον σαρώνει στην είσοδο.' },
            { t: 'Πληρωμές', d: 'καταγραφή και παρακολούθηση πληρωμών ανά μέλος.' },
            { t: 'Αναφορές και στατιστικά', d: 'για τη διοίκηση του γυμναστηρίου.' },
          ],
        },
      ],
    },
    {
      h2: 'Τεχνικές επιλογές',
      blocks: [
        {
          p: 'Η εφαρμογή είναι γραμμένη σε React και TypeScript και πακεταρίζεται ως εφαρμογή iOS με το Capacitor, οπότε ο ίδιος κώδικας τρέχει στο κινητό και στον browser. Τα δεδομένα και οι λογαριασμοί βρίσκονται στο Supabase (PostgreSQL).',
        },
      ],
    },
    {
      h2: 'Τι σημαίνει για τη δική σας επιχείρηση',
      blocks: [
        {
          p: 'Γυμναστήρια, σχολές χορού, studio pilates και κάθε επιχείρηση με μέλη και τμήματα έχουν τις ίδιες ανάγκες. Αν έχετε ήδη web εφαρμογή, το Capacitor μπορεί να τη φέρει στο App Store χωρίς να γραφτεί από την αρχή. Δείτε την υπηρεσία [κατασκευή εφαρμογών κινητών](/services/mobile-app-development).',
        },
      ],
    },
  ],
  related: [
    { href: '/services/mobile-app-development', label: 'Εφαρμογές κινητών', desc: 'iOS και Android, από την ιδέα στα stores.' },
    { href: '/portfolio/hournook', label: 'Hournook', desc: 'Online ραντεβού για επαγγελματίες.' },
    { href: '/kataskevi-istoselidon-thessaloniki', label: 'Έργα για τη Θεσσαλονίκη', desc: 'Ιστοσελίδες και εφαρμογές για επιχειρήσεις της πόλης.' },
    { href: '/portfolio', label: 'Όλα τα έργα' },
  ],
  cta: {
    title: 'Θέλετε εφαρμογή για τα μέλη σας;',
    text: 'Πείτε μας πώς λειτουργεί η επιχείρησή σας σήμερα. Θα πάρετε δωρεάν προσφορά και χρονοδιάγραμμα.',
    button: 'Ζητήστε προσφορά',
  },
  schema: [
    {
      '@type': 'MobileApplication',
      '@id': 'https://devtaskhub.com/portfolio/getfit-skg#work',
      name: 'GetFit SKG',
      operatingSystem: 'iOS',
      applicationCategory: 'HealthApplication',
      description: 'Εφαρμογή γυμναστηρίου για μέλη, προγράμματα, ραντεβού και πληρωμές.',
      creator: { '@id': 'https://devtaskhub.com/#organization' },
      sameAs: ['https://apps.apple.com/us/app/getfit-skg/id6753928093'],
    },
  ],
};

export default page;
