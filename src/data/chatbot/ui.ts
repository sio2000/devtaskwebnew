// Everything the site chat says that is not an answer about a service or the company:
// the welcome, openings, follow-ups, project summary and what it says when it did not understand.
import type { AskId, ChatLang } from './topics.ts';

/** a bare yes or no, written out for the summary of the project */
export const yesNo: Partial<Record<AskId, Record<ChatLang, { yes: string; no: string }>>> = {
  existing: {
    el: { yes: 'υπάρχει ήδη ιστοσελίδα', no: 'ξεκινάμε από το μηδέν' },
    en: { yes: 'there is already a website', no: 'starting from scratch' },
  },
  materials: {
    el: { yes: 'υπάρχει έτοιμο υλικό', no: 'δεν υπάρχει ακόμα έτοιμο υλικό' },
    en: { yes: 'material is ready', no: 'no material ready yet' },
  },
  deadline: {
    el: { yes: 'υπάρχει συγκεκριμένη ημερομηνία', no: 'χωρίς συγκεκριμένη ημερομηνία' },
    en: { yes: 'there is a specific date', no: 'no specific date' },
  },
};

// The Greek welcome and placeholder are the ones visitors already know from the previous chat.
export const welcome: Record<ChatLang, string> = {
  el: 'Καλώς ήρθες στη DevTaskHub! 👋 Είμαι εδώ για να σε βοηθήσω με ό,τι χρειάζεσαι σχετικά με ιστοσελίδες, e-shop, mobile εφαρμογές, τεχνητή νοημοσύνη, αυτοματισμούς και κάθε είδους ψηφιακή λύση για την επιχείρησή σου.  Αν θέλεις πληροφορίες, κοστολόγηση ή καθοδήγηση για το project σου, απλώς πες μου τι χρειάζεσαι και θα σε βοηθήσω άμεσα! 🚀',
  en: 'Welcome to DevTaskHub! 👋 I am here to help with anything you need around websites, e-shops, mobile apps, artificial intelligence, automation and any kind of digital solution for your business. If you want information, a quote or guidance for your project, just tell me what you need and I will help you right away! 🚀',
};

export const labels = {
  el: {
    title: 'DevTaskHub AI bot', placeholder: 'Πληκτρολόγησε εδώ την ερώτησή σου…', send: 'Αποστολή',
    menu: 'Επιλογές', restart: 'Νέα συνομιλία', copy: 'Αντιγραφή απάντησης', copied: 'Αντιγράφηκε',
    typing: 'Γράφει απάντηση', you: 'Εσύ', privacy: 'Πολιτική απορρήτου', log: 'Συνομιλία', read: 'Διάβασε την',
  },
  en: {
    title: 'DevTaskHub AI bot', placeholder: 'Type your question here…', send: 'Send',
    menu: 'Options', restart: 'New conversation', copy: 'Copy answer', copied: 'Copied',
    typing: 'Writing an answer', you: 'You', privacy: 'Privacy Policy', log: 'Conversation', read: 'Read our',
  },
} satisfies Record<ChatLang, Record<string, string>>;

export const filler: Record<ChatLang, Record<string, string>> = {
  el: {
    tel: '[+30 697 198 2563](tel:+306971982563)',
    mail: '[info@devtaskhub.com](mailto:info@devtaskhub.com)',
    form: '[φόρμα επικοινωνίας](/contact)',
  },
  en: {
    tel: '[+30 697 198 2563](tel:+306971982563)',
    mail: '[info@devtaskhub.com](mailto:info@devtaskhub.com)',
    form: '[contact form](/contact)',
  },
};

export const lines = {
  /** before the presentation of a service somebody asked for */
  want: { el: ['Πολύ ωραία!', 'Ωραία ιδέα!', 'Τέλεια!'], en: ['Great!', 'Nice idea!', 'Sounds good!'] },
  /** after an answer to one of our questions */
  ack: {
    el: ['Ωραία, το σημείωσα.', 'Τέλεια, αυτό βοηθάει.', 'Κατάλαβα, ευχαριστώ.', 'Μάλιστα.'],
    en: ['Good, noted.', 'Great, that helps.', 'Got it, thank you.', 'I see.'],
  },
  ackDunno: {
    el: ['Κανένα πρόβλημα, αυτό το βρίσκουμε μαζί.', 'Δεν πειράζει, δεν χρειάζεται να το ξέρεις από τώρα.'],
    en: ['No problem, we can work that out together.', 'That is fine, you do not need to know yet.'],
  },
  both: {
    el: ['Αναλαμβάνουμε και τα δύο, και μπορούν να γίνουν ως ένα έργο:', 'Γίνονται και τα δύο, και μάλιστα δένουν ωραία μεταξύ τους:'],
    en: ['We do both, and they can be handled as one project:', 'Both can be done, and they fit together nicely:'],
  },
  several: {
    el: ['Αναλαμβάνουμε όλα αυτά και μπορούν να γίνουν ως ένα έργο:', 'Γίνονται όλα, και μάλιστα δένουν ωραία μεταξύ τους:'],
    en: ['We do all of these, and they can be handled as one project:', 'All of that can be done, and it fits together nicely:'],
  },
  price: {
    el: [
      'Εξαρτάται από το τι θέλεις να φτιάξεις. Το κόστος το καθορίζουν το είδος του έργου, το design, οι λειτουργίες, οι γλώσσες και οι συνδέσεις με άλλα συστήματα.',
      'Κάθε έργο κοστολογείται ξεχωριστά, ανάλογα με το μέγεθος και τις λειτουργίες του, ώστε να πληρώνεις μόνο ό,τι χρειάζεσαι.',
    ],
    en: [
      'It depends on what you want to build. The cost is set by the type of project, the design, the features, the languages and the connections to other systems.',
      'Every project is priced on its own, depending on its size and features, so you only pay for what you need.',
    ],
  },
  /** ends every answer about cost */
  quote: {
    el: [
      'Παίρνεις δωρεάν γραπτή προσφορά, χωρίς δέσμευση, με όλα όσα περιλαμβάνει.',
      'Με μια σύντομη περιγραφή σου δίνουμε δωρεάν, γραπτή προσφορά.',
      'Η τελική τιμή γράφεται στην προσφορά, που είναι δωρεάν και χωρίς κρυφές χρεώσεις.',
    ],
    en: [
      'You get a free written quote, with no commitment, showing everything it includes.',
      'With a short description we give you a free written quote.',
      'The final price is written in the quote, which is free and has no hidden charges.',
    ],
  },
  time: {
    el: ['Μια ιστοσελίδα παρουσίασης χρειάζεται συνήθως **2 έως 4 εβδομάδες** και ένα e-shop **4 έως 8**. Εφαρμογές και πιο σύνθετα συστήματα εξαρτώνται από τις λειτουργίες τους. Το χρονοδιάγραμμα το έχεις γραπτώς πριν ξεκινήσουμε.'],
    en: ['A presentation website usually takes **2 to 4 weeks** and an e-shop **4 to 8**. Apps and more complex systems depend on their features. You have the timeline in writing before we start.'],
  },
  /** after a line about the visitor's own field, when they asked for examples */
  portfolio: {
    el: ['Όλα μας τα έργα είναι στο [portfolio](/portfolio), με συνδέσμους για να τα ανοίξεις.'],
    en: ['All our projects are in the [portfolio](/portfolio), with links to open them.'],
  },
  noSample: {
    el: ['Από αυτόν ακριβώς τον κλάδο δεν έχω δείγμα να σου δείξω από εδώ. Δες όμως τα έργα μας στο [portfolio](/portfolio), για να κρίνεις τη δουλειά.'],
    en: ['I do not have a sample from exactly this field to show you here. Have a look at our projects in the [portfolio](/portfolio) though, to judge the work.'],
  },
  /** open question when we do not know yet what the visitor wants */
  open: {
    el: ['Τι έχεις στο μυαλό σου;', 'Για τι έργο ρωτάς;', 'Τι θα ήθελες να φτιάξουμε;'],
    en: ['What do you have in mind?', 'What kind of project is it?', 'What would you like us to build?'],
  },
  whichService: {
    el: ['Σκέφτεσαι ιστοσελίδα, e-shop, εφαρμογή ή κάτι άλλο;'],
    en: ['Are you thinking of a website, an e-shop, an app or something else?'],
  },
  yes: {
    el: ['Ωραία! Πες μου λίγα λόγια για το τι χρειάζεσαι και το πιάνουμε από εκεί.', 'Τέλεια. Από τι θέλεις να ξεκινήσουμε;'],
    en: ['Great! Tell me a little about what you need and we will take it from there.', 'Perfect. Where would you like to start?'],
  },
  no: {
    el: ['Εντάξει, κανένα πρόβλημα. Αν θέλεις κάτι άλλο, είμαι εδώ.', 'Κανένα θέμα. Ό,τι χρειαστείς, γράψε μου.'],
    en: ['All right, no problem. If you need anything else, I am here.', 'No worries. Write to me if anything comes up.'],
  },
  /** "I would like..." without saying what */
  wantWhat: {
    el: ['Ευχαρίστως! Πες μου λίγο πιο συγκεκριμένα τι θα ήθελες, για παράδειγμα ιστοσελίδα, e-shop, εφαρμογή, chatbot ή κάτι άλλο.'],
    en: ['Gladly! Tell me a bit more about what you would like, for example a website, an e-shop, an app, a chatbot or something else.'],
  },
  /** a question we have no answer for */
  unknown: {
    el: [
      'Για αυτό δεν έχω σίγουρη απάντηση και δεν θέλω να σου πω κάτι λάθος. Ρώτησέ το στο {mail} ή στο {tel}. Μπορώ όμως να σου πω για υπηρεσίες, κόστος, χρόνο και τρόπο συνεργασίας.',
      'Αυτό δεν το ξέρω με βεβαιότητα. Αν μου το πεις με άλλα λόγια, ίσως μπορέσω να βοηθήσω. Αλλιώς ρώτησέ το στο {tel}, κάθε μέρα 09:00 έως 21:00.',
      'Εδώ θα σε εξυπηρετήσει καλύτερα άνθρωπος. Στείλε την ερώτησή σου από τη {form} για να πάρεις σωστή απάντηση.',
    ],
    en: [
      'I do not have a certain answer to that and I would rather not tell you something wrong. You can ask at {mail} or {tel}. I can tell you about services, cost, timing and how we work though.',
      'I am not sure about that one. If you put it another way I may be able to help. Otherwise call {tel}, every day 09:00 to 21:00 Greek time.',
      'A person can help you better with this one. Send your question through the {form} to get a proper answer.',
    ],
  },
  /** a statement we did not understand */
  unclear: {
    el: [
      'Δεν είμαι σίγουρος ότι κατάλαβα σωστά. Μπορείς να μου το πεις λίγο διαφορετικά; Για παράδειγμα τι θέλεις να φτιάξεις ή τι θέλεις να μάθεις.',
      'Συγγνώμη, αυτό δεν το έπιασα. Ρωτάς για κάποια υπηρεσία, για το κόστος ή για το πώς δουλεύουμε;',
      'Μάλλον δεν σε βοηθάω αρκετά από εδώ. Αν θέλεις, κάλεσε στο {tel} ή γράψε στο {mail} για να μιλήσεις απευθείας μαζί μας.',
    ],
    en: [
      'I am not sure I understood that correctly. Could you put it a little differently? For example, what you want to build or what you would like to know.',
      'Sorry, I did not catch that. Is it about a service, the cost or how we work?',
      'I may not be helping you enough from here. If you like, call {tel} or write to {mail} to talk to us directly.',
    ],
  },
  /** a reply to an open question of ours that says nothing we recognise */
  noted: {
    el: ['Κατάλαβα, ευχαριστώ που μου το είπες.', 'Μάλιστα, βοηθάει να το ξέρω.'],
    en: ['I see, thank you for telling me.', 'Understood, that is good to know.'],
  },
  details: {
    el: ['Ευχαριστώ! Να σου πω όμως ότι από αυτό το παράθυρο δεν μας φτάνουν στοιχεία επικοινωνίας, οπότε κανείς δεν θα τα δει. Για να σου απαντήσουμε, άφησέ τα στη {form} ή στείλε μας {ready}.'],
    en: ['Thank you! I should tell you though that contact details left in this window do not reach us, so nobody would see them. For us to get back to you, leave them in the {form} or send us {ready}.'],
  },
  link: {
    el: ['Ευχαριστώ για τον σύνδεσμο. Από εδώ δεν μπορώ να τον ανοίξω, αλλά βάλ’ τον στο μήνυμα που θα μας στείλεις για να τον δούμε. Τι θα ήθελες να αλλάξει ή να γίνει παρόμοιο;'],
    en: ['Thank you for the link. I cannot open it from here, but include it in the message you send us and we will look at it. What would you like to change, or have done in a similar way?'],
  },
  name: { el: ['Χάρηκα, {name}! 😊'], en: ['Nice to meet you, {name}! 😊'] },
  summary: {
    el: ['Ωραία, έχουμε μια καλή εικόνα. Το project σου με λίγα λόγια:'],
    en: ['Good, we have a clear picture. Your project in a few words:'],
  },
  send: {
    el: ['Από εδώ δεν στέλνεται κάτι αυτόματα. Για δωρεάν προσφορά πάτα {ready}, που έχει ήδη μέσα τα παραπάνω, ή γράψ’ τα στη {form}. Αν προτιμάς τηλέφωνο, είναι το {tel}. Θέλεις να ρωτήσεις κάτι ακόμα;'],
    en: ['Nothing is sent automatically from here. For a free quote use {ready}, which already contains the above, or write it in the {form}. If you prefer the phone, it is {tel}. Is there anything else you would like to ask?'],
  },
  sendEmpty: {
    el: ['Μπορείς να μας στείλεις την περιγραφή και τα αρχεία σου στο {mail} ή να γράψεις από τη {form}. Αν θέλεις, πες μου πρώτα εδώ τι χρειάζεσαι για να τη βάλουμε σε σειρά.'],
    en: ['You can send your description and files to {mail}, or write through the {form}. If you like, tell me here first what you need and we will put it in order.'],
  },
  again: { el: ['Να το πω ξανά:'], en: ['To say it again:'] },
} satisfies Record<string, Record<ChatLang, string[]>>;

export const words = {
  el: { ready: 'έτοιμο email', subject: 'Ζητώ προσφορά', intro: 'Γεια σας, θα ήθελα προσφορά για το παρακάτω project.', outro: 'Το όνομα και το τηλέφωνό μου:', service: 'Υπηρεσία', note: 'Σημείωση' },
  en: { ready: 'a ready email', subject: 'Request for a quote', intro: 'Hello, I would like a quote for the following project.', outro: 'My name and phone number:', service: 'Service', note: 'Note' },
} satisfies Record<ChatLang, Record<string, string>>;
