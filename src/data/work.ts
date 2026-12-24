// Single source of truth for everything we show as "our work":
// the portfolio grid, the app showcases, the service pages and the hero visual.
// Copy is deliberately short: one line per project.
import hournookImg from '../assets/work/hournook.webp';
import hournookImgSmall from '../assets/work/hournook-800.webp';
import lumoraImg from '../assets/work/lumora.webp';
import lumoraImgSmall from '../assets/work/lumora-800.webp';
import klinaritiImg from '../assets/work/klinariti.webp';
import klinaritiImgSmall from '../assets/work/klinariti-800.webp';
import lifemuseumSiteImg from '../assets/work/lifemuseum-site.webp';
import lifemuseumSiteImgSmall from '../assets/work/lifemuseum-site-800.webp';
import advancedDermaImg from '../assets/work/advanceddermaimage.webp';
import advancedDermaImgSmall from '../assets/work/advanceddermaimage-800.webp';
import tparkingSiteImg from '../assets/work/tparking.webp';
import tparkingSiteImgSmall from '../assets/work/tparking-800.webp';
import leonidionHousesImg from '../assets/work/leonidionhouses.webp';
import leonidionHousesImgSmall from '../assets/work/leonidionhouses-800.webp';
import clinicImg from '../assets/work/clinic.webp';
import clinicImgSmall from '../assets/work/clinic-800.webp';
import architectureImg from '../assets/work/architecture.webp';
import architectureImgSmall from '../assets/work/architecture-800.webp';
import hydrogenImg from '../assets/work/hydrogen.webp';
import hydrogenImgSmall from '../assets/work/hydrogen-800.webp';
import hotelImg from '../assets/work/hotel.webp';
import hotelImgSmall from '../assets/work/hotel-800.webp';
import jewelsImg from '../assets/work/jewels.webp';
import jewelsImgSmall from '../assets/work/jewels-800.webp';
import bagImg from '../assets/work/bag.webp';
import bagImgSmall from '../assets/work/bag-800.webp';
import cryptoImg from '../assets/work/crypto.webp';
import cryptoImgSmall from '../assets/work/crypto-800.webp';
import wellbeingImg from '../assets/work/wellbeing.webp';
import wellbeingImgSmall from '../assets/work/wellbeing-800.webp';
import mariaSoniImg from '../assets/work/mariasoni.webp';
import mariaSoniImgSmall from '../assets/work/mariasoni-800.webp';
import betweenMindsImg from '../assets/work/betweenminds.webp';
import betweenMindsImgSmall from '../assets/work/betweenminds-800.webp';
import elataImg from '../assets/work/elata.webp';
import elataImgSmall from '../assets/work/elata-800.webp';
import avliImg from '../assets/work/avli.webp';
import avliImgSmall from '../assets/work/avli-800.webp';

import lmIcon from '../assets/work/lm-icon.png';
import lmHome from '../assets/work/lm-home.webp';
import lmWings from '../assets/work/lm-wings.webp';
import lmExhibit from '../assets/work/lm-exhibit.webp';
import lmJourney from '../assets/work/lm-journey.webp';
import lmStats from '../assets/work/lm-stats.webp';

import tparkingLogo from '../assets/tparkinglogo.webp';
import tparkingMap from '../assets/work/tparkingmap.webp';
import tparkingNavigation from '../assets/work/tparkingnavigation.webp';
import tparkingAwards from '../assets/work/tparkingawards.webp';
import tparkingHistory from '../assets/work/tparkingparkinghistory.webp';

import logoGymImg from '../assets/logoGym.png';
import v1 from '../assets/work/v1.webp';
import v2 from '../assets/work/v2.webp';
import v3 from '../assets/work/v3.webp';
import v4 from '../assets/work/v4.webp';
import v5 from '../assets/work/v5.webp';
import v6 from '../assets/work/v6.webp';
import v7 from '../assets/work/v7.webp';
import v8 from '../assets/work/v8.webp';
import v9 from '../assets/work/v9.webp';
import v10 from '../assets/work/v10.webp';
import v11 from '../assets/work/v11.webp';
import v12 from '../assets/work/v12.webp';

export type Lang = 'el' | 'en' | 'fr';
type L = Record<Lang, string>;

export interface SiteProject {
  key: string;
  title: L;
  kind: L;
  description: L;
  tags: string[];
  /** left out when the project is no longer online at an address of its own */
  url?: string;
  /** screenshot, 1200px wide */
  image: string;
  /** the same, 800px wide */
  imageSmall: string;
  /** newest work: listed in the hero strip and hero visual */
  isNew?: boolean;
  /** online booking, payments or a product catalogue: also listed on the e-commerce page */
  commerce?: boolean;
}

/** `sizes` of the three-column project grid. Shared by the app and the static page. */
export const GRID_SIZES = '(min-width: 1280px) 392px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw';

export const siteProjects: SiteProject[] = [
  {
    key: 'hournook',
    title: { el: 'Hournook', en: 'Hournook', fr: 'Hournook' },
    kind: { el: 'SaaS πλατφόρμα', en: 'SaaS platform', fr: 'Plateforme SaaS' },
    description: {
      el: 'Online ραντεβού για επαγγελματίες. Δική σας σελίδα κρατήσεων σε λίγα λεπτά, σε 15 γλώσσες.',
      en: 'Online booking for professionals. Your own booking page in minutes, in 15 languages.',
      fr: 'Réservation en ligne pour les professionnels. Votre page de réservation en quelques minutes, en 15 langues.',
    },
    tags: ['Next.js', 'Booking', 'Stripe'],
    url: 'https://www.hournook.com/',
    image: hournookImg,
    imageSmall: hournookImgSmall,
    isNew: true,
    commerce: true,
  },
  {
    key: 'clinic',
    title: {
      el: 'Διαδικτυακό Ιατρείο Γονέων και Εφήβων',
      en: 'Online Parent & Teen Clinic',
      fr: 'Clinique en ligne Parents et Ados',
    },
    kind: { el: 'Τηλεϊατρική', en: 'Telemedicine', fr: 'Télémédecine' },
    description: {
      el: 'Συμβουλευτική για γονείς και εφήβους, με online ραντεβού.',
      en: 'Counselling for parents and teens, with online appointments.',
      fr: 'Consultations pour parents et adolescents, avec rendez-vous en ligne.',
    },
    tags: ['React', 'Booking'],
    url: 'https://onlineparentteenclinic.com/',
    image: clinicImg,
    imageSmall: clinicImgSmall,
    commerce: true,
  },
  {
    key: 'leonidionHouses',
    title: { el: 'Leonidion Houses', en: 'Leonidion Houses', fr: 'Leonidion Houses' },
    kind: { el: 'Site καταλυμάτων', en: 'Holiday homes website', fr: 'Site de location de vacances' },
    description: {
      el: 'Έξι σπίτια διακοπών στο Λεωνίδιο, με ημερολόγιο διαθεσιμότητας και αιτήματα απευθείας στους ιδιοκτήτες.',
      en: 'Six holiday homes in Leonidio, with availability calendars and enquiries sent directly to the owners.',
      fr: 'Six maisons de vacances à Leonidio, avec calendrier de disponibilité et demandes adressées directement aux propriétaires.',
    },
    tags: ['React', 'Booking'],
    url: 'https://www.leonidionhouses.com/',
    image: leonidionHousesImg,
    imageSmall: leonidionHousesImgSmall,
  },
  {
    key: 'architecture',
    title: {
      el: 'Αρχιτεκτονικό και Κατασκευαστικό Γραφείο',
      en: 'Architecture & Construction Office',
      fr: "Bureau d'architecture et de construction",
    },
    kind: { el: 'Εταιρική ιστοσελίδα', en: 'Company website', fr: "Site d'entreprise" },
    description: {
      el: 'Παρουσίαση υπηρεσιών και portfolio έργων, χτισμένη για SEO.',
      en: 'Services and project portfolio, built for SEO.',
      fr: 'Services et portfolio de projets, conçu pour le SEO.',
    },
    tags: ['React', 'SEO'],
    url: 'https://in-mavridis.gr/',
    image: architectureImg,
    imageSmall: architectureImgSmall,
  },
  {
    key: 'lumora',
    title: { el: 'Lumora Predictions', en: 'Lumora Predictions', fr: 'Lumora Predictions' },
    kind: { el: 'Web εφαρμογή', en: 'Web app', fr: 'Application web' },
    description: {
      el: 'Προβλέψεις με ταρώ, φλιτζάνι και κρυστάλλινη σφαίρα. Λογαριασμοί, online πληρωμές και admin panel.',
      en: 'Predictions with tarot, coffee cup and crystal ball. Accounts, online payments and an admin panel.',
      fr: 'Prédictions par tarot, marc de café et boule de cristal. Comptes, paiements en ligne et panneau admin.',
    },
    tags: ['Next.js', 'Supabase', 'Stripe'],
    url: 'https://lumorapredictions.com/',
    image: lumoraImg,
    imageSmall: lumoraImgSmall,
    isNew: true,
    commerce: true,
  },
  {
    key: 'lifemuseumSite',
    title: { el: 'LifeMuseum', en: 'LifeMuseum', fr: 'LifeMuseum' },
    kind: { el: 'Site εφαρμογής', en: 'App website', fr: "Site d'application" },
    description: {
      el: 'Το επίσημο site της εφαρμογής LifeMuseum. Έξι γλώσσες και κονσόλα διαχείρισης.',
      en: 'The official website of the LifeMuseum app. Six languages and an admin console.',
      fr: "Le site officiel de l'application LifeMuseum. Six langues et une console d'administration.",
    },
    tags: ['Next.js', 'i18n', 'Supabase'],
    url: 'https://lifemuseumapp.com/',
    image: lifemuseumSiteImg,
    imageSmall: lifemuseumSiteImgSmall,
    isNew: true,
  },
  {
    key: 'avli',
    title: { el: 'Η Αυλή στο Φάληρο', en: 'Η Αυλή στο Φάληρο', fr: 'Η Αυλή στο Φάληρο' },
    kind: { el: 'Ψηφιακό μενού καταστήματος', en: 'Digital restaurant menu', fr: 'Menu numérique de restaurant' },
    description: {
      el: 'Ψηφιακό μενού για χώρο εστίασης στη Θεσσαλονίκη, στα ελληνικά και στα αγγλικά. Κατηγορίες, άμεση αναζήτηση και πίνακας διαχείρισης.',
      en: 'Digital menu for a food and drinks venue in Thessaloniki, in Greek and English. Categories, instant search and an admin panel.',
      fr: 'Menu numérique pour un établissement de restauration à Thessalonique, en grec et en anglais. Catégories, recherche instantanée et panneau de gestion.',
    },
    tags: ['React', 'TypeScript', 'Admin'],
    url: 'https://cerulean-swan-4f32ab.netlify.app/',
    image: avliImg,
    imageSmall: avliImgSmall,
  },
  {
    key: 'advancedDerma',
    title: { el: 'Advanced Derma', en: 'Advanced Derma', fr: 'Advanced Derma' },
    kind: { el: 'Ιατρείο', en: 'Clinic', fr: 'Cabinet médical' },
    description: {
      el: 'Ιστοσελίδα δερματολογικού ιατρείου, με αναλυτική παρουσίαση των θεραπειών.',
      en: 'Website for a dermatology clinic, with a detailed presentation of its treatments.',
      fr: "Site d'un cabinet de dermatologie, avec une présentation détaillée des traitements.",
    },
    tags: ['React'],
    url: 'https://meek-gecko-f5e398.netlify.app/',
    image: advancedDermaImg,
    imageSmall: advancedDermaImgSmall,
  },
  {
    key: 'klinariti',
    title: { el: 'KLINARITI', en: 'KLINARITI', fr: 'KLINARITI' },
    kind: { el: 'Προσωπικό brand', en: 'Personal brand', fr: 'Marque personnelle' },
    description: {
      el: 'Ιστοσελίδα για αστρολόγο και κλινική ψυχολόγο. Ζώδια του μήνα, βίντεο και κράτηση συνεδρίας.',
      en: 'Website for an astrologer and clinical psychologist. Monthly signs, videos and session booking.',
      fr: 'Site pour une astrologue et psychologue clinicienne. Signes du mois, vidéos et prise de séance.',
    },
    tags: ['React', 'Motion', '3D'],
    url: 'https://klinariti.com/',
    image: klinaritiImg,
    imageSmall: klinaritiImgSmall,
    isNew: true,
  },
  {
    key: 'tparkingSite',
    title: { el: 'T-Parking', en: 'T-Parking', fr: 'T-Parking' },
    kind: { el: 'Site εφαρμογής', en: 'App website', fr: "Site d'application" },
    description: {
      el: 'Το επίσημο site της εφαρμογής που βρίσκει ελεύθερο parking στον δρόμο.',
      en: 'The official website of the app that finds free street parking.',
      fr: "Le site officiel de l'application qui trouve des places libres dans la rue.",
    },
    tags: ['Landing', 'Maps'],
    url: 'https://t-parking.com/',
    image: tparkingSiteImg,
    imageSmall: tparkingSiteImgSmall,
  },
  {
    key: 'mariaSoni',
    title: { el: 'Μαρία Σώνη, Ψυχολόγος', en: 'Maria Soni, Psychologist', fr: 'Maria Soni, Psychologue' },
    kind: { el: 'Ιστοσελίδα ψυχολόγου', en: 'Psychologist website', fr: 'Site de psychologue' },
    description: {
      el: 'Ψυχολόγος στη Θεσσαλονίκη και online. Θεραπείες, συνεδρίες, ερωτήσεις και κλείσιμο ραντεβού, στα ελληνικά και στα αγγλικά.',
      en: 'Psychologist in Thessaloniki and online. Therapies, sessions, FAQ and appointment booking, in Greek and English.',
      fr: 'Psychologue à Thessalonique et en ligne. Thérapies, séances, FAQ et prise de rendez-vous, en grec et en anglais.',
    },
    tags: ['React', 'Tailwind', 'SEO'],
    url: 'https://mariasoni.com/',
    image: mariaSoniImg,
    imageSmall: mariaSoniImgSmall,
    isNew: true,
  },
  {
    key: 'betweenMinds',
    title: { el: 'BETWEENMINDS, Πάολα Ισμαΐλι', en: 'BETWEENMINDS, Paola Ismaili', fr: 'BETWEENMINDS, Paola Ismaili' },
    kind: { el: 'Ιστοσελίδα ψυχοθεραπεύτριας', en: 'Psychotherapist website', fr: 'Site de psychothérapeute' },
    description: {
      el: 'Ψυχολόγος και ψυχοθεραπεύτρια με συστημική προσέγγιση στη Θεσσαλονίκη. Υπηρεσίες, ομάδες, podcast, βιβλίο και ραντεβού, σε δύο γλώσσες.',
      en: 'Psychologist and systemic psychotherapist in Thessaloniki. Services, groups, podcast, book and booking, in two languages.',
      fr: 'Psychologue et psychothérapeute systémique à Thessalonique. Services, groupes, podcast, livre et rendez-vous, en deux langues.',
    },
    tags: ['React', 'i18n', 'SEO'],
    url: 'https://ismailipaola.com/',
    image: betweenMindsImg,
    imageSmall: betweenMindsImgSmall,
    isNew: true,
  },
  {
    key: 'elata',
    title: { el: 'Έλατα Γλυφάδας', en: 'Glyfada Christmas Trees', fr: 'Sapins de Glyfada' },
    kind: { el: 'Τοπική επιχείρηση', en: 'Local business', fr: 'Commerce local' },
    description: {
      el: 'Φυσικά χριστουγεννιάτικα έλατα στη Γλυφάδα, με παράδοση σε όλη την Αθήνα. Στημένη για τοπική αναζήτηση, σε ελληνικά και αγγλικά.',
      en: 'Natural Christmas trees in Glyfada, with delivery across Athens. Built for local search, in Greek and English.',
      fr: 'Sapins de Noël naturels à Glyfada, livrés dans tout Athènes. Conçu pour la recherche locale, en grec et en anglais.',
    },
    tags: ['Local SEO', 'i18n', 'Landing'],
    url: 'https://fysikoelatoglyfadas.com/',
    image: elataImg,
    imageSmall: elataImgSmall,
    isNew: true,
  },
  {
    key: 'wellness',
    title: { el: 'HydrogenLife', en: 'HydrogenLife', fr: 'HydrogenLife' },
    kind: { el: 'Εταιρική ιστοσελίδα', en: 'Company website', fr: "Site d'entreprise" },
    description: {
      el: 'Ενημερωτική ιστοσελίδα για το μοριακό υδρογόνο και το υδρογονωμένο νερό.',
      en: 'Informational website about molecular hydrogen and hydrogen water.',
      fr: "Site d'information sur l'hydrogène moléculaire et l'eau hydrogénée.",
    },
    tags: ['Content'],
    url: 'https://hydrogenlife.eu/',
    image: hydrogenImg,
    imageSmall: hydrogenImgSmall,
  },
  {
    key: 'hotel',
    title: { el: 'Serenity Hotel', en: 'Serenity Hotel', fr: 'Serenity Hotel' },
    kind: { el: 'Ξενοδοχείο', en: 'Hotel', fr: 'Hôtel' },
    description: {
      el: 'Ιστοσελίδα ξενοδοχείου με gallery δωματίων και φόρμα κράτησης.',
      en: 'Hotel website with a room gallery and a booking form.',
      fr: "Site d'hôtel avec galerie de chambres et formulaire de réservation.",
    },
    tags: ['React', 'Booking'],
    url: 'https://serenity-hotel-lux.netlify.app/',
    image: hotelImg,
    imageSmall: hotelImgSmall,
    commerce: true,
  },
  {
    key: 'jewelry',
    title: { el: 'Κοσμηματοπωλείο Πολυτελείας', en: 'Luxury Jewelry Store', fr: 'Joaillerie de luxe' },
    kind: { el: 'Κατάλογος προϊόντων', en: 'Product catalogue', fr: 'Catalogue de produits' },
    description: {
      el: 'Online κατάλογος για κοσμήματα και ρολόγια, με φίλτρα ανά κατηγορία.',
      en: 'Online catalogue for jewelry and watches, with category filters.',
      fr: 'Catalogue en ligne de bijoux et de montres, avec filtres par catégorie.',
    },
    tags: ['Catalogue', 'Luxury'],
    url: 'https://stsrr.netlify.app/',
    image: jewelsImg,
    imageSmall: jewelsImgSmall,
    commerce: true,
  },
  {
    key: 'handmadeBags',
    title: { el: 'HANDSTUFF', en: 'HANDSTUFF', fr: 'HANDSTUFF' },
    kind: { el: 'Κατάλογος προϊόντων', en: 'Product catalogue', fr: 'Catalogue de produits' },
    description: {
      el: 'Online κατάλογος για χειροποίητες δερμάτινες τσάντες, με αίτημα εξατομικευμένης παραγγελίας.',
      en: 'Online catalogue for handmade leather bags, with custom order requests.',
      fr: 'Catalogue en ligne de sacs en cuir faits main, avec demande de commande personnalisée.',
    },
    tags: ['Catalogue', 'Branding'],
    url: 'https://idyllic-mermaid-415d9f.netlify.app/',
    image: bagImg,
    imageSmall: bagImgSmall,
    commerce: true,
  },
  {
    key: 'crypto',
    title: { el: 'Panitos CryptoCoin', en: 'Panitos CryptoCoin', fr: 'Panitos CryptoCoin' },
    kind: { el: 'Landing page', en: 'Landing page', fr: 'Landing page' },
    description: {
      el: 'Landing page με animations για custom κρυπτονόμισμα.',
      en: 'Animated landing page for a custom cryptocurrency.',
      fr: 'Landing page animée pour une cryptomonnaie sur mesure.',
    },
    tags: ['Landing', 'Animation'],
    url: 'https://perentteenonlineclinic.com/',
    image: cryptoImg,
    imageSmall: cryptoImgSmall,
  },
  {
    key: 'blog',
    title: { el: 'Blog Ευ Ζην', en: 'Wellbeing Blog', fr: 'Blog Bien-être' },
    kind: { el: 'Blog', en: 'Blog', fr: 'Blog' },
    description: {
      el: 'Blog με άρθρα για υγιεινή ζωή και προσωπική ανάπτυξη.',
      en: 'Blog with articles on healthy living and personal growth.',
      fr: 'Blog sur la vie saine et le développement personnel.',
    },
    tags: ['Blog', 'Content'],
    url: 'https://clever-peony-930036.netlify.app/',
    image: wellbeingImg,
    imageSmall: wellbeingImgSmall,
  },
];

export interface AppProject {
  key: string;
  name: string;
  logo: string;
  tagline: L;
  description: L;
  features: Record<Lang, string[]>;
  badges?: Record<Lang, string[]>;
  ios?: string;
  android?: string;
  web?: string;
  screens: { src: string; alt: string }[];
  /** tailwind class for the feature bullet colour */
  dot: string;
}

export const appProjects: AppProject[] = [
  {
    key: 'lifemuseum',
    name: 'LifeMuseum',
    logo: lmIcon,
    tagline: {
      el: 'Η ζωή σας, σαν μουσείο.',
      en: 'Your life, like a museum.',
      fr: 'Votre vie, comme un musée.',
    },
    description: {
      el: 'Κάθε στιγμή που μέτρησε γίνεται έκθεμα. Τη βρίσκετε σε δευτερόλεπτα και βλέπετε τη χρονιά σας σαν ταινία.',
      en: 'Every moment that mattered becomes an exhibit. Find it in seconds and watch your year as a film.',
      fr: 'Chaque moment qui a compté devient une pièce de musée. Retrouvez-le en quelques secondes et regardez votre année comme un film.',
    },
    features: {
      el: ['Εκθέματα και γκαλερί', 'Χρονολόγιο ζωής', 'Ταινίες αναμνήσεων', 'Λειτουργεί και offline'],
      en: ['Exhibits and galleries', 'Life timeline', 'Memory films', 'Works offline too'],
      fr: ['Pièces et galeries', 'Chronologie de vie', 'Films de souvenirs', 'Fonctionne aussi hors ligne'],
    },
    ios: 'https://apps.apple.com/us/app/lifemuseum/id6799032000',
    android: 'https://play.google.com/store/apps/details?id=com.lifemuseum.app',
    web: 'https://lifemuseumapp.com/',
    screens: [
      { src: lmHome, alt: 'LifeMuseum: home' },
      { src: lmWings, alt: 'LifeMuseum: galleries' },
      { src: lmExhibit, alt: 'LifeMuseum: exhibit' },
      { src: lmJourney, alt: 'LifeMuseum: journey' },
      { src: lmStats, alt: 'LifeMuseum: stats' },
    ],
    dot: 'bg-amber-soft',
  },
  {
    key: 'tparking',
    name: 'T-Parking',
    logo: tparkingLogo,
    tagline: {
      el: 'Βρείτε parking στον δρόμο, σε πραγματικό χρόνο.',
      en: 'Find street parking, in real time.',
      fr: 'Trouvez une place dans la rue, en temps réel.',
    },
    description: {
      el: 'Δείχνει ελεύθερες θέσεις στάθμευσης στον δρόμο, από την κοινότητα των οδηγών. Δωρεάν, με πόντους και κουπόνια.',
      en: 'Shows free street parking spots, shared by the driver community. Free to use, with points and coupons.',
      fr: 'Montre les places libres dans la rue, partagées par la communauté des conducteurs. Gratuite, avec points et coupons.',
    },
    features: {
      el: ['Χάρτης θέσεων real-time', 'Πλοήγηση με ένα tap', 'Πόντοι και κουπόνια', 'Ειδοποιήσεις για κοντινές θέσεις'],
      en: ['Real-time spot map', 'One-tap navigation', 'Points and coupons', 'Alerts for nearby spots'],
      fr: ['Carte des places en temps réel', 'Navigation en un geste', 'Points et coupons', 'Alertes pour les places proches'],
    },
    badges: {
      el: ['Real-time', '100% δωρεάν'],
      en: ['Real-time', '100% free'],
      fr: ['Temps réel', '100 % gratuite'],
    },
    ios: 'https://apps.apple.com/gr/app/t-parking/id6756634872',
    android: 'https://play.google.com/store/apps/details?id=com.tparking.app',
    web: 'https://t-parking.com/',
    screens: [
      { src: tparkingMap, alt: 'T-Parking: map' },
      { src: tparkingNavigation, alt: 'T-Parking: navigation' },
      { src: tparkingAwards, alt: 'T-Parking: rewards' },
      { src: tparkingHistory, alt: 'T-Parking: history' },
    ],
    dot: 'bg-signal',
  },
  {
    key: 'getfit',
    name: 'GetFit',
    logo: logoGymImg,
    tagline: {
      el: 'Το γυμναστήριο στο κινητό.',
      en: 'The gym in your pocket.',
      fr: 'La salle de sport dans la poche.',
    },
    description: {
      el: 'Εφαρμογή γυμναστηρίου: μέλη, προγράμματα, ραντεβού και πληρωμές σε ένα σημείο.',
      en: 'Gym app: members, programs, bookings and payments in one place.',
      fr: 'Application de salle de sport : membres, programmes, réservations et paiements au même endroit.',
    },
    features: {
      el: ['Διαχείριση μελών', 'Προγράμματα προπόνησης', 'Σύστημα ραντεβού', 'Αναφορές και στατιστικά'],
      en: ['Member management', 'Training programs', 'Booking system', 'Reports and stats'],
      fr: ['Gestion des membres', "Programmes d'entraînement", 'Système de réservation', 'Rapports et statistiques'],
    },
    ios: 'https://apps.apple.com/us/app/getfit-skg/id6753928093',
    web: 'https://storied-sunshine-4d46b3.netlify.app/',
    screens: [v1, v2, v3, v4, v5, v6, v7, v8, v9, v10, v11, v12].map((src, i) => ({
      src,
      alt: `GetFit: screen ${i + 1}`,
    })),
    dot: 'bg-iris',
  },
];

export const newSiteProjects = siteProjects.filter((p) => p.isNew);
