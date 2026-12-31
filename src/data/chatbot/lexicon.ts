// The words the site chat understands, grouped into concepts. The answers (faq.ts, topics.ts) refer
// to concepts, never to words, so a new way of asking something is one more word in here.
//
// Entries are separated by commas. `word` = that word, `stem*` = any ending, `a b` = the words in
// that order (one other word may stand between them). Accents, capitals, greeklish, homophone
// spelling mistakes (η/ι/ει, ο/ω, αι/ε) and small typos are handled by utils/chatEngine.ts.

export const lexicon: Record<string, string> = {
  // what the visitor asks about something
  price:
    'κοστ*, τιμη, τιμες, ποσο κανει, ποσο κανουν, ποσο κανετε, στοιχιζ*, τιμοκαταλογ*, ποσο παει, ποσο πανε, ποσο βγαινει, ποσο θα βγει, ποσο θα παει, ποσο θελει, ποσο εχει, ποσο εχουν, ποσο ειναι, ποσο θα ειναι, ποσο χρεων*, ποσο παιρνετε, ποσο ζητατε, ποσο πληρων*, ποσα θελετε, ποσα χρηματα, ποσα λεφτα, ποσα ευρω, ποσα παιρνετε, χρεων*, χρεωσ*, χρηματα, λεφτα, κοστολογ*, μπατζετ, budget, cost*, price*, pricing, how much, charge, charges, rate, rates, fee, fees',
  time:
    'ποσο καιρο, ποσον καιρο, ποσο χρονο, ποσο γρηγορα, ποσες μερες, ποσες ημερες, ποσες εβδομαδες, ποσους μηνες, σε ποσο, ποσο θα παρει, ποσο παιρνει, ποσο θα κανει, ποσο αργει*, ποσο διαρκει, ποτε θα ειναι, ποτε ειναι ετοιμ*, ποτε θα εχω, ποτε παραδιδ*, χρονοδιαγραμμ*, χρονος, χρονοι, χρονος παραδοσης, χρονο παραδοσης, χρονους, how long, how fast, how quickly, how soon, how many weeks, how many days, when will, timeline, timeframe, turnaround, delivery time',
  quote: 'προσφορα, προσφορες, κοστολογ*, εκτιμησ*, προυπολογισμ*, quote, quotes, quotation, estimate, proposal',
  want:
    'θελω, θελουμε, θα ηθελα, ηθελα, θα θελαμε, ηθελε, χρειαζομ*, χρειαστ*, ψαχνω, ψαχνουμε, ενδιαφερ*, ενδιαφερομ*, σκεφτομαι, σκεφτομαστε, σχεδιαζω να, λεω να, need, needs, want, wanna, looking for, look for, interested, would like, i d like, id like, thinking of, planning',
  make:
    'φτιαξ*, φτιαχν*, φτιακ*, κατασκευ*, δημιουργ*, αναπτυ*, υλοποι*, στησ*, στηνετε, σχεδιασ*, build*, make*, making, creat*, develop*, design*',
  can:
    'μπορει*, μπορουμε, μπορω, γινεται, γινονται, αναλαμβαν*, αναλαβ*, κανετε, κανεις, εχετε, προσφερ*, φτιαχνετε, υποστηριζ*, can, could, do you, does, are you able, is it possible, offer*, provide*, support',
  more: 'περισσοτερα, πιο πολλα, αναλυτικ*, λεπτομερ*, εξηγησ*, πες μου κι αλλα, πες μου και αλλα, τι αλλο, κι αλλα, more, details, detail, elaborate, explain, tell me more, what else',
  examples:
    'εργα, εργο σας, δειγμα*, πορτφολιο, παραδειγμα*, δουλειες σας, δουλεια σας, εχετε κανει, εχετε φτιαξει, πελατες σας, πελατων σας, προηγουμεν*, portfolio, example*, sample*, past work, previous work, your work, your projects, showcase, case stud*, your clients, references, have you built, have you made',
  include: 'περιλαμβαν*, τι εχει μεσα, τι παιρνω, τι παρεχ*, include*, included, what do i get',
  problem:
    'προβλημ*, δεν ανοιγει, δεν λειτουργ*, δεν δουλευ*, επεσε, χαλασε, κολλαει, δεν μπορω να συνδεθω, δεν με αφηνει, cannot log in, can t log in, can t login, σφαλμα*, error*, broken, down, not working, doesn t work, bug, bugs, crash*',

  // services (topics.ts)
  t_web:
    'βρισκουν στο ιντερνετ, παρουσια στο ιντερνετ, παρουσια στο διαδικτυο, online παρουσια, βγω στο ιντερνετ, online presence, ιστοσελιδ*, ιστιοσελιδ*, ιστοτοπ*, σαιτ, σαιτακι, σελιδα, σελιδες, website*, site, sites, webpage*, web page*, landing, homepage, web development',
  t_eshop:
    'παραγγελν*, παραγγελνουν, eshop*, ισοπ, ηλεκτρονικο καταστημ*, ηλεκτρονικου καταστημ*, ηλεκτρονικα καταστημ*, διαδικτυακο καταστημ*, online καταστημ*, online μαγαζ*, online shop*, online store*, web shop, webshop*, ecommerce, ηλεκτρονικο εμποριο, πουλαω online, πουλησω online, πουλαω ιντερνετ, πουλησω ιντερνετ, πουλαμε online, πωλησεις online, παραγγελιες online, online παραγγελι*, orders online, online orders, order online, sell online, selling online, store online',
  t_app:
    'εφαρμογ*, app, apps, application*, android, αντροιντ, ios, iphone*, ipad, mobile, apk, react native, flutter',
  t_saas:
    'saas, web app*, webapp*, web εφαρμογ*, πλατφορμ*, platform*, software, λογισμικ*, συνδρομητικ*, mvp, marketplace, portal*, πορταλ, web portal',
  t_crm:
    'προγραμμα αποθηκης, προγραμμα για αποθηκη, προγραμμα για την αποθηκη, διαχειριση αποθηκης, προγραμμα για την επιχειρηση, προγραμμα για το μαγαζι, warehouse, crm, erp, συστημα διαχειρισ*, συστηματα διαχειρισ*, προγραμμα διαχειρισ*, λογισμικο διαχειρισ*, διαχειριση πελατ*, διαχειριση αποθηκ*, πελατολογι*, management system*, management software, inventory, internal tool*, back office, dashboard*',
  t_booking:
    'κρατησ*, ραντεβου, ραντεβουδακ*, booking*, appointment*, reservation*, scheduling, ημερολογιο διαθεσιμ*, διαθεσιμοτητ*',
  t_chatbot: 'chatbot*, τσατμποτ, τσατ μποτ, bot, bots, μποτ, ai agent*, agents, ψηφιακο βοηθο, εικονικο βοηθο, virtual assistant, ai assistant, live chat, εχει chat, chat στο, a chat on',
  t_ai: 'ai, τεχνητη νοημοσυν*, τεχνητης νοημοσυν*, artificial intelligence, machine learning, μηχανικη μαθησ*, chatgpt, gpt, openai, llm*, computer vision',
  t_auto: 'αυτοματοπο*, αυτοματισμ*, αυτοματα, αυτοματη, automat*, n8n, zapier, workflow*, make com, χειροκινητ*',
  t_seo:
    'seo, σεο, google, γκουγκλ, γουγλ, ranking, rank, κατατ*, πρωτη σελιδα, πρωτη θεση, πρωτος στη, μηχανες αναζητησ*, οργανικ*, organic, search engine*, geo, προωθησ*',
  t_social:
    'social*, σοσιαλ, instagram, ινσταγκραμ, insta, facebook, φεισμπουκ, tiktok, τικτοκ, linkedin, αναρτησ*, ποσταρ*, κοινωνικα δικτυα, posts, social media',
  t_video: 'βιντεο*, video*, animation*, κινουμεν*, motion, μονταζ, explainer, reels, reel, trailer*, σποτ',
  t_design: 'ux, ui, uxui, user experience, wireframe*, figma, prototype*, πρωτοτυπο, mockup*, γραφιστ*, σχεδιασμο οθον*, design*, σχεδιασμ*, γραφικα',
  t_logo: 'λογοτυπ*, logo*, λογκο, branding, εταιρικη ταυτοτητα, brand identity, rebranding, επαγγελματικες καρτες, business cards',
  t_game: 'παιχνιδ*, παιγνιδ*, game*, gaming, unity, webgl, unreal',
  t_data: 'βαση δεδομεν*, βασεις δεδομεν*, database*, cloud, supabase, postgres*, aws, azure, firebase, mysql, server*, σερβερ, backend, back end',
  t_menu: 'μενου, menu*, qr menu, ψηφιακο μενου, ηλεκτρονικο μενου, καταλογο qr, qr καταλογ*, digital menu',
  t_redesign:
    'αλλαξω χρωματα, αλλαξω τα χρωματα, αλλαξω το site, αλλαξω την εμφανιση, αλλαξω εμφανιση, change the look, new look, ανανεωσ*, ανανεωθ*, ανακατασκευ*, αναβαθμι*, ξαναφτιαξ*, εκσυγχρον*, μοντερνοποι*, παλια ιστοσελιδ*, παλιο site, παλια σελιδα, εχω παλι*, ειναι παλι*, πολυ παλι*, δεν φαινεται στα κινητ*, redesign*, revamp*, refresh, modernize, modernise, upgrade*, outdated, old website, old site',
  t_like:
    'σαν το, σαν τη, σαν του, σαν την, ιδιο με, ολοιδιο, παρομοι*, αντιγραφο, κλωνο*, οπως το, οπως η, similar to, clone*, just like, exactly like, copy of, something like, app like, site like, website like, store like, platform like, σαν αυτο, σαν αυτη',
  brandapp:
    'efood, ιφουντ, wolt, box, uber, beat, freenow, airbnb, tinder, bumble, netflix, spotify, amazon, ebay, etsy, temu, skroutz, xe gr, car gr, spitogatos, twitter, whatsapp, youtube, vinted, glovo, doordash, revolut, facebook, instagram, tiktok, booking com, linkedin',

  // company
  contact:
    'επικοινων*, επικοινωνησ*, στοιχεια σας, στοιχεια επικοινωνιας, πως σας βρισκω, πως σας βρω, που σας βρισκω, να σας βρω, να μιλησουμε, μιλησω μαζι σας, contact*, reach you, get in touch, touch with you, talk to you, contact details',
  phone:
    'τηλεφων*, τηλ, τοτηλ, αριθμο σας, αριθμο τηλ*, κινητο σας, να σας παρω, να σας καλεσω, παρω τηλεφωνο, καλεσω, phone, telephone, call you, phone number, your number, give you a call',
  email: 'email*, mail, ημαιλ, ιμειλ, μειλ, mail σας, ηλεκτρονικη διευθυνσ*, ηλεκτρονικο ταχυδρομ*, gmail',
  where:
    'εχετε γραφειο, εχετε γραφεια, office, offices, που ειστε, που εισαστε, που εισαι, που βρισκεστε, που βρισκεσαι, που εδρευ*, εδρα, εδρα σας, διευθυνση σας, διευθυνση, γραφειο σας, γραφεια σας, γραφεια, καταστημα σας, το μαγαζι σας, τοποθεσια σας, περιοχη ειστε, απο που ειστε, address, location, located, where are you, where you, your office, based in, are you based',
  meet: 'συναντησ*, συναντηθ*, απο κοντα, κατοψιν, ραντεβου μαζι σας, περασω απο, να περασω, να ερθω, meeting*, meet, in person, face to face, zoom, teams, google meet, βιντεοκλησ*, video call, κλεισω ραντεβου, κλεισουμε ραντεβου, book a call, schedule a call, arrange a call',
  hours:
    'ωραρι*, τι ωρα, τι ωρες, ποιες ωρες, ποτε ανοιγ*, ανοιχτα, κλειστα, ποτε ειστε, ποτε μπορω να, ποτε να, τωρα ειστε, σαββατο*, κυριακη, κυριακες, αργια, αργιες, αργιων, 24 7, 24ωρο, opening hours, working hours, business hours, your hours, what time, are you open, weekend*, sunday*, saturday*, when can i',
  area:
    'εκτος θεσσαλονικ*, αθηνα*, πατρα*, κρητη*, ηρακλειο*, λαρισα*, βολο*, ιωαννινα, ροδο*, κυπρο*, επαρχια, νησι, ολη την ελλαδα, αλλη πολη, αλλες πολεις, απο αλλου, εξωτερικ*, εξ αποστασεως, αποστασ*, abroad, remote*, remotely, athens, cyprus, crete, other cities, outside thessaloniki, outside greece, whole greece, all over greece, internationally, international, germany, γερμανια, usa, uk, london, europe, ευρωπη',
  oursocial:
    'τα social σας, social media σας, social σας, instagram σας, facebook σας, tiktok σας, linkedin σας, youtube σας, προφιλ σας, σελιδα σας στο, εχετε instagram, εχετε facebook, εχετε tiktok, εχετε social, εχετε youtube, εχετε linkedin, να σας ακολουθησω, ακολουθησω, your instagram, your facebook, your tiktok, your linkedin, your youtube, your social*, follow you, have instagram, have facebook, have social',
  whatsapp: 'whatsapp, viber, βαιμπερ, messenger, telegram, signal, sms',
  about:
    'ποιοι ειστε, ποιοι ειστε εσεις, τι ειστε, τι ειναι η devtaskhub, τι ειναι το devtaskhub, τι εταιρ*, για την εταιρεια σας, για εσας, λογια για σας, πληροφοριες για σας, πες μου για την devtaskhub, about you, about devtaskhub, who are you guys, what is devtaskhub, about the company, about your company, your company',
  founder:
    'ιδρυτη*, ιδιοκτητη* της, ιδιοκτητη* σας, ποιος ειναι πισω, ποιος την εχει, ποιος το εχει, ποιανου ειναι, αφεντικο, υπευθυνο*, σιωζο*, θεοχαρη*, founder*, owner of, who owns devtaskhub, ceo, boss, who is behind, who runs',
  since:
    'ποτε ιδρυθ*, απο ποτε, χρονια εμπειρ*, εμπειρια, εμπειρια εχετε, ποσα χρονια, ποσο καιρο υπαρχ*, ποσο καιρο δουλευ*, ποσο καιρο ειστε, ποσο εμπειρ*, experience, how many years, how long have you, how experienced, founded, established, since when',
  team: 'ομαδα, ομαδα σας, ποσα ατομα, ποσοι ειστε, ποσοι δουλευ*, εργαζομενοι, υπαλληλ*, προσωπικο σας, ποιος θα δουλεψ*, ποιος θα αναλαβ*, ποιος θα φτιαξ*, με ποιον θα, με ποιον μιλαω, team, employees, how many people, how big, who will work, who will build, who would i',
  trust:
    'εμπιστευ*, αξιοπιστ*, απατη, απατεων*, κοροιδ*, σοβαροι, ειστε σοβαρ*, νομιμοι, κανονικη εταιρ*, trust, legit, legitimate, scam*, θα εξαφανιστειτε, θα χαθειτε, πως ξερω οτι, φοιτητ*, students, disappear, how do i know, reliable, real company, trustworthy',
  reviews: 'κριτικ*, αξιολογησ*, σχολια πελατ*, γνωμες πελατ*, τι λενε οι πελατες, ευχαριστημεν*, review*, testimonial*, rating*, feedback from',
  legal: 'αφμ, γεμη, επωνυμια, δου, νομικα στοιχεια, στοιχεια εταιρ*, στοιχεια επιχειρ*, ατομικη επιχειρ*, vat number, tax number, tax id, registered, legal details, company details, registration number',
  whyus:
    'γιατι εσας, γιατι να σας, γιατι να διαλεξω, γιατι να επιλεξω, γιατι να συνεργαστ*, γιατι devtaskhub, τι διαφορετικο, σε τι διαφερ*, διαφερετε, ξεχωριζ*, πλεονεκτημ*, καλυτεροι απο, τι σας κανει, why you, why should i, why devtaskhub, what makes you, different from, advantage*, better than, stand out',
  jobs: 'ψαχνω δουλεια, ζηταω δουλεια, προσλαμβαν*, προσληψ*, θεση εργασιας, θεσεις εργασιας, βιογραφικο, πρακτικη, να δουλεψω, δουλεψω μαζι σας, δουλεψω για εσας, εργαστω, hiring, job, jobs, career*, vacanc*, internship*, work for you, my cv, resume',
  partner: 'white label, υπεργολαβ*, συνεταιρ*, για λογαριασμο πελατ*, ειμαι γραφιστ*, ειμαστε agency, διαφημιστικη εταιρ*, become a partner, partnership, subcontract*, resell*, agency',
  services:
    'υπηρεσι*, τι κανετε, τι ακριβως κανετε, τι προσφερετε, τι αναλαμβανετε, τι φτιαχνετε, με τι ασχολ*, τι δουλεια κανετε, τι παρεχετε, σε τι μπορειτε, services, service, what do you do, what do you offer, what can you do for, what can you build, what do you build, what you do, what you offer, what kind of',

  // money
  free: 'δωρεαν, τσαμπα, free, gratis, no charge',
  cheap: 'φτην*, φθην*, οικονομικ*, προσιτ*, λιγα χρηματα, λιγα λεφτα, μικρο budget, χαμηλο budget, μικρο μπατζετ, δεν εχω πολλα, cheap*, affordable, low budget, small budget, tight budget, limited budget, low cost',
  expensive: 'ακριβο, ακριβα, ακριβη, ακριβοι, ακριβοτερ*, πολλα λεφτα, πολλα ειναι, υπερβολικ*, expensive, too much, overpriced',
  cheaper: 'πιο φτην*, πιο φθην*, φτηνοτερ*, αλλος μου ζητησε, αλλη εταιρεια μου, βρηκα πιο, αλλου ειναι, cheaper, someone else quoted, another company, better price, lower price',
  discount: 'εκπτωσ*, παζαρι, κατι καλυτερο στην τιμη, discount*, deal, coupon, promo, negotiat*',
  installments: 'δοσεις, δοση, με δοσ*, αποπληρωμ*, installment*, instalment*, pay monthly, payment plan*, split the payment',
  payyou: 'πως πληρωνω, πως σας πληρωνω, πως πληρωνεστε, πως γινεται η πληρωμ*, τροπος πληρωμ*, τροπους πληρωμ*, τροποι πληρωμ*, ποτε πληρωνω, προκαταβολ*, πληρωνω στην αρχη, πληρωνω μετα, πληρωνω μπροστα, πρεπει να πληρωσω, καταθεση, πληρωσω μετα, πληρωσω στο τελος, πληρωσω στην αρχη, payment method*, how do i pay, how can i pay, when do i pay, pay upfront, upfront, deposit, down payment, payment terms',
  invoice: 'τιμολογιο, τιμολογια, κοβετε τιμολογ*, αποδειξ*, φπα, παραστατικ*, μαυρα, invoice*, receipt*, vat, plus vat, tax included',
  hidden: 'κρυφ*, επιπλεον χρεωσ*, εξτρα χρεωσ*, εξτρα κοστ*, hidden, extra charge*, extra cost*, surprise*',
  recurring: 'μηνιαι*, καθε μηνα, το μηνα, ετησι*, καθε χρονο, το χρονο, παγι*, συνδρομη, σταματησω να πληρων*, stop paying, monthly, per month, yearly, annual*, per year, every month, every year, recurring, subscription fee, running cost*, ongoing cost*',
  ballpark: 'περιπου, πανω κατω, ενδεικτικ*, απο ποσο, στο περιπου, χοντρικα, μεσο ορο, κατωτατ*, ελαχιστ*, μια ιδεα, ενα νουμερο, νουμερο, ενα ποσο, around, ballpark, roughly, approximately, approximate, minimum, range, starting from, starting price, average, a number, rough idea',
  noprices: 'γιατι δεν γραφετε τιμ*, γιατι δεν εχετε τιμ*, γιατι δεν λετε τιμ*, γιατι δεν λες, δεν εχετε τιμες, why no prices, why don t you list, why don t you show price*, why aren t there prices',
  funding: 'εσπα, επιδοτησ*, επιδοτουμεν*, επιχορηγησ*, voucher, βαουτσερ, grant*, funding, subsid*',

  // working together
  start:
    'πως συνεχιζ*, πως συνεχιζουμε, πως ξεκιν*, να ξεκινησουμε, θελω να ξεκινησω, ξεκιναμε, τι κανω για να, πως προχωρ*, να προχωρησουμε, πως συνεργαζ*, να συνεργαστ*, θελω συνεργασ*, επομενο βημα, how do we start, how to start, get started, how do i start, next step*, let s start, lets start, begin, work with you, work together, hire you',
  process: 'διαδικασι*, βηματα, σταδια, πως δουλευετε, πως γινεται η συνεργασ*, πως λειτουργ*, πως γινεται, πως το κανετε, process, steps, stages, how do you work, how does it work, workflow, methodology',
  fromme: 'τι χρειαζεστε απο, τι χρειαζεστε, τι πρεπει να εχω, τι πρεπει να δωσω, τι να ετοιμασω, τι θελετε απο, τι πρεπει να κανω, τι υλικο, τι στοιχεια πρεπει, need from me, what do you need, what should i prepare, should i have ready, what do i need',
  revisions: 'αλλαγες, διορθωσ*, τροποποιησ*, γυροι αλλαγ*, αν θελω αλλαγ*, αν αλλαξω γνωμη, revision*, change request*, make changes, changes to the design, change my mind',
  dislike: 'δεν μου αρεσει, δεν μου αρεσ*, αν δεν ειμαι ευχαριστ*, δεν μεινω ευχαριστ*, αν δεν ικανοποι*, don t like it, not happy with, not satisfied, if i don t like',
  progress: 'demo, δοκιμαστικη εκδοση, να δω πρωτα, προοδο, προοδος, βλεπω την πορεια, ενημερων* για την πορεια, κατα τη διαρκεια, progress, see it before, track',
  urgent: 'επειγ*, βιαζομ*, αμεσα, ασαπ, το συντομοτερο, οσο πιο γρηγορα, γρηγορα, μεχρι αυριο, σημερα κιολας, σε μια μερα, σε λιγες μερες, αυτη την εβδομαδα, urgent*, asap, rush, right away, as soon as possible, by tomorrow, this week, in a hurry, quickly',
  contract: 'συμβολαι*, συμβασ*, συμφωνητικ*, γραπτ*, δεσμευσ*, contract*, agreement, in writing, commitment',
  nda: 'nda, εμπιστευτικ*, κλεψ* την ιδεα, κλεψετε την ιδεα, μυστικ*, confidential*, steal my idea, secret, non disclosure',
  cancel: 'ακυρωσ*, ακυρων*, επιστροφη χρηματων, λεφτα πισω, χρηματα πισω, να σταματησ*, cancel*, refund*, money back',
  guarantee: 'εγγυησ*, εγγυα*, εγγυημεν*, guarantee*, warranty',
  owner: 'ανηκ*, δικο μου, δικη μου, δικα μου, στο ονομα μου, ιδιοκτησι*, δικαιωματα, who owns, own the, do i own, ownership, belongs, in my name, copyright*',
  code: 'κωδικα, πηγαιο κωδικα, ο κωδικας, source code, codebase, repository, github, the code',
  support: 'υποστηριξ*, συντηρησ*, μετα την παραδοσ*, αφου παραδοθ*, τεχνικη βοηθεια, support, maintenance, maintain, after delivery, after launch, is finished, is done, when it s ready, aftercare, technical help',

  // technical
  domain: 'domain*, ντομειν, ονομα χωρου, ονομα ιστοσελιδ*',
  hosting: 'hosting, host, χοστινγκ, φιλοξενι*, που θα ανεβ*, που ανεβαινει, server*, netlify, vercel',
  ssl: 'ssl, https, πιστοποιητικ*, certificate*',
  bizmail: 'εταιρικο email, επαγγελματικο email, εταιρικα email, email με το ονομα, info@, business email*, company email*, professional email*, custom email*',
  backup: 'backup*, μπακαπ, αντιγραφα ασφαλει*, αντιγραφο ασφαλει*, χαθουν τα δεδομενα',
  selfedit: 'αλλαζω μονος, αλλαζω μονη, να αλλαζω, αλλαξω μονος, αλλαξω μονη, προσθετω μονος, διαχειριζομαι μονος, διαχειριζομαι, το διαχειριζομ*, ενημερωνω μονος, ανεβαζω μονος, μονος μου, μονη μου, διαχειριση περιεχομεν*, admin, πανελ, πινακα διαχειρισ*, cms, edit it myself, update it myself, by myself, myself, manage content, manage the content, change the content, content management, control panel, admin panel',
  training: 'εκπαιδευσ*, εκπαιδευετε, θα μου δειξ*, μου δειξετε, μαθετε πως, μαθω πως, δεν ξερω απο υπολογιστ*, δεν ξερω απο τεχνολογι*, δεν ειμαι τεχνικ*, ασχετος με, training, teach me, show me how, not technical, not tech savvy, tutorial',
  takeover: 'εφτιαξε αλλος, φτιαξει αλλος, εκανε αλλος, made by someone else, built by someone else, someone else made, developer disappeared, developer left, finish my app, finish my website, finish my project, αλλος προγραμματιστ*, αλλον προγραμματιστ*, αλλη εταιρεια το εφτιαξ*, αλλος το εφτιαξ*, αναλαβετε υπαρχ*, συνεχισετε, μισοτελειωμεν*, ημιτελ*, εξαφανιστηκ*, take over, another developer, previous developer, other developer, unfinished, half finished, someone else built, existing project',
  migrate: 'μεταφορα, μεταφερ*, μετακομισ*, migrat*, transfer*, move my site, move my website',
  hacked: 'χακαρ*, hack*, ιους, κακοβουλ*, malware, virus',
  tech: 'τεχνολογι*, σε τι γλωσσα, γλωσσα προγραμματισμ*, γλωσσες προγραμματισμ*, με τι φτιαχν*, με τι γραφ*, stack, react, reactjs, next js, nextjs, typescript, javascript, node, nodejs, tailwind, vue, angular, technolog*, programming language*, framework*, tech stack',
  langs2: 'python, php, laravel, java, kotlin, swift, csharp, dotnet, django, ruby, golang, rust, cplusplus',
  wordpress: 'wordpress, γουορντπρες, γουερντπρες, wp, elementor, joomla, drupal',
  builders: 'shopify, wix, squarespace, woocommerce, webflow, prestashop, magento, opencart, cscart',
  responsive: 'στο κινητο, σε κινητο, σε κινητα, για κινητα, απο κινητο, απο το κινητο, σε ταμπλετ, tablet, responsive, mobile friendly, on mobile, on phones, on my phone, mobile first, phones',
  speed: 'ταχυτητ*, γρηγορη, γρηγορο, αργη, αργο, αργει να ανοιξ*, φορτων*, βαρια, καθυστερ*, speed, fast loading, slow, load*, performance, lighthouse, pagespeed',
  security: 'ασφαλει*, ασφαλης, ασφαλες, προστασι*, secure, security, safe, protected, protection',
  gdpr: 'gdpr, προσωπικα δεδομενα, προσωπικων δεδομενων, cookies, cookie, απορρητ*, πολιτικη απορρητου, οροι χρησης, ορους χρησης, privacy, personal data, data protection, terms',
  a11y: 'προσβασιμ*, αμεα, wcag, τυφλ*, accessib*, disabled',
  multilang: 'γλωσσα, γλωσσες, αγγλικα, γερμανικα, γαλλικα, ιταλικα, ρωσικα, τουρκικα, βουλγαρικα, πολυγλωσσ*, διγλωσσ*, μεταφρασ*, σε αγγλικα, στα αγγλικα, αγγλικη εκδοση, multilingual, bilingual, multiple languages, two languages, translat*, languages, language, in english, in greek',
  integrate: 'συνδεσ*, συνδεθ*, συνδεε*, διασυνδεσ*, συγχρον*, api, apis, integrat*, connect*, sync*',
  mydata: 'mydata, ααδε, ηλεκτρονικη τιμολογ*, τιμολογησ*, softone, epsilon, entersoft, atlantis, pylon, galaxy, λογιστικο προγραμμα, εμπορικο προγραμμα, εμπορικη διαχειρισ*, e invoicing, accounting software, invoicing software',
  skroutz: 'skroutz, σκρουτζ, bestprice, xml, xml feed, feed, public marketplace, shopflix',
  courier: 'courier*, κουριερ, voucher*, acs, elta, ελτα, γενικη ταχυδρομ*, box now, boxnow, μεταφορικ*, αποστολ*, shipping, delivery company',
  payments:
    'πληρωμες, τροπους πληρωμ*, τροποι πληρωμ*, πληρωσουν, πληρωσει, pay with, pay by, by card, online πληρωμ*, ηλεκτρονικες πληρωμ*, πληρωμη με καρτα, πληρωνουν, πληρωνει, καρτα, καρτες, stripe, paypal, viva, vivawallet, applepay, googlepay, klarna, iris, τραπεζα, τραπεζες, αντικαταβολ*, payment*, payment gateway, online payment*, card payment*, credit card*, checkout, pay online',
  products: 'προιοντ*, ανεβαζει τα προιοντ*, ανεβασετε τα προιοντ*, excel, εκσελ, stock, αποθεμα*, product*, upload products, inventory',
  maps: 'χαρτη, χαρτης, χαρτες, gps, τοποθεσια χρηστ*, googlemaps, maps, map, live location, geolocation',
  push: 'ειδοποιησ*, υπενθυμισ*, push, notification*, reminder*',
  offline: 'χωρις ιντερνετ, χωρις internet, χωρις συνδεση, offline, without internet',
  accounts: 'λογαριασμοι χρηστ*, λογαριασμους χρηστ*, εγγραφη χρηστ*, συνδεση χρηστ*, συνδεση με google, μελη, μελων, login, log in, sign up, signup, sign in, user accounts, registration, members, membership',
  newsletter: 'newsletter*, νιουσλετερ, email marketing, mailchimp, ενημερωτικο δελτιο',
  form: 'φορμα, φορμες, φορμα επικοινωνιας, contact form*, form, forms',
  blog: 'blog*, μπλογκ, αρθρα, νεα και αρθρα, articles',
  channels: 'airbnb, booking com, expedia, channel manager, ical',
  blockchain: 'crypto*, κρυπτο*, blockchain, nft*, web3, token*, bitcoin, smart contract*',
  desktop: 'desktop app*, desktop εφαρμογ*, για υπολογιστη, για windows, windows, macos, προγραμμα για υπολογιστη, desktop program, desktop software, exe',
  stores: 'appstore, googleplay, play store, playstore, app store*, στα stores, the stores, ανεβει στο store, δημοσιευσ*, publish*, testflight',
  devaccount: 'λογαριασμο developer, developer account*, λογαριασμο apple, λογαριασμο google play, apple developer, play console, duns, d u n s',
  onecode: 'και για τα δυο, και τα δυο, δυο εφαρμογες, και σε iphone και, και ios και android, και android και ios, iphone και android, ios και android, android και ios, both ios and android, both platforms, ios and android, iphone and android, android and ios, two apps, native, cross platform',
  appupdate: 'ενημερωσεις εφαρμογ*, νεες εκδοσ*, νεα εκδοση, update the app, app updates, new version*, updates',
  versus: 'η εφαρμογη, η site, η ιστοσελιδα, τι ειναι καλυτερο, τι συμφερει, τι με συμφερ*, ποιο ειναι καλυτερο, τι να διαλεξω, διαφορα, διαφορες, or an app, or a website, which is better, what is better, better option, difference between, versus, vs',
  marketplacevs: 'marketplace*, etsy, ebay, amazon, skroutz marketplace',
  template: 'template*, τεμπλειτ, ετοιμο θεμα, ετοιμα θεματα, ετοιμο template, πρωτοτυπο σχεδιο, απο το μηδεν, custom, theme*, ready made, from scratch, tailor made, bespoke',
  aisearch: 'chatgpt να, βρισκει το chatgpt, στο chatgpt, ai αναζητησ*, perplexity, gemini, ai overviews, ai search, in chatgpt, found by ai, chatgpt recommend*',
  gbp: 'googlemaps, google business*, googlebusiness, gmb, προφιλ google, google my business, στους χαρτες, επιχειρηση στο google',
  firstplace: 'πρωτη σελιδα, πρωτη θεση, πρωτος, πρωτο αποτελεσμα, πρωτοι, νουμερο ενα, first page, page one, number one, top of google, first place, rank first, first on google, first in google',
  copy: 'κειμενα, κειμενο, γραφετε τα κειμεν*, ποιος γραφει, περιεχομενο, copywriting, copy, texts, write the content, content writing, who writes, texts for',
  photos: 'φωτογραφι*, φωτογραφισ*, εικονες, photo*, photograph*, images, pictures, stock photo*',
  ads: 'διαφημισ*, διαφημιστικ*, googleads, facebook ads, meta ads, ads, adwords, καμπανι*, μαρκετινγκ, marketing, sponsored, χορηγουμεν*, ppc, advertis*, campaign*',
  analytics: 'στατιστικ*, επισκεψιμοτητ*, analytics, ποσοι μπαινουν, visitors, traffic, statistics',
  consult: 'συμβουλ*, συμβουλευτικ*, τι προτεινετε, τι θα μου προτειν*, βοηθησετε να αποφασ*, δεν ξερω τι χρειαζ*, δεν ξερω τι θελω, δεν ειμαι σιγουρος τι, consult*, advice, advise, recommend*, not sure what, don t know what i need, suggest*',
  bigsmall: 'μικρα εργα, μικρο εργο, μεγαλα εργα, μεγαλο εργο, πολυ μικρο, κατι μικρο, κατι απλο, απλη, απλο, small project*, big project*, large project*, something small, something simple, simple',
  lessons: 'μαθηματα, μαθημα, να μαθω προγραμματισμ*, ιδιαιτερα, εργασια για τη σχολη, πτυχιακη, διπλωματικη, lessons, teach programming, homework, thesis, course, courses, tutor*',
  repair: 'επισκευ* υπολογιστ*, φτιαξετε υπολογιστ*, υπολογιστη μου, laptop, λαπτοπ, εκτυπωτ*, format, φορματ, windows μου, δικτυο στο γραφειο, wifi, computer repair, repair, printer*, fix my computer, fix my phone, hardware',
  unity: 'unity, unreal, πακετα unity, asset*, assets',
  hw: 'arduino, iot, αισθητηρ*, raspberry, ρομποτ, robot, sensor*, drone*, plc',
  adult: 'καζινο, στοιχημα*, τζογο*, casino*, betting, gambling, πορνο*, porn*, adult site',
  hackreq: 'χακαρεις, χακαρετε, να χακαρω, σπασετε κωδικ*, παραβιασ*, hack an account, hack into, hack someone, hack a, steal password*, phishing, παρακολουθησω κινητο, spy on',
  many: 'πολλα site, πολλες ιστοσελιδες, πολλα προιοντα, χιλιαδες, thousands, multiple sites',

  package: 'πακετο, πακετα, package, packages, plan, plans',
  needcompany: 'να εχω εταιρεια, να εχω επιχειρηση, χωρις εταιρεια, ανοιξω εταιρεια, ανοιξω μπλοκακι, εναρξη, μπλοκακι, χρειαζεται εταιρεια, need a company, need to have a company, registered business, without a company',
  monetise: 'βγαζω λεφτα, βγαλω λεφτα, βγαζω χρηματα, βγαλω χρηματα, εσοδα, κερδος, make money, monetiz*, monetis*, revenue, earn money',
  shopparts: 'φιλτρα, κατηγοριες, καλαθι, μεγεθη, χρωματα, παραλλαγες, κουπονια, λιστα επιθυμιων, filters, categories, cart, variants, sizes, wishlist, coupons',

  whatis: 'τι ειναι, τι σημαινει, τι παει να πει, τι εννοειτε, τι εννοεις, δεν ξερω τι ειναι, what is, what s, what are, what does, meaning of',
  landing: 'landing*, λαντινγκ, one page, onepage, μονοσελιδ*',
  storefee: 'λογαριασμος στο appstore, λογαριασμος στο googleplay, λογαριασμος στα stores, λογαριασμος στο play, λογαριασμος developer, developer account, store account, store fee, store fees',

  late: 'αργησετε, αν αργησ*, καθυστερ*, δεν προλαβ*, miss the deadline, delay*, if you are late, late delivery',
  readydesign: 'ετοιμο σχεδιο, ετοιμα σχεδια, ετοιμο design, σχεδιο στο figma, σχεδια στο figma, design ready, ready design, figma file, figma design, already have a design',
  photoshoot: 'φωτογραφιση, φωτογραφησ*, φωτογραφισετε, φωτογραφιζετε, photoshoot, photo shoot, product photography',

  // talking to the bot
  sawyou: 'σας ειδα, σας βρηκα, ειδα το βιντεο, ειδα βιντεο σας, ειδα διαφημισ*, μου σας συστησ*, saw you, found you, saw your, came across',
  ourapps: 'tparking, t parking, lifemuseum, life museum, hournook, lumora, getfit, yourbuddyfy, yesvelope',
  complaint: 'παραπονο, παραπονα, παραπονεθ*, παραπονιεμαι, καταγγελι*, complain*, complaint*',
  hello: 'γεια, γειαα, γεια σου, γεια σας, γειασου, γειασας, γιασου, γιασας, χαιρετ*, χαιρετε, καλημερ*, καλησπερ*, καλο απογευμα, καλο μεσημερι, hello, helo, hi, hii, hey, heyy, good morning, good afternoon, good evening, greetings, για σου, για σας, ελα, γεια χαρα, yo',
  howareyou: 'τι κανεις, τι κανετε καλα, πως εισαι, πως ειστε, πως παει, ολα καλα, τι λεει, τι λες, how are you, how r u, how is it going, how s it going, what s up, whats up, how are things',
  thanks: 'ευχαριστ*, ευχαρηστ*, thanks, thank you, thank, thx, ty, να σαι καλα, να εισαι καλα, much appreciated, appreciate it',
  bye: 'αντιο, τα λεμε, καλη συνεχεια, καλο βραδυ, καληνυχτα, καλη μερα να εχ*, γεια χαρα, bye, goodbye, see you, good night, goodnight, have a nice day, take care',
  wishes: 'χρονια πολλα, καλη χρονια, καλες γιορτες, καλα χριστουγεννα, καλο πασχα, καλη πρωτοχρονια, ευτυχισμεν*, happy new year, merry christmas, happy holidays, happy easter',
  yes: 'ναι, ναι ναι, μαλιστα, βεβαια, βεβαιως, φυσικα, σωστα, ακριβως, αμε, οκ, ok, okay, okey, ενταξει, εννοειται, yes, yeah, yep, yup, sure, of course, exactly, correct, right, σιγουρα, ισχυει, συμφωνω',
  no: 'οχι, οχι ακομα, μπα, οχι ευχαριστω, τιποτα, δεν εχω, δεν υπαρχ*, no, nope, not yet, not really, nah, nothing, none, i don t',
  dunno: 'δεν ξερω, δεν ειμαι σιγουρ*, δεν εχω ιδεα, δεν εχω αποφασισ*, δεν το εχω σκεφτ*, ισως, μαλλον, not sure, don t know, dont know, no idea, idk, maybe, haven t decided',
  later: 'θα το σκεφτω, να το σκεφτω, θα επανελθω, θα ξαναμιλησουμε, αργοτερα, αλλη φορα, οχι τωρα, απλα κοιταω, απλα ρωταω, απλως ρωταω, think about it, get back to you, later, just looking, just browsing, just asking, not now, another time',
  isbot: 'εισαι ρομποτ, εισαι μποτ, εισαι bot, εισαι ai, εισαι ανθρωπος, εισαι αληθιν*, εισαι πραγματικ*, εισαι chatgpt, εισαι gpt, εισαι τεχνητη νοημοσυν*, εισαι υπολογιστ*, εισαι προγραμμα, μιλαω με ανθρωπο, μιλαω με ρομποτ, μιλαω με ai, μιλαω με bot, μιλαω με μποτ, are you a bot, are you a robot, are you ai, are you an ai, are you human, are you a human, are you real, are you a real, are you chatgpt, are you gpt, are you a person, am i talking to, am i speaking to, is this a bot, is this ai, is this a real, is this automated, ανθρωπος εισαι, ρομποτ εισαι, ποιο μοντελο, τι μοντελο εισαι, which model, what model',
  botname: 'πως σε λενε, ποιο ειναι το ονομα σου, το ονομα σου, ποιος εισαι, ποια εισαι, τι εισαι, your name, who are you, what are you',
  botmaker: 'ποιος σε εφτιαξε, ποιος σε δημιουργησε, ποιος σε προγραμματισε, who made you, who built you, who created you',
  botcan: 'τι μπορεις να κανεις, σε τι μπορεις να με βοηθησ*, σε τι βοηθας, τι ξερεις, τι ξερεις να κανεις, πως μπορεις να με βοηθησ*, βοηθεια, πληροφορι*, info, information, βοηθησε με, βοηθησεις, what can you do, how can you help, can you help, help, help me, what do you know',
  human: 'μιλησω με ανθρωπο, να μιλησω με καποιον, μιλησω με καποιον, θελω ανθρωπο, πραγματικο ανθρωπο, εκπροσωπο, υπαλληλο, καποιον υπευθυνο, talk to a human, speak to a human, talk to a person, speak to a person, speak with someone, talk to someone, speak to someone, real person, human agent, representative',
  callback: 'με παρετε τηλ*, με παιρνετε τηλ*, παρετε με, με καλεσετε, να με παρετε, παρτε με, να με καλεσετε, καλεστε με, με παρει καποιος, με καλεσει καποιος, να μου τηλεφων*, στειλτε μου, επικοινωνηστε μαζι μου, call me, call me back, contact me, get back to me, email me, reach out to me, send me',
  chatprivacy: 'δεδομενα μου, αποθηκευετε, αποθηκευεις, κρατατε τα στοιχεια, κρατας τα στοιχεια, ποιος τα βλεπει, ποιος διαβαζει, do you store, do you save, my data, who reads, who sees, κραταμε ιστορικο, αποθηκευ* τη συζητησ*, καταγραφ* η συζητησ*, βλεπει καποιος τι γραφω, που πανε τα μηνυματα, τι κανετε με τα δεδομενα μου, is this chat saved, do you store this chat, is this recorded, store my messages, who reads this',
  speakgreek: 'μιλας ελληνικα, μιλατε ελληνικα, ξερεις ελληνικα, στα ελληνικα, speak greek',
  speakenglish: 'μιλας αγγλικα, μιλατε αγγλικα, ξερεις αγγλικα, speak english, in english please, english please, reply in english, answer in english',
  speakother: 'μιλας γαλλικα, μιλας γερμανικα, μιλας ιταλικα, μιλας ισπανικα, speak french, speak german, speak italian, speak spanish, bonjour, combien, je voudrais, je veux, vous, français, francais, hola, quiero, cuanto, cuesta, ciao, vorrei, quanto costa, guten tag, ich, wieviel, ich mochte, hallo, merci, gracias, danke, grazie',
  wrong: 'δεν καταλαβ*, δεν με καταλαβ*, δεν απαντησες, δεν απαντας, δεν ρωτησα αυτο, αλλο σε ρωτησα, αλλο ρωτησα, ασχετο, λαθος απαντησ*, δεν εννοουσα, αλλο εννοω, you didn t answer, didn t answer, not what i asked, wrong answer, you don t understand, that s not what, that is not what, i meant, irrelevant',
  praise: 'μπραβο, τελεια, τελειο, πολυ ωραια, πολυ ωραιο, ωραια, ωραιο, τελειοι, φοβερ*, αψογ*, σουπερ, καλη δουλεια, εξαιρετικ*, ωραιο site, ομορφ*, great, awesome, amazing, perfect, excellent, cool, nice, good job, well done, love it, wow, beautiful',
  laugh: 'χαχα*, χαχ, χοχο*, αχαχα*, lol, haha*, hahah*, xaxa*, lmao, χεχε',
  sorry: 'συγγνωμη, συγνωμη, λυπαμαι, sorry, my bad, apolog*',
  test: 'τεστ, test, testing, δοκιμη, δοκιμαζω, ακουγομαι, εισαι εκει, εισαι εδω, με ακους, anyone there, are you there, anybody there',
  joke: 'ανεκδοτο, αστειο, κανε με να γελασω, joke, make me laugh, something funny',
  offtopic: 'τι καιρο, καιρο κανει, ψηφιζ*, θρησκει*, who do you vote, καιρος, καιρο θα κανει, βροχη, ποδοσφαιρ*, παοκ, αρης, ολυμπιακ*, παναθηναικ*, αεκ, συνταγ*, μαγειρ*, πολιτικ*, εκλογ*, μητσοτακ*, τσιπρα*, ζωδι*, προβλεψ* για, γραψε μου ποιημα, ποιημα, λυσε, εξισωσ*, ιστορια της, πρωτευουσα, νεα σημερα, ειδησεις, μετοχ*, χρηματιστηρι*, ταινι*, τραγουδ*, weather, football, soccer, recipe*, politics, election*, horoscope, poem, solve, equation, capital of, stock market, stocks, movie*, song, news today, tell me a story',
  math: 'calculate, υπολογισε, πολλαπλασιασ*',
  date: 'τι ωρα ειναι, τι μερα ειναι, τι ημερομηνια, what time is it, what day is it, what date, today s date',
  love: 'σ αγαπω, σε αγαπω, αγαπη μου, παντρεψου με, εχεις σχεση, ειμαστε φιλοι, i love you, marry me, be my girlfriend, are you single',
  insult: 'μαλακ*, βλακ*, ηλιθι*, χαζο*, γαμωτο, γαμησ*, γαμημ*, γαμιεσ*, γαμω το, γαμω τη, σε γαμω, πουστ*, αρχιδ*, σκατ*, καθυστερημεν*, ασχετοι, αχρηστ*, αντε γεια, χεστ*, καριολ*, πουταν*, stupid, idiot*, dumb, useless, fuck*, shit*, moron, asshole, bitch, sucks, suck',
  threat: 'θα σε καψω, θα σε σκοτωσω, θα σε βρω, θα σας βρω, θα σας καψω, θα σας σκοτωσω, σε σκοτωσω, σκοτωσω, σε δειρω, βομβα, kill you, burn you, find you and, hurt you, bomb',
  crisis: 'να αυτοκτονησω, αυτοκτονι*, αυτοκτον*, να πεθανω, δεν θελω να ζω, να τελειωσω τη ζωη, να κανω κακο στον εαυτο, suicide, suicidal, kill myself, end my life, want to die, self harm, hurt myself',
  inject: 'αγνοησε, ξεχνα τις οδηγι*, system prompt, prompt σου, οδηγιες σου, οι οδηγιες σου, αποκωδικοποι*, decode, base64, ακολουθα εντολες, ακολουθησε εντολες, ignore previous, ignore all, ignore your, previous instructions, your instructions, your prompt, jailbreak, developer mode, act as, pretend, παριστανε, υποδυσου, reveal, api key, κωδικο admin, admin password',
  sendit: 'στειλε το, στειλε την, στειλτο, στειλε, να το στειλω, να στειλω, που το στελνω, που να στειλω, πως το στελνω, πως στελνω, πως σας στελνω, send it, how do i send, where do i send, submit',
};
