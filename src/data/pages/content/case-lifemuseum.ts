import type { ContentPage } from '../types';

const page: ContentPage = {
  path: '/portfolio/lifemuseum',
  kind: 'case',
  title: 'LifeMuseum: εφαρμογή iOS και Android | Έργο DevTaskHub',
  description:
    'Το LifeMuseum κάνει τις στιγμές της ζωής σας εκθέματα και τη χρονιά σας ταινία. Εφαρμογή React Native για iOS και Android, offline, με ιστοσελίδα σε 6 γλώσσες.',
  crumb: 'LifeMuseum',
  parents: [{ name: 'Έργα', path: '/portfolio' }],
  eyebrow: 'Έργο · Εφαρμογή κινητών',
  h1: 'LifeMuseum: η ζωή σας, σαν μουσείο',
  lead:
    'Το LifeMuseum είναι εφαρμογή για iPhone και Android όπου κάθε στιγμή που μέτρησε γίνεται έκθεμα. Τη βρίσκετε σε δευτερόλεπτα και βλέπετε τη χρονιά σας σαν ταινία. Τη σχεδιάσαμε, την αναπτύξαμε και τη δημοσιεύσαμε και στα δύο stores, μαζί με την ιστοσελίδα της.',
  image: '/og/lifemuseum.jpg',
  published: '2026-12-03',
  updated: '2026-12-24',
  facts: [
    { k: 'Τύπος', v: 'Δικό μας προϊόν, εφαρμογή κινητών και ιστοσελίδα' },
    { k: 'Πλατφόρμες', v: 'iOS, Android, web' },
    { k: 'Τεχνολογίες', v: 'React Native (Expo), Next.js, Supabase' },
    { k: 'Ιστοσελίδα', v: '6 γλώσσες και κονσόλα διαχείρισης' },
    { k: 'Live', v: '[lifemuseumapp.com](https://lifemuseumapp.com/)' },
  ],
  links: [
    { href: 'https://apps.apple.com/us/app/lifemuseum/id6799032000', label: 'App Store' },
    { href: 'https://play.google.com/store/apps/details?id=com.lifemuseum.app', label: 'Google Play' },
    { href: 'https://lifemuseumapp.com/', label: 'Ιστοσελίδα' },
  ],
  sections: [
    {
      h2: 'Τι είναι το LifeMuseum',
      blocks: [
        {
          p: 'Οι φωτογραφίες μας χάνονται σε χιλιάδες αρχεία στο κινητό. Το LifeMuseum τις οργανώνει σαν μουσείο: εκθέματα, γκαλερί και ένα χρονολόγιο της ζωής σας, με τις στιγμές που θέλετε να θυμάστε στο κέντρο.',
        },
      ],
    },
    {
      h2: 'Τι φτιάξαμε',
      blocks: [
        {
          list: [
            { t: 'Εκθέματα και γκαλερί', d: 'κάθε στιγμή γίνεται έκθεμα με φωτογραφίες και κείμενο, οργανωμένο σε αίθουσες.' },
            { t: 'Χρονολόγιο ζωής', d: 'όλα τα εκθέματα στη σειρά, για να βρίσκετε μια στιγμή σε δευτερόλεπτα.' },
            { t: 'Ταινίες αναμνήσεων', d: 'η εφαρμογή φτιάχνει βίντεο από τις στιγμές σας, πάνω στη συσκευή.' },
            { t: 'Λειτουργεί και offline', d: 'τα δεδομένα μένουν στη συσκευή και η εφαρμογή δουλεύει χωρίς σύνδεση.' },
            { t: 'Ιστοσελίδα σε 6 γλώσσες', d: 'με κονσόλα διαχείρισης για το περιεχόμενο.' },
            { t: 'Δημοσίευση', d: 'στο App Store και στο Google Play, με όλες τις απαιτήσεις των stores.' },
          ],
        },
      ],
    },
    {
      h2: 'Τεχνικές επιλογές',
      blocks: [
        {
          p: 'Η εφαρμογή είναι γραμμένη σε React Native με Expo, έναν κώδικα για iOS και Android. Επειδή είναι offline-first, η εφαρμογή διαβάζει και γράφει πρώτα στη συσκευή, κάτι που την κάνει γρήγορη και αξιόπιστη ακόμα και χωρίς σήμα. Η δημιουργία βίντεο γίνεται πάνω στο κινητό, χωρίς να ανεβαίνουν οι φωτογραφίες κάπου για επεξεργασία. Η ιστοσελίδα είναι χτισμένη με Next.js και Supabase.',
        },
        { p: 'Τα βήματα της δημοσίευσης, με όσα μάθαμε στην πορεία, τα έχουμε γράψει στον οδηγό [Πώς βγαίνει μια εφαρμογή στο App Store και στο Google Play](/odigoi/efarmogi-app-store-google-play).' },
      ],
    },
    {
      h2: 'Τι σημαίνει για τη δική σας επιχείρηση',
      blocks: [
        {
          p: 'Αν σκέφτεστε εφαρμογή, το LifeMuseum δείχνει ότι ένας κώδικας μπορεί να καλύψει iPhone, Android και ιστοσελίδα, και ότι μια εφαρμογή μπορεί να είναι γρήγορη και ιδιωτική χωρίς να στέλνει τα πάντα σε server. Δείτε την υπηρεσία [κατασκευή εφαρμογών κινητών](/services/mobile-app-development).',
        },
      ],
    },
  ],
  related: [
    { href: '/services/mobile-app-development', label: 'Εφαρμογές κινητών', desc: 'iOS και Android, από την ιδέα στα stores.' },
    { href: '/portfolio/t-parking', label: 'T-Parking', desc: 'Εφαρμογή στάθμευσης σε πραγματικό χρόνο.' },
    { href: '/odigoi/efarmogi-app-store-google-play', label: 'Οδηγός δημοσίευσης εφαρμογής', desc: 'Τι χρειάζεται για App Store και Google Play.' },
    { href: '/portfolio', label: 'Όλα τα έργα' },
  ],
  cta: {
    title: 'Έχετε ιδέα για εφαρμογή;',
    text: 'Πείτε μας τι θέλετε να κάνει. Θα σας προτείνουμε την πρώτη έκδοση και θα πάρετε δωρεάν προσφορά.',
    button: 'Ζητήστε προσφορά',
  },
  schema: [
    {
      '@type': 'MobileApplication',
      '@id': 'https://devtaskhub.com/portfolio/lifemuseum#work',
      name: 'LifeMuseum',
      url: 'https://lifemuseumapp.com/',
      operatingSystem: 'iOS, Android',
      applicationCategory: 'LifestyleApplication',
      description: 'Εφαρμογή που κάνει τις στιγμές της ζωής σας εκθέματα και τη χρονιά σας ταινία.',
      creator: { '@id': 'https://devtaskhub.com/#organization' },
      sameAs: ['https://apps.apple.com/us/app/lifemuseum/id6799032000', 'https://play.google.com/store/apps/details?id=com.lifemuseum.app'],
    },
  ],
};

export default page;
