// What the site chat says about each service, and the questions it asks to understand a project.
// Facts come from the site itself (src/data/pages, i18n). No prices, and no promise the site does not make.
// `{tel}`, `{mail}` and `{form}` are filled in by utils/chatEngine.ts.

export type ChatLang = 'el' | 'en';

export interface TopicText {
  /** as it appears in the summary of the project */
  name: string;
  /** half a sentence, for lists of several services */
  one: string;
  intro: string;
  /** second answer about the same service */
  more: string;
  price: string;
  time: string;
}

export type AskId =
  | 'business' | 'existing' | 'products' | 'feature' | 'platforms' | 'materials' | 'deadline' | 'languages'
  | 'bookingway' | 'channel' | 'task' | 'site' | 'networks' | 'videofor' | 'screens' | 'gamekind' | 'menulang' | 'users';

export interface Topic {
  /** concept in lexicon.ts */
  id: string;
  asks: AskId[];
  el: TopicText;
  en: TopicText;
}

export const asks: Record<AskId, { label: Record<ChatLang, string>; el: string; en: string }> = {
  business: {
    label: { el: 'Επιχείρηση', en: 'Business' },
    el: 'Για τι είδους επιχείρηση ή project είναι;',
    en: 'What kind of business or project is it for?',
  },
  existing: {
    label: { el: 'Σημερινή κατάσταση', en: 'Current situation' },
    el: 'Έχεις ήδη ιστοσελίδα ή ξεκινάμε από το μηδέν;',
    en: 'Do you already have a website or are we starting from scratch?',
  },
  products: {
    label: { el: 'Προϊόντα', en: 'Products' },
    el: 'Πόσα προϊόντα περίπου θέλεις να ανεβάσεις;',
    en: 'Roughly how many products do you want to sell?',
  },
  feature: {
    label: { el: 'Βασική λειτουργία', en: 'Main feature' },
    el: 'Ποιο είναι το βασικό που πρέπει να μπορεί να κάνει ο χρήστης;',
    en: 'What is the main thing the user should be able to do?',
  },
  platforms: {
    label: { el: 'Πλατφόρμες', en: 'Platforms' },
    el: 'Τη θέλεις για iPhone, για Android ή και για τα δύο;',
    en: 'Do you want it for iPhone, Android or both?',
  },
  materials: {
    label: { el: 'Υλικό', en: 'Material' },
    el: 'Έχεις έτοιμα λογότυπο, κείμενα και φωτογραφίες;',
    en: 'Do you have your logo, texts and photos ready?',
  },
  deadline: {
    label: { el: 'Πότε', en: 'When' },
    el: 'Υπάρχει κάποια ημερομηνία που θέλεις να είναι έτοιμο;',
    en: 'Is there a date you would like it ready by?',
  },
  languages: {
    label: { el: 'Γλώσσες', en: 'Languages' },
    el: 'Σε ποιες γλώσσες το θέλεις;',
    en: 'Which languages do you want it in?',
  },
  bookingway: {
    label: { el: 'Τρόπος κράτησης', en: 'Booking flow' },
    el: 'Θέλεις το ραντεβού να κλείνει αυτόματα ή να στέλνει ο πελάτης αίτημα και να το επιβεβαιώνεις εσύ;',
    en: 'Should the booking be confirmed automatically, or should the customer send a request that you confirm?',
  },
  channel: {
    label: { el: 'Πού θα μπει', en: 'Where it goes' },
    el: 'Πού θα ήθελες να απαντά; Στην ιστοσελίδα σου ή κάπου αλλού;',
    en: 'Where should it answer? On your website or somewhere else?',
  },
  task: {
    label: { el: 'Εργασία', en: 'Task' },
    el: 'Ποια δουλειά σου τρώει σήμερα τον περισσότερο χρόνο;',
    en: 'Which task takes up most of your time today?',
  },
  site: {
    label: { el: 'Ιστοσελίδα', en: 'Website' },
    el: 'Ποια είναι η διεύθυνση της ιστοσελίδας σου σήμερα;',
    en: 'What is the address of your current website?',
  },
  networks: {
    label: { el: 'Δίκτυα', en: 'Networks' },
    el: 'Σε ποια δίκτυα είσαι ήδη ή θέλεις να μπεις;',
    en: 'Which networks are you on already, or would like to join?',
  },
  videofor: {
    label: { el: 'Χρήση βίντεο', en: 'Use of the video' },
    el: 'Τι θέλεις να δείχνει το βίντεο και πού θα παιχτεί;',
    en: 'What should the video show and where will it be used?',
  },
  screens: {
    label: { el: 'Τι σχεδιάζουμε', en: 'What we design' },
    el: 'Είναι για κάτι καινούριο ή για κάτι που υπάρχει ήδη;',
    en: 'Is it for something new or for something that already exists?',
  },
  gamekind: {
    label: { el: 'Παιχνίδι', en: 'Game' },
    el: 'Πώς φαντάζεσαι το παιχνίδι; Θα παίζεται στον browser ή στο κινητό;',
    en: 'How do you picture the game? Will it be played in the browser or on the phone?',
  },
  menulang: {
    label: { el: 'Γλώσσες', en: 'Languages' },
    el: 'Θέλεις το μενού μόνο στα ελληνικά ή και σε άλλες γλώσσες;',
    en: 'Do you want the menu in one language or more?',
  },
  users: {
    label: { el: 'Χρήστες', en: 'Users' },
    el: 'Ποιοι θα το χρησιμοποιούν; Πελάτες, προσωπικό ή και οι δύο;',
    en: 'Who will use it? Customers, staff or both?',
  },
};

// Order matters: when a message mentions several services, the first one here leads the answer.
export const topics: Topic[] = [
  {
    id: 't_menu',
    asks: ['menulang', 'business', 'deadline'],
    el: {
      name: 'Ψηφιακό μενού',
      one: 'μενού που ανοίγει στο κινητό, με πίνακα για να αλλάζεις προϊόντα και τιμές',
      intro: 'Ναι, φτιάχνουμε ψηφιακά μενού για καφέ, εστιατόρια και μπαρ. 🍽️ Ανοίγει στο κινητό του πελάτη, έχει κατηγορίες, αναζήτηση και δεύτερη γλώσσα, και εσύ αλλάζεις μόνος σου προϊόντα και τιμές από έναν πίνακα διαχείρισης.',
      more: 'Ένα δείγμα που μπορείς να ανοίξεις τώρα είναι [Η Αυλή στο Φάληρο](https://cerulean-swan-4f32ab.netlify.app/), στη Θεσσαλονίκη. Έχει ελληνικά και αγγλικά, άμεση αναζήτηση και πίνακα διαχείρισης, ώστε μια αλλαγή τιμής να φαίνεται αμέσως στον πελάτη.',
      price: 'Για ένα ψηφιακό μενού το κόστος εξαρτάται από τις γλώσσες, το πόσα προϊόντα και φωτογραφίες έχει και το αν θέλεις κάτι παραπάνω, όπως παραγγελία ή κράτηση τραπεζιού.',
      time: 'Ο χρόνος για ένα ψηφιακό μενού εξαρτάται κυρίως από το πόσο γρήγορα θα έχουμε τον κατάλογο και τις φωτογραφίες. Το ακριβές χρονοδιάγραμμα το παίρνεις γραπτώς μαζί με την προσφορά.',
    },
    en: {
      name: 'Digital menu',
      one: 'a menu that opens on the phone, with a panel where you change items and prices',
      intro: 'Yes, we build digital menus for cafés, restaurants and bars. 🍽️ It opens on the customer’s phone, has categories, search and a second language, and you change items and prices yourself from an admin panel.',
      more: 'You can open a live example right now: [Η Αυλή στο Φάληρο](https://cerulean-swan-4f32ab.netlify.app/) in Thessaloniki. It is in Greek and English, with instant search and an admin panel, so a price change shows up for customers straight away.',
      price: 'For a digital menu the cost depends on the languages, the number of items and photos, and any extras such as ordering or table booking.',
      time: 'For a digital menu the timing mostly depends on how soon we have your list and photos. You get the exact timeline in writing with the quote.',
    },
  },
  {
    id: 't_game',
    asks: ['gamekind', 'feature', 'deadline'],
    el: {
      name: 'Παιχνίδι',
      one: 'παιχνίδια για browser και κινητό',
      intro: 'Ναι, αναπτύσσουμε παιχνίδια που παίζονται στον browser ή στο κινητό. 🎮 Casual παιχνίδια, εκπαιδευτικά, αλλά και διαδραστικές εμπειρίες για καμπάνιες ή εκδηλώσεις.',
      more: 'Ξεκινάμε με ένα μικρό πρωτότυπο που παίζεται, για να δούμε αν ο βασικός μηχανισμός είναι διασκεδαστικός. Μετά έρχονται γραφικά, ήχοι και επίπεδα. Μπορεί να έχει πίνακα βαθμολογίας και, αν θέλεις, να πακεταριστεί για App Store και Google Play.',
      price: 'Το κόστος ενός παιχνιδιού εξαρτάται από τον μηχανισμό, τα γραφικά, τα επίπεδα, το αν παίζουν πολλοί μαζί και το πού θα κυκλοφορήσει. Συνήθως ξεκινάμε από ένα μικρό πρωτότυπο, ώστε να φανεί νωρίς τι αξίζει.',
      time: 'Εξαρτάται από το μέγεθος του παιχνιδιού. Πρώτα βγαίνει ένα μικρό πρωτότυπο και μετά συμφωνούμε το πλήρες χρονοδιάγραμμα.',
    },
    en: {
      name: 'Game',
      one: 'games for the browser and the phone',
      intro: 'Yes, we develop games that run in the browser or on the phone. 🎮 Casual and educational games, as well as interactive experiences for campaigns and events.',
      more: 'We start with a small playable prototype to see whether the core mechanic is fun. Graphics, sound and levels come after that. It can have a leaderboard and, if you like, be packaged for the App Store and Google Play.',
      price: 'The cost of a game depends on the mechanic, the graphics, the number of levels, multiplayer and where it will be released. We usually start with a small prototype, so you see early on what is worth building.',
      time: 'It depends on the size of the game. A small prototype comes first and then we agree on the full timeline.',
    },
  },
  {
    id: 't_eshop',
    asks: ['products', 'business', 'existing'],
    el: {
      name: 'E-shop',
      one: 'ηλεκτρονικά καταστήματα με online πληρωμές και διαχείριση παραγγελιών',
      intro: 'Ναι, φτιάχνουμε e-shop στα μέτρα της κάθε επιχείρησης. 🛒 Κατηγορίες, φίλτρα, καλάθι, online πληρωμές με κάρτα, Apple Pay και Google Pay, κόστη αποστολής και ένας πίνακας όπου διαχειρίζεσαι προϊόντα, απόθεμα και παραγγελίες.',
      more: 'Αυτό που κάνει ένα e-shop να πουλάει είναι η γρήγορη φόρτωση στο κινητό, η αγορά σε λίγα βήματα χωρίς υποχρεωτικό λογαριασμό και οι σελίδες προϊόντων που τις βρίσκει η Google. Τα προϊόντα μπορούμε να τα περάσουμε από αρχείο Excel ή να σου δείξουμε πώς τα προσθέτεις μόνος σου.',
      price: 'Το κόστος ενός e-shop εξαρτάται κυρίως από τον αριθμό των προϊόντων, τους τρόπους πληρωμής και αποστολής, τις γλώσσες και τις συνδέσεις με άλλα συστήματα, όπως courier ή πρόγραμμα τιμολόγησης.',
      time: 'Ένα e-shop χρειάζεται συνήθως **4 έως 8 εβδομάδες**, εφόσον προϊόντα, φωτογραφίες και κείμενα είναι έτοιμα εγκαίρως.',
    },
    en: {
      name: 'E-shop',
      one: 'online stores with card payments and order management',
      intro: 'Yes, we build e-shops around the needs of each business. 🛒 Categories, filters, cart, online payments by card, Apple Pay and Google Pay, shipping costs, and a panel where you manage products, stock and orders.',
      more: 'What makes an e-shop sell is fast loading on the phone, checkout in a few steps without a forced account, and product pages Google can find. We can import your products from an Excel file or show you how to add them yourself.',
      price: 'The cost of an e-shop mostly depends on the number of products, the payment and shipping methods, the languages and the connections to other systems, such as couriers or invoicing software.',
      time: 'An e-shop usually takes **4 to 8 weeks**, as long as products, photos and texts are ready in time.',
    },
  },
  {
    id: 't_app',
    asks: ['feature', 'platforms', 'deadline'],
    el: {
      name: 'Εφαρμογή κινητού',
      one: 'εφαρμογές για iPhone και Android, μέχρι τη δημοσίευση στα stores',
      intro: 'Ναι, σχεδιάζουμε, αναπτύσσουμε και δημοσιεύουμε εφαρμογές για iOS και Android. 📱 Δικές μας εφαρμογές που μπορείς να κατεβάσεις σήμερα είναι το LifeMuseum και το T-Parking, ενώ για γυμναστήριο έχουμε φτιάξει το GetFit SKG.',
      more: 'Γράφουμε έναν κοινό κώδικα που δίνει εφαρμογή και για iPhone και για Android. Μπορεί να έχει λογαριασμούς χρηστών, ειδοποιήσεις, χάρτη, κάμερα, πληρωμές και λειτουργία χωρίς σύνδεση. Αναλαμβάνουμε και τη δημοσίευση σε App Store και Google Play, με λογαριασμούς στο δικό σου όνομα.',
      price: 'Το κόστος μιας εφαρμογής το καθορίζουν οι λειτουργίες της και όχι ο αριθμός των οθονών. Μεγαλύτερη διαφορά κάνουν οι λογαριασμοί χρηστών, οι πληρωμές, τα δεδομένα σε πραγματικό χρόνο, ο πίνακας διαχείρισης και η λειτουργία χωρίς σύνδεση. Για iPhone και Android μαζί δεν πληρώνεις διπλά, γιατί ο κώδικας είναι κοινός.',
      time: 'Εξαρτάται από τις οθόνες και τις λειτουργίες. Συνήθως προτείνουμε μια πρώτη έκδοση με τα απαραίτητα, ώστε να βγει νωρίτερα. Υπολόγισε και τον έλεγχο των stores: στο Google Play οι νέοι προσωπικοί λογαριασμοί χρειάζονται κλειστή δοκιμή 14 ημερών.',
    },
    en: {
      name: 'Mobile app',
      one: 'iPhone and Android apps, all the way to the stores',
      intro: 'Yes, we design, develop and publish apps for iOS and Android. 📱 LifeMuseum and T-Parking are our own apps and you can download them today, and we built GetFit SKG for a gym.',
      more: 'We write one shared codebase that gives you both the iPhone and the Android app. It can have user accounts, notifications, maps, camera, payments and offline use. We also handle publishing on the App Store and Google Play, with the accounts in your name.',
      price: 'The cost of an app is set by its features, not by the number of screens. User accounts, payments, real-time data, an admin panel and offline use make the biggest difference. You do not pay twice for iPhone and Android, because the code is shared.',
      time: 'It depends on the screens and features. We usually suggest a first version with the essentials so it launches sooner. Allow time for the store reviews too: on Google Play new personal accounts need a 14-day closed test.',
    },
  },
  {
    id: 't_booking',
    asks: ['business', 'bookingway', 'existing'],
    el: {
      name: 'Σύστημα ραντεβού ή κρατήσεων',
      one: 'online ραντεβού και κρατήσεις με ημερολόγιο διαθεσιμότητας',
      intro: 'Ναι, φτιάχνουμε συστήματα ραντεβού και κρατήσεων μέσα στη δική σου ιστοσελίδα. 📅 Ο πελάτης βλέπει τις ελεύθερες ώρες ή ημερομηνίες και κλείνει μόνος του, όποια ώρα κι αν είναι. Εσύ τα βλέπεις όλα σε ένα ημερολόγιο.',
      more: 'Υπάρχουν τρεις τρόποι: αίτημα που το επιβεβαιώνεις εσύ, αυτόματο κλείσιμο ώρας, ή κλείσιμο με προκαταβολή μέσω Stripe. Στέλνει επιβεβαιώσεις και υπενθυμίσεις με email και δεν εμφανίζει ώρες που έχουν ήδη κλειστεί. Για κάτι έτοιμο υπάρχει και το [Hournook](https://www.hournook.com/), η πλατφόρμα ραντεβού που έχουμε φτιάξει εμείς.',
      price: 'Το κόστος ενός συστήματος κρατήσεων εξαρτάται από τους κανόνες σου (υπηρεσίες, διάρκειες, ακυρώσεις), το αν θέλεις πληρωμή ή προκαταβολή, τις γλώσσες και τις συνδέσεις με άλλα συστήματα.',
      time: 'Εξαρτάται από το πόσο σύνθετοι είναι οι κανόνες των κρατήσεων και το αν μπαίνει σε υπάρχουσα ιστοσελίδα. Το χρονοδιάγραμμα γράφεται στην προσφορά, πριν ξεκινήσει οτιδήποτε.',
    },
    en: {
      name: 'Booking system',
      one: 'online appointments and bookings with an availability calendar',
      intro: 'Yes, we build appointment and booking systems inside your own website. 📅 The customer sees your free hours or dates and books on their own, at any time of day. You see everything in one calendar.',
      more: 'There are three ways to do it: a request that you confirm, automatic booking, or booking with a deposit through Stripe. It sends confirmations and reminders by email and never shows a slot that is already taken. If something ready-made is enough, there is also [Hournook](https://www.hournook.com/), the booking platform we built.',
      price: 'The cost of a booking system depends on your rules (services, durations, cancellations), whether you want payment or a deposit, the languages and the connections to other systems.',
      time: 'It depends on how complex your booking rules are and whether it goes into an existing website. The timeline is written in the quote before anything starts.',
    },
  },
  {
    id: 't_crm',
    asks: ['task', 'users', 'business'],
    el: {
      name: 'Σύστημα διαχείρισης',
      one: 'συστήματα τύπου CRM και ERP, φτιαγμένα στη δουλειά σου',
      intro: 'Ναι, αναπτύσσουμε συστήματα διαχείρισης τύπου CRM ή ERP, στα μέτρα του τρόπου που δουλεύεις. 📊 Πελάτες, παραγγελίες, αποθήκη, ραντεβού, αναφορές, με ρόλους και δικαιώματα για κάθε χρήστη.',
      more: 'Αξίζει όταν η δουλειά τρέχει σε Excel, χαρτιά και μηνύματα και έχει φτάσει στα όριά της. Ξεκινάμε από τη μία διαδικασία που σε καθυστερεί περισσότερο, τη βάζουμε σε σύστημα και μετά προσθέτουμε τα υπόλοιπα. Μπορούμε να μεταφέρουμε και τα δεδομένα που έχεις ήδη.',
      price: 'Το κόστος ενός συστήματος διαχείρισης εξαρτάται από τις διαδικασίες που θα καλύπτει, τους ρόλους των χρηστών, τις αναφορές και τις συνδέσεις με άλλα προγράμματα. Μπορούμε να ξεκινήσουμε από το πιο σημαντικό κομμάτι και να μεγαλώσει σταδιακά.',
      time: 'Εξαρτάται από το πόσες διαδικασίες θα καλύπτει. Συνήθως παραδίδουμε πρώτα το βασικό κομμάτι, ώστε να το χρησιμοποιείς όσο χτίζονται τα υπόλοιπα.',
    },
    en: {
      name: 'Management system',
      one: 'CRM and ERP style systems built around your work',
      intro: 'Yes, we develop CRM and ERP style management systems around the way you work. 📊 Customers, orders, stock, appointments and reports, with roles and permissions for each user.',
      more: 'It is worth it when the work runs on spreadsheets, paper and messages and has reached its limits. We start with the one process that slows you down most, put it into a system and add the rest later. We can also bring over the data you already have.',
      price: 'The cost of a management system depends on the processes it covers, the user roles, the reports and the connections to other software. We can start with the most important part and let it grow step by step.',
      time: 'It depends on how many processes it covers. We usually deliver the core part first, so you can use it while the rest is being built.',
    },
  },
  {
    id: 't_chatbot',
    asks: ['channel', 'business', 'existing'],
    el: {
      name: 'Chatbot ή AI agent',
      one: 'βοηθοί που απαντούν στους πελάτες σου όποια ώρα κι αν ρωτήσουν',
      intro: 'Ναι, στήνουμε chatbots και AI agents για επιχειρήσεις. 🤖 Το chatbot απαντά στις συχνές ερωτήσεις των πελατών σου όποια ώρα κι αν ρωτήσουν. Ένας AI agent κάνει και ενέργειες, για παράδειγμα ελέγχει διαθεσιμότητα ή καταγράφει ένα αίτημα.',
      more: 'Το σημαντικότερο κομμάτι είναι οι πληροφορίες που του δίνουμε: υπηρεσίες, ωράρια, πολιτικές, συχνές ερωτήσεις. Ορίζουμε τι απαντά και πότε παραπέμπει σε άνθρωπο, το δοκιμάζουμε με πραγματικές ερωτήσεις και συνήθως μπαίνει σε υπάρχουσα ιστοσελίδα με μια μικρή προσθήκη κώδικα.',
      price: 'Το κόστος ενός chatbot εξαρτάται από το πόσες πληροφορίες πρέπει να ξέρει, αν μόνο απαντά ή κάνει και ενέργειες, και με ποια συστήματα συνδέεται. Τα περισσότερα μοντέλα AI χρεώνουν και ανά χρήση, κάτι που το υπολογίζουμε πριν ξεκινήσουμε.',
      time: 'Εξαρτάται από το πόσο οργανωμένες είναι οι πληροφορίες σου και από τις ενέργειες που θα κάνει. Το χρονοδιάγραμμα το έχεις γραπτώς από την αρχή.',
    },
    en: {
      name: 'Chatbot or AI agent',
      one: 'assistants that answer your customers at any hour',
      intro: 'Yes, we set up chatbots and AI agents for businesses. 🤖 A chatbot answers your customers’ common questions at any hour. An AI agent also takes actions, such as checking availability or logging a request.',
      more: 'The most important part is the information we give it: services, opening hours, policies, common questions. We define what it answers and when it hands over to a person, test it with real questions, and it usually fits into an existing website with a small piece of code.',
      price: 'The cost of a chatbot depends on how much it needs to know, whether it only answers or also takes actions, and which systems it connects to. Most AI models also charge per use, which we estimate before we start.',
      time: 'It depends on how organised your information is and which actions it takes. You have the timeline in writing from the start.',
    },
  },
  {
    id: 't_auto',
    asks: ['task', 'business', 'users'],
    el: {
      name: 'Αυτοματισμοί',
      one: 'αυτοματισμοί που σε γλιτώνουν από επαναλαμβανόμενη δουλειά',
      intro: 'Ναι, στήνουμε αυτοματισμούς που σε γλιτώνουν από επαναλαμβανόμενη δουλειά. ⚙️ Για παράδειγμα αυτόματα email, μεταφορά στοιχείων ανάμεσα σε προγράμματα, καταχώριση από τιμολόγια και φόρμες, υπενθυμίσεις και αναφορές.',
      more: 'Συνήθως ξεκινάμε από μία εργασία που γίνεται κάθε μέρα με το χέρι, τη μετράμε και την αυτοματοποιούμε. Όπου ένα λάθος έχει σημασία, αφήνουμε πάντα έλεγχο από άνθρωπο.',
      price: 'Το κόστος ενός αυτοματισμού εξαρτάται από τα βήματα που έχει και τα προγράμματα που πρέπει να συνδεθούν μεταξύ τους. Κάθε σύνδεση την ελέγχουμε πριν δώσουμε τιμή.',
      time: 'Εξαρτάται από τα προγράμματα που συνδέονται. Αφού δούμε τη διαδικασία σου, παίρνεις συγκεκριμένο χρονοδιάγραμμα.',
    },
    en: {
      name: 'Automation',
      one: 'automations that take repetitive work off your hands',
      intro: 'Yes, we set up automations that take repetitive work off your hands. ⚙️ For example automatic emails, moving data between programs, reading invoices and forms, reminders and reports.',
      more: 'We usually start with one task that is done by hand every day, measure it and automate it. Wherever a mistake matters, we keep a person in the loop.',
      price: 'The cost of an automation depends on its steps and the programs that need to be connected. We check every connection before we give a price.',
      time: 'It depends on the programs involved. Once we see your process you get a specific timeline.',
    },
  },
  {
    id: 't_redesign',
    asks: ['site', 'feature', 'materials'],
    el: {
      name: 'Ανανέωση ιστοσελίδας',
      one: 'ανανέωση παλιών ιστοσελίδων χωρίς να χαθούν οι θέσεις στη Google',
      intro: 'Ναι, αναλαμβάνουμε και ανανέωση υπάρχουσας ιστοσελίδας. ✨ Κρατάμε ό,τι λειτουργεί, ξαναχτίζουμε τα υπόλοιπα και φροντίζουμε οι παλιές διευθύνσεις να οδηγούν στις νέες, ώστε να μη χαθούν θέσεις στη Google.',
      more: 'Πρώτα κοιτάζουμε τι έχεις σήμερα: ταχύτητα, εμφάνιση στο κινητό, SEO, περιεχόμενο. Μετά βλέπεις το νέο design και το εγκρίνεις πριν γραφτεί κώδικας. Η παλιά ιστοσελίδα μένει στη θέση της μέχρι να είναι έτοιμη η νέα.',
      price: 'Στην ανανέωση το κόστος εξαρτάται από το τι κρατάμε και τι ξαναγίνεται, από τον αριθμό των σελίδων και από τις λειτουργίες που θέλεις να προσθέσεις.',
      time: 'Αν πρόκειται για ιστοσελίδα παρουσίασης, συνήθως χρειάζονται **2 έως 4 εβδομάδες**, ενώ για e-shop **4 έως 8**. Εξαρτάται από το πόσα κρατάμε από την παλιά.',
    },
    en: {
      name: 'Website redesign',
      one: 'redesigns of older websites that keep your Google positions',
      intro: 'Yes, we also take on redesigns of existing websites. ✨ We keep what works, rebuild the rest and make sure the old addresses lead to the new ones, so you do not lose your positions on Google.',
      more: 'First we look at what you have today: speed, how it looks on phones, SEO, content. Then you see the new design and approve it before any code is written. The old website stays up until the new one is ready.',
      price: 'For a redesign the cost depends on what we keep and what is rebuilt, the number of pages and the features you want to add.',
      time: 'A presentation website usually takes **2 to 4 weeks** and an e-shop **4 to 8**. It depends on how much of the old one we keep.',
    },
  },
  {
    id: 't_saas',
    asks: ['feature', 'users', 'deadline'],
    el: {
      name: 'SaaS ή web εφαρμογή',
      one: 'πλατφόρμες με λογαριασμούς χρηστών και συνδρομές',
      intro: 'Ναι, αναπτύσσουμε web εφαρμογές και πλατφόρμες SaaS, από την ιδέα μέχρι την πρώτη πληρωμή. 🚀 Λογαριασμοί χρηστών, συνδρομές με Stripe, πίνακας διαχείρισης, ειδοποιήσεις και πολλές γλώσσες. Δικά μας παραδείγματα είναι το [Hournook](https://www.hournook.com/) και το [Lumora Predictions](https://lumorapredictions.com/).',
      more: 'Συνήθως προτείνουμε μια μικρότερη πρώτη έκδοση (MVP) με τις απαραίτητες λειτουργίες, ώστε να τη δοκιμάσεις με πραγματικούς χρήστες πριν επενδύσεις σε όλα τα υπόλοιπα. Στη διάρκεια βλέπεις δουλεμένες εκδόσεις σε δοκιμαστική διεύθυνση και δίνεις σχόλια.',
      price: 'Το κόστος μιας πλατφόρμας εξαρτάται από τους ρόλους των χρηστών, το πόσο σύνθετη είναι η βασική λειτουργία, τον τρόπο χρέωσης, τις συνδέσεις, τις γλώσσες και το αν χρειάζεται και εφαρμογή κινητού.',
      time: 'Εξαρτάται από τη βασική λειτουργία και τους ρόλους των χρηστών. Με μια πρώτη μικρότερη έκδοση βγαίνεις νωρίτερα στον αέρα και τα υπόλοιπα έρχονται σταδιακά.',
    },
    en: {
      name: 'SaaS or web app',
      one: 'platforms with user accounts and subscriptions',
      intro: 'Yes, we develop web apps and SaaS platforms, from the idea to the first payment. 🚀 User accounts, Stripe subscriptions, an admin panel, notifications and multiple languages. Two of our own are [Hournook](https://www.hournook.com/) and [Lumora Predictions](https://lumorapredictions.com/).',
      more: 'We usually suggest a smaller first version (MVP) with the essential features, so you can test it with real users before investing in everything else. Along the way you see working versions at a test address and give feedback.',
      price: 'The cost of a platform depends on the user roles, how complex the main feature is, the billing model, the connections, the languages and whether it also needs a mobile app.',
      time: 'It depends on the main feature and the user roles. A smaller first version gets you live sooner and the rest follows step by step.',
    },
  },
  {
    id: 't_ai',
    asks: ['task', 'business', 'existing'],
    el: {
      name: 'Λύση τεχνητής νοημοσύνης',
      one: 'λειτουργίες AI μέσα σε ιστοσελίδες και εφαρμογές',
      intro: 'Ναι, ενσωματώνουμε τεχνητή νοημοσύνη σε ιστοσελίδες, εφαρμογές και εσωτερικές διαδικασίες. 🧠 Για παράδειγμα εξαγωγή στοιχείων από τιμολόγια και PDF, έξυπνη αναζήτηση στα προϊόντα σου, πρόχειρα κειμένων, μεταφράσεις και chatbots.',
      more: 'Το AI αξίζει όταν λύνει ένα συγκεκριμένο πρόβλημα. Γι’ αυτό ξεκινάμε με ένα μικρό πρωτότυπο πάνω στα δικά σου δεδομένα, βλέπουμε αν βοηθάει πραγματικά και μετά το βάζουμε στο σύστημά σου, με όρια και έλεγχο από άνθρωπο όπου χρειάζεται.',
      price: 'Εδώ υπάρχουν δύο κομμάτια: η ανάπτυξη, που εξαρτάται από τη λειτουργία και τις συνδέσεις, και το κόστος χρήσης του μοντέλου AI, που συνήθως χρεώνεται ανά χρήση. Το δεύτερο το εκτιμάμε πριν ξεκινήσουμε, για να μην έχεις εκπλήξεις.',
      time: 'Ξεκινάμε με ένα πρωτότυπο πάνω σε πραγματικά δεδομένα και από εκεί βγαίνει ρεαλιστικό χρονοδιάγραμμα για το πλήρες έργο.',
    },
    en: {
      name: 'AI solution',
      one: 'AI features inside websites and apps',
      intro: 'Yes, we bring AI into websites, apps and internal processes. 🧠 For example extracting data from invoices and PDFs, smart search across your products, text drafts, translations and chatbots.',
      more: 'AI is worth it when it solves a specific problem. So we start with a small prototype on your own data, see whether it really helps, and then put it into your system with limits and human review where needed.',
      price: 'There are two parts here: the development, which depends on the feature and the connections, and the running cost of the AI model, which is usually charged per use. We estimate the second one before we start, so there are no surprises.',
      time: 'We start with a prototype on real data, and that gives us a realistic timeline for the full project.',
    },
  },
  {
    id: 't_logo',
    asks: ['business', 'materials', 'deadline'],
    el: {
      name: 'Λογότυπο και οπτική ταυτότητα',
      one: 'σχεδιασμός της εμφάνισης μαζί με την ιστοσελίδα ή την εφαρμογή',
      intro: 'Η βασική μας δουλειά είναι ο σχεδιασμός ιστοσελίδων και εφαρμογών, μαζί με χρώματα, τυπογραφία και εικονίδια. 🎨 Αν δεν έχεις ακόμα λογότυπο, πες μας το στην αρχή του έργου για να δούμε μαζί τι χρειάζεται.',
      more: 'Αν έχεις ήδη λογότυπο ή χρώματα, χτίζουμε το design πάνω σε αυτά ώστε όλα να δένουν μεταξύ τους. Αν δεν έχεις, βοηθάει να μας στείλεις δυο τρία παραδείγματα που σου αρέσουν.',
      price: 'Για λογότυπο και ταυτότητα το κόστος εξαρτάται από το αν είναι μέρος ενός μεγαλύτερου έργου και από το τι ακριβώς χρειάζεσαι. Θα το δεις ξεκάθαρα στη γραπτή προσφορά.',
      time: 'Συνήθως γίνεται στην αρχή, μαζί με το design της ιστοσελίδας ή της εφαρμογής. Ο ακριβής χρόνος γράφεται στην προσφορά.',
    },
    en: {
      name: 'Logo and visual identity',
      one: 'the look and feel, designed together with your website or app',
      intro: 'Our core work is designing websites and apps, including colours, typography and icons. 🎨 If you do not have a logo yet, tell us at the start of the project so we can see together what is needed.',
      more: 'If you already have a logo or brand colours, we build the design on them so everything fits together. If not, it helps to send us two or three examples you like.',
      price: 'For a logo and identity the cost depends on whether it is part of a bigger project and on what exactly you need. You will see it clearly in the written quote.',
      time: 'It usually happens at the start, together with the design of the website or app. The exact timing is written in the quote.',
    },
  },
  {
    id: 't_social',
    asks: ['networks', 'business', 'materials'],
    el: {
      name: 'Διαχείριση social media',
      one: 'πρόγραμμα αναρτήσεων, βίντεο και γραφικά για τα social σου',
      intro: 'Ναι, αναλαμβάνουμε διαχείριση social media. 📣 Οργανώνουμε πρόγραμμα αναρτήσεων, φτιάχνουμε βίντεο και γραφικά στο ύφος σου και τα προγραμματίζουμε σε Instagram, Facebook, TikTok, YouTube και LinkedIn.',
      more: 'Κάθε μήνα περιλαμβάνει θέματα, ημερολόγιο, Reels και σύντομα βίντεο, καρουσέλ, λεζάντες και μέτρηση. Δεν είναι απαραίτητο να εμφανίζεσαι εσύ στα βίντεο, υπάρχουν και μορφές χωρίς πρόσωπο. Προτείνουμε μόνο τα δίκτυα που ταιριάζουν στο κοινό σου.',
      price: 'Στα social το κόστος εξαρτάται από το πόσες αναρτήσεις και βίντεο θέλεις τον μήνα και σε πόσα δίκτυα.',
      time: 'Πρώτα συμφωνούμε το ύφος και το πρώτο ημερολόγιο αναρτήσεων και μετά το πρόγραμμα τρέχει κάθε μήνα. Στα social μετράει περισσότερο η συνέπεια παρά η μία καλή ανάρτηση.',
    },
    en: {
      name: 'Social media management',
      one: 'a posting schedule, videos and graphics for your social media',
      intro: 'Yes, we manage social media. 📣 We plan a posting schedule, create videos and graphics in your style and schedule them on Instagram, Facebook, TikTok, YouTube and LinkedIn.',
      more: 'Each month includes topics, a calendar, Reels and short videos, carousels, captions and measurement. You do not have to appear on camera, there are formats without a face too. We only suggest the networks that suit your audience.',
      price: 'For social media the cost depends on how many posts and videos you want per month and on how many networks.',
      time: 'We first agree on the style and the first posting calendar, and then the schedule runs every month. On social media consistency matters more than one good post.',
    },
  },
  {
    id: 't_video',
    asks: ['videofor', 'business', 'deadline'],
    el: {
      name: 'Βίντεο και animation',
      one: 'βίντεο παρουσίασης, motion graphics και κάθετα βίντεο',
      intro: 'Ναι, φτιάχνουμε βίντεο και animation. 🎬 Βίντεο παρουσίασης εφαρμογών, motion graphics, explainer και κάθετα βίντεο για Reels, TikTok και YouTube Shorts.',
      more: 'Ξεκινάμε από το τι πρέπει να καταλάβει ο θεατής στα πρώτα δευτερόλεπτα, βλέπεις τις βασικές σκηνές για έγκριση και μετά προχωράμε στην παραγωγή, με μουσική που έχει άδεια χρήσης και υπότιτλους. Παραδίδουμε σε 9:16, 1:1, 4:5 και 16:9.',
      price: 'Το κόστος ενός βίντεο εξαρτάται από τη διάρκεια, το είδος του animation, το αν χρειάζεται εκφώνηση και σε πόσες διαστάσεις το θέλεις.',
      time: 'Εξαρτάται από τη διάρκεια και το είδος του βίντεο. Αφού εγκρίνεις τις βασικές σκηνές, η παραγωγή προχωρά γρήγορα.',
    },
    en: {
      name: 'Video and animation',
      one: 'product videos, motion graphics and vertical videos',
      intro: 'Yes, we produce video and animation. 🎬 App presentation videos, motion graphics, explainers and vertical videos for Reels, TikTok and YouTube Shorts.',
      more: 'We start from what the viewer must understand in the first seconds, you approve the key scenes, and then we go into production with licensed music and subtitles. We deliver in 9:16, 1:1, 4:5 and 16:9.',
      price: 'The cost of a video depends on its length, the kind of animation, whether it needs a voice-over and how many formats you want.',
      time: 'It depends on the length and the kind of video. Once you approve the key scenes, production moves quickly.',
    },
  },
  {
    id: 't_design',
    asks: ['screens', 'feature', 'deadline'],
    el: {
      name: 'UX/UI design',
      one: 'σχεδιασμός οθονών που δοκιμάζεις πριν γραφτεί κώδικας',
      intro: 'Ναι, αναλαμβάνουμε και UX/UI design για ιστοσελίδες, web εφαρμογές και εφαρμογές κινητών. 🎨 Σχεδιάζουμε τα βήματα του χρήστη, τις οθόνες και ένα πρωτότυπο που δοκιμάζεις στο κινητό σου σαν να ήταν έτοιμο.',
      more: 'Μπορείς να πάρεις μόνο το design, έτοιμο για οποιονδήποτε developer, ή να αναλάβουμε και την ανάπτυξη. Αν έχεις ήδη εφαρμογή, ξεκινάμε από τα σημεία όπου οι χρήστες κολλάνε και προτείνουμε αλλαγές με προτεραιότητα.',
      price: 'Στο design το κόστος εξαρτάται από τον αριθμό των διαφορετικών οθονών και από το αν θέλεις και δοκιμαστικό πρωτότυπο ή πλήρες σύστημα σχεδιασμού.',
      time: 'Εξαρτάται από τον αριθμό των οθονών και το πόσο γρήγορα έρχονται τα σχόλιά σου. Το πλάνο το συμφωνούμε από την αρχή.',
    },
    en: {
      name: 'UX/UI design',
      one: 'screens you can try before any code is written',
      intro: 'Yes, we also do UX/UI design for websites, web apps and mobile apps. 🎨 We design the user’s steps, the screens and a prototype you can try on your phone as if it were finished.',
      more: 'You can take just the design, ready for any developer, or have us build it too. If you already have an app, we start from the points where users get stuck and suggest changes in order of priority.',
      price: 'For design the cost depends on the number of different screens and on whether you also want a clickable prototype or a full design system.',
      time: 'It depends on the number of screens and how quickly your feedback comes back. We agree on the plan at the start.',
    },
  },
  {
    id: 't_seo',
    asks: ['site', 'business', 'feature'],
    el: {
      name: 'SEO',
      one: 'για να σε βρίσκουν πιο εύκολα στη Google και στα εργαλεία AI',
      intro: 'Ναι, αναλαμβάνουμε SEO, για να σε βρίσκουν πιο εύκολα στη Google αλλά και σε εργαλεία όπως το ChatGPT και το Perplexity. 🔎 Δουλεύουμε την τεχνική βάση, το περιεχόμενο και την παρουσία σου εκτός ιστοσελίδας, όπως το προφίλ στη Google.',
      more: 'Ξεκινάμε με έλεγχο: ταχύτητα, εμφάνιση στο κινητό, σφάλματα, τίτλοι, δομημένα δεδομένα. Σου λέμε τι αξίζει να διορθωθεί και με ποια σειρά. Μπορούμε να δουλέψουμε και σε ιστοσελίδα που δεν φτιάξαμε εμείς.',
      price: 'Στο SEO το κόστος εξαρτάται από την κατάσταση της ιστοσελίδας σήμερα, το πόσο ανταγωνιστικός είναι ο κλάδος και το αν θέλεις έναν έλεγχο με διορθώσεις ή συνεχή δουλειά. Τα βασικά του SEO μπαίνουν σε κάθε ιστοσελίδα που φτιάχνουμε.',
      time: 'Οι τεχνικές διορθώσεις φαίνονται συνήθως σε λίγες εβδομάδες. Οι θέσεις σε ανταγωνιστικές αναζητήσεις χτίζονται σε μήνες, με συνεχή δουλειά.',
    },
    en: {
      name: 'SEO',
      one: 'so people find you more easily on Google and in AI tools',
      intro: 'Yes, we do SEO, so people find you more easily on Google and in tools such as ChatGPT and Perplexity. 🔎 We work on the technical base, the content and your presence outside the website, such as your Google profile.',
      more: 'We start with an audit: speed, mobile view, errors, titles, structured data. We tell you what is worth fixing and in which order. We can also work on a website we did not build.',
      price: 'For SEO the cost depends on the state of the website today, how competitive your field is and whether you want an audit with fixes or ongoing work. The SEO basics are part of every website we build.',
      time: 'Technical fixes usually show within a few weeks. Positions for competitive searches are built over months of steady work.',
    },
  },
  {
    id: 't_data',
    asks: ['feature', 'users', 'existing'],
    el: {
      name: 'Βάση δεδομένων και cloud',
      one: 'βάσεις δεδομένων, APIs και υποδομή στο cloud',
      intro: 'Ναι, σχεδιάζουμε βάσεις δεδομένων και υποδομή στο cloud. ☁️ PostgreSQL, APIs, λογαριασμοί και δικαιώματα χρηστών, αντίγραφα ασφαλείας και ενημερώσεις σε πραγματικό χρόνο.',
      more: 'Μπορούμε να μεταφέρουμε δεδομένα από Excel ή παλιό σύστημα σε νέα βάση. Σχεδιάζουμε την εφαρμογή ώστε να μη χρησιμοποιεί πόρους χωρίς λόγο και σου λέμε από πριν πότε θα χρειαστεί μεγαλύτερο πλάνο.',
      price: 'Εδώ το κόστος έχει δύο μέρη: την ανάπτυξη και το πλάνο του παρόχου cloud, που εξαρτάται από τη χρήση. Πολλές εφαρμογές ξεκινούν με δωρεάν ή φθηνά πλάνα.',
      time: 'Εξαρτάται από τον όγκο των δεδομένων και το αν μεταφέρουμε κάτι υπάρχον. Αφού δούμε τη δομή, παίρνεις συγκεκριμένο πλάνο.',
    },
    en: {
      name: 'Database and cloud',
      one: 'databases, APIs and cloud infrastructure',
      intro: 'Yes, we design databases and cloud infrastructure. ☁️ PostgreSQL, APIs, user accounts and permissions, backups and real-time updates.',
      more: 'We can move data from Excel or an old system into a new database. We design the app so it does not use resources for no reason, and we tell you in advance when a bigger plan will be needed.',
      price: 'The cost here has two parts: the development and the cloud provider’s plan, which depends on usage. Many apps start on free or low-cost plans.',
      time: 'It depends on the amount of data and whether we are moving something existing. Once we see the structure you get a specific plan.',
    },
  },
  {
    id: 't_web',
    asks: ['business', 'existing', 'materials'],
    el: {
      name: 'Ιστοσελίδα',
      one: 'custom ιστοσελίδες, γρήγορες και σωστά στημένες για τη Google',
      intro: 'Ναι, κατασκευάζουμε custom ιστοσελίδες, σχεδιασμένες για εσένα και όχι πάνω σε έτοιμο θέμα. 💻 Φορτώνουν γρήγορα, δείχνουν σωστά στο κινητό και είναι στημένες για τη Google από την πρώτη μέρα.',
      more: 'Κάθε ιστοσελίδα περιλαμβάνει design που εγκρίνεις πριν γραφτεί κώδικας, βασικό SEO, φόρμα που φτάνει στο email σου, HTTPS και πολιτική απορρήτου. Το domain και η φιλοξενία ανοίγουν στο δικό σου όνομα. Μπορεί να μεγαλώσει αργότερα με κρατήσεις, e-shop ή νέες σελίδες.',
      price: 'Το κόστος μιας ιστοσελίδας εξαρτάται από τις σελίδες, το design, τις γλώσσες και τις λειτουργίες, όπως πληρωμές ή κρατήσεις.',
      time: 'Μια ιστοσελίδα παρουσίασης χρειάζεται συνήθως **2 έως 4 εβδομάδες**, εφόσον κείμενα και φωτογραφίες είναι έτοιμα εγκαίρως.',
    },
    en: {
      name: 'Website',
      one: 'custom websites that are fast and set up properly for Google',
      intro: 'Yes, we build custom websites, designed for you and not on top of a ready-made theme. 💻 They load fast, look right on phones and are set up for Google from day one.',
      more: 'Every website includes a design you approve before any code is written, the SEO basics, a form that reaches your inbox, HTTPS and a privacy policy. The domain and hosting are opened in your name. It can grow later with bookings, an e-shop or new pages.',
      price: 'The cost of a website depends on the pages, the design, the languages and the features, such as payments or bookings.',
      time: 'A presentation website usually takes **2 to 4 weeks**, as long as texts and photos are ready in time.',
    },
  },
];
