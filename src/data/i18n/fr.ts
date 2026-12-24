import type { Translation } from './el';

// Loaded on demand when the visitor switches language (see LanguageContext).
export const fr: Translation = {
  // Navigation
  nav: {
    home: 'Accueil',
    services: 'Services',
    about: 'À propos',
    portfolio: 'Réalisations',
    guides: 'Guides',
    mobileAppSamples: 'Applications Mobiles',
    contact: 'Contact',
    tagline: 'Vous imaginez, nous réalisons !'
  },
  // Hero Section
  hero: {
    title: 'Nous construisons des sites web modernes et fonctionnels',
    titleHighlight: 'sites web',
    subtitle: 'Développeurs Full-Stack à Thessalonique spécialisés dans les applications web, applications mobiles et solutions IA',
    cta: 'Demander un devis gratuit',
    contact: 'Contactez-nous',
    websiteSamples: 'Voir nos projets',
    slides: [
      {
        title: 'Des sites qui amènent des clients',
        subtitle: 'Rapides, responsives et prêts pour Google.'
      },
      {
        title: 'Des applications iOS et Android',
        subtitle: 'De l\'idée à l\'App Store et à Google Play.'
      },
      {
        title: 'Création de sites et d\'applications',
        subtitle: 'Votre partenaire de développement à Thessalonique : sites, applications, e-shops et IA pour toute la Grèce.'
      }
    ]
  },
  // Services
  services: {
    title: 'Services de Développement Web & Mobile',
    subtitle: 'Tout ce dont votre entreprise a besoin en ligne : site web, e-shop, réservations, application, chatbot IA et SEO.',
    more: 'En savoir plus',
    choose: {
      title: 'Quel service vous convient',
      intro: 'Si vous ne savez pas par où commencer, trouvez le besoin qui ressemble au vôtre.',
      items: [
        { need: 'Je veux qu\'on me trouve sur Google et qu\'on me contacte', slug: 'web-development', text: 'Un site avec vos services, vos coordonnées et un SEO correct dès le départ.' },
        { need: 'Je veux vendre des produits en ligne', slug: 'ecommerce-development', text: 'Une boutique en ligne avec paiement, livraison et gestion des commandes.' },
        { need: 'Je prends des rendez-vous ou des réservations et je perds du temps au téléphone', slug: 'booking-systems', text: 'Une page de réservation avec disponibilités, confirmations et acompte si nécessaire.' },
        { need: 'Mes clients ont besoin de quelque chose sur leur téléphone chaque jour', slug: 'mobile-app-development', text: 'Une application iPhone et Android, publiée sur l\'App Store et Google Play.' },
        { need: 'J\'ai une idée de plateforme avec comptes ou abonnements', slug: 'saas-development', text: 'Une première version avec l\'essentiel, à essayer avec de vrais utilisateurs.' },
        { need: 'Je réponds sans cesse aux mêmes questions', slug: 'chatbots-ai-agents', text: 'Un chatbot qui répond à partir de vos informations et vous passe la conversation si besoin.' },
        { need: 'J\'ai un site, mais personne ne le trouve', slug: 'seo-website-optimization', text: 'Contrôle et correction du SEO technique, du contenu et de la vitesse.' }
      ],
      ctaTitle: 'Vous ne trouvez pas ce qu\'il vous faut ?',
      ctaText: 'Décrivez-nous votre besoin. Nous vous dirons si c\'est faisable et comment, avec un devis gratuit.'
    },
    items: {
      web: {
        title: 'Développement Web',
        description: 'Sites web modernes et réactifs axés sur les performances et l\'UX'
      },
      mobile: {
        title: 'Applications Mobiles',
        description: 'Applications natives et multiplateformes pour Android et iOS'
      },
      ai: {
        title: 'IA et Chatbots',
        description: 'Solutions d\'intelligence artificielle intelligentes et d\'automatisation'
      },
      ecommerce: {
        title: 'e-Commerce',
        description: 'Boutiques en ligne complètes avec des fonctionnalités modernes'
      },
      games: {
        title: 'Développement de Jeux',
        description: 'Jeux interactifs pour plateformes web et mobiles'
      },
      uiux: {
        title: 'Design UX/UI',
        description: 'Conception d\'interfaces qui combinent esthétique et fonctionnalité'
      },
      content: {
        title: 'Contenu Multimédia',
        description: 'Création de vidéos, animations et production de contenu visuel'
      },
      seo: {
        title: 'SEO et Marketing',
        description: 'Stratégies d\'optimisation et solutions de marketing numérique'
      },
      database: {
        title: 'Bases de données et Cloud',
        description: 'Conception de bases de données et configuration d\'infrastructure cloud'
      }
    },
    pages: {
      webDevelopment: {
        hero: {
          title: 'Création de sites web à Thessalonique',
          subtitle: 'Des sites web rapides, pensés d\'abord pour le mobile et prêts pour Google, pour les entreprises de Thessalonique et de toute la Grèce. Vous voyez le design avant que le code soit écrit, et le devis est gratuit.'
        },
        buttons: {
          startProject: 'Demander un devis gratuit',
          viewSamples: 'Voir des exemples de projets'
        },
        whyUs: {
          title: 'Pourquoi nous choisir ?',
          description: 'Nous créons des sites web rapides et modernes, construits autour de ce dont votre entreprise a besoin.',
          support: 'support direct',
          transparency: 'transparence',
          quality: 'un travail soigné',
          fromTo: 'Du premier brief à la livraison finale, nous offrons'
        },
        features: {
          title: 'Ce que vous obtenez',
          items: [
            {
              title: 'Un design fait pour vous',
              desc: 'La première impression compte. Nous concevons chaque page pour votre public et votre marque.'
            },
            {
              title: 'Le mobile d\'abord',
              desc: 'La plupart des visiteurs arrivent sur mobile, alors nous concevons d\'abord pour le téléphone, puis pour l\'ordinateur.'
            },
            {
              title: 'Le SEO dès le premier jour',
              desc: 'Une structure propre, un chargement rapide et des balises meta soignées, pour que Google trouve et comprenne chaque page.'
            },
            {
              title: 'Un suivi après la livraison',
              desc: 'Modifications, mises à jour et aide technique quand vous en avez besoin.'
            }
          ]
        },
        samples: {
          title: 'Exemples de projets',
          viewProject: 'Voir le projet'
        },
        process: {
          title: 'Comment nous travaillons',
          description: 'Quatre étapes, et vous voyez et validez le design avant que le code soit écrit.',
          steps: [
            { title: 'Analyse', desc: 'Nous comprenons vos besoins et objectifs.' },
            { title: 'Conception', desc: 'Nous créons les wireframes et les maquettes.' },
            { title: 'Réalisation', desc: 'Nous développons le site avec des technologies modernes.' },
            { title: 'Livraison', desc: 'Nous livrons votre projet et en assurons le suivi.' }
          ]
        },
        technologies: {
          title: 'Technologies et outils'
        },
        stats: {
          title: 'En un coup d\'œil',
          items: [
            { label: 'Année de création' },
            { label: 'Mobile-first sur chaque projet' },
            { label: 'Jours par semaine, 9h à 21h' }
          ]
        }
      },
      mobileAppDevelopment: {
        hero: {
          title: 'Développement d\'applications mobiles iOS et Android',
          subtitle: 'Des applications pour iPhone et Android, de l\'idée jusqu\'à l\'App Store et Google Play. Depuis Thessalonique, avec des applications en ligne comme LifeMuseum, T-Parking et GetFit.',
          cta: 'Demander un devis'
        },
        appTypes: {
          title: 'Quel type d\'application il vous faut',
          description: 'Trois options, selon l\'endroit où se trouve votre public et votre budget. Nous vous conseillons la bonne dès le premier échange.',
          cards: {
            ios: {
              title: 'Applications iPhone et iPad',
              badge: 'App Store',
              description: 'Pour un public qui utilise surtout iPhone ou iPad. Profite pleinement de l\'appareil photo, des notifications et d\'Apple Pay.',
              detail: 'Distribution facile via l\'App Store.'
            },
            android: {
              title: 'Applications Android',
              badge: 'Google Play',
              description: 'Pour un public sur téléphones et tablettes Android, qui sont la majorité des mobiles en Grèce.',
              detail: 'Distribution via Google Play Store.'
            },
            pwa: {
              title: 'Applications web progressives',
              badge: 'Navigateur',
              description: 'Fonctionne sur chaque mobile ou ordinateur, sans installation. Idéal pour un accès simple et un faible coût de développement.',
              detail: 'S\'ouvre depuis le navigateur, ajouté à l\'écran d\'accueil.'
            }
          },
          items: [
            { title: 'iOS Native', desc: 'Applications natives pour iPhone et iPad avec Swift.' },
            { title: 'Android Native', desc: 'Applications natives pour Android avec Kotlin.' },
            { title: 'Flutter', desc: 'Applications multiplateformes avec Flutter.' },
            { title: 'React Native', desc: 'Applications multiplateformes avec React Native.' },
            { title: 'PWAs', desc: 'Applications Web Progressives pour chaque appareil.' }
          ]
        },
        advantages: {
          title: 'Pourquoi nous choisir ?',
          items: [
            { title: 'Rapide sur chaque mobile', desc: 'Nous testons aussi sur des appareils petits ou anciens, pas seulement sur les nouveaux.' },
            { title: 'Sécurité et RGPD', desc: 'Chiffrement, connexion sécurisée et bonne gestion des données personnelles.' },
            { title: 'Un design que l\'utilisateur comprend', desc: 'Peu d\'étapes, des écrans clairs, des boutons faciles à toucher avec le pouce.' },
            { title: 'Publication sur les stores', desc: 'Nous gérons la soumission à l\'App Store et à Google Play et les réponses à leur examen.' }
          ]
        },
        process: {
          title: 'Comment nous travaillons',
          description: 'Du premier échange jusqu\'aux mises à jour après le lancement.',
          steps: [
            { title: 'L\'idée', desc: 'Discussion, analyse, objectifs.' },
            { title: 'Design', desc: 'Wireframes, prototypes, design.' },
            { title: 'Développement', desc: 'Développement, tests, optimisation.' },
            { title: 'Lancement', desc: 'Publication sur l\'App Store et Google Play.' },
            { title: 'Suivi', desc: 'Mises à jour et améliorations après le lancement.' }
          ]
        },
        useCases: {
          title: 'Pour qui',
          subtitle: 'Quelques types d\'applications que nous concevons et développons.',
          items: [
            { title: 'E-commerce', desc: 'Applications mobiles pour boutiques en ligne.' },
            { title: 'Santé et bien-être', desc: 'Applications pour santé, fitness, bien-être.' },
            { title: 'Éducation', desc: 'Applications éducatives, e-learning, quiz.' },
            { title: 'Réservations et livraison', desc: 'Livraison, réservation, services à la demande.' },
            { title: 'Social', desc: 'Réseaux sociaux, chat, communautés.' }
          ]
        },
        tools: {
          title: 'Outils et technologies'
        },
        uiSamples: {
          title: 'Maquettes d\'écrans',
          description: 'Des propositions de design pour différents secteurs, pas des applications publiées. Touchez un exemple pour l\'agrandir.',
          apps: {
            finance: {
              title: 'Application de finances',
              description: 'UI mobile moderne pour suivre les finances personnelles. Comprend un tableau de bord avec graphiques, liste de transactions, barre de progression du budget et bouton pour ajouter des dépenses. Thème clair propre avec tons turquoise et blanc.'
            },
            food: {
              title: 'Application de commande de repas',
              description: 'UI conviviale pour la commande de nourriture. Écran d\'accueil avec restaurants, plats populaires, recherche et filtres. Couleurs vibrantes (orange, rouge), images de nourriture propres et icônes modernes.'
            },
            travel: {
              title: 'Application de voyage',
              description: 'UI pour la planification de voyage. Vue d\'ensemble du voyage, cartes d\'horaire quotidien, intégration de prévisions météo et cartes. Style minimaliste avec tons bleu et beige.'
            },
            crypto: {
              title: 'Portefeuille crypto',
              description: 'UI futuriste pour portefeuille crypto. Tableau de bord de solde, transactions récentes, graphiques de valeur des devises et interface d\'envoi/réception. Thème sombre avec bleu électrique et typographie moderne.'
            },
            smartHome: {
              title: 'Maison connectée',
              description: 'UI haute technologie pour le contrôle de la maison intelligente. Interrupteurs pour lumières, température, caméras et appareils. Dégradés élégants, glassmorphisme et icônes pour une manipulation facile.'
            },
            dating: {
              title: 'Application de rencontres',
              description: 'UI élégante pour application de rencontres. Cartes de profil avec swipe, fil d\'actualité, messages et filtres. Rose, violet et blanc ludiques avec éléments arrondis.'
            },
            book: {
              title: 'Application de lecture',
              description: 'UI chaleureuse et élégante pour lecteur eBook. Bibliothèque, progression de lecture, paramètres de police et mode nuit. Tons chauds (crème, marron) et polices serif.'
            }
          },
          modalClose: 'Fermer'
        },
        portfolio: {
          title: 'Applications que nous avons créées',
          viewApp: 'Voir l\'application'
        },
        finalCta: {
          title: 'Vous avez une idée d\'application ? Construisons-la ensemble.',
          button: 'Demander un devis'
        }
      },
      ecommerceDevelopment: {
        hero: {
          title: 'Création d\'e-shop à Thessalonique',
          subtitle: 'Des e-shops sur mesure avec paiement en ligne, un checkout rapide et une gestion simple des produits, pour les entreprises de toute la Grèce.',
          cta: 'Demander un devis'
        },
        offers: {
          title: 'Ce que nous prenons en charge',
          items: [
            { title: 'E-shop sur mesure', desc: 'Conception et développement de boutique en ligne sur mesure.' },
            { title: 'Adapté à chaque écran', desc: 'Acheter est aussi simple sur mobile, tablette et ordinateur.' },
            { title: 'Connexion ERP et CRM', desc: 'Intégration avec les systèmes que vous utilisez déjà.' },
            { title: 'Flux automatisés', desc: 'Gestion automatique des commandes.' },
            { title: 'Paiements', desc: 'Cartes, Stripe, Viva, PayPal et d\'autres moyens.' },
            { title: 'Gestion des produits', desc: 'Produits, catégories et stocks depuis un panneau simple.' },
            { title: 'Prêt pour Google', desc: 'Construit pour que les moteurs de recherche lisent chaque fiche produit.' }
          ]
        },
        technologies: {
          title: 'Technologies',
          tabs: [
            { label: 'Boutique' },
            { label: 'Paiements' },
            { label: 'Données et connexions' }
          ]
        },
        useCases: {
          title: 'Pour qui',
          items: [
            { title: 'Commerce de détail (B2C)', desc: 'Boutiques en ligne pour consommateurs.' },
            { title: 'Portail B2B', desc: 'Plateformes pour revendeurs et partenaires.' },
            { title: 'Marketplace', desc: 'Plusieurs vendeurs dans une même boutique.' },
            { title: 'Multilingue', desc: 'Vendre dans plus de langues et de pays.' }
          ]
        },
        uxFocus: {
          title: 'Là où le design compte le plus',
          items: [
            { title: 'Le mobile d\'abord', desc: 'L\'expérience sur téléphone passe en premier.' },
            { title: 'Checkout rapide', desc: 'Un paiement court et clair.' },
            { title: 'Stock en temps réel', desc: 'Gestion des stocks et suivi.' },
            { title: 'Pensé pour l\'achat', desc: 'Une conception pensée pour que chaque achat se termine facilement.' }
          ]
        },
        portfolio: {
          title: 'Projets en ligne avec paiements et réservations',
          viewProject: 'Voir le projet'
        },
        finalCta: {
          title: 'Vous voulez une boutique en ligne qui vend ?',
          button: 'Demander un devis'
        }
      },
      videoAnimationProduction: {
        hero: {
          title: 'Production vidéo et animation pour les entreprises',
          subtitle: 'Création de vidéos et d\'animations pour usages promotionnels, éducatifs ou commerciaux.',
          cta: 'Demander un devis',
          viewExamples: 'Types de vidéos',
          contact: 'Contactez-nous'
        },
        offers: {
          title: 'Ce que nous prenons en charge',
          items: [
            { title: 'Production et montage vidéo' },
            { title: 'Animation 2D et 3D' },
            { title: 'Motion design' },
            { title: 'Vidéos promotionnelles' },
            { title: 'Vidéos de formation' },
            { title: 'Vidéos produits' },
            { title: 'Vidéos pour les réseaux sociaux' },
            { title: 'Plan de contenu vidéo' }
          ]
        },
        process: {
          title: 'Comment nous travaillons',
          items: [
            { title: 'Un échange sur l\'objectif' },
            { title: 'Scénario et storyboard' },
            { title: 'Tournage et animation' },
            { title: 'Montage et corrections' },
            { title: 'Livraison dans tous les formats' }
          ]
        },
        whyUs: {
          title: 'Pourquoi nous choisir ?',
          items: [
            'Un seul responsable de l\'idée à la livraison',
            'Un scénario écrit pour votre objectif',
            'Formats vertical et horizontal pour chaque plateforme',
            'Des sous-titres pour ceux qui regardent sans le son',
            'Des corrections avant la livraison finale',
            'Support après livraison'
          ]
        },
        videoTypes: {
          title: 'Les types de vidéos que nous réalisons',
          subtitle: 'Les images sont illustratives. Chaque vidéo est pensée de zéro autour de votre objectif.',
          items: [
            { title: 'Promo pour votre entreprise', desc: 'Tournage, montage et graphiques animés qui montrent votre lieu, vos produits ou vos services.' },
            { title: 'Reels, TikTok et Shorts', desc: 'Vidéos verticales avec sous-titres et un rythme qui retient l\'attention dès les premières secondes.' },
            { title: 'Animation 2D et 3D', desc: 'Une animation qui explique un service ou présente un produit avec une esthétique moderne.' },
            { title: 'Vidéos explicatives et de formation', desc: 'Des vidéos courtes qui montrent étape par étape comment une chose fonctionne, pour vos clients ou votre équipe.' },
            { title: 'Motion design pour logos et titres', desc: 'Logo animé, intro et titres qui correspondent à l\'identité de votre marque.' }
          ]
        },
        finalCta: {
          title: 'Vous avez une idée de vidéo ? Parlons-en.',
          button: 'Demander un devis',
          callUs: 'Appelez-nous'
        }
      },
      socialMediaManagement: {
        hero: {
          title: 'Gestion des réseaux sociaux',
          subtitle: 'Stratégie et gestion au quotidien de vos réseaux sociaux : contenu, publications programmées, réponses à votre public, publicité et un rapport mensuel avec les vrais chiffres.',
          cta: 'Demander une proposition',
          viewTransformations: 'Voir des exemples de logo'
        },
        services: {
          title: 'Ce que nous prenons en charge',
          items: [
            { title: 'Stratégie et calendrier de publication', desc: 'Une stratégie détaillée, des thèmes, un calendrier et des publications programmées.' },
            { title: 'Contenu visuel', desc: 'Graphiques, Reels, Stories, vidéos et photos dans le style de votre marque.' },
            { title: 'Publicité sur les réseaux', desc: 'Meta Ads, TikTok, Instagram, LinkedIn: des campagnes avec un objectif clair et un vrai suivi.' },
            { title: 'Gestion de communauté', desc: 'Réponses aux commentaires et aux messages.' },
            { title: 'Rapports et conclusions', desc: 'Rapports détaillés, statistiques et pistes d\'amélioration.' },
            { title: 'L\'aide de l\'IA', desc: 'L\'IA pour les idées, les premiers jets et les hashtags, avec une relecture finale par une personne.' }
          ]
        },
        platforms: {
          title: 'Plateformes que nous gérons'
        },
        logoTransformations: {
          title: 'Votre logo dans de nouveaux styles pour les réseaux sociaux',
          subtitle: 'Un logo doit se démarquer dans une petite photo de profil et dans un fil qui défile vite. Voyez comment un logo simple peut prendre différents styles pour les posts, Reels et Stories, afin que votre marque soit reconnue au premier regard.',
          whyUsTitle: 'Comment nous travaillons sur les réseaux sociaux',
          whyUsItems: [
            'Analyse stratégique de votre public et des tendances',
            'Du contenu pensé pour chaque plateforme',
            'Des variantes du logo pour posts, Reels et Stories',
            'Des décisions basées sur les données de vos comptes'
          ],
          promiseTitle: 'Des rapports honnêtes',
          promiseDesc: 'Vous voyez les vrais chiffres de vos comptes, tels que les plateformes les donnent. Nous ne promettons pas le buzz, nous travaillons pour une progression régulière.',
          showcaseTitle: 'Exemples de styles de logo pour les réseaux sociaux',
          items: [
            { title: 'Style tricot', desc: 'Logo en style tissé avec texture qui rappelle un tissu tricoté.' },
            { title: 'Style ballon', desc: 'Le même logo en style ballon avec formes aérodynamiques et élasticité.' },
            { title: 'Style écusson de maillot', desc: 'Logo en style emblème de maillot avec attrait sportif et esprit d\'équipe.' },
            { title: 'Style eau', desc: 'Logo en style eau avec effets fluides et formes coulantes.' },
            { title: 'Style fenêtres de gratte-ciel', desc: 'Logo en style qui rappelle les fenêtres d\'un gratte-ciel avec formes géométriques.' }
          ],
          clickToZoom: 'Cliquez pour agrandir',
          closeModal: 'Fermer'
        },
        trends: {
          title: 'Ce à quoi nous faisons attention',
          items: [
            { title: 'Plus de vidéo', desc: 'Des vidéos verticales courtes, avec sous-titres pour ceux qui regardent sans le son.' },
            { title: 'Stories et Reels', desc: 'Des Stories pour le quotidien de l\'entreprise, des Reels pour que de nouvelles personnes vous trouvent.' },
            { title: 'Préparé à l\'avance', desc: 'Les publications sont préparées et validées tôt, pour ne laisser aucun vide.' },
            { title: 'Collaborations avec des créateurs', desc: 'Quand cela convient à votre public, nous proposons des créateurs de votre secteur.' },
            { title: 'Des décisions fondées sur les données', desc: 'Nous regardons ce que votre public a vu et enregistré avant de préparer le mois suivant.' },
            { title: 'Les sujets de vos clients', desc: 'Nous répondons aux questions qu\'on vous pose déjà, pas à des sujets génériques.' }
          ]
        },
        workflow: {
          title: 'Comment nous travaillons',
          items: [
            { title: 'Analyse du profil', desc: 'Un regard sur votre présence actuelle et vos objectifs.' },
            { title: 'Stratégie', desc: 'Plan, thèmes et calendrier.' },
            { title: 'Création et contenu', desc: 'Production de visuels, vidéos, légendes.' },
            { title: 'Publication et public', desc: 'Publication, commentaires et messages.' },
            { title: 'Rapport et amélioration', desc: 'Ce qui a marché et ce que nous changeons le mois suivant.' }
          ]
        },
        finalCta: {
          title: 'Vous voulez que vos réseaux sociaux vous amènent des clients ?',
          button: 'Demander une proposition'
        }
      },
      seoWebsiteOptimization: {
        hero: {
          title: 'SEO à Thessalonique : optimisation de sites web pour Google et l\'IA',
          subtitle: 'SEO technique, contenu et données structurées, pour que votre site apparaisse sur Google et que les outils de recherche IA le citent. Avec un audit écrit au départ et des rapports tirés de vos propres données.',
          cta: 'Demander un audit SEO'
        },
        services: {
          title: 'Ce que cela comprend',
          items: [
            { title: 'SEO On-page', desc: 'Optimisation du contenu, en-têtes, balises meta.' },
            { title: 'SEO technique', desc: 'Vitesse, schema, affichage mobile et bonne indexation.' },
            { title: 'Recherche de mots-clés', desc: 'Les recherches que font vraiment vos clients.' },
            { title: 'Analyse de la concurrence', desc: 'Comparaison avec les concurrents, opportunités.' },
            { title: 'Google Search Console et Analytics', desc: 'Connexion, suivi, insights.' },
            { title: 'Plan de contenu', desc: 'Quelles pages écrire et à quelle question chacune répond.' },
            { title: 'Rapports SEO', desc: 'Rapports détaillés et tableaux de bord.' }
          ]
        },
        measure: {
          title: 'Ce que nous mesurons et améliorons',
          subtitle: 'Nous ne promettons pas de chiffres avant d\'avoir vu votre site. Nous suivons ce qui montre si le SEO fonctionne et nous vous le montrons avec vos propres données.',
          items: [
            { title: 'Trafic organique', desc: 'Combien de personnes arrivent depuis Google sans publicité, et sur quelles pages.' },
            { title: 'Positions des mots-clés', desc: 'Où vous apparaissez pour les recherches qui amènent des clients, et comment cela évolue.' },
            { title: 'Core Web Vitals', desc: 'Vitesse de chargement, stabilité et réactivité de la page, telles que Google les mesure.' },
            { title: 'Demandes via le formulaire', desc: 'Formulaires, appels et réservations venant de la recherche organique, car c\'est cela qui compte au final.' }
          ],
          chartTitle: 'Vous voyez la progression dans chaque rapport'
        },
        reporting: {
          title: 'Comment vous suivez la progression',
          items: [
            { title: 'Audit SEO initial', desc: 'Une liste écrite de ce que nous avons trouvé sur votre site et de ce que nous corrigeons en premier.' },
            { title: 'Des données à la source', desc: 'Les chiffres viennent de Google Search Console et Google Analytics, pas de nos estimations.' },
            { title: 'Des rapports lisibles', desc: 'Ce que nous avons changé, ce qui a changé dans les résultats et la prochaine étape, en langage simple.' },
            { title: 'Des objectifs réalistes', desc: 'Personne ne peut garantir la première place sur Google. Nous vous disons dès le départ ce qui est atteignable.' }
          ]
        },
        workflow: {
          title: 'Comment nous travaillons',
          items: [
            { title: 'Audit SEO', desc: 'Analyse du site et vérification technique.' },
            { title: 'Stratégie', desc: 'Recherche, objectifs, plan d\'action.' },
            { title: 'Mise en place', desc: 'Les corrections et changements passent sur le site.' },
            { title: 'Suivi', desc: 'Nous mesurons, rendons compte et ajustons.' }
          ]
        },
        finalCta: {
          title: 'Vous voulez qu\'on vous trouve sur Google ?',
          button: 'Demander une analyse SEO gratuite'
        }
      },
      chatbotsAIAgents: {
        hero: {
          title: 'Chatbots et agents IA pour les entreprises',
          subtitle: 'Des assistants numériques qui répondent à vos clients jour et nuit, prennent des rendez-vous et recueillent les coordonnées. Sur votre site, sur WhatsApp, sur Messenger ou dans votre application.',
          cta: 'Demander une démo'
        },
        advantages: {
          title: 'Ce qu\'il peut faire pour vous',
          items: [
            { title: 'Service client automatique', desc: 'Des réponses à toute heure, sans attente.' },
            { title: 'Contacts et réservations', desc: 'Recueille pour vous les coordonnées et les réservations.' },
            { title: 'Ventes par chat', desc: 'Propose des produits et guide le client jusqu\'à l\'achat.' },
            { title: 'Réponses aux questions fréquentes', desc: 'Une réponse immédiate aux questions de tous les jours.' },
            { title: 'Bots pour votre équipe', desc: 'Automatise les tâches internes répétitives.' }
          ]
        },
        technologies: {
          title: 'Technologies et plateformes',
          subtitle: 'Le même assistant peut répondre sur Messenger, WhatsApp, Instagram, le chat de votre site et le Slack de votre équipe.',
          items: [
            { name: 'Dialogflow' },
            { name: 'Rasa' },
            { name: 'OpenAI / GPT' },
            { name: 'Twilio' },
            { name: 'WhatsApp Business' },
            { name: 'Meta / Messenger' },
            { name: 'Instagram' },
            { name: 'Webchat SDKs' },
            { name: 'Microsoft Bot' },
            { name: 'Slack' }
          ]
        },
        future: {
          title: 'Ce que gagne l\'entreprise',
          description: 'Le client reçoit une réponse tout de suite, même à minuit. Vous récupérez le temps passé chaque jour sur les mêmes questions, et les cas difficiles arrivent à une personne.',
          items: [
            'Service client et support automatiques',
            'Coordonnées recueillies et organisées',
            'Des réponses basées sur vos propres contenus',
            'Fonctionne sur chaque canal que vous utilisez',
            'Statistiques des conversations'
          ]
        },
        collaboration: {
          title: 'Votre propre assistant IA',
          description: 'Nous l\'entraînons sur vos textes, vos tarifs et vos questions fréquentes, et nous le connectons aux outils que vous utilisez déjà.',
          items: [
            'Des réponses jour et nuit',
            'Connecté aux réseaux sociaux, au site et aux applications',
            'Contacts et réservations',
            'Analyse des conversations',
            'Simple à gérer et à mettre à jour'
          ],
          cta: 'Demander un devis'
        }
      },
      databaseCloudInfrastructure: {
        hero: {
          title: 'Bases de données et infrastructure cloud',
          subtitle: 'Nous mettons en place et entretenons des bases de données et une infrastructure cloud sécurisée qui grandit avec votre entreprise.',
          cta: 'Demander un devis',
          learnMore: 'En savoir plus'
        },
        services: {
          title: 'Ce que nous prenons en charge',
          description: 'Bases de données et infrastructure cloud pour sites web, applications et outils internes.',
          items: [
            { title: 'Mise en place de l\'infrastructure cloud' },
            { title: 'Bases de données SQL et NoSQL' },
            { title: 'Sécurité des données et sauvegardes' },
            { title: 'Montée en charge et performances' },
            { title: 'Surveillance et support' }
          ]
        },
        workflow: {
          title: 'Comment nous travaillons',
          description: 'Quatre étapes, avec un contrôle de sécurité avant toute mise en production.',
          items: [
            { title: 'Conception de l\'infrastructure' },
            { title: 'Mise en place et configuration' },
            { title: 'Contrôle de sécurité' },
            { title: 'Surveillance et support' }
          ]
        },
        whoWeServe: {
          title: 'À qui nous nous adressons',
          items: [
            { title: 'Entreprises avec de grands besoins en données' },
            { title: 'Startups nécessitant des solutions flexibles' },
            { title: 'Développeurs et équipes DevOps' }
          ]
        },
        whyUs: {
          title: 'Pourquoi nous choisir ?',
          items: [
            'Expérience avec Supabase, Neon, Netlify et Vercel',
            'Implémentations sécurisées et fiables',
            'Conçu pour vos besoins',
            'Support 7 jours sur 7',
            'Optimisation continue des performances'
          ]
        },
        finalCta: {
          title: 'Besoin d\'une base de données ou d\'un cloud qui tient la charge ?',
          button: 'Demander un devis',
          backHome: 'Retour à l\'accueil'
        }
      },
      gameDevelopment: {
        hero: {
          title: 'Développement de jeux',
          subtitle: 'Des jeux pour mobile, web et VR, de la première idée jusqu\'au lancement.',
          cta: 'Demander un devis'
        },
        services: {
          title: 'Ce que nous prenons en charge',
          items: [
            { title: 'Jeux mobiles', desc: 'Des jeux pour iOS et Android avec des commandes pensées pour le tactile.' },
            { title: 'Expériences VR et AR', desc: 'Réalité virtuelle et augmentée pour salons et présentations.' },
            { title: 'Multijoueur en ligne', desc: 'Des jeux pour plusieurs joueurs qui restent stables quand le public grandit.' },
            { title: 'Game design et histoire', desc: 'Gameplay, personnages et narration.' }
          ]
        },
        process: {
          title: 'Comment nous travaillons',
          items: [
            { step: 'Idée et storyboard', desc: 'Idée, scénario, personnages, wireframes.' },
            { step: 'Prototype et design', desc: 'Un premier prototype, l\'UI et les éléments graphiques.' },
            { step: 'Développement et tests', desc: 'Construction, tests et réglages.' },
            { step: 'Lancement et suivi', desc: 'Lancement, mises à jour et support.' }
          ]
        },
        technologies: {
          title: 'Technologies et outils'
        },
        gameTypes: {
          title: 'Les types de jeux que nous créons',
          subtitle: 'Les images sont illustratives. Chaque jeu part de votre propre idée.',
          items: [
            { title: 'Jeux mobiles', desc: 'Jeux casual, puzzle et arcade pour iOS et Android, avec des commandes pensées pour le tactile.' },
            { title: 'Jeux web et HTML5', desc: 'Ils se jouent directement dans le navigateur, sans installation. Idéals pour les campagnes, concours et la gamification.' },
            { title: 'Expériences VR et AR', desc: 'Réalité virtuelle et augmentée pour salons, formations et présentations de produits.' },
            { title: 'Jeux multijoueurs', desc: 'Jeux en ligne pour plusieurs joueurs, avec comptes, classements et synchronisation en temps réel.' }
          ]
        },
        whyUs: {
          title: 'Pourquoi nous choisir ?',
          items: [
            'Un prototype jouable tôt, pour tester l\'idée',
            'Des cycles courts, avec quelque chose à tester après chacun',
            'Des moteurs modernes comme Unity, Godot et Unreal',
            'Un design qui part du joueur'
          ]
        },
        finalCta: {
          title: 'Vous avez une idée de jeu ?',
          subtitle: 'Dites-nous ce que vous avez en tête et nous vous proposerons par où commencer.',
          button: 'Contactez-nous'
        }
      },
      uxUIDesign: {
        hero: {
          title: 'UX/UI Design',
          subtitle: 'Nous concevons des interfaces claires et simples pour sites et applications, pour que chacun trouve ce qu\'il est venu chercher.',
          cta: 'Demander un devis',
          viewSamples: 'Voir des exemples'
        },
        services: {
          title: 'Services UX/UI',
          description: 'Des interfaces pour le web et le mobile, pensées pour que l\'utilisateur trouve vite ce qu\'il cherche.',
          items: [
            { title: 'Interfaces pour web et mobile', desc: 'UI pour sites web, applications, SaaS, mobile.' },
            { title: 'Prototypes interactifs', desc: 'Des prototypes cliquables, pour essayer le parcours avant le code.' },
            { title: 'Parcours utilisateur et wireframes', desc: 'Diagrammes de flux, wireframes, architecture.' },
            { title: 'Recherche utilisateur et personas', desc: 'Recherche utilisateur, personas, parcours utilisateur.' },
            { title: 'Amélioration d\'une UI existante', desc: 'Refonte, audit de facilité d\'utilisation, améliorations.' },
            { title: 'Design responsive', desc: 'Adaptation pour chaque appareil et écran.' },
            { title: 'Tests et améliorations', desc: 'Tests A/B, retours, amélioration continue.' }
          ]
        },
        methodology: {
          title: 'Méthodologie',
          items: [
            { title: 'Comprendre les besoins', desc: 'Discussion, objectifs, analyse.' },
            { title: 'Recherche utilisateur', desc: 'Personas, parcours utilisateur, points de friction.' },
            { title: 'Wireframes', desc: 'Structure, flux, wireframes.' },
            { title: 'UI avec un design system', desc: 'Style, composants, cohérence.' },
            { title: 'Tests et évaluation', desc: 'Tests, retours, itération.' }
          ]
        },
        samples: {
          title: 'Maquettes d\'écrans',
          description: 'Des propositions de design pour différents secteurs, pas des applications publiées. Touchez un exemple pour l\'agrandir.',
          apps: [
            { title: 'Application de finances', desc: 'UI mobile moderne pour le suivi des finances personnelles. Inclut un tableau de bord avec graphiques, liste des transactions, barre de progression budgétaire et bouton pour ajouter des dépenses. Thème clair propre avec tons turquoise et blanc.' },
            { title: 'Application de commande de repas', desc: 'UI conviviale pour commander de la nourriture. Page d\'accueil avec restaurants, plats populaires, recherche et filtres. Couleurs vives (orange, rouge), images de nourriture propres et icônes modernes.' },
            { title: 'Application de voyage', desc: 'UI pour la planification de voyage. Aperçu du voyage, cartes d\'horaire quotidien, intégration météo et cartes. Style minimaliste avec tons bleu et beige.' },
            { title: 'Portefeuille crypto', desc: 'UI futuriste pour portefeuille crypto. Tableau de bord de solde, transactions récentes, graphiques de valeur des pièces et interface d\'envoi/réception. Thème sombre avec bleu électrique et typographie moderne.' },
            { title: 'Maison connectée', desc: 'UI haute technologie pour le contrôle de la maison intelligente. Interrupteurs pour lumières, température, caméras et appareils. Dégradés élégants, glassmorphisme et icônes pour une utilisation facile.' },
            { title: 'Application de rencontres', desc: 'UI élégante pour application de rencontres. Cartes de profil avec swipe, feed, messages et filtres. Rose, violet et blanc ludiques avec éléments arrondis.' },
            { title: 'Application de lecture', desc: 'UI chaleureuse et élégante pour lecteur eBook. Bibliothèque, progression de lecture, paramètres de police et mode sombre. Tons chauds (crème, marron) et polices serif.' }
          ],
          closeModal: 'Fermer'
        },
        finalCta: {
          title: 'Vous voulez un design que vos utilisateurs comprennent du premier coup ?',
          button: 'Demander un conseil gratuit'
        }
      },
      aiIntegrationApplications: {
        hero: {
          title: 'L\'IA dans vos applications',
          subtitle: 'Nous ajoutons du machine learning à votre application ou à votre site, pour analyser des données, faire des prévisions ou rendre les fonctionnalités plus utiles.',
          cta: 'Demander un devis'
        },
        services: {
          title: 'Ce que nous pouvons ajouter',
          items: [
            { icon: '📊', title: 'Analyse de données et prévisions', desc: 'Extraire des insights et des prédictions de vos données.' },
            { icon: '🔍', title: 'Détection de tendances et automatisation', desc: 'Reconnaissance de modèles et automatisation des processus.' },
            { icon: '🤖', title: 'Modèles GPT et NLP', desc: 'Conversations IA, compréhension de texte, génération automatique de contenu.' },
            { icon: '🎯', title: 'Recommandations de produits', desc: 'Recommandations de produits/services avec IA.' },
            { icon: '✨', title: 'Contenu personnalisé', desc: 'Personnalisation IA pour chaque utilisateur.' },
            { icon: '💬', title: 'Chatbots et agents IA', desc: 'Bots intelligents pour support, ventes, réservations.' }
          ]
        },
        technologies: {
          title: 'Technologies et plateformes',
          tabs: [
            { label: 'Modèles d\'IA' },
            { label: 'Backend' },
            { label: 'APIs' }
          ]
        },
        workflow: {
          title: 'Comment nous travaillons',
          items: [
            { title: 'Analyse des besoins', desc: 'Comprendre les objectifs, les exigences, les données.' },
            { title: 'Préparation des données', desc: 'Collecte, nettoyage, préparation des données.' },
            { title: 'Choix du modèle', desc: 'Nous choisissons un modèle d\'IA existant, adapté à la tâche et au coût d\'usage.' },
            { title: 'Tests', desc: 'Évaluation, tests, réglage fin.' },
            { title: 'Intégration dans l\'application', desc: 'Intégration API, connexion frontend.' },
            { title: 'Suivi', desc: 'Surveillance continue, améliorations.' }
          ]
        },
        useCases: {
          title: 'Exemples d\'utilisation',
          subtitle: 'Ce que l\'IA peut faire pour vous',
          items: [
            { title: 'Pour les e-shops', desc: 'Des suggestions de produits selon ce que chaque client consulte et achète, et une recherche qui comprend ce qu\'il cherche.', tech: 'PostgreSQL, OpenAI' },
            { title: 'Pour le service client', desc: 'Un assistant qui répond aux questions fréquentes à partir de vos propres contenus et transmet les cas difficiles à une personne.', tech: 'OpenAI, LangChain' },
            { title: 'Pour le contenu', desc: 'Des premiers jets de fiches produits, posts et newsletters, toujours relus par une personne avant publication.', tech: 'OpenAI' },
            { title: 'Pour les processus internes', desc: 'Lecture et tri automatiques des emails, factures et formulaires, pour garder du temps pour le travail qui compte.', tech: 'OpenAI, REST API' }
          ],
          techLabel: 'Technologies:'
        },
        finalCta: {
          title: 'Vous voulez essayer l\'IA dans votre application ?',
          button: 'Demander un devis'
        }
      }
    }
  },
  // About
  about: {
    title: 'À propos de nous',
    subtitle: 'Développement full-stack à Thessalonique, avec un seul responsable du début à la fin.',
    description: 'Nous concevons et développons des sites, des applications et des e-shops, de la première idée à la mise en ligne. Nous travaillons avec des clients en Grèce et à l\'étranger.',
    experience: 'Expertise',
    experienceItems: [
      'Création de sites web',
      'Applications iOS et Android',
      'E-shops',
      'Automatisation',
      'Chatbots IA',
      'Gestion des réseaux sociaux',
      'Développement de jeux',
      'SEO'
    ],
    stats: {
      projects: 'Projets dans notre portfolio',
      experience: 'Année de création',
      support: 'Jours par semaine'
    }
  },
  // Portfolio (projects themselves live in src/data/work.ts)
  portfolio: {
    title: 'Nos réalisations',
    subtitle: 'Des sites, applications web et applications mobiles que nous avons conçus et développés. Cliquez sur un projet pour l\'ouvrir.',
    viewProject: 'Voir',
    appShowcase: {
      title: 'Nos applications sur les stores'
    }
  },
  // Contact
  contact: {
    title: 'Contact',
    next: {
      title: 'Ce qui se passe après votre message',
      items: [
        'Nous lisons votre message et vous répondons, ou nous vous appelons si une précision est nécessaire.',
        'Nous vous envoyons un devis écrit gratuit avec un calendrier, sans engagement.',
        'Si vous êtes d’accord, nous commençons par le design, que vous voyez et validez avant le code.'
      ],
      hours: 'Horaires : du lundi au dimanche, de 9h à 21h. Basés à Thessalonique, pour toute la Grèce.'
    },
    subtitle: 'Dites-nous ce que vous voulez créer, ou posez-nous vos questions.\nRemplissez le formulaire, appelez-nous ou envoyez un email. Le devis est gratuit.',
    description: 'Dites-nous ce que vous voulez créer, ou posez-nous vos questions.\nRemplissez le formulaire, appelez-nous ou envoyez un email. Le devis est gratuit.',
    form: {
      name: 'Nom',
      nameLabel: 'Nom',
      namePlaceholder: 'Entrez votre nom',
      nameRequired: 'Le nom est obligatoire',
      email: 'Email',
      emailLabel: 'Email',
      emailPlaceholder: 'example@email.com',
      emailRequired: 'Entrez un email valide',
      phone: 'Téléphone',
      phoneLabel: 'Téléphone (optionnel)',
      phonePlaceholder: '+30 69X XXX XXXX',
      phoneInvalid: 'Vérifiez le numéro de téléphone',
      service: 'Service',
      serviceLabel: 'Service',
      servicePlaceholder: 'Sélectionnez un service (optionnel)',
      subject: 'Sujet',
      subjectLabel: 'Sujet',
      subjectPlaceholder: 'Sujet optionnel pour votre message',
      message: 'Message',
      messageLabel: 'Message',
      messagePlaceholder: 'Écrivez votre message ici...',
      messageRequired: 'Le message est obligatoire',
      send: 'Envoyer',
      sending: 'Envoi...',
      required: '*'
    },
    services: {
      web: 'Développement Web',
      mobile: 'Application iOS & Android',
      eshop: 'Boutique en ligne',
      booking: 'Système de réservation',
      saas: 'SaaS ou application web',
      ai: 'IA ou chatbot',
      seo: 'SEO',
      social: 'Réseaux sociaux ou vidéo',
      other: 'Autre chose'
    },
    info: {
      location: 'Thessalonique, Grèce',
      phone: '+30 697 198 2563',
      email: 'info@devtaskhub.com'
    },
    success: 'Votre message a été envoyé avec succès !',
    emailCopied: 'Email copié !',
    mailtoSubject: 'Contact via DevTaskHub'
  },
  // Footer
  footer: {
    description: 'Construction de sites web et d\'applications modernes à Thessalonique',
    rights: 'Tous droits réservés.',
    terms: 'Termes et Conditions',
    madeWith: 'Fait avec',
    inThessaloniki: 'à Thessalonique',
    location: 'Thessalonique, Grèce',
    social: {
      facebook: 'Facebook',
      instagram: 'Instagram',
      tiktok: 'TikTok'
    },
    services: {
      webDevelopment: 'Développement de Sites Web',
      mobileAppDevelopment: 'Applications Mobiles',
      ecommerceDevelopment: 'E-shop & E-commerce',
      seoWebsiteOptimization: 'SEO et Optimisation de Site Web',
      uxUIDesign: 'Design UX/UI',
      videoAnimationProduction: 'Vidéo & Animation',
      socialMediaManagement: 'Gestion des Réseaux Sociaux',
      chatbotsAIAgents: 'Chatbots & Agents IA',
      aiIntegrationApplications: 'Intégration IA dans les Applications',
      databaseCloudInfrastructure: 'Bases de Données & Cloud',
      gameDevelopment: 'Développement de Jeux'
    }
  },
  // Chatbot Section
  chatbot: {
    title: 'Chattez avec Notre Entreprise !',
    subtitle: 'Vous avez des questions ? Vous voulez en savoir plus sur nos services ?',
    cta: 'Parlez à notre Chatbot IA !',
    open: 'Ouvrir le chat',
    close: 'Fermer le chat',
    badge: 'Assistant IA 24/7'
  },
  // FAQ
  faq: {
    title: 'Questions Fréquentes',
    subtitle: 'Tout ce que vous devez savoir avant de démarrer votre projet.',
    items: [
      {
        q: 'Combien coûte la création d\'un site web ?',
        a: 'Cela dépend de la taille et des fonctionnalités du projet. Avant de commencer, vous recevez un devis gratuit et clair, sans frais cachés.'
      },
      {
        q: 'Combien de temps faut-il pour réaliser un site web ?',
        a: 'Site vitrine : 2 à 4 semaines. E-shop : 4 à 8 semaines. Applications sur mesure : selon le projet. Vous avez le calendrier dès le départ.'
      },
      {
        q: 'Vos sites sont-ils optimisés pour le mobile et le SEO ?',
        a: 'Oui. Chaque site est mobile-first, rapide et construit avec un SEO technique solide et des données structurées, pour Google et pour la recherche IA (ChatGPT, Perplexity).'
      },
      {
        q: 'Développez-vous des applications pour iOS et Android ?',
        a: 'Oui. Nous créons des applications pour iPhone, iPad et Android et les publions sur l\'App Store et Google Play. Exemples : LifeMuseum, T-Parking, GetFit.'
      },
      {
        q: 'Créez-vous des e-shops avec paiement en ligne ?',
        a: 'Oui. Nous créons des e-shops et des plateformes de réservation avec paiement en ligne et panneau d\'administration. Exemples avec paiement en ligne : Hournook et Lumora Predictions.'
      },
      {
        q: 'Offrez-vous un support après la livraison ?',
        a: 'Oui. Nous assurons le support technique, les mises à jour de sécurité, les sauvegardes et les améliorations.'
      },
      {
        q: 'Travaillez-vous avec des clients en dehors de Thessalonique ?',
        a: 'Oui. Nous sommes basés à Thessalonique et travaillons à distance avec des clients en Grèce et à l\'étranger.'
      },
      {
        q: 'À qui appartiennent le site et les comptes ?',
        a: 'À vous. Le nom de domaine, l\'hébergement, les comptes sur les stores et Stripe sont ouverts à votre nom. Les droits sur le code sont écrits dans le devis.'
      },
      {
        q: 'Créez-vous des menus numériques pour restaurants et cafés ?',
        a: 'Oui. Un menu qui s\'ouvre sur le téléphone, avec catégories, recherche, deuxième langue et un panneau où vous modifiez vous-même les produits et les prix. Exemple : Η Αυλή στο Φάληρο, à Thessalonique.'
      },
      {
        q: 'Comment commencer ?',
        a: 'Dites-nous ce dont vous avez besoin par téléphone, e-mail ou via le formulaire. Vous recevez un devis gratuit et un calendrier, et vous voyez le design avant la première ligne de code.'
      }
    ]
  },
  // Meta tags for pages
  meta: {
    home: {
      title: 'DevTaskHub : sites, e-shops et applications | Thessalonique',
      description: 'DevTaskHub conçoit et développe des sites web, des e-shops et des applications iOS et Android à Thessalonique, en Grèce. Demandez un devis gratuit.'
    },
    services: {
      title: 'Services : sites, e-shops, applications, IA | DevTaskHub',
      description: 'Tous les services de DevTaskHub : sites web, e-shops, réservations, SaaS, applications iOS et Android, IA, SEO, design et vidéo. Trouvez le vôtre.'
    },
    webDevelopment: {
      title: 'Création de sites web sur mesure en Grèce | DevTaskHub',
      description: 'Des sites web sur mesure pour les entreprises : votre propre design, pensé d\'abord pour le mobile et prêt pour Google. Devis gratuit avant de commencer.'
    },
    mobileAppDevelopment: {
      title: 'Développement d\'applications mobiles | DevTaskHub',
      description: 'Applications iOS et Android développées à Thessalonique, de l\'idée jusqu\'aux stores. Découvrez LifeMuseum, T-Parking et GetFit, que nous avons créées.'
    },
    chatbotsAIAgents: {
      title: 'Chatbots et agents IA pour entreprises | DevTaskHub',
      description: 'Des chatbots et agents IA qui répondent à vos clients jour et nuit à partir de vos propres contenus, et passent le relais à une personne si besoin.'
    },
    socialMediaManagement: {
      title: 'Gestion des réseaux sociaux | DevTaskHub Thessalonique',
      description: 'Gestion des réseaux sociaux pour les entreprises : calendrier de publication, vidéos courtes, visuels, réponses et rapport mensuel avec les vrais chiffres.'
    },
    videoAnimationProduction: {
      title: 'Production vidéo et animation | DevTaskHub',
      description: 'Vidéos promotionnelles, motion design, animation et vidéos verticales pour les réseaux sociaux, du scénario au fichier final. Depuis Thessalonique.'
    },
    seoWebsiteOptimization: {
      title: 'SEO et optimisation de sites web | DevTaskHub',
      description: 'SEO technique, vitesse, données structurées et contenu, pour Google et pour la recherche IA. Nous commençons par un audit écrit de votre site.'
    },
    uxUIDesign: {
      title: 'Design UX/UI pour sites et applications | DevTaskHub',
      description: 'Parcours utilisateur, wireframes, prototypes et interfaces finales pour sites et applications mobiles. Vous validez le design avant tout code.'
    },
    databaseCloudInfrastructure: {
      title: 'Bases de données et infrastructure cloud | DevTaskHub',
      description: 'Conception de bases de données, hébergement cloud, sauvegardes et suivi pour sites, applications et outils internes. PostgreSQL, Supabase, Neon.'
    },
    aiIntegrationApplications: {
      title: 'Intégration de l\'IA dans vos applications | DevTaskHub',
      description: 'Nous ajoutons l\'IA à votre application ou à votre site : recherche, suggestions de produits, lecture de documents, automatisation, avec contrôle humain.'
    },
    ecommerceDevelopment: {
      title: 'Création de boutiques en ligne en Grèce | DevTaskHub',
      description: 'Boutiques en ligne avec paiement, stock, livraison et gestion simple. Rapides sur mobile et prêtes pour Google. Demandez un devis gratuit à DevTaskHub.'
    },
    gameDevelopment: {
      title: 'Développement de jeux web et mobiles | DevTaskHub',
      description: 'Des jeux interactifs pour le navigateur et le mobile, de l\'idée et du prototype jouable jusqu\'au lancement et au suivi. Parlez-nous de votre idée.'
    },
    contact: {
      title: 'Contact et devis gratuit | DevTaskHub Thessalonique',
      description: 'Parlez-nous de votre site, e-shop ou application. Téléphone +30 697 198 2563, email info@devtaskhub.com ou formulaire de contact. Devis gratuit.'
    },
    portfolio: {
      title: 'Réalisations : sites, e-shops, applications | DevTaskHub',
      description: 'Les projets de DevTaskHub : LifeMuseum, T-Parking, GetFit, Hournook, Lumora et d\'autres. Sites, applications web, menus numériques et applications mobiles.'
    },
    notFound: {
      title: 'Page introuvable | DevTaskHub',
      heading: 'Page introuvable',
      text: 'Ce lien n\'existe pas ou a été déplacé.',
      cta: 'Retour à l\'accueil'
    },
    terms: {
      title: 'Conditions d\'utilisation et confidentialité | DevTaskHub',
      description: 'Conditions d\'utilisation, politique de confidentialité et cookies de DevTaskHub : ce que collecte le formulaire, pourquoi, combien de temps, et vos droits.'
    }
  },
  // HomeShowcase Section
  process: {
    label: 'Notre méthode',
    title: 'De l\'idée à la mise en ligne,',
    kicker: 'en 4 étapes',
    subtitle: 'Dès le premier jour, vous savez ce que vous obtenez, quand et à quel prix.',
    steps: [
      { title: 'Échange', text: 'Dites-nous ce dont vous avez besoin. Vous recevez un devis gratuit et un calendrier.' },
      { title: 'Design', text: 'Vous voyez le design avant la première ligne de code.' },
      { title: 'Développement', text: 'Nous construisons et vous montrons l\'avancement à chaque étape.' },
      { title: 'Livraison et support', text: 'Le projet est en ligne. Nous restons à vos côtés pour la suite.' }
    ],
    cta: 'Voir nos réalisations'
  }
};
