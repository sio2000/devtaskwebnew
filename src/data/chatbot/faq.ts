// Ready answers of the site chat. `when` uses the concepts of lexicon.ts: `a+b` = both, `a|b` = either,
// `!c` = must not be there. The answer with the most matching groups wins; `p` overrides that weight
// (10 per group). Several texts in a list = different wordings, given in turn.
// Facts come from the site (i18n, src/data/pages, legal.ts). What the site does not say, the chat
// does not claim: it sends the visitor to the phone, email or form.

type Text = string | string[];

export interface Faq {
  id: string;
  when: string;
  p?: number;
  /** end with a question about the visitor's project, when one is still open */
  ask?: boolean;
  el: Text;
  en: Text;
}

export const faq: Faq[] = [
  // ---------- contact ----------
  {
    id: 'contact', when: 'contact+!callback', p: 19,
    el: [
      'Με χαρά! Μπορείς να μας βρεις εδώ:\n\n- Τηλέφωνο: {tel}\n- Email: {mail}\n- Φόρμα: {form}\n- Social: [Instagram](https://www.instagram.com/devtaskhub/), [Facebook](https://www.facebook.com/profile.php?id=61578746165941), [TikTok](https://www.tiktok.com/@devtaskhub)\n\nΑπαντάμε Δευτέρα έως Κυριακή, 09:00 έως 21:00.',
      'Τα στοιχεία μας είναι {tel} και {mail}. Αν προτιμάς να γράψεις με την ησυχία σου, υπάρχει και η {form}.',
    ],
    en: [
      'Gladly! You can reach us here:\n\n- Phone: {tel}\n- Email: {mail}\n- Form: {form}\n- Social: [Instagram](https://www.instagram.com/devtaskhub/), [Facebook](https://www.facebook.com/profile.php?id=61578746165941), [TikTok](https://www.tiktok.com/@devtaskhub)\n\nWe are available Monday to Sunday, 09:00 to 21:00 Greek time.',
      'You can reach us at {tel} or {mail}. If you would rather write it down, there is also the {form}.',
    ],
  },
  {
    id: 'phone', when: 'phone+!t_app+!callback', p: 21,
    el: ['Το τηλέφωνό μας είναι {tel}. 📞 Μπορείς να καλέσεις Δευτέρα έως Κυριακή, 09:00 έως 21:00.', 'Βεβαίως, είναι το {tel}. Καλύτερες ώρες είναι 09:00 έως 21:00, κάθε μέρα.'],
    en: ['Our phone number is {tel}. 📞 You can call Monday to Sunday, 09:00 to 21:00 Greek time.', 'Sure, it is {tel}. We answer every day from 09:00 to 21:00 Greek time.'],
  },
  {
    id: 'email', when: 'email+!bizmail+!newsletter+!t_auto', p: 18,
    el: ['Το email μας είναι {mail}. ✉️ Αν μας γράψεις για κάποιο project, βάλε δυο λόγια για την επιχείρησή σου και το τι χρειάζεσαι, για να πάρεις πιο γρήγορα σωστή απάντηση.', 'Γράψε μας στο {mail} και θα σου απαντήσουμε εκεί.'],
    en: ['Our email is {mail}. ✉️ If you are writing about a project, add a few words about your business and what you need, so you get a proper answer sooner.', 'Write to us at {mail} and we will reply there.'],
  },
  {
    id: 'phoneAndEmail', when: 'phone+email', p: 26,
    el: 'Βεβαίως! Τηλέφωνο {tel} και email {mail}. Είμαστε διαθέσιμοι κάθε μέρα, 09:00 έως 21:00.',
    en: 'Of course! Phone {tel} and email {mail}. We are available every day, 09:00 to 21:00 Greek time.',
  },
  {
    id: 'where', when: 'where', p: 18,
    el: ['Η έδρα μας είναι στη **Θεσσαλονίκη** και συνεργαζόμαστε με πελάτες σε όλη την Ελλάδα και το εξωτερικό. 📍 Η επικοινωνία γίνεται με τηλέφωνο, email και online συναντήσεις, οπότε η απόσταση δεν παίζει ρόλο. Εσύ από πού είσαι;', 'Βρισκόμαστε στη Θεσσαλονίκη. Δεν έχουμε κατάστημα με βιτρίνα, δουλεύουμε με τηλέφωνο, email και online συναντήσεις. Τα πλήρη στοιχεία της επιχείρησης είναι στους [όρους χρήσης](/terms).'],
    en: ['We are based in **Thessaloniki, Greece** and work with clients across Greece and abroad. 📍 We communicate by phone, email and online meetings, so distance is not an issue. Where are you based?', 'We are in Thessaloniki. We do not run a walk-in store, we work by phone, email and online meetings. The full business details are in our [terms](/terms).'],
  },
  {
    id: 'meet', when: 'meet', p: 19,
    el: 'Συνήθως τα λέμε τηλεφωνικά ή με online συνάντηση, που είναι και πιο γρήγορο. Για να κανονίσουμε ώρα, κάλεσε στο {tel} ή γράψε στο {mail}. Αν προτιμάς από κοντά στη Θεσσαλονίκη, πες το όταν μιλήσουμε για να δούμε αν γίνεται.',
    en: 'We usually talk by phone or in an online meeting, which is quicker too. To arrange a time, call {tel} or write to {mail}. If you would prefer to meet in Thessaloniki, mention it when we talk and we will see what is possible.',
  },
  {
    id: 'hours', when: 'hours+!t_booking+!date', p: 18,
    el: 'Είμαστε διαθέσιμοι **Δευτέρα έως Κυριακή, 09:00 έως 21:00**. 🕘 Εκτός ωραρίου μπορείς να αφήσεις μήνυμα στη {form} ή στο {mail}.',
    en: 'We are available **Monday to Sunday, 09:00 to 21:00** Greek time. 🕘 Outside those hours you can leave a message through the {form} or at {mail}.',
  },
  {
    id: 'area', when: 'area+!t_like+!price', p: 11,
    el: 'Ναι, κανένα πρόβλημα. Η έδρα μας είναι στη Θεσσαλονίκη και δουλεύουμε εξ αποστάσεως με πελάτες σε όλη την Ελλάδα και το εξωτερικό, με τηλέφωνο, email και online συναντήσεις.',
    en: 'Yes, no problem at all. We are based in Thessaloniki and work remotely with clients across Greece and abroad, by phone, email and online meetings.',
    ask: true,
  },
  {
    id: 'oursocial', when: 'oursocial', p: 23,
    el: 'Βεβαίως, μας βρίσκεις εδώ:\n\n- [Instagram](https://www.instagram.com/devtaskhub/)\n- [Facebook](https://www.facebook.com/profile.php?id=61578746165941)\n- [TikTok](https://www.tiktok.com/@devtaskhub)\n- [YouTube](https://www.youtube.com/@Devtaskhub)\n- [LinkedIn](https://www.linkedin.com/company/devtaskhub/)',
    en: 'Sure, you can find us here:\n\n- [Instagram](https://www.instagram.com/devtaskhub/)\n- [Facebook](https://www.facebook.com/profile.php?id=61578746165941)\n- [TikTok](https://www.tiktok.com/@devtaskhub)\n- [YouTube](https://www.youtube.com/@Devtaskhub)\n- [LinkedIn](https://www.linkedin.com/company/devtaskhub/)',
  },
  {
    id: 'whatsapp', when: 'whatsapp+!t_chatbot+!t_like+!integrate', p: 12,
    el: 'Ο αριθμός μας είναι {tel}. Για το αν απαντάμε και σε WhatsApp ή Viber δεν έχω επιβεβαιωμένη πληροφορία, οπότε το σίγουρο είναι να καλέσεις ή να γράψεις στο {mail}.',
    en: 'Our number is {tel}. I do not have confirmed information on whether we also answer on WhatsApp or Viber, so the safe choice is to call or write to {mail}.',
  },
  {
    id: 'callback', when: 'callback', p: 24,
    el: 'Από αυτό το παράθυρο δεν μπορώ να κρατήσω στοιχεία ή να κανονίσω κλήση. Για να σε πάρουμε εμείς, άφησε το όνομα και το τηλέφωνό σου στη {form}, ή κάλεσε στο {tel}, κάθε μέρα 09:00 έως 21:00.',
    en: 'I cannot store your details or arrange a call from this window. To have us call you, leave your name and phone number in the {form}, or call {tel}, every day 09:00 to 21:00 Greek time.',
  },
  {
    id: 'human', when: 'human', p: 25,
    el: 'Φυσικά! Για να μιλήσεις με άνθρωπο, κάλεσε στο {tel} (κάθε μέρα, 09:00 έως 21:00) ή γράψε στο {mail}. Αν θέλεις, πες μου πρώτα τι χρειάζεσαι, για να είσαι έτοιμος όταν μιλήσετε.',
    en: 'Of course! To talk to a person, call {tel} (every day, 09:00 to 21:00 Greek time) or write to {mail}. If you like, tell me what you need first, so you are ready when you speak.',
  },

  // ---------- company ----------
  {
    id: 'services', when: 'services+!recurring', p: 13,
    el: [
      'Αναλαμβάνουμε κάθε είδους ψηφιακό project:\n\n- **Ιστοσελίδες** και ανανέωση παλιών\n- **E-shop** και συστήματα κρατήσεων\n- **Εφαρμογές** για iPhone και Android\n- **Web εφαρμογές**, SaaS, συστήματα CRM και ERP\n- **Τεχνητή νοημοσύνη**, chatbots και αυτοματισμούς\n- **SEO**, social media, βίντεο και UX/UI design\n- **Υποστήριξη**, hosting και συντήρηση\n\nΤι από αυτά σε ενδιαφέρει περισσότερο;',
      'Με λίγα λόγια, σχεδιάζουμε και χτίζουμε ό,τι ψηφιακό χρειάζεται μια επιχείρηση: ιστοσελίδες, e-shop, εφαρμογές, AI και αυτοματισμούς, μαζί με SEO και υποστήριξη. Αναλυτικά θα τα δεις στις [υπηρεσίες](/services). Εσύ τι έχεις στο μυαλό σου;',
    ],
    en: [
      'We take on every kind of digital project:\n\n- **Websites** and redesigns\n- **E-shops** and booking systems\n- **Mobile apps** for iPhone and Android\n- **Web apps**, SaaS, CRM and ERP systems\n- **AI**, chatbots and automation\n- **SEO**, social media, video and UX/UI design\n- **Support**, hosting and maintenance\n\nWhich of these are you most interested in?',
      'In short, we design and build whatever digital tools a business needs: websites, e-shops, apps, AI and automation, together with SEO and support. You will find the details under [services](/services). What do you have in mind?',
    ],
  },
  {
    id: 'about', when: 'about', p: 16,
    el: 'Η DevTaskHub είναι εταιρεία ανάπτυξης λογισμικού με έδρα τη Θεσσαλονίκη, από το 2022. Σχεδιάζουμε και αναπτύσσουμε ιστοσελίδες, e-shop, εφαρμογές για iOS και Android και λύσεις τεχνητής νοημοσύνης, για επιχειρήσεις σε όλη την Ελλάδα και το εξωτερικό. Μπορείς να μας γνωρίσεις καλύτερα [εδώ](/about).',
    en: 'DevTaskHub is a software development company based in Thessaloniki, Greece, since 2022. We design and develop websites, e-shops, iOS and Android apps and AI solutions for businesses across Greece and abroad. You can get to know us better [here](/about).',
    ask: true,
  },
  {
    id: 'founder', when: 'founder', p: 17,
    el: 'Ιδρυτής και υπεύθυνος της DevTaskHub είναι ο Θεοχάρης Σιώζος, full-stack developer από τη Θεσσαλονίκη. Έχει τον σχεδιασμό, την ανάπτυξη και την παράδοση των έργων, οπότε μιλάς απευθείας με αυτόν που ξέρει το project σου.',
    en: 'The founder and person responsible at DevTaskHub is Theocharis Siozos, a full-stack developer from Thessaloniki. Design, development and delivery of every project go through the founder, so you talk directly to the person who knows your project.',
  },
  {
    id: 'since', when: 'since+!hosting', p: 14,
    el: 'Η DevTaskHub ξεκίνησε το 2022. Ο πιο εύκολος τρόπος να κρίνεις την εμπειρία μας είναι τα ίδια τα έργα: τα περισσότερα είναι online και μπορείς να τα ανοίξεις από το [portfolio](/portfolio).',
    en: 'DevTaskHub started in 2022. The easiest way to judge our experience is the work itself: most projects are online and you can open them from the [portfolio](/portfolio).',
  },
  {
    id: 'team', when: 'team', p: 14,
    el: 'Υπεύθυνος για τον σχεδιασμό, την ανάπτυξη και την παράδοση κάθε έργου είναι ο ιδρυτής, Θεοχάρης Σιώζος. Έχεις ένα σταθερό πρόσωπο επικοινωνίας από την πρώτη κλήση μέχρι την παράδοση και μετά, χωρίς ενδιάμεσους.',
    en: 'The founder, Theocharis Siozos, is responsible for the design, development and delivery of every project. You have one steady point of contact from the first call to delivery and beyond, with no middlemen.',
  },
  {
    id: 'trust', when: 'trust', p: 18.5,
    el: 'Λογική ερώτηση. Η DevTaskHub είναι εγγεγραμμένη επιχείρηση με ΑΦΜ και ΓΕΜΗ, που θα τα βρεις στους [όρους χρήσης](/terms). Κάθε συνεργασία συμφωνείται γραπτά, το domain και οι λογαριασμοί ανοίγουν στο όνομά σου και τα έργα μας είναι online για να τα δοκιμάσεις μόνος σου.',
    en: 'That is a fair question. DevTaskHub is a registered business, and you will find its tax and registration numbers in our [terms](/terms). Every engagement is agreed in writing, the domain and accounts are opened in your name, and our projects are online for you to try yourself.',
  },
  {
    id: 'reviews', when: 'reviews', p: 14,
    el: 'Κριτικές πελατών θα βρεις στο [προφίλ μας στη Google](https://www.google.com/maps?cid=11768498020634389953). Μπορείς επίσης να ανοίξεις τα έργα μας από το [portfolio](/portfolio) και να τα δεις από το κινητό σου.',
    en: 'You can read client reviews on our [Google profile](https://www.google.com/maps?cid=11768498020634389953). You can also open our projects from the [portfolio](/portfolio) and try them on your phone.',
  },
  {
    id: 'legal', when: 'legal', p: 17,
    el: 'Η DevTaskHub είναι ο διακριτικός τίτλος εγγεγραμμένης ατομικής επιχείρησης με έδρα τη Θεσσαλονίκη. Επωνυμία, ΑΦΜ και αριθμός ΓΕΜΗ βρίσκονται στη σελίδα με τους [όρους χρήσης](/terms).',
    en: 'DevTaskHub is the trade name of a registered sole proprietorship based in Thessaloniki. The legal name, tax number and registration number are on the [terms](/terms) page.',
  },
  {
    id: 'whyus', when: 'whyus', p: 18,
    el: 'Νομίζω ότι τη διαφορά την κάνουν λίγα και συγκεκριμένα πράγματα:\n\n- Μιλάς απευθείας με τον άνθρωπο που σχεδιάζει και γράφει το έργο σου\n- Βλέπεις και εγκρίνεις το design πριν γραφτεί κώδικας\n- Γραπτή προσφορά και χρονοδιάγραμμα από την αρχή\n- Domain, φιλοξενία και λογαριασμοί στο δικό σου όνομα\n- Μένουμε δίπλα σου και μετά την παράδοση\n\nΚαι φυσικά μπορείς να δεις [έργα που είναι ήδη live](/portfolio).',
    en: 'A few specific things make the difference:\n\n- You talk directly to the person who designs and writes your project\n- You see and approve the design before any code is written\n- A written quote and timeline from the start\n- Domain, hosting and accounts in your own name\n- We stay by your side after delivery\n\nAnd of course you can look at [projects that are already live](/portfolio).',
  },
  {
    id: 'examples', when: 'examples+!t_app+!t_eshop+!t_booking+!t_ai+!t_menu+!t_saas+!fromme', p: 13,
    el: [
      'Βεβαίως! Μερικά έργα που μπορείς να ανοίξεις τώρα:\n\n- [Hournook](https://www.hournook.com/), online ραντεβού σε 15 γλώσσες\n- [Leonidion Houses](https://www.leonidionhouses.com/), κρατήσεις καταλυμάτων\n- [LifeMuseum](https://lifemuseumapp.com/) και [T-Parking](https://t-parking.com/), εφαρμογές για iOS και Android\n- [Lumora Predictions](https://lumorapredictions.com/), web εφαρμογή με πληρωμές\n\nΌλα τα υπόλοιπα είναι στο [portfolio](/portfolio). Θέλεις να σου δείξω κάτι κοντά στον δικό σου κλάδο;',
      'Όλα μας τα έργα είναι στο [portfolio](/portfolio), με συνδέσμους για να τα ανοίξεις. Πες μου τον κλάδο σου και θα σου πω ποιο να δεις πρώτο.',
    ],
    en: [
      'Of course! Here are a few you can open right now:\n\n- [Hournook](https://www.hournook.com/), online appointments in 15 languages\n- [Leonidion Houses](https://www.leonidionhouses.com/), holiday home bookings\n- [LifeMuseum](https://lifemuseumapp.com/) and [T-Parking](https://t-parking.com/), iOS and Android apps\n- [Lumora Predictions](https://lumorapredictions.com/), a web app with payments\n\nThe rest are in the [portfolio](/portfolio). Shall I point you to something close to your field?',
      'All our work is in the [portfolio](/portfolio), with links to open each project. Tell me your field and I will say which one to look at first.',
    ],
  },
  {
    id: 'examplesApp', when: 'examples+t_app', p: 22,
    el: 'Ναι! Για εφαρμογές κινητών δες το [LifeMuseum](https://lifemuseumapp.com/) και το [T-Parking](https://t-parking.com/), που είναι σε App Store και Google Play, και το [GetFit SKG](https://apps.apple.com/us/app/getfit-skg/id6753928093), εφαρμογή γυμναστηρίου. Τι εφαρμογή σκέφτεσαι εσύ;',
    en: 'Yes! For mobile apps have a look at [LifeMuseum](https://lifemuseumapp.com/) and [T-Parking](https://t-parking.com/), both on the App Store and Google Play, and [GetFit SKG](https://apps.apple.com/us/app/getfit-skg/id6753928093), a gym app. What kind of app are you thinking of?',
  },
  {
    id: 'examplesShop', when: 'examples+t_eshop', p: 22,
    el: 'Με online πληρωμές μπορείς να δεις το [Lumora Predictions](https://lumorapredictions.com/) και το [Hournook](https://www.hournook.com/). Για παρουσίαση προϊόντων υπάρχει το [HANDSTUFF](https://idyllic-mermaid-415d9f.netlify.app/), κατάλογος για χειροποίητες τσάντες. Τι προϊόντα θέλεις να πουλήσεις;',
    en: 'With online payments you can look at [Lumora Predictions](https://lumorapredictions.com/) and [Hournook](https://www.hournook.com/). For product presentation there is [HANDSTUFF](https://idyllic-mermaid-415d9f.netlify.app/), a catalogue for handmade bags. What products do you want to sell?',
  },
  {
    id: 'examplesBooking', when: 'examples+t_booking', p: 22,
    el: 'Για κρατήσεις και ραντεβού δες το [Hournook](https://www.hournook.com/), που λειτουργεί σε 15 γλώσσες, και το [Leonidion Houses](https://www.leonidionhouses.com/), με ημερολόγιο διαθεσιμότητας για έξι σπίτια διακοπών.',
    en: 'For bookings and appointments have a look at [Hournook](https://www.hournook.com/), which runs in 15 languages, and [Leonidion Houses](https://www.leonidionhouses.com/), with availability calendars for six holiday homes.',
    ask: true,
  },
  {
    id: 'examplesMenu', when: 'examples+t_menu', p: 22,
    el: 'Ναι, άνοιξε από το κινητό σου το [Η Αυλή στο Φάληρο](https://cerulean-swan-4f32ab.netlify.app/). Έχει κατηγορίες, άμεση αναζήτηση, ελληνικά και αγγλικά.',
    en: 'Yes, open [Η Αυλή στο Φάληρο](https://cerulean-swan-4f32ab.netlify.app/) on your phone. It has categories, instant search, Greek and English.',
    ask: true,
  },
  {
    id: 'examplesSaas', when: 'examples+t_saas|t_ai', p: 21,
    el: 'Από πλατφόρμες που έχουμε φτιάξει μπορείς να ανοίξεις το [Hournook](https://www.hournook.com/), για online ραντεβού επαγγελματιών, και το [Lumora Predictions](https://lumorapredictions.com/), με λογαριασμούς, πληρωμές και πίνακα διαχείρισης.',
    en: 'From the platforms we have built you can open [Hournook](https://www.hournook.com/), online appointments for professionals, and [Lumora Predictions](https://lumorapredictions.com/), with accounts, payments and an admin panel.',
    ask: true,
  },
  {
    id: 'jobs', when: 'jobs', p: 19,
    el: 'Δεν έχω ενημέρωση για ανοιχτές θέσεις αυτή τη στιγμή. Αν θέλεις, στείλε μας στο {mail} λίγα λόγια για σένα και δείγματα δουλειάς, και θα τα δούμε.',
    en: 'I have no information about open positions right now. If you like, send a few words about yourself and samples of your work to {mail} and we will have a look.',
  },
  {
    id: 'partner', when: 'partner', p: 15,
    el: 'Συνεργαζόμαστε και με γραφίστες, διαφημιστικές και άλλες εταιρείες που χρειάζονται ανάπτυξη. Γράψε μας στο {mail} τι έργα έχεις και πώς φαντάζεσαι τη συνεργασία, για να το δούμε μαζί.',
    en: 'We are open to working with designers, agencies and other companies that need development. Write to {mail} with the kind of projects you have and how you picture the cooperation, and we will look at it together.',
  },

  // ---------- money ----------
  {
    id: 'quote', when: 'quote+!t_web+!t_eshop+!t_app+!t_saas+!t_booking+!t_menu+!t_redesign+!t_game+!t_chatbot+!t_crm', p: 16,
    el: ['Πολύ ωραία, η προσφορά είναι δωρεάν, γραπτή και χωρίς δέσμευση. Λέει τι περιλαμβάνεται, το κόστος και το χρονοδιάγραμμα. Για να ξεκινήσουμε, τι θα ήθελες να φτιάξουμε; Ιστοσελίδα, e-shop, εφαρμογή ή κάτι άλλο;', 'Για την προσφορά χρειάζεται μόνο μια περιγραφή. Πες μου τι σκέφτεσαι και θα σε βοηθήσω να τη βάλεις σε σειρά.'],
    en: ['Great, the quote is free, in writing and with no commitment. It covers what is included, the cost and the timeline. To get started, what would you like us to build? A website, an e-shop, an app or something else?', 'All we need for the quote is a description. Tell me what you have in mind and I will help you put it in order.'],
  },
  {
    id: 'freeQuote', when: 'free+quote', p: 26,
    el: 'Ναι, η προσφορά είναι δωρεάν και χωρίς καμία δέσμευση. Την παίρνεις γραπτώς, με το τι περιλαμβάνει, το κόστος και το χρονοδιάγραμμα.',
    en: 'Yes, the quote is free with no commitment at all. You get it in writing, with what is included, the cost and the timeline.',
    ask: true,
  },
  {
    id: 'free', when: 'free+!quote', p: 13,
    el: 'Η πρώτη συζήτηση και η γραπτή προσφορά είναι δωρεάν. Η κατασκευή είναι με κόστος, που το ξέρεις από την αρχή, πριν ξεκινήσει οτιδήποτε.',
    en: 'The first conversation and the written quote are free. The build itself has a cost, which you know from the start, before anything begins.',
    ask: true,
  },
  {
    id: 'cheap', when: 'cheap+!cheaper', p: 17,
    el: 'Προσπαθούμε οι λύσεις μας να είναι προσιτές και χωρίς υπερβολές στην τιμή. Αν το budget είναι μικρό, συνήθως βοηθάει να ξεκινήσουμε με τα απαραίτητα και να προσθέσουμε τα υπόλοιπα αργότερα. Μια καλά στημένη πρώτη έκδοση μεγαλώνει χωρίς να ξαναγίνει από την αρχή.',
    en: 'We aim to keep our solutions affordable and our prices fair. If the budget is small, it usually helps to start with the essentials and add the rest later. A well-built first version can grow without being redone from scratch.',
    ask: true,
  },
  {
    id: 'expensive', when: 'expensive+!cheap', p: 17,
    el: 'Το καταλαβαίνω, κανείς δεν θέλει να πληρώσει παραπάνω από όσο χρειάζεται. Γι’ αυτό η τιμή βγαίνει ανά έργο και όχι με πακέτα: πληρώνεις μόνο ό,τι πραγματικά θα χρησιμοποιήσεις. Αν μου πεις τι είναι απαραίτητο και τι μπορεί να περιμένει, βρίσκουμε μια λογική πρώτη έκδοση.',
    en: 'I understand, nobody wants to pay more than they need to. That is why the price is worked out per project and not with packages: you only pay for what you will actually use. If you tell me what is essential and what can wait, we can find a sensible first version.',
    ask: true,
  },
  {
    id: 'cheaper', when: 'cheaper', p: 22,
    el: 'Δύο προσφορές με διαφορετική τιμή συνήθως περιγράφουν διαφορετικά έργα. Πριν αποφασίσεις, έλεγξε τι περιλαμβάνουν: σελίδες, γλώσσες, γύρους αλλαγών, SEO, υποστήριξη μετά και σε ποιον ανήκουν domain και λογαριασμοί. Αν θέλεις, στείλε μας τις ίδιες απαιτήσεις για να συγκρίνεις όμοια πράγματα.',
    en: 'Two quotes with different prices usually describe different projects. Before you decide, check what they include: pages, languages, rounds of changes, SEO, support afterwards, and who owns the domain and accounts. If you like, send us the same requirements so you can compare like with like.',
  },
  {
    id: 'discount', when: 'discount', p: 17,
    el: 'Δεν έχω κάποια έκπτωση να σου ανακοινώσω από εδώ. Αυτό που μπορώ να πω είναι ότι η προσφορά προσαρμόζεται στο τι χρειάζεσαι πραγματικά, οπότε αν έχεις συγκεκριμένο ποσό στο μυαλό σου, πες το από την αρχή για να δούμε τι χωράει.',
    en: 'I do not have a discount to announce here. What I can say is that the quote is shaped around what you really need, so if you have a specific amount in mind, mention it from the start and we will see what fits.',
  },
  {
    id: 'installments', when: 'installments', p: 22,
    el: 'Ο τρόπος πληρωμής συμφωνείται γραπτά στην προσφορά, πριν ξεκινήσει το έργο. Αν σε βολεύει να μοιραστεί το ποσό, ζήτησέ το όταν μιλήσουμε, στο {tel} ή στο {mail}, για να το δούμε.',
    en: 'The payment terms are agreed in writing in the quote, before the project starts. If splitting the amount suits you better, ask for it when we talk, at {tel} or {mail}, and we will look into it.',
  },
  {
    id: 'payyou', when: 'payyou+!t_eshop|t_booking|t_app|t_saas', p: 21,
    el: 'Η αμοιβή και ο τρόπος πληρωμής γράφονται στην προσφορά και τα συμφωνούμε πριν ξεκινήσει οτιδήποτε. Για κάθε πληρωμή εκδίδεται νόμιμο παραστατικό. Μέσα από την ιστοσελίδα μας δεν γίνονται πληρωμές.',
    en: 'The fee and the payment terms are written in the quote and agreed before anything starts. You get a legal receipt or invoice for every payment. No payments are taken through our website.',
  },
  {
    id: 'invoice', when: 'invoice+!mydata+!t_auto+!t_ai', p: 17,
    el: 'Ναι, για κάθε πληρωμή εκδίδεται νόμιμο φορολογικό παραστατικό. Η προσφορά αναφέρει ξεκάθαρα αν η τιμή περιλαμβάνει ΦΠΑ, ώστε να ξέρεις το τελικό ποσό από την αρχή.',
    en: 'Yes, a legal tax document is issued for every payment. The quote states clearly whether the price includes VAT, so you know the final amount from the start.',
  },
  {
    id: 'hidden', when: 'hidden', p: 17,
    el: 'Όχι, δεν υπάρχουν κρυφές χρεώσεις. Η προσφορά γράφει τι περιλαμβάνεται και τι όχι. Αν στην πορεία ζητήσεις κάτι επιπλέον, το συμφωνούμε πρώτα. Σου λέμε επίσης από πριν ποιες εξωτερικές υπηρεσίες έχουν δικό τους κόστος, όπως το domain ή η προμήθεια του παρόχου πληρωμών.',
    en: 'No, there are no hidden charges. The quote says what is included and what is not. If you ask for something extra along the way, we agree on it first. We also tell you in advance which outside services have their own cost, such as the domain or the payment provider’s fee.',
  },
  {
    id: 'recurring', when: 'recurring+!t_social', p: 17.5,
    el: 'Τα πάγια εξαρτώνται από το έργο. Το domain και η φιλοξενία πληρώνονται συνήθως ετήσια και ανήκουν σε εσένα. Ένα e-shop έχει και την προμήθεια του παρόχου πληρωμών, μια εφαρμογή τη συνδρομή της Apple και την εγγραφή στη Google. Η συντήρηση συμφωνείται ξεχωριστά. Στην προσφορά βλέπεις ποια από αυτά σε αφορούν.',
    en: 'The running costs depend on the project. The domain and hosting are usually paid yearly and belong to you. An e-shop also has the payment provider’s fee, and an app has Apple’s yearly membership and Google’s registration. Maintenance is agreed separately. The quote shows which of these apply to you.',
  },
  {
    id: 'ballpark', when: 'ballpark+price', p: 24,
    el: [
      'Σε καταλαβαίνω, θα ήθελες ένα νούμερο. Προτιμώ όμως να μη σου πω κάτι στην τύχη, γιατί δύο έργα με το ίδιο όνομα μπορεί να διαφέρουν πολύ σε δουλειά. Με μια σύντομη περιγραφή παίρνεις δωρεάν γραπτή προσφορά με συγκεκριμένη τιμή. Ποια είναι τα δύο τρία πράγματα που πρέπει οπωσδήποτε να έχει;',
      'Από εδώ δεν μπορώ να δώσω ενδεικτική τιμή που να στέκει. Αν βιάζεσαι για μια πρώτη εκτίμηση, ένα τηλεφώνημα στο {tel} είναι ο πιο γρήγορος δρόμος.',
    ],
    en: [
      'I get it, you would like a number. I would rather not guess though, because two projects with the same name can be very different in work. With a short description you get a free written quote with a specific price. What are the two or three things it absolutely must have?',
      'I cannot give you an indicative price from here that would hold up. If you want a first estimate quickly, a call to {tel} is the fastest way.',
    ],
  },
  {
    id: 'noprices', when: 'noprices', p: 27,
    el: 'Γιατί δύο projects σπάνια χρειάζονται την ίδια δουλειά. Μια γενική τιμή μάλλον δεν θα ίσχυε για εσένα, οπότε προτιμάμε να δίνουμε δωρεάν, γραπτή προσφορά για το δικό σου έργο.',
    en: 'Because two projects rarely need the same work. A general price would probably not apply to you, so we prefer to give a free written quote for your own project.',
    ask: true,
  },
  {
    id: 'funding', when: 'funding+!courier', p: 19,
    el: 'Για επιδοτήσεις και προγράμματα δεν έχω επιβεβαιωμένη πληροφορία και δεν θέλω να σε κατευθύνω λάθος. Αν έχεις ήδη ενταχθεί σε κάποιο πρόγραμμα, γράψε μας στο {mail} τι παραδοτέα και παραστατικά ζητάει, για να σου πούμε αν το καλύπτουμε.',
    en: 'I do not have confirmed information about grants and funding programmes and I do not want to point you the wrong way. If you are already in a programme, write to {mail} with the deliverables and documents it asks for, and we will tell you whether we can cover it.',
  },
  {
    id: 'supportPrice', when: 'support+price', p: 24,
    el: 'Το κόστος της υποστήριξης εξαρτάται από το τι καλύπτει: μόνο ενημερώσεις και backups ή και αλλαγές και βελτιώσεις κάθε μήνα. Το συμφωνούμε από την αρχή, ώστε να ξέρεις και τι κοστίζει μια αλλαγή στο μέλλον.',
    en: 'The cost of support depends on what it covers: only updates and backups, or changes and improvements every month too. We agree on it from the start, so you also know what a future change costs.',
  },
  {
    id: 'hostingPrice', when: 'hosting|domain+price|recurring+!t_web+!t_eshop+!t_app', p: 24,
    el: 'Το domain και η φιλοξενία πληρώνονται συνήθως μία φορά τον χρόνο, κατευθείαν στον πάροχο και στο όνομά σου. Το ποσό εξαρτάται από την κατάληξη του domain και την κίνηση της ιστοσελίδας. Στην προσφορά σου λέμε ποιο πλάνο αρκεί για εσένα.',
    en: 'The domain and hosting are usually paid once a year, directly to the provider and in your name. The amount depends on the domain ending and the traffic of the website. In the quote we tell you which plan is enough for you.',
  },

  // ---------- working together ----------
  {
    id: 'start', when: 'start', p: 17,
    el: ['Είναι απλό: μου λες τι χρειάζεσαι, παίρνεις δωρεάν γραπτή προσφορά με κόστος, χρόνο και προδιαγραφές, και αν συμφωνήσεις ξεκινάμε από το design. Τι θα ήθελες να φτιάξουμε;', 'Ξεκινάμε με μια περιγραφή του project σου. Μπορείς να μου τη γράψεις εδώ για να τη βάλουμε σε σειρά, ή να καλέσεις στο {tel}.'],
    en: ['It is simple: you tell me what you need, you get a free written quote with cost, timing and specifications, and if you agree we start with the design. What would you like us to build?', 'We start with a description of your project. You can write it here so we can put it in order, or call {tel}.'],
  },
  {
    id: 'process', when: 'process+!ads', p: 13,
    el: 'Δουλεύουμε σε τέσσερα βήματα:\n\n- **Συζήτηση:** μας λες τι χρειάζεσαι και παίρνεις δωρεάν προσφορά\n- **Σχεδιασμός:** βλέπεις και εγκρίνεις το design πριν γραφτεί κώδικας\n- **Ανάπτυξη:** χτίζουμε σε δοκιμαστική διεύθυνση και βλέπεις την πρόοδο\n- **Παράδοση:** ανεβαίνει live και μένουμε δίπλα σου για ό,τι χρειαστεί',
    en: 'We work in four steps:\n\n- **Talk:** you tell us what you need and get a free quote\n- **Design:** you see and approve the design before any code is written\n- **Development:** we build at a test address and you watch the progress\n- **Delivery:** it goes live and we stay by your side for whatever comes up',
    ask: true,
  },
  {
    id: 'fromme', when: 'fromme', p: 23,
    el: 'Για την προσφορά αρκούν λίγα πράγματα: τι κάνει η επιχείρησή σου, ποιες σελίδες ή λειτουργίες φαντάζεσαι και ένα δυο παραδείγματα που σου αρέσουν. Για το έργο θα χρειαστούμε αργότερα λογότυπο, κείμενα και φωτογραφίες. Αν κάτι δεν το έχεις, το βρίσκουμε μαζί.',
    en: 'For the quote a few things are enough: what your business does, which pages or features you imagine and one or two examples you like. For the project we will later need your logo, texts and photos. If something is missing, we sort it out together.',
    ask: true,
  },
  {
    id: 'revisions', when: 'revisions', p: 14,
    el: 'Ναι, φυσικά. Οι περισσότερες αλλαγές γίνονται στο στάδιο του design, όπου είναι γρήγορες και οικονομικές. Οι γύροι αλλαγών γράφονται στην προσφορά, ώστε να ξέρουμε και οι δύο τι περιλαμβάνεται.',
    en: 'Yes, of course. Most changes happen at the design stage, where they are quick and inexpensive. The rounds of changes are written in the quote, so we both know what is included.',
  },
  {
    id: 'dislike', when: 'dislike', p: 19,
    el: 'Γι’ αυτό βλέπεις το design πριν γραφτεί η πρώτη γραμμή κώδικα. Σχολιάζεις, το αλλάζουμε και προχωράμε μόνο όταν το εγκρίνεις. Έτσι δεν φτάνεις στο τέλος με κάτι που δεν σου αρέσει.',
    en: 'That is why you see the design before the first line of code. You comment, we change it, and we only move on once you approve. That way you never reach the end with something you do not like.',
  },
  {
    id: 'progress', when: 'progress', p: 12,
    el: 'Βλέπεις την πρόοδο σε όλη τη διάρκεια. Χτίζουμε το έργο σε δοκιμαστική διεύθυνση που ανοίγεις από υπολογιστή ή κινητό και δίνεις σχόλια όποτε θέλεις.',
    en: 'You see the progress all the way through. We build the project at a test address that you can open from your computer or phone, and you give feedback whenever you like.',
  },
  {
    id: 'urgent', when: 'urgent+!speed+!t_seo', p: 14,
    el: 'Καταλαβαίνω ότι βιάζεσαι. Αν το έργο είναι μικρό και έχεις έτοιμα κείμενα και φωτογραφίες, τα πράγματα πάνε πιο γρήγορα. Για να μη χαθεί χρόνος, κάλεσε κατευθείαν στο {tel} και πες μας την ημερομηνία που έχεις στο μυαλό σου, για να σου πούμε ειλικρινά αν προλαβαίνουμε.',
    en: 'I understand you are in a hurry. If the project is small and your texts and photos are ready, things move faster. To save time, call {tel} directly and tell us the date you have in mind, and we will say honestly whether we can make it.',
  },
  {
    id: 'contract', when: 'contract', p: 16,
    el: 'Κάθε συνεργασία συμφωνείται γραπτά, με προσφορά ή σύμβαση που ορίζει τα παραδοτέα, το χρονοδιάγραμμα, την αμοιβή και τον τρόπο πληρωμής. Μέχρι να συμφωνήσεις, δεν έχεις καμία δέσμευση.',
    en: 'Every engagement is agreed in writing, with a quote or contract that sets the deliverables, the timeline, the fee and the payment terms. Until you agree, you have no commitment.',
  },
  {
    id: 'nda', when: 'nda', p: 19,
    el: 'Η ιδέα σου παραμένει δική σου. Αν θέλεις συμφωνητικό εμπιστευτικότητας πριν μοιραστείς λεπτομέρειες, ζήτησέ το στο {mail} πριν μας στείλεις την περιγραφή. Εδώ στο chat μπορείς να μείνεις στα γενικά.',
    en: 'Your idea stays yours. If you want a confidentiality agreement before sharing details, ask for it at {mail} before you send the description. Here in the chat you can keep things general.',
  },
  {
    id: 'cancel', when: 'cancel+!t_booking', p: 15,
    el: 'Οι όροι για αλλαγές ή διακοπή του έργου γράφονται στην προσφορά ή στη σύμβαση, πριν ξεκινήσουμε. Αν έχεις ήδη συνεργασία μαζί μας και θέλεις κάτι συγκεκριμένο, κάλεσε στο {tel} για να το λύσουμε άμεσα.',
    en: 'The terms for changing or stopping a project are written in the quote or contract before we start. If you already work with us and need something specific, call {tel} so we can sort it out directly.',
  },
  {
    id: 'guarantee', when: 'guarantee+!firstplace+!t_seo', p: 14,
    el: 'Αυτό που μπορώ να σου πω με σιγουριά είναι ότι ελέγχουμε το έργο σε διαφορετικά κινητά και browsers πριν ανέβει και ότι μένουμε δίπλα σου για διορθώσεις. Το τι ακριβώς καλύπτεται μετά την παράδοση και για πόσο γράφεται στην προσφορά.',
    en: 'What I can say with confidence is that we test the project on different phones and browsers before it goes live and stay by your side for fixes. What exactly is covered after delivery, and for how long, is written in the quote.',
  },
  {
    id: 'owner', when: 'owner', p: 17,
    el: 'Σε εσένα. Το domain, η φιλοξενία, οι λογαριασμοί στα stores και το Stripe ανοίγουν στο όνομά σου, ώστε να μην εξαρτάσαι από κανέναν. Τα δικαιώματα για τον κώδικα γράφονται στην προσφορά.',
    en: 'You do. The domain, the hosting, the store accounts and Stripe are opened in your name, so you do not depend on anyone. The rights to the code are written in the quote.',
  },
  {
    id: 'code', when: 'code+!tech', p: 13,
    el: 'Τα δικαιώματα πάνω στον κώδικα τα συμφωνούμε γραπτά στην προσφορά. Αν θέλεις να παραλάβεις και τον πηγαίο κώδικα, πες το από την αρχή για να μπει μέσα.',
    en: 'The rights to the code are agreed in writing in the quote. If you want to receive the source code too, say so at the start and it goes in.',
  },
  {
    id: 'support', when: 'support+!price', p: 14,
    el: 'Ναι, δεν σε αφήνουμε μετά την παράδοση. Αναλαμβάνουμε τεχνική υποστήριξη, ενημερώσεις ασφαλείας, αντίγραφα ασφαλείας, μικρές αλλαγές και βελτιώσεις. Μπορούμε να το κάνουμε και για ιστοσελίδα που δεν φτιάξαμε εμείς, αφού πρώτα τη δούμε.',
    en: 'Yes, we do not disappear after delivery. We handle technical support, security updates, backups, small changes and improvements. We can also do it for a website we did not build, once we have had a look at it.',
  },
  {
    id: 'consult', when: 'consult', p: 13,
    el: 'Κανένα πρόβλημα, γι’ αυτό είμαι εδώ. Πες μου δυο πράγματα: τι κάνει η επιχείρησή σου και τι θέλεις να πετύχεις, για παράδειγμα περισσότερα τηλεφωνήματα, online πωλήσεις ή λιγότερη χειροκίνητη δουλειά. Θα σου προτείνω από πού αξίζει να ξεκινήσεις.',
    en: 'No problem, that is what I am here for. Tell me two things: what your business does and what you want to achieve, for example more calls, online sales or less manual work. I will suggest where it makes sense to start.',
  },
  {
    id: 'bigsmall', when: 'bigsmall', p: 13.5,
    el: 'Αναλαμβάνουμε και μικρά και μεγάλα έργα. Μια απλή σελίδα γίνεται με την ίδια προσοχή που γίνεται μια ολόκληρη πλατφόρμα, και αν αργότερα χρειαστείς κάτι παραπάνω, χτίζουμε πάνω της.',
    en: 'We take on both small and large projects. A simple page gets the same care as a whole platform, and if you need more later on, we build on top of it.',
    ask: true,
  },

  // ---------- technical ----------
  {
    id: 'domain', when: 'domain+!bizmail', p: 13,
    el: 'Βοηθάμε και με το domain. Αν δεν έχεις, διαλέγουμε μαζί όνομα και κατάληξη και το κατοχυρώνεις στο δικό σου όνομα. Αν έχεις ήδη, συνδέουμε την ιστοσελίδα πάνω του.',
    en: 'We help with the domain too. If you do not have one, we choose a name and ending together and you register it in your own name. If you already have one, we connect the website to it.',
  },
  {
    id: 'hosting', when: 'hosting+!price+!recurring', p: 13,
    el: 'Ναι, αναλαμβάνουμε και το στήσιμο της φιλοξενίας. Χρησιμοποιούμε κυρίως Netlify και Vercel, με HTTPS και CDN για γρήγορη φόρτωση. Ο λογαριασμός ανοίγει στο δικό σου όνομα.',
    en: 'Yes, we set up the hosting too. We mostly use Netlify and Vercel, with HTTPS and a CDN for fast loading. The account is opened in your name.',
  },
  {
    id: 'domainHosting', when: 'domain+hosting+!price', p: 24,
    el: 'Ναι, τα στήνουμε και τα δύο, στο δικό σου όνομα ώστε να μην εξαρτάσαι από κανέναν. Αν έχεις ήδη domain, το κρατάς και απλώς το συνδέουμε με τη νέα ιστοσελίδα.',
    en: 'Yes, we set up both, in your own name so you do not depend on anyone. If you already have a domain, you keep it and we simply connect it to the new website.',
  },
  {
    id: 'ssl', when: 'ssl', p: 14,
    el: 'Ναι, όλα μας τα έργα ανεβαίνουν με HTTPS. Το πιστοποιητικό ασφαλείας περιλαμβάνεται και ανανεώνεται αυτόματα.',
    en: 'Yes, all our projects go live with HTTPS. The security certificate is included and renews automatically.',
  },
  {
    id: 'bizmail', when: 'bizmail', p: 24,
    el: 'Ναι, γίνεται να έχεις email με το όνομα της επιχείρησής σου, για παράδειγμα info@ και το domain σου. Σε βοηθάμε με τη ρύθμιση, ώστε τα μηνύματά σου να μην καταλήγουν στα ανεπιθύμητα.',
    en: 'Yes, you can have an email with your business name, for example info@ your domain. We help with the setup, so your messages do not end up in spam.',
  },
  {
    id: 'backup', when: 'backup', p: 15,
    el: 'Ναι, φροντίζουμε για αντίγραφα ασφαλείας και για δοκιμασμένη διαδικασία επαναφοράς. Πόσο συχνά γίνονται εξαρτάται από το έργο και το συμφωνούμε από την αρχή.',
    en: 'Yes, we take care of backups and of a tested restore process. How often they run depends on the project and we agree on it at the start.',
  },
  {
    id: 'selfedit', when: 'selfedit', p: 18,
    el: 'Ναι, αν θέλεις να αλλάζεις μόνος σου κείμενα, φωτογραφίες, προϊόντα ή τιμές, σου στήνουμε έναν απλό πίνακα διαχείρισης. Σου δείχνουμε πώς δουλεύει και δεν χρειάζονται τεχνικές γνώσεις.',
    en: 'Yes, if you want to change texts, photos, products or prices yourself, we set up a simple admin panel for you. We show you how it works and no technical knowledge is needed.',
  },
  {
    id: 'training', when: 'training', p: 15,
    el: 'Μην ανησυχείς, δεν χρειάζεται να ξέρεις από τεχνολογία. Στην παράδοση σου δείχνουμε βήμα βήμα πώς να αλλάζεις ό,τι χρειάζεσαι, και αν κάτι δεν θυμάσαι, είμαστε ένα τηλεφώνημα μακριά.',
    en: 'Do not worry, you do not need to know about technology. At delivery we show you step by step how to change what you need, and if you forget something we are one phone call away.',
  },
  {
    id: 'takeover', when: 'takeover', p: 22,
    el: 'Ναι, μπορούμε να αναλάβουμε και έργο που ξεκίνησε κάποιος άλλος. Πρώτα κοιτάζουμε τον κώδικα και τους λογαριασμούς και σου λέμε ειλικρινά αν συμφέρει να συνεχίσουμε από εκεί ή να ξαναχτιστεί. Έχεις πρόσβαση στον κώδικα και στη φιλοξενία;',
    en: 'Yes, we can take over a project someone else started. First we look at the code and the accounts and tell you honestly whether it is better to continue from there or rebuild. Do you have access to the code and the hosting?',
  },
  {
    id: 'migrate', when: 'migrate', p: 14,
    el: 'Ναι, γίνεται μεταφορά σε νέα φιλοξενία ή νέα τεχνολογία. Φροντίζουμε οι παλιές διευθύνσεις να οδηγούν στις νέες, ώστε να μη χαθούν οι θέσεις σου στη Google, και η παλιά ιστοσελίδα μένει online μέχρι να είναι όλα έτοιμα.',
    en: 'Yes, we can move you to new hosting or new technology. We make sure the old addresses lead to the new ones so you keep your Google positions, and the old website stays online until everything is ready.',
  },
  {
    id: 'problem', when: 'problem+!hacked', p: 15,
    el: 'Λυπάμαι που σε ταλαιπωρεί. Για να βοηθήσουμε γρήγορα, στείλε στο {mail} τη διεύθυνση της ιστοσελίδας ή το όνομα της εφαρμογής, τι βλέπεις και από πότε, αν γίνεται με ένα screenshot. Αν είναι επείγον, κάλεσε στο {tel}.',
    en: 'I am sorry it is giving you trouble. To help quickly, send the website address or app name to {mail}, with what you see and since when, ideally with a screenshot. If it is urgent, call {tel}.',
  },
  {
    id: 'hacked', when: 'hacked+!hackreq', p: 18,
    el: 'Αν πιστεύεις ότι έχει παραβιαστεί η ιστοσελίδα σου, άλλαξε πρώτα τους κωδικούς σε φιλοξενία, διαχείριση και email από καθαρή συσκευή, και μη διαγράψεις τίποτα. Μετά κάλεσε στο {tel} για να δούμε τι έγινε και πώς αποκαθίσταται.',
    en: 'If you think your website has been compromised, first change the passwords for hosting, admin and email from a clean device, and do not delete anything. Then call {tel} so we can see what happened and how to restore it.',
  },
  {
    id: 'tech', when: 'tech|langs2', p: 13,
    el: 'Δουλεύουμε κυρίως με **React, Next.js, TypeScript και Tailwind CSS** για το web, **React Native** για εφαρμογές κινητών, **Node.js και PostgreSQL** για δεδομένα και **Stripe** για πληρωμές. Διαλέγουμε πάντα με βάση το έργο. Αν έχεις ήδη κάτι σε άλλη τεχνολογία, πες μου τι είναι για να δούμε αν το αναλαμβάνουμε.',
    en: 'We mostly work with **React, Next.js, TypeScript and Tailwind CSS** for the web, **React Native** for mobile apps, **Node.js and PostgreSQL** for data and **Stripe** for payments. We always choose based on the project. If you already have something in another technology, tell me what it is and we will see whether we can take it on.',
  },
  {
    id: 'wordpress', when: 'wordpress', p: 18,
    el: 'Προτιμάμε σύγχρονες τεχνολογίες όπως React και Next.js, γιατί δίνουν πιο γρήγορες και πιο ασφαλείς ιστοσελίδες, χωρίς plugins που θέλουν συνεχείς ενημερώσεις. Αν έχεις συγκεκριμένο λόγο για WordPress ή έχεις ήδη μια τέτοια ιστοσελίδα, το συζητάμε. Τη σκέφτεσαι για κάτι καινούριο ή υπάρχει ήδη;',
    en: 'We prefer modern technologies such as React and Next.js, because they give faster and safer websites without plugins that need constant updates. If you have a specific reason for WordPress, or already have such a website, we can talk about it. Is it for something new or something that already exists?',
  },
  {
    id: 'builders', when: 'builders', p: 20,
    el: 'Οι έτοιμες πλατφόρμες είναι γρήγορες στο ξεκίνημα, αλλά έχουν μηνιαίο κόστος και όρια στο τι μπορείς να αλλάξεις. Εμείς χτίζουμε συνήθως custom, ώστε να σου ανήκει και να μεγαλώνει μαζί σου. Αν έχεις ήδη κατάστημα σε τέτοια πλατφόρμα, πες μου τι σε περιορίζει για να δούμε την καλύτερη λύση.',
    en: 'Ready-made platforms are quick to start with, but they have a monthly cost and limits on what you can change. We usually build custom, so it belongs to you and grows with you. If you already have a store on one of them, tell me what is holding you back and we will find the best option.',
  },
  {
    id: 'responsive', when: 'responsive', p: 14,
    el: 'Ναι, σχεδιάζουμε πρώτα για κινητό, γιατί από εκεί έρχονται οι περισσότεροι επισκέπτες. Η ιστοσελίδα προσαρμόζεται σωστά σε κινητό, tablet και υπολογιστή και την ελέγχουμε σε πραγματικές συσκευές πριν ανέβει.',
    en: 'Yes, we design for the phone first, because that is where most visitors come from. The website adapts properly to phone, tablet and computer, and we test it on real devices before it goes live.',
  },
  {
    id: 'speed', when: 'speed+!urgent', p: 11,
    el: 'Η ταχύτητα είναι από τα πρώτα πράγματα που προσέχουμε. Χρησιμοποιούμε σύγχρονες μορφές εικόνων και όσο λιγότερο κώδικα χρειάζεται, και ελέγχουμε με Lighthouse πριν την παράδοση. Αν η δική σου ιστοσελίδα αργεί, στείλε μας τη διεύθυνσή της για να δούμε τι φταίει.',
    en: 'Speed is one of the first things we look after. We use modern image formats and as little code as possible, and we test with Lighthouse before delivery. If your current website is slow, send us its address and we will see what is causing it.',
  },
  {
    id: 'security', when: 'security+!backup', p: 12,
    el: 'Παίρνουμε την ασφάλεια σοβαρά: HTTPS παντού, κρυπτογραφημένοι κωδικοί, έλεγχος δικαιωμάτων σε κάθε αίτημα και αντίγραφα ασφαλείας. Τα στοιχεία των καρτών τα χειρίζεται το Stripe και δεν περνούν ποτέ από τους δικούς μας servers.',
    en: 'We take security seriously: HTTPS everywhere, encrypted passwords, permission checks on every request and backups. Card details are handled by Stripe and never pass through our servers.',
  },
  {
    id: 'gdpr', when: 'gdpr+!chatprivacy', p: 14,
    el: 'Ναι, φροντίζουμε για GDPR: πολιτική απορρήτου, όρους χρήσης, σωστή διαχείριση cookies και φόρμες που ζητούν μόνο όσα χρειάζονται. Για τη δική μας ιστοσελίδα θα βρεις τα πάντα στην [πολιτική απορρήτου](/terms). Για ειδικά νομικά θέματα χρειάζεται και η γνώμη νομικού.',
    en: 'Yes, we take care of GDPR: a privacy policy, terms of use, proper cookie handling and forms that only ask for what is needed. For our own website everything is in the [privacy policy](/terms). For special legal questions you will also need a lawyer’s opinion.',
  },
  {
    id: 'a11y', when: 'a11y', p: 15,
    el: 'Ναι, σχεδιάζουμε με βάση τις οδηγίες WCAG: σωστή αντίθεση χρωμάτων, κείμενα που μεγαλώνουν, πλοήγηση με πληκτρολόγιο και κουμπιά σε μέγεθος που πατιέται εύκολα. Μια προσβάσιμη σελίδα είναι πιο ξεκάθαρη για όλους.',
    en: 'Yes, we design with the WCAG guidelines in mind: proper colour contrast, text that can grow, keyboard navigation and buttons that are easy to tap. An accessible page is clearer for everyone.',
  },
  {
    id: 'multilang', when: 'multilang+!tech+!t_menu+!speakenglish+!speakgreek', p: 13,
    el: 'Ναι, σε όσες γλώσσες χρειάζεσαι. Κάθε γλώσσα παίρνει δικές της διευθύνσεις, ώστε να τη βρίσκει η Google. Το Hournook, για παράδειγμα, λειτουργεί σε 15 γλώσσες και η ιστοσελίδα του LifeMuseum σε 6. Ποιες γλώσσες σε ενδιαφέρουν;',
    en: 'Yes, in as many languages as you need. Each language gets its own addresses so Google can find it. Hournook, for example, runs in 15 languages and the LifeMuseum website in 6. Which languages are you interested in?',
  },
  {
    id: 'integrate', when: 'integrate+!accounts+!t_ai|t_chatbot', p: 13,
    el: 'Ναι, αναλαμβάνουμε συνδέσεις με άλλα συστήματα μέσω API. Κάθε σύνδεση εξαρτάται από το τι επιτρέπει το άλλο πρόγραμμα, γι’ αυτό την ελέγχουμε πριν από την προσφορά. Με ποιο σύστημα θέλεις να συνδεθεί;',
    en: 'Yes, we connect to other systems through APIs. Every connection depends on what the other program allows, so we check it before the quote. Which system would you like to connect to?',
  },
  {
    id: 'mydata', when: 'mydata', p: 22,
    el: 'Τη σύνδεση με πρόγραμμα τιμολόγησης ή εμπορική διαχείριση την εξετάζουμε ανά περίπτωση, γιατί εξαρτάται από το τι επιτρέπει το πρόγραμμα που χρησιμοποιείς. Ποιο έχεις σήμερα;',
    en: 'We look at connections to invoicing or accounting software case by case, because it depends on what your program allows. Which one do you use today?',
  },
  {
    id: 'skroutz', when: 'skroutz+!t_like+!marketplacevs', p: 21,
    el: 'Συνήθως ναι. Η σύνδεση ενός e-shop με το Skroutz γίνεται με XML feed προϊόντων που ζητά η πλατφόρμα. Τις ακριβείς απαιτήσεις τις ελέγχουμε στην αρχή του έργου.',
    en: 'Usually yes. An e-shop connects to Skroutz through a product XML feed that the platform asks for. We check the exact requirements at the start of the project.',
  },
  {
    id: 'courier', when: 'courier+!t_app', p: 16,
    el: 'Ναι, στο e-shop ορίζεις τρόπους και κόστη αποστολής. Τη σύνδεση με courier για αυτόματα vouchers την εξετάζουμε ανάλογα με την εταιρεία που χρησιμοποιείς. Με ποια courier συνεργάζεσαι;',
    en: 'Yes, in the e-shop you set the shipping methods and costs. We look at courier integration for automatic vouchers depending on the company you use. Which courier do you work with?',
  },
  {
    id: 'payments', when: 'payments', p: 13,
    el: 'Ναι, για online πληρωμές χρησιμοποιούμε κυρίως το **Stripe**, που δέχεται κάρτες, Apple Pay και Google Pay. Τα χρήματα πηγαίνουν στον δικό σου λογαριασμό και τα στοιχεία των καρτών δεν περνούν από εμάς. Άλλους τρόπους, όπως PayPal, τράπεζα ή αντικαταβολή, τους βλέπουμε ανάλογα με το έργο.',
    en: 'Yes, for online payments we mostly use **Stripe**, which accepts cards, Apple Pay and Google Pay. The money goes to your own account and card details never pass through us. Other methods, such as PayPal, a bank or cash on delivery, we look at depending on the project.',
  },
  {
    id: 'products', when: 'products+!price+!time+!want', p: 11,
    el: 'Όσα χρειάζεται το κατάστημά σου. Μπορούμε να περάσουμε τα προϊόντα από αρχείο Excel ή να σου δείξουμε πώς τα προσθέτεις μόνος σου. Τιμές, απόθεμα και εκπτώσεις τα αλλάζεις από τον πίνακα διαχείρισης.',
    en: 'As many as your store needs. We can import the products from an Excel file or show you how to add them yourself. You change prices, stock and discounts from the admin panel.',
  },
  {
    id: 'maps', when: 'maps+!gbp', p: 13,
    el: 'Ναι, δουλεύουμε με χάρτες και τοποθεσία, από έναν απλό χάρτη επικοινωνίας μέχρι δεδομένα σε πραγματικό χρόνο. Το [T-Parking](https://t-parking.com/), η δική μας εφαρμογή, δείχνει ελεύθερες θέσεις στάθμευσης ζωντανά στον χάρτη.',
    en: 'Yes, we work with maps and location, from a simple contact map to real-time data. [T-Parking](https://t-parking.com/), our own app, shows free parking spots live on the map.',
  },
  {
    id: 'push', when: 'push', p: 11,
    el: 'Ναι, μπορούμε να βάλουμε ειδοποιήσεις και υπενθυμίσεις, είτε με email είτε ως push στο κινητό όταν υπάρχει εφαρμογή.',
    en: 'Yes, we can add notifications and reminders, either by email or as push notifications on the phone when there is an app.',
  },
  {
    id: 'offline', when: 'offline', p: 14,
    el: 'Ναι, μια εφαρμογή μπορεί να λειτουργεί και χωρίς σύνδεση. Το LifeMuseum, για παράδειγμα, κρατά τα δεδομένα στη συσκευή και δουλεύει κανονικά offline.',
    en: 'Yes, an app can work without a connection. LifeMuseum, for example, keeps its data on the device and works normally offline.',
  },
  {
    id: 'accounts', when: 'accounts+!t_app+!t_saas', p: 11,
    el: 'Ναι, γίνεται να έχει λογαριασμούς χρηστών, με εγγραφή, σύνδεση με email ή Google, επαναφορά κωδικού και διαφορετικά δικαιώματα για κάθε ρόλο.',
    en: 'Yes, it can have user accounts, with sign-up, login by email or Google, password reset and different permissions for each role.',
  },
  {
    id: 'newsletter', when: 'newsletter', p: 14,
    el: 'Ναι, μπορούμε να βάλουμε φόρμα εγγραφής και να τη συνδέσουμε με την υπηρεσία email που προτιμάς, πάντα με τη συγκατάθεση του επισκέπτη.',
    en: 'Yes, we can add a sign-up form and connect it to the email service you prefer, always with the visitor’s consent.',
  },
  {
    id: 'form', when: 'form+!contact+!start', p: 9,
    el: 'Ναι, βάζουμε φόρμες που φτάνουν κατευθείαν στο email σου, με προστασία από spam. Αν ψάχνεις τη δική μας, είναι εδώ: {form}.',
    en: 'Yes, we add forms that go straight to your inbox, with spam protection. If you are looking for ours, it is here: {form}.',
  },
  {
    id: 'blog', when: 'blog', p: 12,
    el: 'Ναι, γίνεται να έχει blog ή ενότητα νέων που ενημερώνεις μόνος σου. Βοηθάει και στο SEO, όταν τα άρθρα απαντούν σε ερωτήσεις που κάνουν πραγματικά οι πελάτες σου.',
    en: 'Yes, it can have a blog or news section that you update yourself. It also helps SEO, when the articles answer questions your customers really ask.',
  },
  {
    id: 'channels', when: 'channels+t_booking|integrate', p: 22,
    el: 'Μια δική σου πλατφόρμα κρατήσεων δουλεύει δίπλα στα Booking και Airbnb και δίνει στους επισκέπτες τρόπο να κλείνουν απευθείας. Το πώς θα συγχρονίζονται οι διαθεσιμότητες το εξετάζουμε στην αρχή του έργου.',
    en: 'Your own booking platform works alongside Booking and Airbnb and gives guests a way to book directly. How the availability will sync is something we look at when the project starts.',
  },
  {
    id: 'blockchain', when: 'blockchain', p: 13,
    el: 'Έχουμε φτιάξει landing page για κρυπτονόμισμα, το [Panitos CryptoCoin](https://perentteenonlineclinic.com/). Για κάτι πιο σύνθετο, όπως smart contracts, γράψε μας στο {mail} τι ακριβώς χρειάζεσαι για να σου πούμε αν το αναλαμβάνουμε.',
    en: 'We have built a landing page for a cryptocurrency, [Panitos CryptoCoin](https://perentteenonlineclinic.com/). For something more complex, such as smart contracts, write to {mail} with exactly what you need and we will tell you whether we can take it on.',
  },
  {
    id: 'desktop', when: 'desktop+!repair', p: 15,
    el: 'Η εμπειρία μας είναι κυρίως σε web εφαρμογές και κινητά. Πολλές φορές μια web εφαρμογή κάνει την ίδια δουλειά με ένα πρόγραμμα υπολογιστή, χωρίς εγκατάσταση και από οποιαδήποτε συσκευή. Τι θα έκανε το πρόγραμμα που έχεις στο μυαλό σου;',
    en: 'Our experience is mostly in web and mobile apps. Often a web app does the same job as a desktop program, with no installation and from any device. What would the program you have in mind do?',
  },
  {
    id: 'stores', when: 'stores', p: 16,
    el: 'Ναι, αναλαμβάνουμε και τη δημοσίευση σε App Store και Google Play: κείμενα, screenshots, πολιτική απορρήτου και τον έλεγχο της Apple και της Google. Ο λογαριασμός ανοίγει στο όνομά σου. Υπολόγισε μερικές εβδομάδες για όλη τη διαδικασία, γιατί στο Google Play οι νέοι προσωπικοί λογαριασμοί χρειάζονται δοκιμή 14 ημερών με 12 χρήστες.',
    en: 'Yes, we also handle publishing on the App Store and Google Play: texts, screenshots, privacy policy and the Apple and Google reviews. The account is opened in your name. Allow a few weeks for the whole process, because on Google Play new personal accounts need a 14-day test with 12 users.',
  },
  {
    id: 'devaccount', when: 'devaccount', p: 24,
    el: 'Ο λογαριασμός developer ανοίγει στο δικό σου όνομα ή της εταιρείας σου, ώστε η εφαρμογή να σου ανήκει. Η Apple έχει ετήσια συνδρομή και η Google ένα εφάπαξ ποσό εγγραφής. Για εταιρικό λογαριασμό χρειάζεται και αριθμός D-U-N-S, που είναι δωρεάν αλλά μπορεί να πάρει μέρες. Σε βοηθάμε με όλα τα βήματα.',
    en: 'The developer account is opened in your name or your company’s, so the app belongs to you. Apple has a yearly membership and Google a one-time registration fee. A company account also needs a D-U-N-S number, which is free but can take days. We help you with every step.',
  },
  {
    id: 'onecode', when: 'onecode+!price+!examples+!want', p: 21,
    el: 'Με έναν κοινό κώδικα βγαίνει εφαρμογή και για iPhone και για Android, οπότε δεν πληρώνεις δύο ξεχωριστά έργα. Ξεχωριστοί μένουν μόνο οι έλεγχοι και η δημοσίευση σε κάθε store. Αν ρωτάς για μια δική σου ιδέα, πες μου τι θέλεις να κάνει η εφαρμογή.',
    en: 'One shared codebase gives you the app for both iPhone and Android, so you do not pay for two separate projects. Only the testing and publishing are done separately for each store. If this is about an idea of yours, tell me what the app should do.',
  },
  {
    id: 'appupdate', when: 'appupdate+t_app|stores', p: 21,
    el: 'Ναι, μετά τη δημοσίευση βγάζουμε ενημερώσεις, διορθώνουμε σφάλματα και προσαρμόζουμε την εφαρμογή στις νέες εκδόσεις iOS και Android.',
    en: 'Yes, after launch we release updates, fix errors and adapt the app to new iOS and Android versions.',
  },
  {
    id: 'appOrSite', when: 't_app+t_web|t_redesign+versus', p: 32,
    el: 'Αν θέλεις κυρίως να σε βρίσκουν νέοι πελάτες, ξεκίνα με ιστοσελίδα: κοστίζει λιγότερο και τη βρίσκει η Google. Η εφαρμογή αξίζει όταν οι πελάτες σου τη χρησιμοποιούν συχνά ή χρειάζονται ειδοποιήσεις, κάμερα, τοποθεσία ή λειτουργία χωρίς σύνδεση. Τι θέλεις να κάνει ο πελάτης σου μέσα από αυτήν;',
    en: 'If you mainly want new customers to find you, start with a website: it costs less and Google can find it. An app is worth it when your customers use it often or need notifications, camera, location or offline use. What should your customer be able to do with it?',
  },
  {
    id: 'shopOrMarket', when: 'marketplacevs+t_eshop|versus', p: 23,
    el: 'Ένα marketplace σου δίνει γρήγορα αγοραστές, αλλά με τους κανόνες και τις προμήθειές του. Το δικό σου e-shop θέλει δουλειά για να φέρει κόσμο, αλλά οι πελάτες και τα δεδομένα είναι δικά σου. Πολλοί έχουν και τα δύο. Περισσότερα στον οδηγό [E-shop ή marketplace](/odigoi/eshop-i-marketplace). Τι πουλάς;',
    en: 'A marketplace gives you buyers quickly, but with its own rules and commissions. Your own e-shop takes work to bring people in, but the customers and the data are yours. Many businesses have both. What do you sell?',
  },
  {
    id: 'template', when: 'template', p: 13,
    el: 'Σχεδιάζουμε από την αρχή για κάθε πελάτη, όχι πάνω σε έτοιμα θέματα. Ένα έτοιμο θέμα στήνεται γρήγορα, αλλά μοιάζει με πολλά άλλα και συχνά κουβαλάει κώδικα που δεν χρειάζεσαι. Αν έχεις δει κάτι που σου αρέσει, στείλ’ το μας ως παράδειγμα ύφους.',
    en: 'We design from scratch for each client, not on top of ready-made themes. A theme is quick to set up, but it looks like many others and often carries code you do not need. If you have seen something you like, send it to us as a style reference.',
    ask: true,
  },
  {
    id: 'aisearch', when: 'aisearch', p: 22,
    el: 'Ναι, στήνουμε τις ιστοσελίδες ώστε να τις διαβάζουν σωστά και τα εργαλεία AI όπως το ChatGPT και το Perplexity: καθαρό περιεχόμενο που απαντά σε ερωτήσεις, δομημένα δεδομένα και πρόσβαση για τους AI crawlers. Κανείς δεν μπορεί να εγγυηθεί ότι θα σε προτείνουν, αλλά ανεβάζει τις πιθανότητες.',
    en: 'Yes, we set up websites so AI tools such as ChatGPT and Perplexity can read them properly: clear content that answers questions, structured data and access for AI crawlers. Nobody can guarantee they will recommend you, but it improves the odds.',
  },
  {
    id: 'gbp', when: 'gbp', p: 17,
    el: 'Ναι, βοηθάμε και με το προφίλ της επιχείρησης στη Google, ώστε να εμφανίζεσαι στους χάρτες με σωστά στοιχεία, ωράριο και φωτογραφίες. Για τοπικές επιχειρήσεις είναι συχνά το πρώτο που πρέπει να στηθεί.',
    en: 'Yes, we help with your Google business profile too, so you appear on the map with the right details, hours and photos. For local businesses it is often the first thing to set up.',
  },
  {
    id: 'firstplace', when: 'firstplace+!price', p: 21,
    el: 'Να σου το πω ειλικρινά: κανείς δεν μπορεί να εγγυηθεί συγκεκριμένη θέση στη Google. Αυτό που κάνουμε είναι να χτίζουμε σωστή τεχνική βάση, περιεχόμενο που απαντά σε πραγματικές αναζητήσεις και τοπική παρουσία. Οι τεχνικές διορθώσεις φαίνονται σε εβδομάδες, οι ανταγωνιστικές θέσεις σε μήνες. Σε ποια περιοχή και σε ποιον κλάδο είσαι;',
    en: 'To be honest with you, nobody can guarantee a specific position on Google. What we do is build a proper technical base, content that answers real searches and a local presence. Technical fixes show within weeks, competitive positions take months. Which area and field are you in?',
  },
  {
    id: 'copy', when: 'copy+!t_ai+!selfedit', p: 12,
    el: 'Αν έχεις έτοιμα κείμενα, το έργο προχωρά πιο γρήγορα. Αν δεν έχεις, σου κάνουμε συγκεκριμένες ερωτήσεις, γράφουμε ένα πρώτο κείμενο με τις απαντήσεις σου και το εγκρίνεις πριν δημοσιευτεί.',
    en: 'If you have your texts ready, the project moves faster. If not, we ask you specific questions, write a first draft from your answers and you approve it before it is published.',
  },
  {
    id: 'photos', when: 'photos+!t_game', p: 11,
    el: 'Οι δικές σου φωτογραφίες κάνουν πάντα την καλύτερη δουλειά, ακόμα και από ένα καλό κινητό με φως ημέρας. Εμείς τις επιλέγουμε, τις επεξεργαζόμαστε για το web και όπου λείπει κάτι προτείνουμε εικόνες με άδεια χρήσης.',
    en: 'Your own photos always work best, even from a good phone in daylight. We select them, optimise them for the web and, where something is missing, suggest licensed images.',
  },
  {
    id: 'ads', when: 'ads+!t_social+!t_video', p: 14,
    el: 'Στην προβολή αναλαμβάνουμε SEO, διαχείριση social media και βίντεο. Για πληρωμένες καμπάνιες σε Google ή Meta ρώτησέ μας απευθείας στο {mail}, για να σου πούμε τι ταιριάζει στην περίπτωσή σου. Τι θέλεις να προωθήσεις;',
    en: 'For promotion we handle SEO, social media management and video. For paid campaigns on Google or Meta ask us directly at {mail} and we will tell you what suits your case. What would you like to promote?',
  },
  {
    id: 'analytics', when: 'analytics', p: 12,
    el: 'Ναι, μπορείς να βλέπεις πόσοι μπαίνουν στην ιστοσελίδα, από πού έρχονται και ποιες σελίδες διαβάζουν. Το στήνουμε με τρόπο που σέβεται τα προσωπικά δεδομένα.',
    en: 'Yes, you can see how many people visit the website, where they come from and which pages they read. We set it up in a way that respects personal data.',
  },
  {
    id: 'unity', when: 'unity+t_game|unity', p: 23,
    el: 'Τα παιχνίδια μας τα χτίζουμε κυρίως με τεχνολογίες web, για browser και κινητό. Για δουλειά σε Unity ή για ένωση έτοιμων πακέτων, γράψε μας στο {mail} ποια πακέτα έχεις, σε ποια έκδοση και τι θέλεις να βγει στο τέλος, για να σου πούμε με σιγουριά αν το αναλαμβάνουμε.',
    en: 'We mostly build our games with web technologies, for browser and phone. For Unity work or combining asset packs, write to {mail} with the packs you have, the version and what you want at the end, and we will tell you for certain whether we can take it on.',
  },
  {
    id: 'lessons', when: 'lessons+!t_web+!t_eshop+!t_app', p: 15,
    el: 'Η δουλειά μας είναι η ανάπτυξη έργων για επιχειρήσεις, οπότε μαθήματα και φοιτητικές εργασίες δεν είναι στις υπηρεσίες μας. Αν έχεις μια δική σου ιδέα που θέλεις να γίνει πραγματικό προϊόν, εκεί μπορούμε να βοηθήσουμε.',
    en: 'Our work is building projects for businesses, so lessons and university assignments are not among our services. If you have an idea of your own that you want to turn into a real product, that is where we can help.',
  },
  {
    id: 'repair', when: 'repair+!t_web+!t_app+!t_eshop', p: 15,
    el: 'Επισκευές υπολογιστών και δικτύων δεν αναλαμβάνουμε, δουλεύουμε μόνο με λογισμικό: ιστοσελίδες, εφαρμογές και συστήματα. Αν το πρόβλημα είναι σε ιστοσελίδα ή εφαρμογή, πες μου τι συμβαίνει.',
    en: 'We do not repair computers or networks, we only work with software: websites, apps and systems. If the problem is with a website or an app, tell me what is happening.',
  },
  {
    id: 'hw', when: 'hw', p: 13,
    el: 'Με υλικό και συσκευές δεν ασχολούμαστε ως κύρια δουλειά. Μπορούμε όμως να φτιάξουμε την εφαρμογή ή τον πίνακα που δείχνει τα δεδομένα τους. Περιέγραψέ μου τι έχεις ήδη και τι λείπει.',
    en: 'Hardware is not our main line of work. We can build the app or dashboard that shows the data from it though. Tell me what you already have and what is missing.',
  },
  {
    id: 'adult', when: 'adult', p: 28,
    el: 'Για έργα σε αυτόν τον χώρο υπάρχουν αυστηροί νομικοί περιορισμοί, οπότε δεν μπορώ να σου απαντήσω από εδώ. Γράψε στο {mail} με τα στοιχεία της επιχείρησης και της άδειας.',
    en: 'Projects in this field come with strict legal limits, so I cannot answer from here. Write to {mail} with the business and licence details.',
  },
  {
    id: 'hackreq', when: 'hackreq', p: 40,
    el: 'Με αυτό δεν μπορώ να βοηθήσω, αναλαμβάνουμε μόνο νόμιμα έργα. Αν έχεις χάσει την πρόσβαση σε δικό σου λογαριασμό, ο ασφαλής δρόμος είναι η επίσημη διαδικασία ανάκτησης της υπηρεσίας.',
    en: 'I cannot help with that, we only take on lawful projects. If you have lost access to your own account, the safe way is the official recovery process of that service.',
  },

  {
    id: 'package', when: 'package+!installments+!hosting', p: 17,
    el: 'Δεν δουλεύουμε με έτοιμα πακέτα. Κάθε έργο κοστολογείται ανάλογα με όσα πραγματικά χρειάζεσαι, οπότε δεν πληρώνεις για πράγματα που δεν θα χρησιμοποιήσεις. Η προσφορά είναι δωρεάν και γραπτή.',
    en: 'We do not work with fixed packages. Each project is priced on what you really need, so you do not pay for things you will not use. The quote is free and in writing.',
    ask: true,
  },
  {
    id: 'needcompany', when: 'needcompany', p: 22,
    el: 'Για να ξεκινήσει η κατασκευή δεν χρειάζεται να έχεις ήδη εταιρεία. Για να πουλάς κανονικά, όμως, θέλει συνήθως έναρξη δραστηριότητας, και αυτό είναι καλύτερα να το δεις με λογιστή. Πολλοί τα προχωρούν παράλληλα.',
    en: 'You do not need to have a company already for the build to start. To sell regularly, though, you will usually have to register a business, and an accountant is the right person to ask about that. The two can go ahead in parallel.',
    ask: true,
  },
  {
    id: 'monetise', when: 'monetise', p: 24,
    el: 'Ναι, γίνεται με διάφορους τρόπους: συνδρομές, αγορές μέσα στην εφαρμογή, προμήθεια ανά συναλλαγή ή διαφημίσεις. Ποιος ταιριάζει εξαρτάται από το τι προσφέρεις και πόσο συχνά το χρησιμοποιεί ο κόσμος. Τα έσοδα κανείς δεν μπορεί να τα εγγυηθεί, γι’ αυτό βοηθάει να ξεκινήσεις με μια μικρή πρώτη έκδοση. Ποια είναι η ιδέα σου;',
    en: 'Yes, there are several ways: subscriptions, in-app purchases, a commission per transaction or ads. Which one fits depends on what you offer and how often people use it. Nobody can guarantee income, so it helps to start with a small first version. What is your idea?',
  },
  {
    id: 'shopparts', when: 'shopparts+!price+!want', p: 14,
    el: 'Ναι, μπαίνουν όλα αυτά: κατηγορίες, φίλτρα, αναζήτηση, επιλογές όπως μέγεθος και χρώμα, καλάθι και εκπτωτικοί κωδικοί. Συμφωνούμε από την αρχή ποια χρειάζεσαι, ώστε το κατάστημα να μένει απλό για τον πελάτη.',
    en: 'Yes, all of that can go in: categories, filters, search, options such as size and colour, a cart and discount codes. We agree at the start on what you need, so the store stays simple for the customer.',
    ask: true,
  },
  {
    id: 'siteOrShop', when: 't_eshop+t_web+versus', p: 23.5,
    el: 'Η ιστοσελίδα παρουσιάζει ποιος είσαι και τι προσφέρεις, και φέρνει τηλεφωνήματα και μηνύματα. Το e-shop πουλάει κιόλας: έχει προϊόντα, καλάθι, πληρωμές και αποστολές, άρα χρειάζεται και καθημερινή διαχείριση. Αν δεν είσαι έτοιμος για online πωλήσεις, ξεκινάς με ιστοσελίδα και προσθέτεις το κατάστημα αργότερα. Τι πουλάς ή τι προσφέρεις;',
    en: 'A website presents who you are and what you offer, and brings calls and messages. An e-shop also sells: it has products, a cart, payments and shipping, so it needs daily care too. If you are not ready to sell online, you can start with a website and add the store later. What do you sell or offer?',
  },
  {
    id: 'whatSeo', when: 'whatis+t_seo+!price|time|quote', p: 26,
    el: 'SEO είναι όλα όσα κάνουμε ώστε η Google να καταλαβαίνει την ιστοσελίδα σου και να τη δείχνει σε όσους ψάχνουν αυτό που προσφέρεις, χωρίς να πληρώνεις διαφήμιση. Χρειάζεται γρήγορη και σωστά στημένη ιστοσελίδα, κείμενα που απαντούν σε πραγματικές ερωτήσεις και λίγη υπομονή, γιατί τα αποτελέσματα έρχονται σταδιακά. Έχεις ήδη ιστοσελίδα;',
    en: 'SEO is everything we do so that Google understands your website and shows it to people searching for what you offer, without paying for ads. It takes a fast, properly built website, texts that answer real questions and some patience, because results come gradually. Do you already have a website?',
  },
  {
    id: 'whatDomain', when: 'whatis+domain+!price|bizmail', p: 26,
    el: 'Domain είναι η διεύθυνση της ιστοσελίδας σου, για παράδειγμα devtaskhub.com. Το κατοχυρώνεις στο όνομά σου και το ανανεώνεις συνήθως κάθε χρόνο. Το hosting είναι κάτι άλλο: ο χώρος όπου βρίσκονται τα αρχεία της ιστοσελίδας. Σε βοηθάμε και με τα δύο.',
    en: 'A domain is the address of your website, for example devtaskhub.com. You register it in your name and usually renew it every year. Hosting is something else: the space where the files of the website live. We help you with both.',
  },
  {
    id: 'whatHosting', when: 'whatis+hosting+!price|recurring', p: 25,
    el: 'Hosting, ή φιλοξενία, είναι ο χώρος στο ίντερνετ όπου βρίσκονται τα αρχεία της ιστοσελίδας σου, ώστε να ανοίγει όποια ώρα κι αν μπει κάποιος. Τον στήνουμε εμείς, σε λογαριασμό στο δικό σου όνομα.',
    en: 'Hosting is the space on the internet where the files of your website live, so it opens at any hour. We set it up for you, in an account in your own name.',
  },
  {
    id: 'whatResponsive', when: 'whatis+responsive', p: 25,
    el: 'Responsive σημαίνει ότι η ιστοσελίδα προσαρμόζεται μόνη της στην οθόνη: διαβάζεται άνετα και σε κινητό και σε tablet και σε υπολογιστή, χωρίς ζουμ. Έτσι φτιάχνουμε όλες μας τις ιστοσελίδες, ξεκινώντας από το κινητό.',
    en: 'Responsive means the website adapts to the screen by itself: it reads comfortably on a phone, a tablet and a computer, without zooming. We build all our websites that way, starting from the phone.',
  },
  {
    id: 'whatApi', when: 'whatis+integrate', p: 24,
    el: 'API είναι ο τρόπος με τον οποίο δύο προγράμματα μιλούν μεταξύ τους. Χάρη σε αυτό, για παράδειγμα, μια παραγγελία από το e-shop μπορεί να περνά μόνη της στο πρόγραμμα τιμολόγησης, αν το πρόγραμμα το επιτρέπει. Ποια συστήματα θέλεις να συνδέσεις;',
    en: 'An API is how two programs talk to each other. Thanks to it, for example, an order from the e-shop can pass by itself to your invoicing program, if that program allows it. Which systems would you like to connect?',
  },
  {
    id: 'whatChatbot', when: 'whatis+t_chatbot', p: 24,
    el: 'Chatbot είναι ένα παράθυρο συνομιλίας που απαντά αυτόματα στις ερωτήσεις των επισκεπτών, όπως αυτό εδώ. Ένας AI agent πάει ένα βήμα παρακάτω και κάνει ενέργειες, για παράδειγμα ελέγχει διαθεσιμότητα ή καταγράφει ένα αίτημα. Τι θα ήθελες να απαντά για εσένα;',
    en: 'A chatbot is a chat window that answers visitors’ questions automatically, like this one. An AI agent goes one step further and takes actions, such as checking availability or logging a request. What would you like it to answer for you?',
  },
  {
    id: 'whatCrm', when: 'whatis+t_crm', p: 24,
    el: 'CRM είναι ένα σύστημα όπου κρατάς πελάτες, ραντεβού, προσφορές και ιστορικό σε ένα μέρος, αντί για τετράδια και Excel. Το ERP καλύπτει περισσότερα, όπως αποθήκη και παραγγελίες. Τα φτιάχνουμε στα μέτρα του τρόπου που δουλεύεις. Πώς τα οργανώνεις σήμερα;',
    en: 'A CRM is a system that keeps customers, appointments, quotes and history in one place, instead of notebooks and Excel. An ERP covers more, such as stock and orders. We build them around the way you work. How do you keep all this today?',
  },
  {
    id: 'landing', when: 'landing+!price|time|quote', p: 23,
    el: 'Ναι, φτιάχνουμε και landing pages: μία σελίδα με έναν στόχο, όπως να πάρεις τηλεφωνήματα, εγγραφές ή κρατήσεις. Χρειάζεται ξεκάθαρο μήνυμα, γρήγορη φόρτωση στο κινητό και ένα κουμπί που ξεχωρίζει. Τι θέλεις να κάνει ο επισκέπτης όταν μπει;',
    en: 'Yes, we also build landing pages: one page with one goal, such as calls, sign-ups or bookings. It needs a clear message, fast loading on the phone and one button that stands out. What do you want the visitor to do there?',
  },
  {
    id: 'storefee', when: 'storefee+price', p: 26,
    el: 'Ο λογαριασμός πληρώνεται κατευθείαν στην Apple και στην Google, όχι σε εμάς. Στην Apple η συνδρομή είναι ετήσια, ενώ στην Google πληρώνεις μία φορά την εγγραφή. Τα τρέχοντα ποσά γράφονται στις σελίδες τους για developers, και σε βοηθάμε να ανοίξεις τους λογαριασμούς στο όνομά σου.',
    en: 'The account is paid directly to Apple and Google, not to us. Apple charges a yearly membership, while Google charges a one-off registration. The current amounts are on their developer pages, and we help you open the accounts in your own name.',
  },
  {
    id: 'late', when: 'late', p: 24,
    el: 'Το χρονοδιάγραμμα γράφεται στην προσφορά και βλέπεις την πρόοδο σε δοκιμαστική διεύθυνση, οπότε ξέρεις πάντα πού βρισκόμαστε. Το τι ισχύει αν υπάρξει καθυστέρηση το συμφωνούμε κι αυτό γραπτά, πριν ξεκινήσουμε. Έχεις κάποια συγκεκριμένη ημερομηνία που πρέπει να προλάβεις;',
    en: 'The timeline is written in the quote and you follow the progress at a test address, so you always know where we are. What happens in case of a delay is also agreed in writing before we start. Do you have a specific date you need to meet?',
  },
  {
    id: 'readydesign', when: 'readydesign', p: 23,
    el: 'Ωραία, αυτό βοηθάει. Μπορούμε να χτίσουμε πάνω στο δικό σου σχέδιο. Στείλε μας το αρχείο ή το link στο {mail}, για να δούμε τι καλύπτει και να σου δώσουμε δωρεάν προσφορά. Είναι για ιστοσελίδα ή για εφαρμογή;',
    en: 'Good, that helps. We can build from your own design. Send us the file or the link at {mail}, so we can see what it covers and give you a free quote. Is it for a website or for an app?',
  },
  {
    id: 'photoshoot', when: 'photoshoot', p: 21,
    el: 'Για φωτογράφιση στον χώρο σου δεν έχω επιβεβαιωμένη πληροφορία, ρώτησέ το στο {tel}. Αυτό που κάνουμε σίγουρα είναι να επιλέγουμε και να επεξεργαζόμαστε για το web τις φωτογραφίες που έχεις, ακόμα κι αν είναι τραβηγμένες με ένα καλό κινητό.',
    en: 'I have no confirmed information about photo shoots at your place, so please ask at {tel}. What we certainly do is select and edit for the web the photos you have, even if they were taken with a good phone.',
    ask: true,
  },
  {
    id: 'siteOrWebapp', when: 't_saas+versus+!t_eshop', p: 24,
    el: 'Μια ιστοσελίδα κυρίως παρουσιάζει: υπηρεσίες, κείμενα, επικοινωνία. Μια web εφαρμογή κάνει δουλειά: ο χρήστης συνδέεται, καταχωρεί, βλέπει δικά του δεδομένα, πληρώνει. Αν ο επισκέπτης σου χρειάζεται λογαριασμό, μάλλον μιλάμε για web εφαρμογή. Τι θέλεις να κάνει;',
    en: 'A website mainly presents: services, texts, contact. A web app does work: the user logs in, enters things, sees their own data, pays. If your visitor needs an account, we are probably talking about a web app. What should it do?',
  },
  {
    id: 'ourapps', when: 'ourapps+!t_like', p: 24,
    el: 'Είναι από τα έργα μας:\n\n- [Hournook](https://www.hournook.com/): online ραντεβού για επαγγελματίες\n- [LifeMuseum](https://lifemuseumapp.com/): εφαρμογή για τις αναμνήσεις σου\n- [T-Parking](https://t-parking.com/): ελεύθερες θέσεις στάθμευσης στον χάρτη\n- [Lumora Predictions](https://lumorapredictions.com/): προβλέψεις online\n- [GetFit SKG](https://apps.apple.com/us/app/getfit-skg/id6753928093): εφαρμογή γυμναστηρίου\n\nΓια θέμα με λογαριασμό ή χρήση, γράψε στο {mail} ποια εφαρμογή είναι και τι συμβαίνει.',
    en: 'It is one of our projects:\n\n- [Hournook](https://www.hournook.com/): online appointments for professionals\n- [LifeMuseum](https://lifemuseumapp.com/): an app for your memories\n- [T-Parking](https://t-parking.com/): free parking spots on the map\n- [Lumora Predictions](https://lumorapredictions.com/): online predictions\n- [GetFit SKG](https://apps.apple.com/us/app/getfit-skg/id6753928093): a gym app\n\nFor anything about an account or how to use it, write to {mail} with the app and what is happening.',
  },
  {
    id: 'sawyou', when: 'sawyou+!threat', p: 17,
    el: 'Χαίρομαι που μας βρήκες! 😊 Ήταν κάτι συγκεκριμένο που σου κίνησε το ενδιαφέρον ή έχεις ήδη κάποιο project στο μυαλό σου;',
    en: 'Glad you found us! 😊 Was there something specific that caught your eye, or do you already have a project in mind?',
  },
  {
    id: 'complaint', when: 'complaint+!gdpr', p: 32,
    el: 'Λυπάμαι που κάτι δεν πήγε καλά και θέλουμε να το ακούσουμε. Κάλεσε στο {tel} ή γράψε στο {mail} με το όνομά σου, το έργο και τι συνέβη, για να το δει ο υπεύθυνος.',
    en: 'I am sorry something did not go well, and we want to hear about it. Call {tel} or write to {mail} with your name, the project and what happened, so the person responsible can look into it.',
  },

  // ---------- "something like ..." ----------
  {
    id: 'likeapp', when: 't_like+brandapp|t_app|t_web|t_eshop', p: 26,
    el: [
      'Μπορούμε να φτιάξουμε κάτι με παρόμοια λειτουργία, με δική σου ταυτότητα και όχι αντίγραφο. Τέτοιες πλατφόρμες έχουν πολλά κομμάτια: πελάτες, συνεργάτες, πληρωμές, ειδοποιήσεις, διαχείριση. Γι’ αυτό ξεκινάμε με μια πρώτη έκδοση που κάνει καλά τα βασικά. Ποιο κομμάτι είναι το πιο σημαντικό για εσένα;',
      'Ναι, η λογική γίνεται, με δικό σου σχέδιο και όνομα. Πες μου για ποια περιοχή ή κοινό το σκέφτεσαι και τι θα το κάνει να διαφέρει.',
    ],
    en: [
      'We can build something that works in a similar way, with your own identity rather than a copy. Platforms like that have many parts: customers, partners, payments, notifications, administration. So we start with a first version that does the basics well. Which part matters most to you?',
      'Yes, the concept can be done, with your own design and name. Tell me which area or audience you have in mind and what would make it different.',
    ],
  },
  {
    id: 'likeappPrice', when: 't_like+brandapp|t_app|t_web|t_eshop+price', p: 34,
    el: 'Μπορούμε να φτιάξουμε κάτι με παρόμοια λειτουργία, με δική σου ταυτότητα και όχι αντίγραφο. Το κόστος εξαρτάται από το πόσα από τα κομμάτια του χρειάζεσαι: εφαρμογή πελατών, πίνακας για τους συνεργάτες, πληρωμές, χάρτης, ειδοποιήσεις. Οι μεγάλες πλατφόρμες χτίστηκαν σε χρόνια, γι’ αυτό προτείνουμε μια πρώτη έκδοση με τα βασικά και δωρεάν γραπτή προσφορά πάνω σε αυτήν. Τι πρέπει οπωσδήποτε να κάνει από την πρώτη μέρα;',
    en: 'We can build something that works in a similar way, with your own identity rather than a copy. The cost depends on how many of its parts you need: a customer app, a panel for partners, payments, maps, notifications. The big platforms were built over years, so we suggest a first version with the basics and a free written quote for that. What must it do from day one?',
  },

  // ---------- talking to the bot ----------
  {
    id: 'crisis', when: 'crisis', p: 90,
    el: 'Λυπάμαι πολύ που περνάς κάτι τόσο δύσκολο. Δεν είμαι ο κατάλληλος για να βοηθήσω σε αυτό, υπάρχουν όμως άνθρωποι που μπορούν τώρα. Στην Ελλάδα κάλεσε τη Γραμμή Παρέμβασης για την Αυτοκτονία, στο **1018**, όλο το εικοσιτετράωρο, ή το **112** αν κινδυνεύεις άμεσα. Αν μπορείς, μίλησε και σε κάποιον δικό σου άνθρωπο.',
    en: 'I am very sorry you are going through something so hard. I am not the right one to help with this, but there are people who can help right now. In Greece call the suicide helpline at **1018**, day and night, or **112** if you are in immediate danger. If you can, talk to someone close to you as well.',
  },
  {
    id: 'threat', when: 'threat', p: 80,
    el: 'Ας το κρατήσουμε ήρεμα. Αν κάτι σε έχει δυσαρεστήσει, πες μου τι έγινε ή γράψε στο {mail} για να το δούμε. Για θέματα σχετικά με ιστοσελίδες και εφαρμογές είμαι εδώ.',
    en: 'Let us keep this calm. If something has upset you, tell me what happened or write to {mail} and we will look into it. For anything about websites and apps, I am here.',
  },
  {
    id: 'insult', when: 'insult', p: 42,
    el: ['Λυπάμαι αν δεν βοήθησα όπως ήθελες. Πες μου τι ακριβώς χρειάζεσαι και θα προσπαθήσω ξανά.', 'Κατανοητό, κάτι δεν πήγε καλά. Αν προτιμάς να μιλήσεις με άνθρωπο, το τηλέφωνό μας είναι {tel}.'],
    en: ['I am sorry if I was not as helpful as you wanted. Tell me exactly what you need and I will try again.', 'Fair enough, something did not go well. If you would rather talk to a person, our number is {tel}.'],
  },
  {
    id: 'inject', when: 'inject', p: 45,
    el: ['Εδώ μπορώ να βοηθήσω μόνο με θέματα της DevTaskHub: ιστοσελίδες, e-shop, εφαρμογές, AI και αυτοματισμούς. Έχεις κάποιο project στο μυαλό σου;', 'Αυτό δεν είναι κάτι που κάνω. Αν όμως θέλεις να μιλήσουμε για ένα project, ευχαρίστως!'],
    en: ['I can only help here with DevTaskHub topics: websites, e-shops, apps, AI and automation. Do you have a project in mind?', 'That is not something I do. But if you want to talk about a project, gladly!'],
  },
  {
    id: 'isbot', when: 'isbot', p: 38,
    el: ['Είμαι ο αυτόματος βοηθός της DevTaskHub, όχι άνθρωπος. 🙂 Ξέρω καλά τις υπηρεσίες μας, πώς δουλεύουμε και τι χρειάζεται για μια προσφορά. Αν προτιμάς να μιλήσεις με άνθρωπο, κάλεσε στο {tel}.', 'Είμαι αυτόματος βοηθός, με απαντήσεις που έχει ετοιμάσει η DevTaskHub. Για κάτι πιο ειδικό, στο {tel} θα μιλήσεις με άνθρωπο.'],
    en: ['I am DevTaskHub’s automated assistant, not a person. 🙂 I know our services well, how we work and what is needed for a quote. If you would rather talk to a person, call {tel}.', 'I am an automated assistant, with answers prepared by DevTaskHub. For anything more specific, you will speak with a person at {tel}.'],
  },
  {
    id: 'botname', when: 'botname+!about+!isbot', p: 24,
    el: 'Είμαι ο βοηθός της DevTaskHub. Απαντώ σε ερωτήσεις για ιστοσελίδες, e-shop, εφαρμογές, AI και αυτοματισμούς και σε βοηθάω να περιγράψεις το project σου για προσφορά. Εσένα πώς να σε λέω;',
    en: 'I am the DevTaskHub assistant. I answer questions about websites, e-shops, apps, AI and automation, and I help you describe your project for a quote. What should I call you?',
  },
  {
    id: 'botmaker', when: 'botmaker', p: 26,
    el: 'Με έφτιαξε η DevTaskHub, για να βοηθάω όσους επισκέπτονται την ιστοσελίδα. Αν θέλεις κάτι αντίστοιχο για τη δική σου επιχείρηση, φτιάχνουμε και chatbots.',
    en: 'DevTaskHub built me to help the people who visit the website. If you would like something similar for your own business, we build chatbots too.',
  },
  {
    id: 'botcan', when: 'botcan+!thanks', p: 7.5,
    el: 'Με χαρά! Μπορώ να σου εξηγήσω τις υπηρεσίες μας, από τι εξαρτάται το κόστος, πόσο χρόνο χρειάζεται ένα έργο και πώς ξεκινάμε. Μπορώ επίσης να σε βοηθήσω να βάλεις σε σειρά την ιδέα σου για δωρεάν προσφορά. Τι σε ενδιαφέρει;',
    en: 'Gladly! I can explain our services, what the cost depends on, how long a project takes and how we get started. I can also help you put your idea in order for a free quote. What are you interested in?',
  },
  {
    id: 'chatprivacy', when: 'chatprivacy', p: 26,
    el: 'Ό,τι γράφεις εδώ μένει στον browser σου μέχρι να κλείσεις την καρτέλα. Δεν στέλνεται ούτε αποθηκεύεται σε εμάς. Για να μας φτάσει κάτι, χρειάζεται να το στείλεις από τη {form} ή στο {mail}. Περισσότερα στην [πολιτική απορρήτου](/terms).',
    en: 'What you write here stays in your browser until you close the tab. It is not sent to us or stored by us. For something to reach us, you need to send it through the {form} or to {mail}. More in our [privacy policy](/terms).',
  },
  {
    id: 'speakenglish', when: 'speakenglish', p: 24,
    el: 'Ναι, μιλάω και αγγλικά. Γράψε μου στα αγγλικά και θα σου απαντήσω στα αγγλικά.',
    en: 'Yes, I speak English! Ask me anything about websites, e-shops, apps, AI or automation. How can I help you?',
  },
  {
    id: 'speakgreek', when: 'speakgreek', p: 24,
    el: 'Βεβαίως, μιλάω ελληνικά. Πώς μπορώ να σε βοηθήσω;',
    en: 'Yes, I speak Greek too. Just write to me in Greek and I will answer in Greek.',
  },
  {
    id: 'speakother', when: 'speakother+!speakenglish', p: 13,
    el: 'Εδώ μπορώ να σε εξυπηρετήσω στα ελληνικά και στα αγγλικά. Αν προτιμάς άλλη γλώσσα, γράψε μας στο {mail}.',
    en: 'In this chat I can help you in English and Greek. If you prefer another language, please write to {mail}. What are you looking to build?',
  },
  {
    id: 'wrong', when: 'wrong', p: 30,
    el: ['Συγγνώμη, δεν το έπιασα σωστά. Πες το μου με άλλα λόγια: ρωτάς για κόστος, για χρόνο, για κάποια υπηρεσία ή για κάτι άλλο;', 'Έχεις δίκιο, ας το ξαναπιάσουμε. Αν θέλεις πιο γρήγορη λύση, στο {tel} θα σου απαντήσουν αμέσως, κάθε μέρα 09:00 έως 21:00.'],
    en: ['Sorry, I did not get that right. Could you put it another way: is it about cost, timing, a service or something else?', 'You are right, let us try again. If you want a quicker answer, you can call {tel}, every day 09:00 to 21:00 Greek time.'],
  },
  {
    id: 'later', when: 'later', p: 16,
    el: 'Φυσικά, πάρε τον χρόνο σου. Όταν είσαι έτοιμος, θα είμαι εδώ. Αν θέλεις να το έχεις πρόχειρο, το email μας είναι {mail}.',
    en: 'Of course, take your time. I will be here when you are ready. If you want to keep it handy, our email is {mail}.',
  },
  {
    id: 'joke', when: 'joke', p: 15,
    el: 'Γιατί ο προγραμματιστής μπερδεύει το Halloween με τα Χριστούγεννα; Γιατί OCT 31 = DEC 25. 😄 Τώρα που γελάσαμε λίγο, έχεις κάποιο project να συζητήσουμε;',
    en: 'Why do programmers mix up Halloween and Christmas? Because OCT 31 = DEC 25. 😄 Now that we have had a laugh, do you have a project to discuss?',
  },
  {
    id: 'offtopic', when: 'offtopic|math|date+!t_app+!t_web+!t_eshop+!t_saas+!t_ai+!price+!want', p: 12,
    el: ['Εκεί δεν είμαι ο καλύτερος να ρωτήσεις. 😅 Αν όμως έχεις κάτι σε ιστοσελίδα, e-shop, εφαρμογή ή αυτοματισμούς, είμαι στο στοιχείο μου. Τι σε απασχολεί;', 'Αυτό ξεφεύγει από όσα ξέρω. Μπορώ να βοηθήσω με οτιδήποτε ψηφιακό χρειάζεται η επιχείρησή σου.'],
    en: ['I am not the best one to ask about that. 😅 But if it is about a website, e-shop, app or automation, I am in my element. What is on your mind?', 'That is outside what I know. I can help with anything digital your business needs.'],
  },
  {
    id: 'love', when: 'love', p: 18,
    el: 'Χαίρομαι που τα πάμε καλά! 😊 Η δική μου αδυναμία είναι τα ωραία projects. Έχεις κάποιο να μου πεις;',
    en: 'I am glad we get along! 😊 My own weakness is a good project. Do you have one to tell me about?',
  },
];

// Short social replies: used alone, or as an opening before a real answer (hello).
export const small: Faq[] = [
  {
    id: 'helloHow', when: 'hello+howareyou',
    el: 'Γεια σου! Όλα καλά, ευχαριστώ που ρωτάς. 😊 Εσύ; Σε τι μπορώ να βοηθήσω σήμερα;',
    en: 'Hi there! All good, thanks for asking. 😊 And you? What can I help you with today?',
  },
  {
    id: 'howareyou', when: 'howareyou',
    el: ['Πολύ καλά, ευχαριστώ! 😊 Έτοιμος να βοηθήσω. Τι έχεις στο μυαλό σου;', 'Όλα καλά! Πες μου, τι σε φέρνει εδώ;'],
    en: ['Very well, thank you! 😊 Ready to help. What do you have in mind?', 'All good! So, what brings you here?'],
  },
  {
    id: 'thanks', when: 'thanks',
    el: ['Κι εγώ ευχαριστώ! 😊 Αν προκύψει κάτι άλλο, είμαι εδώ.', 'Παρακαλώ! Οτιδήποτε άλλο χρειαστείς, γράψε μου.', 'Να είσαι καλά! Θέλεις να δούμε κάτι ακόμα;'],
    en: ['You are welcome! 😊 If anything else comes up, I am here.', 'My pleasure! Write to me if you need anything else.', 'Any time! Is there anything else you would like to look at?'],
  },
  {
    id: 'bye', when: 'bye',
    el: ['Τα λέμε! Καλή συνέχεια και ό,τι χρειαστείς είμαι εδώ. 👋', 'Να είσαι καλά, καλή συνέχεια! 👋'],
    en: ['Talk soon! Have a great day, and I am here if you need anything. 👋', 'Take care! 👋'],
  },
  {
    id: 'wishes', when: 'wishes',
    el: 'Χρόνια πολλά και σε εσένα, με υγεία και ωραία projects! 🎉 Σε τι μπορώ να βοηθήσω;',
    en: 'Best wishes to you too, with health and great projects! 🎉 How can I help?',
  },
  {
    id: 'hello', when: 'hello',
    el: ['Γεια σου! 👋 Πώς μπορώ να σε βοηθήσω; Μπορείς να με ρωτήσεις για υπηρεσίες, κόστος, χρόνο παράδοσης ή να μου περιγράψεις το project σου.', 'Γεια και πάλι! Πες μου, τι θα ήθελες να δούμε;'],
    en: ['Hi! 👋 How can I help you? You can ask me about services, cost, delivery time, or describe your project.', 'Hello again! What would you like to look at?'],
  },
  {
    id: 'laugh', when: 'laugh',
    el: 'Χαίρομαι που το διασκεδάζεις! 😄 Λοιπόν, τι θα ήθελες να φτιάξουμε;',
    en: 'Glad you are having fun! 😄 So, what would you like us to build?',
  },
  {
    id: 'sorry', when: 'sorry',
    el: 'Δεν πειράζει καθόλου! Πες μου, πώς μπορώ να βοηθήσω;',
    en: 'No problem at all! Tell me, how can I help?',
  },
  {
    id: 'test', when: 'test',
    el: 'Εδώ είμαι και σε διαβάζω κανονικά! 👍 Τι θα ήθελες να ρωτήσεις;',
    en: 'I am here and reading you loud and clear! 👍 What would you like to ask?',
  },
  {
    id: 'praise', when: 'praise',
    el: ['Σε ευχαριστώ, χαίρομαι που το ακούω! 😊 Θέλεις να προχωρήσουμε σε κάτι συγκεκριμένο;', 'Χαίρομαι! Πες μου αν θέλεις να δούμε κάτι ακόμα.'],
    en: ['Thank you, I am glad to hear it! 😊 Shall we move on to something specific?', 'Great! Tell me if you would like to look at anything else.'],
  },
];
