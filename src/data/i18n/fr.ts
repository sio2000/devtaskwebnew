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
    tagline: 'Vous pensez à la vision. Nous la réalisation!'
  },
  // Hero Section
  hero: {
    title: 'Nous construisons des sites web modernes et fonctionnels',
    titleHighlight: 'sites web',
    subtitle: 'Développeurs Full-Stack à Thessalonique spécialisés dans les applications web, applications mobiles et solutions IA',
    cta: 'Voir nos Services',
    contact: 'Contactez-nous',
    websiteSamples: 'Échantillons de Sites Web',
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
        subtitle: 'Votre partenaire de développement à Thessalonique : sites, applications, e-shops et IA pour toute la Grèce.'
      }
    ]
  },
  // Services
  services: {
    title: 'Services de Développement Web & Mobile',
    subtitle: 'Tout ce dont votre entreprise a besoin en ligne : site web, e-shop, application, chatbot IA et SEO.',
    more: 'Plus',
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
          title: 'Création de Sites Web à Thessalonique',
          subtitle: 'Élevez votre entreprise avec un site web qui se distingue par sa rapidité, son esthétique et son efficacité. Nous créons des expériences web premium qui transforment les visiteurs en clients.'
        },
        buttons: {
          startProject: 'Démarrer Votre Projet',
          viewSamples: 'Voir les Échantillons'
        },
        whyUs: {
          title: 'Pourquoi Nous Choisir?',
          description: 'Nous nous spécialisons dans la création de sites web modernes, rapides et efficaces qui s\'adaptent parfaitement à vos besoins.',
          support: 'support direct',
          transparency: 'transparence',
          quality: 'qualité supérieure',
          fromTo: 'Du premier brief à la livraison finale, nous offrons'
        },
        features: {
          title: 'Caractéristiques et Avantages',
          items: [
            {
              title: 'Design Impressionnant',
              desc: 'Les premières impressions comptent. Obtenez un site web qui attire et se distingue.'
            },
            {
              title: 'Expérience Mobile-First',
              desc: 'Performance absolue et beauté sur chaque appareil, pour chaque visiteur.'
            },
            {
              title: 'SEO dès le Premier Jour',
              desc: 'Une structure propre, un chargement rapide et des balises meta soignées, pour que Google trouve et comprenne chaque page.'
            },
            {
              title: 'Support Continu',
              desc: 'Je suis à vos côtés à chaque étape, avec un support technique immédiat.'
            }
          ]
        },
        samples: {
          title: 'Échantillons de Projets',
          viewProject: 'Voir le Projet'
        },
        process: {
          title: 'Processus d\'Implémentation',
          description: 'Nous suivons un processus structuré pour assurer le succès de chaque projet de développement web.',
          steps: [
            { title: 'Analyse', desc: 'Nous comprenons vos besoins et objectifs.' },
            { title: 'Conception', desc: 'Nous créons des wireframes et mockups.' },
            { title: 'Implémentation', desc: 'Nous développons le site avec des technologies modernes.' },
            { title: 'Livraison', desc: 'Nous livrons et soutenons votre projet.' }
          ]
        },
        technologies: {
          title: 'Technologies et Outils'
        },
        stats: {
          title: 'En un Coup d\'Œil',
          items: [
            { label: 'Année de création' },
            { label: 'Mobile-first sur chaque projet' },
            { label: 'Jours par semaine, 9h à 21h' }
          ]
        }
      },
      mobileAppDevelopment: {
        hero: {
          title: 'Développement d\'Applications Mobiles iOS et Android',
          subtitle: 'De l\'idée à l\'App Store et Google Play. Expertise en iOS, Android et solutions multiplateformes avec un focus sur la vitesse, le design et la sécurité.',
          cta: 'Demander un Devis'
        },
        appTypes: {
          title: 'Types d\'Applications Mobiles',
          description: 'Choisissez le type d\'application qui correspond le mieux à vos besoins. Chaque option a ses propres avantages et est idéale pour différents cas.',
          cards: {
            ios: {
              title: 'Applications iPhone et iPad',
              badge: 'Meilleur pour les utilisateurs Apple',
              description: 'Idéal si votre public utilise principalement iPhone ou iPad. Offre l\'expérience la plus fluide et utilise pleinement les capacités d\'Apple.',
              detail: 'Distribution facile via l\'App Store.'
            },
            android: {
              title: 'Applications Android',
              badge: 'Meilleur pour les utilisateurs Android',
              description: 'Le meilleur choix si votre public possède des appareils Android. Offre d\'excellentes performances et une expérience utilisateur sur tous les téléphones et tablettes Android.',
              detail: 'Distribution via Google Play Store.'
            },
            pwa: {
              title: 'Applications Web Progressives',
              badge: 'Meilleur pour tous les appareils',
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
          title: 'Pourquoi Nous Choisir?',
          items: [
            { title: 'Vitesse et Performance', desc: 'Applications qui se chargent instantanément et fonctionnent parfaitement.' },
            { title: 'Sécurité en Premier', desc: 'Chiffrement, gestion sécurisée des données, GDPR.' },
            { title: 'Design UI/UX Impressionnant', desc: 'Expérience utilisateur qui se distingue et impressionne.' },
            { title: 'Prêt pour l\'App Store', desc: 'Publication et support dès le premier jour.' }
          ]
        },
        process: {
          title: 'Processus d\'Implémentation',
          description: 'Nous suivons un processus structuré pour assurer le succès de chaque projet de développement d\'application mobile.',
          steps: [
            { title: 'Découverte de l\'Idée', desc: 'Discussion, analyse, objectifs.' },
            { title: 'Design UI/UX', desc: 'Wireframes, prototypes, design.' },
            { title: 'Implémentation', desc: 'Développement, tests, optimisation.' },
            { title: 'Lancement', desc: 'App Store, Google Play, support.' },
            { title: 'Support', desc: 'Amélioration continue et mises à jour.' }
          ]
        },
        useCases: {
          title: 'Cas d\'Usage',
          subtitle: 'Des applications pour chaque besoin',
          items: [
            { title: 'E-commerce', desc: 'Applications mobiles pour boutiques en ligne.' },
            { title: 'Santé et Bien-être', desc: 'Applications pour santé, fitness, bien-être.' },
            { title: 'Éducation', desc: 'Applications éducatives, e-learning, quiz.' },
            { title: 'À la Demande', desc: 'Livraison, réservation, services à la demande.' },
            { title: 'Social', desc: 'Réseaux sociaux, chat, communautés.' }
          ]
        },
        tools: {
          title: 'Outils et Technologies'
        },
        uiSamples: {
          title: 'Échantillons UI/UX d\'Applications',
          description: 'Découvrez quelques exemples de design UI/UX moderne pour des applications qui couvrent différents besoins et industries. Chaque échantillon est accompagné d\'une description et du graphique correspondant.',
          apps: {
            finance: {
              title: 'Application Financière',
              description: 'UI mobile moderne pour suivre les finances personnelles. Comprend un tableau de bord avec graphiques, liste de transactions, barre de progression du budget et bouton pour ajouter des dépenses. Thème clair propre avec tons turquoise et blanc.'
            },
            food: {
              title: 'Application de Commande de Nourriture',
              description: 'UI conviviale pour la commande de nourriture. Écran d\'accueil avec restaurants, plats populaires, recherche et filtres. Couleurs vibrantes (orange, rouge), images de nourriture propres et icônes modernes.'
            },
            travel: {
              title: 'Application de Planification de Voyage',
              description: 'Belle UI pour la planification de voyage. Vue d\'ensemble du voyage, cartes d\'horaire quotidien, intégration de prévisions météo et cartes. Style minimaliste avec tons bleu et beige.'
            },
            crypto: {
              title: 'Application de Portefeuille Crypto',
              description: 'UI futuriste pour portefeuille crypto. Tableau de bord de solde, transactions récentes, graphiques de valeur des devises et interface d\'envoi/réception. Thème sombre avec bleu électrique et typographie moderne.'
            },
            smartHome: {
              title: 'Application Maison Intelligente',
              description: 'UI haute technologie pour le contrôle de la maison intelligente. Interrupteurs pour lumières, température, caméras et appareils. Dégradés élégants, glassmorphisme et icônes pour une manipulation facile.'
            },
            dating: {
              title: 'Application de Rencontres',
              description: 'UI élégante pour application de rencontres. Cartes de profil avec swipe, fil d\'actualité, messages et filtres. Rose, violet et blanc ludiques avec éléments arrondis.'
            },
            book: {
              title: 'Application de Lecture de Livres',
              description: 'UI chaleureuse et élégante pour lecteur eBook. Bibliothèque, progression de lecture, paramètres de police et mode nuit. Tons chauds (crème, marron) et polices serif.'
            }
          },
          modalClose: 'Fermer'
        },
        portfolio: {
          title: 'Échantillons de Travail d\'Applications',
          viewApp: 'Voir l\'Application'
        },
        finalCta: {
          title: 'Vous avez une Idée d\'Application Mobile? Construisons-la Ensemble.',
          button: 'Demander un Devis'
        }
      },
      ecommerceDevelopment: {
        hero: {
          title: 'Création d\'E-shop à Thessalonique',
          subtitle: 'Boutiques en ligne personnalisées pour chaque besoin et appareil',
          cta: 'Demander un Devis'
        },
        offers: {
          title: 'Ce Que Nous Offrons',
          items: [
            { title: 'Boutique en Ligne Personnalisée', desc: 'Conception et développement de boutique en ligne sur mesure.' },
            { title: 'Design Réactif', desc: 'Expérience parfaite sur desktop et mobile.' },
            { title: 'Intégration ERP/CRM', desc: 'Intégration avec systèmes tiers.' },
            { title: 'Flux Automatisés', desc: 'Gestion automatique des commandes.' },
            { title: 'Paiements', desc: 'Viva, PayPal, cartes, plusieurs méthodes.' },
            { title: 'Gestion de Produits', desc: 'Gestion facile des produits et catégories.' },
            { title: 'SEO Friendly', desc: 'Implémentation optimisée pour les moteurs de recherche.' }
          ]
        },
        technologies: {
          title: 'Technologies',
          tabs: [
            { label: 'Plateformes E-commerce' },
            { label: 'Paiements et Analytics' },
            { label: 'APIs et Headless' }
          ]
        },
        useCases: {
          title: 'Cas d\'Usage',
          items: [
            { title: 'B2C / Détail', desc: 'Boutiques en ligne pour consommateurs.' },
            { title: 'Portail B2B', desc: 'Plateformes pour revendeurs et partenaires.' },
            { title: 'Marketplace', desc: 'Grands magasins et marchés.' },
            { title: 'Multilingue', desc: 'Support de plusieurs langues et pays.' }
          ]
        },
        uxFocus: {
          title: 'Focus Design UX',
          items: [
            { title: 'Mobile-first', desc: 'Priorité à l\'expérience mobile.' },
            { title: 'Checkout Rapide', desc: 'Processus d\'achat immédiat et convivial.' },
            { title: 'Inventaire en Temps Réel', desc: 'Gestion des stocks et suivi.' },
            { title: 'Design de Conversion', desc: 'Une conception pensée pour que chaque achat se termine facilement.' }
          ]
        },
        portfolio: {
          title: 'Projets en Ligne avec Paiements et Réservations',
          viewProject: 'Voir le Projet'
        },
        finalCta: {
          title: 'Transformez les visites en ventes',
          button: 'Commencez Maintenant'
        }
      },
      videoAnimationProduction: {
        hero: {
          title: 'Production de Vidéo et d\'Animation qui Impressionne',
          subtitle: 'Création de vidéos et d\'animations pour usages promotionnels, éducatifs ou commerciaux.',
          cta: 'Demander un Devis',
          viewExamples: 'Types de Vidéos',
          contact: 'Contactez-nous'
        },
        offers: {
          title: 'Ce Que Nous Offrons',
          items: [
            { title: 'Production et Montage Vidéo' },
            { title: 'Animation 2D et 3D' },
            { title: 'Graphiques Animés' },
            { title: 'Vidéos Promotionnelles' },
            { title: 'Vidéos Éducatives' },
            { title: 'Vidéos Commerciales et Produits' },
            { title: 'Clips pour Réseaux Sociaux' },
            { title: 'Stratégie de Contenu Vidéo' }
          ]
        },
        process: {
          title: 'Notre Processus de Production',
          items: [
            { title: 'Consultation et Collecte d\'Exigences' },
            { title: 'Stratégie et Scénario' },
            { title: 'Production Vidéo et Animation' },
            { title: 'Montage et Raffinement' },
            { title: 'Livraison et Support' }
          ]
        },
        whyUs: {
          title: 'Pourquoi Nous Choisir?',
          items: [
            'Qualité de production professionnelle',
            'Approche créative et unique',
            'Expérience dans divers types de vidéo et animation',
            'Collaboration du concept à la livraison',
            'Compatible avec toutes les plateformes et appareils',
            'Support après livraison'
          ]
        },
        videoTypes: {
          title: 'Les Types de Vidéos que Nous Réalisons',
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
          title: 'Vous avez un projet ou une idée pour vidéo et animation? Parlons-en!',
          button: 'Demander un Devis',
          callUs: 'Appelez-nous'
        }
      },
      socialMediaManagement: {
        hero: {
          title: 'Gestion des Réseaux Sociaux',
          subtitle: 'Stratégie et gestion quotidienne des profils sociaux pour professionnels et entreprises. Nous fournissons du contenu créatif, des publications programmées, de la stratégie, de la communauté, des analyses et de la publicité: tout pour développer votre marque et augmenter l\'engagement.',
          cta: 'Demander une Proposition',
          viewTransformations: 'Échantillons de Transformations'
        },
        services: {
          title: 'Ce Que Nous Offrons',
          items: [
            { title: 'Stratégie de Contenu et Planification', desc: 'Stratégie analytique, thèmes, calendrier et publications programmées.' },
            { title: 'Création de Contenu Visuel', desc: 'Graphiques, Reels, Stories, vidéos et photos qui se démarquent.' },
            { title: 'Publicités Sociales', desc: 'Meta Ads, TikTok, Instagram, LinkedIn: des campagnes avec un objectif clair et un vrai suivi.' },
            { title: 'Gestion de Communauté', desc: 'Interaction, réponses, gestion des commentaires et DM.' },
            { title: 'Rapports et Analyses', desc: 'Rapports détaillés, statistiques et suggestions d\'amélioration.' },
            { title: 'Contenu Amélioré par IA', desc: 'Utilisation de l\'IA pour idées, légendes, hashtags et optimisation.' }
          ]
        },
        platforms: {
          title: 'Plateformes que Nous Supportons'
        },
        logoTransformations: {
          title: 'Votre Logo dans de Nouveaux Styles pour les Réseaux Sociaux',
          subtitle: 'Un logo doit se démarquer dans une petite photo de profil et dans un fil qui défile vite. Voyez comment un logo simple peut prendre différents styles pour les posts, Reels et Stories, afin que votre marque soit reconnue au premier regard.',
          whyUsTitle: 'Comment Nous Travaillons sur les Réseaux Sociaux',
          whyUsItems: [
            'Analyse stratégique de votre public et des tendances',
            'Du contenu pensé pour chaque plateforme',
            'Des variantes du logo pour posts, Reels et Stories',
            'Des décisions basées sur les données de vos comptes'
          ],
          promiseTitle: 'Des rapports honnêtes',
          promiseDesc: 'Vous voyez les vrais chiffres de vos comptes, tels que les plateformes les donnent. Nous ne promettons pas le buzz, nous travaillons pour une progression régulière.',
          showcaseTitle: 'Échantillons de Transformations de Logo pour les Réseaux Sociaux',
          items: [
            { title: 'Style Tissé', desc: 'Logo en style tissé avec texture qui rappelle un tissu tricoté.' },
            { title: 'Style Ballon', desc: 'Le même logo en style ballon avec formes aérodynamiques et élasticité.' },
            { title: 'Style Emblème de Maillot', desc: 'Logo en style emblème de maillot avec attrait sportif et esprit d\'équipe.' },
            { title: 'Style Eau', desc: 'Logo en style eau avec effets fluides et formes coulantes.' },
            { title: 'Style Fenêtres de Gratte-Ciel', desc: 'Logo en style qui rappelle les fenêtres d\'un gratte-ciel avec formes géométriques.' }
          ],
          clickToZoom: 'Cliquez pour agrandir',
          closeModal: 'Fermer'
        },
        trends: {
          title: 'Tendances et Insights des Réseaux Sociaux',
          items: [
            { title: 'Croissance du Contenu Vidéo', desc: 'Le contenu vidéo domine les réseaux sociaux, augmentant l\'engagement et la portée des marques.' },
            { title: 'Stories et Reels', desc: 'Les Stories et Reels offrent une interaction instantanée et créent des audiences fidèles.' },
            { title: 'IA et Automatisation', desc: 'L\'utilisation de l\'IA pour la planification, l\'analyse et l\'automatisation du contenu est maintenant essentielle.' },
            { title: 'Micro-Influenceurs', desc: 'Les micro-influenceurs apportent authenticité et engagement plus élevé aux publics spécialisés.' },
            { title: 'Analyses et Insights', desc: 'L\'analyse des données mène à de meilleures décisions et à l\'optimisation de la stratégie.' },
            { title: 'Contenu Personnalisé', desc: 'Le contenu personnalisé augmente l\'interaction et la connexion avec la marque.' }
          ]
        },
        workflow: {
          title: 'Comment Nous Travaillons',
          items: [
            { title: 'Analyse de Profil', desc: 'Examen de la présence et des objectifs.' },
            { title: 'Création de Stratégie', desc: 'Planification et développement de thèmes.' },
            { title: 'Créatif et Contenu', desc: 'Production de visuels, vidéos, légendes.' },
            { title: 'Publication et Engagement', desc: 'Publication et gestion de communauté.' },
            { title: 'Analyses et Optimisation', desc: 'Rapports et suggestions.' }
          ]
        },
        finalCta: {
          title: 'Améliorez vos réseaux sociaux. Contactez-nous maintenant.',
          button: 'Commencez Aujourd\'hui'
        }
      },
      seoWebsiteOptimization: {
        hero: {
          title: 'SEO à Thessalonique : Optimisation de Sites Web pour Google et l\'IA',
          subtitle: 'Boostez le classement de votre site web sur Google avec le SEO technique, l\'optimisation du contenu et des stratégies modernes. Analyse professionnelle, résultats mesurables et augmentation du trafic organique.',
          cta: 'Demandez un Audit SEO'
        },
        services: {
          title: 'Services SEO',
          items: [
            { title: 'SEO On-page', desc: 'Optimisation du contenu, en-têtes, balises meta.' },
            { title: 'SEO Technique', desc: 'Vitesse, schéma, optimisation mobile, crawlabilité.' },
            { title: 'Recherche de Mots-clés', desc: 'Recherche et analyse de mots-clés.' },
            { title: 'Analyse de la Concurrence', desc: 'Comparaison avec les concurrents, opportunités.' },
            { title: 'Google Search Console & Analytics', desc: 'Connexion, suivi, insights.' },
            { title: 'Stratégie de Contenu', desc: 'Stratégie de contenu pour le SEO.' },
            { title: 'Rapports SEO & Tableau de Bord', desc: 'Rapports détaillés et tableaux de bord.' }
          ]
        },
        measure: {
          title: 'Ce que Nous Mesurons et Améliorons',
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
          title: 'Comment Vous Suivez la Progression',
          items: [
            { title: 'Audit SEO initial', desc: 'Une liste écrite de ce que nous avons trouvé sur votre site et de ce que nous corrigeons en premier.' },
            { title: 'Des données à la source', desc: 'Les chiffres viennent de Google Search Console et Google Analytics, pas de nos estimations.' },
            { title: 'Des rapports lisibles', desc: 'Ce que nous avons changé, ce qui a changé dans les résultats et la prochaine étape, en langage simple.' },
            { title: 'Des objectifs réalistes', desc: 'Personne ne peut garantir la première place sur Google. Nous vous disons dès le départ ce qui est atteignable.' }
          ]
        },
        workflow: {
          title: 'Comment Nous Travaillons',
          items: [
            { title: 'Audit SEO', desc: 'Analyse du site web & vérification technique.' },
            { title: 'Analyse & Stratégie', desc: 'Recherche, objectifs, plan d\'action.' },
            { title: 'Implémentation Technique', desc: 'Application des améliorations & changements.' },
            { title: 'Suivi & Optimisation', desc: 'Analyse continue & ajustement.' }
          ]
        },
        finalCta: {
          title: 'Voulez-vous apparaître sur la première page de Google?',
          button: 'Demandez une Analyse SEO Gratuite'
        }
      },
      chatbotsAIAgents: {
        hero: {
          title: 'Chatbots & Agents IA pour Entreprises',
          subtitle: 'Assistants numériques intelligents qui automatisent la communication, améliorent l\'expérience client et augmentent l\'efficacité de votre entreprise. Support pour Facebook Messenger, WhatsApp, sites web, applications mobiles & plateformes personnalisées.',
          cta: 'Demander une Démo'
        },
        advantages: {
          title: 'Avantages & Applications',
          items: [
            { title: 'Service client automatique', desc: 'Réponses 24/7, sans attente.' },
            { title: 'Collecte de leads & réservations', desc: 'Collecte automatique d\'informations et de réservations.' },
            { title: 'Ventes via chat', desc: 'Augmentation des ventes avec le commerce conversationnel.' },
            { title: 'FAQ & Bots de Support', desc: 'Réponse instantanée aux questions fréquentes.' },
            { title: 'Bots internes', desc: 'Automatisation des processus pour votre équipe.' }
          ]
        },
        technologies: {
          title: 'Technologies & Plateformes',
          subtitle: 'Les chatbots et agents IA se connectent aux plateformes et technologies de communication les plus modernes, telles que Messenger, WhatsApp, Instagram, Webchat, Slack et APIs. Ainsi, votre entreprise peut offrir un service automatisé, instantané et personnalisé sur chaque canal utilisé par vos clients.',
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
          title: 'L\'avenir de la communication est ici',
          description: 'Les chatbots et agents IA transforment la façon dont les entreprises communiquent avec leurs clients. Ils fournissent des réponses instantanées, automatisent les processus, collectent des leads et offrent une expérience personnalisée 24/7. Ils s\'intègrent facilement aux sites web, réseaux sociaux et applications, offrant un avantage concurrentiel et des économies de temps.',
          items: [
            'Service client & support automatique',
            'Collecte et gestion de leads',
            'Réponses personnalisées avec IA',
            'Intégration sur chaque plateforme',
            'Analyse de conversations & statistiques'
          ]
        },
        collaboration: {
          title: 'Collaborez avec un Agent IA',
          description: 'Créez votre propre assistant numérique ou chatbot avec des capacités IA avancées, langage naturel et automatisations qui correspondent aux besoins de votre entreprise. Améliorez le service, automatisez les processus et offrez une expérience unique à vos clients.',
          items: [
            'Réponses personnalisées 24/7',
            'Intégration avec réseaux sociaux, site, apps',
            'Collecte de leads & réservations',
            'Analyse avancée de conversations',
            'Gestion & formation faciles'
          ],
          cta: 'Demander un Devis'
        }
      },
      databaseCloudInfrastructure: {
        hero: {
          title: 'Bases de Données & Infrastructure Cloud',
          subtitle: 'Nous gérons les bases de données et implémentons des solutions cloud sécurisées et évolutives.',
          cta: 'Demander un Devis',
          learnMore: 'En Savoir Plus'
        },
        services: {
          title: 'Nos Services',
          description: 'Nous fournissons des infrastructures cloud, des bases de données et des solutions de sécurité pour tous les besoins.',
          items: [
            { title: 'Configuration d\'Infrastructure Cloud' },
            { title: 'Gestion de Bases de Données SQL & NoSQL' },
            { title: 'Sécurité des Données & Solutions de Sauvegarde' },
            { title: 'Évolutivité & Optimisation des Performances' },
            { title: 'Surveillance & Support' }
          ]
        },
        workflow: {
          title: 'Comment Nous Travaillons',
          description: 'Nous suivons un processus structuré pour assurer le succès de chaque projet.',
          items: [
            { title: 'Conception d\'Infrastructure' },
            { title: 'Implémentation & Configuration' },
            { title: 'Audit de Sécurité' },
            { title: 'Surveillance & Support' }
          ]
        },
        whoWeServe: {
          title: 'À Qui Nous Nous Adressons',
          items: [
            { title: 'Entreprises avec de grands besoins en données' },
            { title: 'Startups nécessitant des solutions flexibles' },
            { title: 'Développeurs & Équipes DevOps' }
          ]
        },
        whyUs: {
          title: 'Pourquoi Nous Choisir?',
          items: [
            'Expérience avec Supabase, Neon, Netlify et Vercel',
            'Implémentations sécurisées et fiables',
            'Solutions sur mesure',
            'Support 7 jours sur 7',
            'Optimisation continue des performances'
          ]
        },
        finalCta: {
          title: 'Besoin de solutions de bases de données et cloud sécurisées et évolutives? Contactez-nous!',
          button: 'Demander un Devis',
          backHome: 'Retour à l\'Accueil'
        }
      },
      gameDevelopment: {
        hero: {
          title: 'Services de Développement de Jeux Innovants',
          subtitle: 'Développez votre prochain jeu à succès avec expertise, créativité et technologie de pointe.',
          cta: 'Démarrer Votre Projet de Jeu'
        },
        services: {
          title: 'Nos Services',
          items: [
            { title: 'Développement de Jeux Mobiles', desc: 'Création de jeux pour iOS & Android avec UX de pointe.' },
            { title: 'Expériences VR/AR', desc: 'Expériences immersives de réalité virtuelle & augmentée.' },
            { title: 'Jeux Multijoueurs en Ligne', desc: 'Multijoueur en ligne avec stabilité & mise à l\'échelle.' },
            { title: 'Design de Jeu & Narration', desc: 'Conception de gameplay, personnages & histoire.' }
          ]
        },
        process: {
          title: 'Processus de Développement',
          items: [
            { step: 'Concept & Storyboard', desc: 'Idée, scénario, personnages, wireframes.' },
            { step: 'Prototype & Design', desc: 'Création de prototype, UI/UX & assets artistiques.' },
            { step: 'Développement & Tests', desc: 'Implémentation, tests & optimisation.' },
            { step: 'Lancement & Support', desc: 'Lancement, mises à jour & support.' }
          ]
        },
        technologies: {
          title: 'Technologies & Outils'
        },
        gameTypes: {
          title: 'Les Types de Jeux que Nous Créons',
          subtitle: 'Les images sont illustratives. Chaque jeu part de votre propre idée.',
          items: [
            { title: 'Jeux mobiles', desc: 'Jeux casual, puzzle et arcade pour iOS et Android, avec des commandes pensées pour le tactile.' },
            { title: 'Jeux web et HTML5', desc: 'Ils se jouent directement dans le navigateur, sans installation. Idéals pour les campagnes, concours et la gamification.' },
            { title: 'Expériences VR et AR', desc: 'Réalité virtuelle et augmentée pour salons, formations et présentations de produits.' },
            { title: 'Jeux multijoueurs', desc: 'Jeux en ligne pour plusieurs joueurs, avec comptes, classements et synchronisation en temps réel.' }
          ]
        },
        whyUs: {
          title: 'Pourquoi Nous Choisir?',
          items: [
            'Un prototype jouable tôt, pour tester l\'idée',
            'Méthodologie de développement agile',
            'Des moteurs modernes comme Unity, Godot et Unreal',
            'Approche de design centrée sur le joueur'
          ]
        },
        finalCta: {
          title: 'Prêt à créer votre prochain jeu à succès?',
          subtitle: 'Contactez-nous pour démarrer votre prochain projet de jeu.',
          button: 'Contactez-nous Aujourd\'hui'
        }
      },
      uxUIDesign: {
        hero: {
          title: 'UX/UI Design',
          subtitle: 'Nous concevons des interfaces conviviales et efficaces en mettant l\'accent sur la facilité d\'utilisation et l\'expérience.',
          cta: 'Demander un Devis',
          viewSamples: 'Voir les Échantillons'
        },
        services: {
          title: 'Services UX/UI',
          description: 'Nous concevons des interfaces premium pour web et mobile, en mettant l\'accent sur la facilité d\'utilisation, l\'esthétique et les résultats.',
          items: [
            { title: 'Conception d\'Interfaces pour Web et Mobile', desc: 'UI pour sites web, applications, SaaS, mobile.' },
            { title: 'Prototypes Interactifs', desc: 'Figma, Adobe XD, prototypes cliquables.' },
            { title: 'Flux Utilisateur et Wireframing', desc: 'Diagrammes de flux, wireframes, architecture.' },
            { title: 'Recherche UX et Personas', desc: 'Recherche utilisateur, personas, parcours utilisateur.' },
            { title: 'Optimisation d\'UI Existantes', desc: 'Refonte, audit de facilité d\'utilisation, améliorations.' },
            { title: 'Design Responsive', desc: 'Adaptation pour chaque appareil et écran.' },
            { title: 'Tests et Itération', desc: 'Tests A/B, retours, amélioration continue.' }
          ]
        },
        methodology: {
          title: 'Méthodologie',
          items: [
            { title: 'Compréhension des Besoins', desc: 'Discussion, objectifs, analyse.' },
            { title: 'Recherche Utilisateur', desc: 'Personas, parcours utilisateur, points de douleur.' },
            { title: 'Conception de Wireframes', desc: 'Structure, flux, wireframes.' },
            { title: 'Création d\'UI avec Système de Design', desc: 'Style, composants, cohérence.' },
            { title: 'Adaptation et Évaluation', desc: 'Tests, retours, itération.' }
          ]
        },
        samples: {
          title: 'Échantillons d\'Applications UI/UX',
          description: 'Découvrez quelques exemples de design UI/UX moderne pour des applications couvrant différents besoins et secteurs. Chaque échantillon est accompagné d\'une description et du graphique correspondant.',
          apps: [
            { title: 'Application Financière', desc: 'UI mobile moderne pour le suivi des finances personnelles. Inclut un tableau de bord avec graphiques, liste des transactions, barre de progression budgétaire et bouton pour ajouter des dépenses. Thème clair propre avec tons turquoise et blanc.' },
            { title: 'Application de Commande de Nourriture', desc: 'UI conviviale pour commander de la nourriture. Page d\'accueil avec restaurants, plats populaires, recherche et filtres. Couleurs vives (orange, rouge), images de nourriture propres et icônes modernes.' },
            { title: 'Application de Planification de Voyage', desc: 'UI magnifique pour la planification de voyage. Aperçu du voyage, cartes d\'horaire quotidien, intégration météo et cartes. Style minimaliste avec tons bleu et beige.' },
            { title: 'Application Portefeuille Crypto', desc: 'UI futuriste pour portefeuille crypto. Tableau de bord de solde, transactions récentes, graphiques de valeur des pièces et interface d\'envoi/réception. Thème sombre avec bleu électrique et typographie moderne.' },
            { title: 'Application de Contrôle de Maison Intelligente', desc: 'UI haute technologie pour le contrôle de la maison intelligente. Interrupteurs pour lumières, température, caméras et appareils. Dégradés élégants, glassmorphisme et icônes pour une utilisation facile.' },
            { title: 'Application de Rencontres', desc: 'UI élégante pour application de rencontres. Cartes de profil avec swipe, feed, messages et filtres. Rose, violet et blanc ludiques avec éléments arrondis.' },
            { title: 'Application de Lecture de Livres', desc: 'UI chaleureuse et élégante pour lecteur eBook. Bibliothèque, progression de lecture, paramètres de police et mode sombre. Tons chauds (crème, marron) et polices serif.' }
          ],
          closeModal: 'Fermer'
        },
        finalCta: {
          title: 'Voulez-vous impressionner vos utilisateurs avec un design parfait?',
          button: 'Demander une Consultation Gratuite'
        }
      },
      aiIntegrationApplications: {
        hero: {
          title: 'IA dans Vos Applications: De la Vision à la Mise en Œuvre',
          subtitle: 'Nous utilisons des techniques de machine learning pour l\'analyse de données, la création de prédictions ou des fonctionnalités d\'application intelligentes.',
          cta: 'Demander un Devis'
        },
        services: {
          title: 'Services IA',
          items: [
            { icon: '📊', title: 'Analyse de Données & Prédictions avec ML', desc: 'Extraire des insights et des prédictions de vos données.' },
            { icon: '🔍', title: 'Détection de Modèles & Automatisation', desc: 'Reconnaissance de modèles et automatisation des processus.' },
            { icon: '🤖', title: 'Intégration de Modèles GPT & NLP', desc: 'Conversations IA, compréhension de texte, génération automatique de contenu.' },
            { icon: '🎯', title: 'Moteurs de Recommandation Personnalisés', desc: 'Recommandations de produits/services avec IA.' },
            { icon: '✨', title: 'Personnalisation de Contenu', desc: 'Personnalisation IA pour chaque utilisateur.' },
            { icon: '💬', title: 'Chatbots & Agents IA en Temps Réel', desc: 'Bots intelligents pour support, ventes, réservations.' }
          ]
        },
        technologies: {
          title: 'Technologies & Plateformes',
          tabs: [
            { label: 'Frameworks IA' },
            { label: 'Backend' },
            { label: 'APIs' }
          ]
        },
        workflow: {
          title: 'Comment Je Travaille',
          items: [
            { title: 'Analyse des Besoins', desc: 'Comprendre les objectifs, les exigences, les données.' },
            { title: 'Collecte & Nettoyage des Données', desc: 'Collecte, nettoyage, préparation des données.' },
            { title: 'Formation de Modèles', desc: 'Formation ML, sélection d\'algorithmes.' },
            { title: 'Expérimentation & Tests', desc: 'Évaluation, tests, réglage fin.' },
            { title: 'Intégration UI', desc: 'Intégration API, connexion frontend.' },
            { title: 'Surveillance & Mises à Jour', desc: 'Surveillance continue, améliorations.' }
          ]
        },
        useCases: {
          title: 'Exemples d\'Utilisation',
          subtitle: 'Ce que l\'IA peut faire pour vous',
          items: [
            { title: 'Pour les e-shops', desc: 'Des suggestions de produits selon ce que chaque client consulte et achète, et une recherche qui comprend ce qu\'il cherche.', tech: 'Python, TensorFlow' },
            { title: 'Pour le service client', desc: 'Un assistant qui répond aux questions fréquentes à partir de vos propres contenus et transmet les cas difficiles à une personne.', tech: 'OpenAI, LangChain' },
            { title: 'Pour le contenu', desc: 'Des premiers jets de fiches produits, posts et newsletters, toujours relus par une personne avant publication.', tech: 'OpenAI' },
            { title: 'Pour les processus internes', desc: 'Lecture et tri automatiques des emails, factures et formulaires, pour garder du temps pour le travail qui compte.', tech: 'Python, REST API' }
          ],
          techLabel: 'Technologies:'
        },
        finalCta: {
          title: 'Donnez de l\'intelligence à votre application',
          button: 'Commencer Maintenant'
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
      'Développement JavaScript/TypeScript et React moderne',
      'Développement Backend (Node.js, Python)',
      'Développement Mobile (React Native, Flutter)',
      'Intégration IA/ML et Chatbots',
      'Infrastructure Cloud (Supabase, Netlify)',
      'Conception et optimisation de bases de données'
    ],
    stats: {
      projects: 'Projets dans notre portfolio',
      experience: 'Année de création',
      support: 'Jours par semaine'
    }
  },
  // Portfolio (projects themselves live in src/data/work.ts)
  portfolio: {
    title: 'Portfolio',
    subtitle: 'Des projets en ligne en ce moment. Cliquez sur celui que vous voulez voir.',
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
      hours: 'Horaires : du lundi au dimanche, de 9h à 21h. Basés à Thessalonique, pour toute la Grèce.'
    },
    subtitle: 'Êtes-vous prêt à démarrer votre prochain projet ou avez-vous des questions?\nRemplissez le formulaire ou contactez-nous directement pour une réponse immédiate et une fiabilité technique.',
    description: 'Êtes-vous prêt à démarrer votre prochain projet ou avez-vous des questions?\nRemplissez le formulaire ou contactez-nous directement pour une réponse immédiate et une fiabilité technique.',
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
      ai: 'IA',
      social: 'Réseaux Sociaux',
      other: 'Autre..'
    },
    info: {
      location: 'Thessalonique, Grèce',
      phone: '+30 697 198 2563',
      email: 'info@devtaskhub.com'
    },
    success: 'Votre message a été envoyé avec succès!',
    emailCopied: 'Email copié!',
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
    title: 'Chattez avec Notre Entreprise!',
    subtitle: 'Vous avez des questions? Vous voulez en savoir plus sur nos services?',
    cta: 'Parlez à notre Chatbot IA!',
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
        q: 'Combien coûte la création d\'un site web?',
        a: 'Cela dépend de la taille et des fonctionnalités du projet. Avant de commencer, vous recevez un devis gratuit et clair, sans frais cachés.'
      },
      {
        q: 'Combien de temps faut-il pour réaliser un site web?',
        a: 'Site vitrine : 2 à 4 semaines. E-shop : 4 à 8 semaines. Applications sur mesure : selon le projet. Vous avez le calendrier dès le départ.'
      },
      {
        q: 'Vos sites sont-ils optimisés pour le mobile et le SEO?',
        a: 'Oui. Chaque site est mobile-first, rapide et construit avec un SEO technique solide et des données structurées, pour Google et pour la recherche IA (ChatGPT, Perplexity).'
      },
      {
        q: 'Développez-vous des applications pour iOS et Android?',
        a: 'Oui. Nous créons des applications pour iPhone, iPad et Android et les publions sur l\'App Store et Google Play. Exemples : LifeMuseum, T-Parking, GetFit.'
      },
      {
        q: 'Créez-vous des e-shops avec paiement en ligne?',
        a: 'Oui. Nous créons des e-shops et des plateformes de réservation avec paiement en ligne et panneau d\'administration. Exemples : Hournook, Lumora Predictions, Leonidion Houses.'
      },
      {
        q: 'Offrez-vous un support après la livraison?',
        a: 'Oui. Nous assurons le support technique, les mises à jour de sécurité, les sauvegardes et les améliorations.'
      },
      {
        q: 'Travaillez-vous avec des clients en dehors de Thessalonique?',
        a: 'Oui. Nous sommes basés à Thessalonique et travaillons à distance avec des clients en Grèce et à l\'étranger.'
      },
      {
        q: 'Comment commencer?',
        a: 'Dites-nous ce dont vous avez besoin par téléphone, e-mail ou via le formulaire. Vous recevez un devis gratuit et un calendrier, et vous voyez le design avant la première ligne de code.'
      }
    ]
  },
  // Meta tags for pages
  meta: {
    home: {
      title: 'Création de Sites Web & Applications à Thessalonique | DevTaskHub',
      description: 'Sites web, e-shops et applications iOS & Android créés à Thessalonique. Chatbots IA et SEO. Découvrez nos projets en ligne et demandez un devis gratuit.'
    },
    services: {
      title: 'Création de Sites Web & Applications : nos Services | DevTaskHub',
      description: 'Sites web, e-shops, applications iOS et Android, chatbots IA et SEO depuis Thessalonique. Découvrez nos services et demandez un devis gratuit.'
    },
    webDevelopment: {
      title: 'Développement Web | DevTaskHub Thessalonique',
      description: 'Développement de sites web et applications web modernes avec rapidité, sécurité et design responsive par l\'équipe DevTaskHub à Thessalonique.'
    },
    mobileAppDevelopment: {
      title: 'Développement d\'Applications Mobiles | DevTaskHub Thessalonique',
      description: 'Développement d\'applications mobiles pour Android & iOS avec accent sur l\'expérience utilisateur et les performances. DevTaskHub à Thessalonique.'
    },
    chatbotsAIAgents: {
      title: 'Chatbots & Agents IA | DevTaskHub Thessalonique',
      description: 'Chatbots et agents IA intelligents pour l\'automatisation de la communication et le support client. DevTaskHub à Thessalonique.'
    },
    socialMediaManagement: {
      title: 'Gestion des Réseaux Sociaux | DevTaskHub Thessalonique',
      description: 'Gestion des réseaux sociaux, création de contenu et stratégie pour les entreprises. DevTaskHub à Thessalonique.'
    },
    videoAnimationProduction: {
      title: 'Production Vidéo & Animation | DevTaskHub Thessalonique',
      description: 'Production de vidéos et animations professionnelles pour la promotion, l\'éducation et la publicité. DevTaskHub à Thessalonique.'
    },
    seoWebsiteOptimization: {
      title: 'Optimisation SEO de Sites Web | DevTaskHub Thessalonique',
      description: 'SEO, optimisation de sites web et augmentation du trafic organique. DevTaskHub à Thessalonique.'
    },
    uxUIDesign: {
      title: 'Design UX/UI | DevTaskHub Thessalonique',
      description: 'Conception d\'interfaces conviviales et efficaces avec accent sur la facilité d\'utilisation et l\'expérience. DevTaskHub à Thessalonique.'
    },
    databaseCloudInfrastructure: {
      title: 'Bases de Données & Infrastructure Cloud | DevTaskHub Thessalonique',
      description: 'Gestion de bases de données et mise en œuvre de solutions cloud pour les entreprises. DevTaskHub à Thessalonique.'
    },
    aiIntegrationApplications: {
      title: 'Intégration IA dans les Applications | DevTaskHub Thessalonique',
      description: 'Intégration de l\'IA et du machine learning dans les applications pour l\'analyse de données et l\'automatisation. DevTaskHub à Thessalonique.'
    },
    ecommerceDevelopment: {
      title: 'Développement E-commerce | DevTaskHub Thessalonique',
      description: 'Développement d\'e-shop et de magasins en ligne avec des capacités modernes. DevTaskHub à Thessalonique.'
    },
    gameDevelopment: {
      title: 'Développement de Jeux | DevTaskHub Thessalonique',
      description: 'Développement de jeux interactifs pour plateformes web, desktop et mobiles. DevTaskHub à Thessalonique.'
    },
    contact: {
      title: 'Contact | DevTaskHub Thessalonique',
      description: 'Contactez l\'équipe DevTaskHub pour un devis ou des questions sur nos services.'
    },
    portfolio: {
      title: 'Réalisations & Portfolio | Sites et Applications | DevTaskHub',
      description: 'Projets en ligne de DevTaskHub : LifeMuseum, Hournook, Lumora, KLINARITI, T-Parking, Advanced Derma et plus. Sites web, e-shops et applications iOS & Android.'
    },
    notFound: {
      title: 'Page introuvable | DevTaskHub',
      heading: 'Page introuvable',
      text: 'Ce lien n\'existe pas ou a été déplacé.',
      cta: 'Retour à l\'accueil'
    },
    terms: {
      title: 'Termes & Conditions | DevTaskHub',
      description: 'Termes d\'utilisation et conditions pour les services DevTaskHub.'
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
