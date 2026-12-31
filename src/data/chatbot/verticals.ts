// Kinds of business the site chat recognises, and what is worth suggesting to each one.
// Projects named here are live and listed in src/data/work.ts.
import type { ChatLang } from './topics.ts';

export interface Vertical {
  id: string;
  /** same syntax as lexicon.ts */
  words: string;
  name: Record<ChatLang, string>;
  el: string;
  en: string;
}

export const verticals: Vertical[] = [
  {
    id: 'food',
    words: 'εστιατορι*, καφε, καφετερι*, ταβερν*, μπαρ, πιτσαρι*, σουβλατζιδ*, ψητοπωλ*, εστιασ*, φαγητο, φαγαδικ*, ζαχαροπλαστ*, φουρνο*, αρτοποι*, μεζεδοπωλ*, ουζερι, restaurant*, cafe, coffee shop, bar, tavern*, pizzeria, bakery, food business, catering, κεητερινγκ',
    name: { el: 'Εστίαση', en: 'Food and drinks' },
    el: 'Για χώρο εστίασης μετράνε κυρίως το μενού στο κινητό, οι φωτογραφίες, το ωράριο με χάρτη και η κράτηση τραπεζιού. Δες για παράδειγμα το ψηφιακό μενού [Η Αυλή στο Φάληρο](https://cerulean-swan-4f32ab.netlify.app/).',
    en: 'For a food business what matters most is the menu on the phone, good photos, opening hours with a map, and table booking. Have a look at the digital menu [Η Αυλή στο Φάληρο](https://cerulean-swan-4f32ab.netlify.app/).',
  },
  {
    id: 'stay',
    words: 'airbnb, booking com, ξενοδοχει*, καταλυμα*, ενοικιαζομεν* δωματι*, δωματια, βιλα, βιλες, ξενωνα*, βραχυχρονι*, σπιτια διακοπων, airbnb σπιτι, hotel*, villa*, rooms, apartments, guesthouse, holiday home*, accommodation, rental property',
    name: { el: 'Κατάλυμα', en: 'Accommodation' },
    el: 'Για κατάλυμα προτείνουμε gallery, ημερολόγιο διαθεσιμότητας και κρατήσεις ή αιτήματα απευθείας σε εσένα, χωρίς μεσάζοντα, συνήθως και σε δεύτερη γλώσσα. Έτσι φτιάξαμε το [Leonidion Houses](https://www.leonidionhouses.com/).',
    en: 'For accommodation we suggest a gallery, an availability calendar and bookings or enquiries sent straight to you, without a middleman, usually in a second language too. That is how we built [Leonidion Houses](https://www.leonidionhouses.com/).',
  },
  {
    id: 'psy',
    words: 'ψυχολογ*, ψυχοθεραπ*, συμβουλος ψυχικ*, psycholog*, therapist*, psychotherap*, counsel*',
    name: { el: 'Ψυχολόγος', en: 'Psychologist' },
    el: 'Έχουμε φτιάξει ιστοσελίδες για ψυχολόγους, όπως της [Μαρίας Σώνη](https://mariasoni.com/) και το [BETWEENMINDS](https://ismailipaola.com/) της Πάολας Ισμαΐλι. Χρειάζονται ήρεμο design, μία σελίδα για κάθε υπηρεσία, απαντήσεις για το πώς γίνεται η συνεδρία και εύκολο ραντεβού.',
    en: 'We have built websites for psychologists, such as [Maria Soni](https://mariasoni.com/) and [BETWEENMINDS](https://ismailipaola.com/) by Paola Ismaili. They need a calm design, one page per service, clear answers about how a session works and easy booking.',
  },
  {
    id: 'health',
    words: 'ιατρ*, γιατρ*, οδοντιατρ*, δερματολογ*, κλινικ*, φυσικοθεραπ*, διατροφολογ*, διαιτολογ*, παιδιατρ*, μικροβιολογ*, λογοθεραπ*, οφθαλμιατρ*, γυναικολογ*, κτηνιατρ*, φαρμακει*, doctor*, dentist*, dental, clinic*, medical, physio*, dermatolog*, nutritionist*, dietitian*, vet, veterinar*, pharmacy, health practice',
    name: { el: 'Υγεία', en: 'Health' },
    el: 'Για ιατρείο ή επαγγελματία υγείας δουλεύει καλύτερα μία σελίδα για κάθε θεραπεία, καθαρή παρουσίαση των σπουδών σου, χάρτης και online ραντεβού. Δείγματα: το [Advanced Derma](https://meek-gecko-f5e398.netlify.app/) και το [Διαδικτυακό Ιατρείο Γονέων και Εφήβων](https://onlineparentteenclinic.com/).',
    en: 'For a practice or health professional, one page per treatment works best, together with your qualifications, a map and online booking. Examples: [Advanced Derma](https://meek-gecko-f5e398.netlify.app/) and the [Online Parent & Teen Clinic](https://onlineparentteenclinic.com/).',
  },
  {
    id: 'gym',
    words: 'γυμναστηρι*, γυμναστ*, personal train*, pilates, πιλατες, γιογκα, yoga, crossfit, σχολη χορου, χορου, πολεμικ* τεχν*, κολυμβητηρι*, gym*, fitness, dance school, dance studio, martial arts',
    name: { el: 'Γυμναστήριο ή σχολή', en: 'Gym or studio' },
    el: 'Για γυμναστήριο ή σχολή αξίζουν πρόγραμμα τμημάτων, κράτηση θέσης, συνδρομές μελών και είσοδος με QR. Αυτά ακριβώς κάνει το GetFit SKG, η εφαρμογή που φτιάξαμε για γυμναστήριο στη Θεσσαλονίκη.',
    en: 'For a gym or studio it is worth having a class schedule, spot booking, memberships and QR check-in. That is exactly what GetFit SKG does, the app we built for a gym in Thessaloniki.',
  },
  {
    id: 'beauty',
    words: 'κομμωτηρι*, κομμωτ*, κουρει*, μπαρμπερ*, barber*, νυχια, νυχαδικ*, μανικιουρ, ινστιτουτ*, αισθητικ*, spa, σπα, μασαζ, μακιγιαζ, tattoo, τατουαζ, hair salon, hairdresser*, beauty, nail*, salon, massage, makeup',
    name: { el: 'Ομορφιά', en: 'Beauty' },
    el: 'Για κομμωτήριο, νύχια ή αισθητική το πιο χρήσιμο είναι το online ραντεβού με υπηρεσίες και διάρκειες, μαζί με gallery δουλειών και τιμοκατάλογο. Έτσι δεν χάνονται πελάτες που γράφουν εκτός ωραρίου.',
    en: 'For hair, nails or beauty the most useful thing is online booking with services and durations, plus a gallery of your work and a price list. That way you do not lose customers who write after hours.',
  },
  {
    id: 'law',
    words: 'δικηγορ*, νομικο γραφειο, συμβολαιογραφ*, lawyer*, law firm, attorney*, law office, notary',
    name: { el: 'Νομικό γραφείο', en: 'Law office' },
    el: 'Για νομικό γραφείο μετράνε η σοβαρή παρουσία, μία σελίδα για κάθε τομέα δικαίου, η παρουσίαση των συνεργατών και η εύκολη επικοινωνία. Έτσι σε βρίσκει πιο εύκολα στη Google όποιος ψάχνει το συγκεκριμένο θέμα.',
    en: 'For a law office what counts is a serious presence, one page per practice area, the people behind it and easy contact. That makes it easier for someone searching for that specific matter to find you on Google.',
  },
  {
    id: 'accounting',
    words: 'λογιστ*, λογιστικο γραφειο, φοροτεχνικ*, ασφαλιστ*, ασφαλει* γραφειο, accountant*, accounting office, accounting firm, tax advisor, insurance agent*, insurance office',
    name: { el: 'Λογιστικό ή ασφαλιστικό γραφείο', en: 'Accounting or insurance office' },
    el: 'Για λογιστικό ή ασφαλιστικό γραφείο ταιριάζουν καθαρές σελίδες υπηρεσιών, φόρμα για νέους πελάτες και, αν θέλεις, περιοχή όπου οι πελάτες ανεβάζουν έγγραφα με ασφάλεια.',
    en: 'For an accounting or insurance office, clear service pages work well, with a form for new clients and, if you like, an area where clients upload documents securely.',
  },
  {
    id: 'build',
    words: 'αρχιτεκτον*, μηχανικ* γραφει*, πολιτικος μηχανικ*, τεχνικο γραφειο, κατασκευαστικ*, τεχνικη εταιρ*, ανακαινισ*, εργολαβ*, architect*, construction, engineer*, renovation*, contractor*, builder*',
    name: { el: 'Αρχιτεκτονικό ή τεχνικό γραφείο', en: 'Architecture or construction' },
    el: 'Για τεχνικό ή αρχιτεκτονικό γραφείο το δυνατό σημείο είναι τα έργα: μεγάλες φωτογραφίες, σύντομη περιγραφή και φίλτρα ανά κατηγορία. Δείγμα δουλειάς μας είναι το [in-mavridis.gr](https://in-mavridis.gr/).',
    en: 'For an architecture or construction office the strong point is the projects: large photos, a short description and filters by category. One of our examples is [in-mavridis.gr](https://in-mavridis.gr/).',
  },
  {
    id: 'trades',
    words: 'υδραυλικ*, ηλεκτρολογ*, ψυκτικ*, ελαιοχρωματιστ*, μαραγκ*, επιπλοποι*, αλουμινι*, κλειδαρ*, καθαρισμ*, συνεργειο καθαρισμ*, μετακομισεις εταιρ*, plumber*, electrician*, carpenter*, cleaning service*, cleaning company, painter*, locksmith*, handyman, hvac',
    name: { el: 'Τεχνικές υπηρεσίες', en: 'Trades and services' },
    el: 'Για τεχνικές υπηρεσίες το ζητούμενο είναι να σε βρίσκουν στην περιοχή σου και να σε καλούν με ένα πάτημα. Θέλει λίγες, γρήγορες σελίδες, τοπικό SEO και σωστό προφίλ στη Google.',
    en: 'For trades and services the goal is to be found in your area and called with one tap. It needs a few fast pages, local SEO and a proper Google profile.',
  },
  {
    id: 'fashion',
    words: 'ρουχ*, ενδυμ*, παπουτσ*, κοσμημα*, κοσμηματοπωλ*, τσαντ*, αξεσουαρ, μπουτικ, clothes, clothing, fashion, shoes, jewel*, bags, boutique, accessories',
    name: { el: 'Μόδα και κοσμήματα', en: 'Fashion and jewellery' },
    el: 'Για ρούχα, παπούτσια ή κοσμήματα χρειάζονται καλές φωτογραφίες, επιλογή μεγέθους και χρώματος, φίλτρα και καθαροί όροι αλλαγής. Από δείγματά μας, το [HANDSTUFF](https://idyllic-mermaid-415d9f.netlify.app/) είναι κατάλογος για χειροποίητες δερμάτινες τσάντες.',
    en: 'Clothes, shoes or jewellery need good photos, size and colour options, filters and clear exchange terms. One of our samples, [HANDSTUFF](https://idyllic-mermaid-415d9f.netlify.app/), is a catalogue for handmade leather bags.',
  },
  {
    id: 'handmade',
    words: 'χειροποιητ*, κερι*, σαπουνι*, κεραμικ*, δωρα, ειδη δωρων, handmade, candles, soap*, ceramics, crafts, gifts, gift shop',
    name: { el: 'Χειροποίητα και δώρα', en: 'Handmade and gifts' },
    el: 'Για χειροποίητα προϊόντα αξίζει να φαίνεται η ιστορία πίσω από κάθε κομμάτι, με δυνατές φωτογραφίες και δυνατότητα εξατομικευμένης παραγγελίας. Μπορείς να ξεκινήσεις με κατάλογο και να προσθέσεις online πληρωμές αργότερα.',
    en: 'For handmade products it pays to show the story behind each piece, with strong photos and an option for custom orders. You can start with a catalogue and add online payments later.',
  },
  {
    id: 'products',
    words: 'ελαιολαδ*, μελι, κρασι*, οινοποι*, παραδοσιακ* προιον*, αγροτικ*, τροφιμ*, βιολογικ*, μπυρ*, olive oil, honey, wine*, winery, farm*, organic products, food products, delicatessen',
    name: { el: 'Τρόφιμα και τοπικά προϊόντα', en: 'Food and local products' },
    el: 'Για τρόφιμα και τοπικά προϊόντα βοηθάνε η ιστορία του παραγωγού, καθαρές πληροφορίες για συσκευασίες και αποστολές και, αν στοχεύεις στο εξωτερικό, αγγλικά από την αρχή.',
    en: 'For food and local products it helps to tell the producer’s story, give clear packaging and shipping details and, if you sell abroad, have more than one language from the start.',
  },
  {
    id: 'realestate',
    words: 'μεσιτ*, ακινητ*, real estate, realtor*, property listing*, properties',
    name: { el: 'Μεσιτικό γραφείο', en: 'Real estate' },
    el: 'Για μεσιτικό γραφείο χρειάζονται αγγελίες με φίλτρα και χάρτη, φόρμα ενδιαφέροντος ανά ακίνητο και πίνακας όπου ανεβάζεις ο ίδιος νέα ακίνητα.',
    en: 'A real estate office needs listings with filters and a map, an enquiry form per property and a panel where you add new properties yourself.',
  },
  {
    id: 'edu',
    words: 'φροντιστηρι*, σχολει*, σχολη, νηπιαγωγ*, παιδικ* σταθμ*, καθηγητ*, εκπαιδευτ*, σεμιναρι*, ωδειο, school*, tutoring center, kindergarten, nursery, language school, academy, seminar*, elearning, online courses, teacher*',
    name: { el: 'Εκπαίδευση', en: 'Education' },
    el: 'Για την εκπαίδευση ταιριάζουν παρουσίαση τμημάτων και διδασκόντων, εγγραφές ή αιτήματα online και, αν χρειάζεται, περιοχή μαθητών με υλικό και πρόγραμμα.',
    en: 'For education it works well to present classes and teachers, take enrolments or enquiries online and, if needed, offer a student area with materials and a schedule.',
  },
  {
    id: 'cars',
    words: 'αυτοκινητ*, συνεργει*, ενοικιασ* αυτοκιν*, rent a car, μοτοσυκλετ*, μηχανακι*, ανταλλακτικ*, βουλκανιζατερ, πλυντηρι*, ταξι, car rental, car wash, garage, auto repair, cars, car dealer*, taxi, spare parts, motorbike*',
    name: { el: 'Αυτοκίνητο', en: 'Automotive' },
    el: 'Για επιχείρηση αυτοκινήτου χρήσιμα είναι το online ραντεβού για service, κατάλογος οχημάτων ή ανταλλακτικών με φίλτρα και, για ενοικιάσεις, ημερολόγιο διαθεσιμότητας.',
    en: 'For an automotive business online service booking is useful, along with a catalogue of vehicles or parts with filters and, for rentals, an availability calendar.',
  },
  {
    id: 'travel',
    words: 'τουρισμ*, τουριστικ*, ταξιδιωτικ*, εκδρομ*, κρουαζιερ*, σκαφ*, ξεναγ*, travel agency, tour, tours, boat*, yacht*, excursion*, tourism, sailing',
    name: { el: 'Τουρισμός', en: 'Travel' },
    el: 'Για τουριστική επιχείρηση μετράνε οι πολλές γλώσσες, οι εικόνες, οι κρατήσεις με ημερομηνία και αριθμό ατόμων και η προκαταβολή online.',
    en: 'For a travel business what counts is several languages, strong images, booking by date and group size, and an online deposit.',
  },
  {
    id: 'creative',
    words: 'φωτογραφος, φωτογραφου, καλλιτεχν*, ζωγραφ*, μουσικ*, συγκροτημα, ηθοποι*, συγγραφ*, βιβλιο μου, photographer*, artist*, musician*, band, writer*, author, actor, painter',
    name: { el: 'Δημιουργός', en: 'Creative' },
    el: 'Για δημιουργό η ιστοσελίδα είναι η βιτρίνα του: μεγάλες εικόνες, λίγα λόγια, γρήγορη φόρτωση και ένας απλός τρόπος να σε βρουν για συνεργασία.',
    en: 'For a creative the website is the shop window: large images, few words, fast loading and a simple way to get in touch about work.',
  },
  {
    id: 'events',
    words: 'γαμο*, γαμηλι*, βαπτισ*, εκδηλωσ*, διοργανωσ*, δεξιωσ*, dj, wedding*, event*, party, parties, conference*',
    name: { el: 'Εκδηλώσεις', en: 'Events' },
    el: 'Για εκδηλώσεις δουλεύουν καλά η gallery από προηγούμενες διοργανώσεις, τα πακέτα υπηρεσιών και μια φόρμα που ρωτά ημερομηνία και αριθμό καλεσμένων.',
    en: 'For events a gallery of past occasions works well, together with service packages and a form that asks for the date and number of guests.',
  },
  {
    id: 'ngo',
    words: 'συλλογο*, σωματει*, μκο, εθελοντ*, ενωση, ενωσης, φιλανθρωπ*, κοινωφελ*, δημος, δημου, εκκλησι*, αθλητικο σωματειο, ngo, non profit, nonprofit, charity, association, club, municipality, church',
    name: { el: 'Σύλλογος ή οργανισμός', en: 'Association' },
    el: 'Για σύλλογο ή οργανισμό χρειάζονται νέα και εκδηλώσεις που ενημερώνεις μόνος σου, εγγραφή μελών και καθαρή παρουσίαση της δράσης σου.',
    en: 'An association needs news and events you can update yourself, member sign-up and a clear presentation of what you do.',
  },
  {
    id: 'coach',
    words: 'coach*, κοουτς, σεμιναριων, αστρολογ*, σουμβουλ* επιχειρ*, business consultant*, astrolog*, mentor*, trainer',
    name: { el: 'Προσωπικό brand', en: 'Personal brand' },
    el: 'Για προσωπικό brand βοηθάνε η ιστορία σου, βίντεο, κριτικές πελατών και άμεση κράτηση συνεδρίας. Δες το [KLINARITI](https://klinariti.com/) που φτιάξαμε για αστρολόγο και κλινική ψυχολόγο.',
    en: 'For a personal brand it helps to have your story, videos, client reviews and direct session booking. Have a look at [KLINARITI](https://klinariti.com/), which we built for an astrologer and clinical psychologist.',
  },
  {
    id: 'delivery',
    words: 'delivery, ντελιβερι, διανομ*, παραγγελιες φαγητ*, food delivery, logistics, στολο*, fleet, μεταφορικη εταιρ*, transport company',
    name: { el: 'Διανομή', en: 'Delivery' },
    el: 'Για διανομές χρειάζονται παραγγελία από κινητό, κατάσταση παραγγελίας σε πραγματικό χρόνο, χάρτης για τον διανομέα και πίνακας για το κατάστημα. Τα δεδομένα σε πραγματικό χρόνο τα δουλεύουμε ήδη στο T-Parking.',
    en: 'Delivery needs ordering from the phone, live order status, a map for the driver and a panel for the store. Real-time data is something we already work with in T-Parking.',
  },
  {
    id: 'startup',
    words: 'startup*, σταρταπ, ιδεα μου, μια ιδεα για, εχω μια ιδεα, καινοτομ*, start up, my idea, an idea for, i have an idea, new product',
    name: { el: 'Startup', en: 'Startup' },
    el: 'Για μια νέα ιδέα προτείνουμε να ξεκινήσεις με μια μικρή πρώτη έκδοση που κάνει καλά ένα πράγμα. Τη δοκιμάζουν πραγματικοί χρήστες και μετά αποφασίζεις πού αξίζει να επενδύσεις.',
    en: 'For a new idea we suggest starting with a small first version that does one thing well. Real users try it and then you decide where it is worth investing.',
  },
  {
    id: 'shop',
    words: 'μαγαζι, μαγαζια, καταστημα μου, φυσικο καταστημα, λιανικ*, χονδρικ*, επιπλα, ηλεκτρικα ειδη, παιχνιδαδικο, ανθοπωλ*, βιβλιοπωλ*, pet shop, petshop, my shop, my store, retail, wholesale, furniture, florist, bookstore',
    name: { el: 'Κατάστημα', en: 'Retail store' },
    el: 'Για κατάστημα υπάρχουν δύο δρόμοι: μια ιστοσελίδα που φέρνει κόσμο στο φυσικό κατάστημα ή ένα e-shop με παραλαβή από το κατάστημα και αποστολές. Μπορείς να ξεκινήσεις από το πρώτο και να περάσεις στο δεύτερο.',
    en: 'A store has two options: a website that brings people into the shop, or an e-shop with in-store pickup and shipping. You can start with the first and move on to the second.',
  },
];
