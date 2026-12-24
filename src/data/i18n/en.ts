import type { Translation } from './el';

// Loaded on demand when the visitor switches language (see LanguageContext).
export const en: Translation = {
  // Navigation
  nav: {
    home: 'Home',
    services: 'Services',
    about: 'About',
    portfolio: 'Work',
    guides: 'Guides',
    mobileAppSamples: 'Mobile Apps',
    contact: 'Contact',
    tagline: 'You envision it. We build it!'
  },
  // Hero Section
  hero: {
    title: 'We build modern and functional',
    titleHighlight: 'websites',
    subtitle: 'Full-Stack Developers in Thessaloniki specializing in web applications, mobile apps, and AI solutions',
    cta: 'Get a free quote',
    contact: 'Contact Us',
    websiteSamples: 'See our work',
    slides: [
      {
        title: 'Websites that bring customers',
        subtitle: 'Fast, responsive and ready for Google.'
      },
      {
        title: 'Apps for iOS and Android',
        subtitle: 'From the idea to the App Store and Google Play.'
      },
      {
        title: 'Website and app development',
        subtitle: 'Your development partner in Thessaloniki: websites, apps, e-shops and AI for all of Greece.'
      }
    ]
  },
  // Services
  services: {
    title: 'Web & Mobile Development Services',
    subtitle: 'Everything your business needs online: website, e-shop, bookings, app, AI chatbot and SEO.',
    more: 'Learn more',
    choose: {
      title: 'Which service fits you',
      intro: 'If you are not sure where to start, find the need that sounds like yours.',
      items: [
        { need: 'I want people to find me on Google and get in touch', slug: 'web-development', text: 'A website with your services, your contact details and proper SEO from the start.' },
        { need: 'I want to sell products online', slug: 'ecommerce-development', text: 'An online store with payments, shipping and order management.' },
        { need: 'I take appointments or bookings and lose time on the phone', slug: 'booking-systems', text: 'A booking page with availability, confirmations and a deposit where it is needed.' },
        { need: 'My customers need something on their phone every day', slug: 'mobile-app-development', text: 'An app for iPhone and Android, published on the App Store and Google Play.' },
        { need: 'I have an idea for a platform with accounts or subscriptions', slug: 'saas-development', text: 'A first version with the essentials, to try with real users.' },
        { need: 'I keep answering the same questions', slug: 'chatbots-ai-agents', text: 'A chatbot that answers from your own information and hands the conversation over when needed.' },
        { need: 'I have a website, but nobody finds it', slug: 'seo-website-optimization', text: 'A check and repair of technical SEO, content and speed.' }
      ],
      ctaTitle: 'Not seeing what you need?',
      ctaText: 'Describe it to us. We will tell you whether and how it can be done, with a free quote.'
    },
    items: {
      web: {
        title: 'Web Development',
        description: 'Modern, responsive websites with focus on performance and UX'
      },
      mobile: {
        title: 'Mobile Apps',
        description: 'Native and cross-platform applications for Android & iOS'
      },
      ai: {
        title: 'AI & Chatbots',
        description: 'Smart artificial intelligence solutions and automation'
      },
      ecommerce: {
        title: 'e-Commerce',
        description: 'Complete online stores with modern features and capabilities'
      },
      games: {
        title: 'Game Development',
        description: 'Interactive games for web and mobile platforms'
      },
      uiux: {
        title: 'UX/UI Design',
        description: 'Interface design that combines aesthetics with functionality'
      },
      content: {
        title: 'Multimedia Content',
        description: 'Video creation, animations, and visual content production'
      },
      seo: {
        title: 'SEO & Marketing',
        description: 'Optimization strategies and digital marketing solutions'
      },
      database: {
        title: 'Databases & Cloud',
        description: 'Database design and cloud infrastructure setup'
      }
    },
    pages: {
      webDevelopment: {
        hero: {
          title: 'Website development in Thessaloniki',
          subtitle: 'Fast, mobile-first websites, ready for Google, for businesses in Thessaloniki and across Greece. You see the design before any code is written, and the quote is free.'
        },
        buttons: {
          startProject: 'Get a free quote',
          viewSamples: 'See sample projects'
        },
        whyUs: {
          title: 'Why choose us?',
          description: 'We build fast, modern websites shaped around what your business needs.',
          support: 'direct support',
          transparency: 'transparency',
          quality: 'careful work',
          fromTo: 'From the first brief to final delivery, we offer'
        },
        features: {
          title: 'What you get',
          items: [
            {
              title: 'Design made for you',
              desc: 'First impressions matter. We design every page for your own audience and your own brand.'
            },
            {
              title: 'Phone first',
              desc: 'Most visitors arrive on a phone, so we design for the phone first and the desktop after.'
            },
            {
              title: 'SEO from day one',
              desc: 'Clean structure, fast loading and proper meta tags, so Google can find and understand every page.'
            },
            {
              title: 'Support after launch',
              desc: 'Changes, updates and technical help when you need them.'
            }
          ]
        },
        samples: {
          title: 'Sample projects',
          viewProject: 'View project'
        },
        process: {
          title: 'How we work',
          description: 'Four steps, and you see and approve the design before any code is written.',
          steps: [
            { title: 'Analysis', desc: 'We understand your needs and goals.' },
            { title: 'Design', desc: 'We create wireframes and mockups.' },
            { title: 'Implementation', desc: 'We develop the site with modern technologies.' },
            { title: 'Delivery', desc: 'We deliver and support your project.' }
          ]
        },
        technologies: {
          title: 'Technologies and tools'
        },
        stats: {
          title: 'At a glance',
          items: [
            { label: 'Founded' },
            { label: 'Mobile-first on every project' },
            { label: 'Days a week, 09:00 to 21:00' }
          ]
        }
      },
      mobileAppDevelopment: {
        hero: {
          title: 'Mobile app development for iOS and Android',
          subtitle: 'Apps for iPhone and Android, from the first idea to the App Store and Google Play. Built in Thessaloniki, with live apps such as LifeMuseum, T-Parking and GetFit.',
          cta: 'Request a quote'
        },
        appTypes: {
          title: 'What kind of app you need',
          description: 'Three routes, depending on where your audience is and on your budget. We suggest the right one in the first conversation.',
          cards: {
            ios: {
              title: 'iPhone and iPad apps',
              badge: 'App Store',
              description: 'For an audience that mostly uses iPhone or iPad. Makes full use of the camera, notifications and Apple Pay.',
              detail: 'Easy distribution via App Store.'
            },
            android: {
              title: 'Android apps',
              badge: 'Google Play',
              description: 'For an audience on Android phones and tablets, which are most of the phones in Greece.',
              detail: 'Distribution via Google Play Store.'
            },
            pwa: {
              title: 'Progressive web apps',
              badge: 'Browser',
              description: 'Works on every mobile or computer, without installation. Ideal for simple access and low development cost.',
              detail: 'Opens from browser, added to home screen.'
            }
          },
          items: [
            { title: 'iOS Native', desc: 'Native apps for iPhone & iPad with Swift.' },
            { title: 'Android Native', desc: 'Native apps for Android with Kotlin.' },
            { title: 'Flutter', desc: 'Cross-platform apps with Flutter.' },
            { title: 'React Native', desc: 'Cross-platform apps with React Native.' },
            { title: 'PWAs', desc: 'Progressive Web Apps for every device.' }
          ]
        },
        advantages: {
          title: 'Why choose us?',
          items: [
            { title: 'Fast on every phone', desc: 'We test on small and older devices too, not only on new ones.' },
            { title: 'Security and GDPR', desc: 'Encryption, secure sign in and proper handling of personal data.' },
            { title: 'Design users understand', desc: 'Few steps, clear screens, buttons that are easy to reach with a thumb.' },
            { title: 'Publishing to the stores', desc: 'We handle the App Store and Google Play submission and the replies to their review.' }
          ]
        },
        process: {
          title: 'How we work',
          description: 'From the first conversation to the updates after launch.',
          steps: [
            { title: 'The idea', desc: 'Discussion, analysis, goals.' },
            { title: 'Design', desc: 'Wireframes, prototypes, design.' },
            { title: 'Development', desc: 'Development, testing, optimization.' },
            { title: 'Launch', desc: 'Publishing on the App Store and Google Play.' },
            { title: 'Support', desc: 'Updates and improvements after launch.' }
          ]
        },
        useCases: {
          title: 'Who it is for',
          subtitle: 'Some of the kinds of apps we design and build.',
          items: [
            { title: 'E-commerce', desc: 'Mobile apps for online stores.' },
            { title: 'Health and fitness', desc: 'Apps for health, fitness and wellbeing.' },
            { title: 'Education', desc: 'Educational apps, e-learning, quizzes.' },
            { title: 'Bookings and delivery', desc: 'Delivery, bookings and on-demand services.' },
            { title: 'Social', desc: 'Social networking, chat, communities.' }
          ]
        },
        tools: {
          title: 'Tools and technologies'
        },
        uiSamples: {
          title: 'Concept screens',
          description: 'Design concepts for different industries, not released apps. Tap a sample to see it larger.',
          apps: {
            finance: {
              title: 'Finance app',
              description: 'Modern mobile UI for tracking personal finances. Includes dashboard with charts, transaction list, budget progress bar, and button to add expenses. Clean light theme with teal and white tones.'
            },
            food: {
              title: 'Food ordering app',
              description: 'Friendly UI for food ordering. Home screen with restaurants, popular dishes, search and filters. Vibrant colors (orange, red), clean food images and modern icons.'
            },
            travel: {
              title: 'Travel planner app',
              description: 'UI for travel planning. Trip overview, daily schedule cards, weather forecast integration, and maps. Minimalist style with blue and beige tones.'
            },
            crypto: {
              title: 'Crypto wallet app',
              description: 'Futuristic UI for crypto wallet. Balance dashboard, recent transactions, currency value charts, and send/receive interface. Dark theme with electric blue and modern typography.'
            },
            smartHome: {
              title: 'Smart home app',
              description: 'High-tech UI for smart home control. Switches for lights, temperature, cameras, and devices. Sleek gradients, glassmorphism, and icons for easy handling.'
            },
            dating: {
              title: 'Dating app',
              description: 'Stylish UI for dating app. Profile cards with swipe, feed, messages, and filters. Playful pink, purple, and white with rounded elements.'
            },
            book: {
              title: 'Book reading app',
              description: 'Warm and elegant UI for eBook reader. Library, reading progress, font settings, and night mode. Warm tones (cream, brown) and serif fonts.'
            }
          },
          modalClose: 'Close'
        },
        portfolio: {
          title: 'Apps we have built',
          viewApp: 'View app'
        },
        finalCta: {
          title: 'Have an idea for an app? Let\'s build it together.',
          button: 'Request a quote'
        }
      },
      ecommerceDevelopment: {
        hero: {
          title: 'E-shop development in Thessaloniki',
          subtitle: 'Custom e-shops with online payments, a fast checkout and easy product management, for businesses across Greece.',
          cta: 'Request a quote'
        },
        offers: {
          title: 'What we take on',
          items: [
            { title: 'Custom e-shop', desc: 'Design and development of an e-shop built for you.' },
            { title: 'Right on every screen', desc: 'Buying is just as easy on a phone, a tablet and a computer.' },
            { title: 'ERP and CRM connection', desc: 'Integration with the systems you already use.' },
            { title: 'Automated flows', desc: 'Orders handled automatically.' },
            { title: 'Payments', desc: 'Cards, Stripe, Viva, PayPal and other methods.' },
            { title: 'Product management', desc: 'Products, categories and stock from one simple panel.' },
            { title: 'Ready for Google', desc: 'Built so search engines can read every product page.' }
          ]
        },
        technologies: {
          title: 'Technologies',
          tabs: [
            { label: 'Store' },
            { label: 'Payments' },
            { label: 'Data and connections' }
          ]
        },
        useCases: {
          title: 'Who it is for',
          items: [
            { title: 'Retail (B2C)', desc: 'Online stores for consumers.' },
            { title: 'B2B portal', desc: 'Platforms for resellers and partners.' },
            { title: 'Marketplace', desc: 'Many sellers in one store.' },
            { title: 'Multilingual', desc: 'Selling in more languages and countries.' }
          ]
        },
        uxFocus: {
          title: 'Where the design matters most',
          items: [
            { title: 'Phone first', desc: 'The phone experience comes first.' },
            { title: 'Fast checkout', desc: 'A short, clear way to pay.' },
            { title: 'Live stock', desc: 'Stock management and tracking.' },
            { title: 'Made for buying', desc: 'Designed so every purchase is easy to complete.' }
          ]
        },
        portfolio: {
          title: 'Live projects with online payments and bookings',
          viewProject: 'View project'
        },
        finalCta: {
          title: 'Want an online store that sells?',
          button: 'Request a quote'
        }
      },
      videoAnimationProduction: {
        hero: {
          title: 'Video and animation production for businesses',
          subtitle: 'Video and animation, made and edited for promotional, training or commercial use.',
          cta: 'Request a quote',
          viewExamples: 'Video types',
          contact: 'Contact us'
        },
        offers: {
          title: 'What we take on',
          items: [
            { title: 'Video production and editing' },
            { title: '2D and 3D animation' },
            { title: 'Motion graphics' },
            { title: 'Promotional videos' },
            { title: 'Training videos' },
            { title: 'Product videos' },
            { title: 'Videos for social media' },
            { title: 'Video content plan' }
          ]
        },
        process: {
          title: 'How we work',
          items: [
            { title: 'A talk about the goal' },
            { title: 'Script and storyboard' },
            { title: 'Filming and animation' },
            { title: 'Editing and revisions' },
            { title: 'Delivery in every format' }
          ]
        },
        whyUs: {
          title: 'Why choose us?',
          items: [
            'One person in charge from idea to delivery',
            'A script written for your own goal',
            'Vertical and horizontal formats for every platform',
            'Captions for people watching without sound',
            'Revisions before the final delivery',
            'Support after delivery'
          ]
        },
        videoTypes: {
          title: 'Types of video we make',
          subtitle: 'The images are illustrative. Every video is planned from scratch around your goal.',
          items: [
            { title: 'Promo for your business', desc: 'Filming, editing and motion graphics that show your space, products or services.' },
            { title: 'Reels, TikTok and Shorts', desc: 'Vertical videos with captions and a pace that holds attention from the first seconds.' },
            { title: '2D and 3D animation', desc: 'Animation that explains a service or presents a product with a modern look.' },
            { title: 'Explainer and training videos', desc: 'Short videos that show step by step how something works, for customers or for your team.' },
            { title: 'Motion graphics for logos and titles', desc: 'Animated logo, intro and titles that match your brand identity.' }
          ]
        },
        finalCta: {
          title: 'Have an idea for a video? Let\'s talk it through.',
          button: 'Request a quote',
          callUs: 'Call us'
        }
      },
      socialMediaManagement: {
        hero: {
          title: 'Social media management',
          subtitle: 'Strategy and day to day management of your social accounts: content, scheduled posts, replies to your audience, ads and a monthly report with the real numbers.',
          cta: 'Request a proposal',
          viewTransformations: 'See logo samples'
        },
        services: {
          title: 'What we take on',
          items: [
            { title: 'Strategy and posting plan', desc: 'A detailed strategy, themes, a calendar and scheduled posts.' },
            { title: 'Visual content', desc: 'Graphics, Reels, Stories, videos and photos in the style of your brand.' },
            { title: 'Social ads', desc: 'Meta Ads, TikTok, Instagram, LinkedIn: campaigns with a clear goal and proper tracking.' },
            { title: 'Community management', desc: 'Replies to comments and messages.' },
            { title: 'Reports and takeaways', desc: 'Detailed reports, statistics and suggestions for what to improve.' },
            { title: 'Help from AI', desc: 'AI for ideas, first drafts and hashtags, with a final check by a person.' }
          ]
        },
        platforms: {
          title: 'Platforms we support'
        },
        logoTransformations: {
          title: 'Your logo in new styles for social media',
          subtitle: 'A logo has to stand out in a tiny profile picture and in a fast moving feed. See how one simple logo can take on different styles for posts, Reels and Stories, so people recognise your brand at a glance.',
          whyUsTitle: 'How we work on social media',
          whyUsItems: [
            'Strategic analysis of your audience and the trends',
            'Content made for each platform',
            'Logo variations for posts, Reels and Stories',
            'Decisions based on your own account data'
          ],
          promiseTitle: 'Honest reports',
          promiseDesc: 'You see the real numbers of your accounts, exactly as the platforms report them. We do not promise going viral, we work for steady progress.',
          showcaseTitle: 'Logo style samples for social media',
          items: [
            { title: 'Knitted style', desc: 'Logo in knitted style with texture that resembles knitted fabric.' },
            { title: 'Balloon style', desc: 'The same logo in balloon style with aerodynamic shapes and elasticity.' },
            { title: 'Jersey emblem style', desc: 'Logo in jersey emblem style with sports appeal and team spirit.' },
            { title: 'Water style', desc: 'Logo in water style with fluid effects and flowing shapes.' },
            { title: 'Skyscraper windows style', desc: 'Logo in style that resembles skyscraper windows with geometric shapes.' }
          ],
          clickToZoom: 'Click to zoom',
          closeModal: 'Close'
        },
        trends: {
          title: 'What we pay attention to',
          items: [
            { title: 'More video', desc: 'Short vertical videos, with captions for people who watch without sound.' },
            { title: 'Stories and Reels', desc: 'Stories for the everyday life of the business, Reels so new people find you.' },
            { title: 'Planned ahead', desc: 'Posts are prepared and approved early, so there are no gaps.' },
            { title: 'Working with creators', desc: 'When it suits your audience, we suggest creators from your own field.' },
            { title: 'Decisions from the data', desc: 'We look at what your audience watched and saved before planning the next month.' },
            { title: 'Topics from your customers', desc: 'We answer the questions people already ask you, not generic topics.' }
          ]
        },
        workflow: {
          title: 'How we work',
          items: [
            { title: 'Profile review', desc: 'A look at your current presence and goals.' },
            { title: 'Strategy', desc: 'Plan, themes and calendar.' },
            { title: 'Creative and content', desc: 'Visuals, videos and captions.' },
            { title: 'Posting and audience', desc: 'Publishing, comments and messages.' },
            { title: 'Report and improve', desc: 'What worked and what we change next month.' }
          ]
        },
        finalCta: {
          title: 'Want your social accounts to bring in customers?',
          button: 'Request a proposal'
        }
      },
      uxUIDesign: {
        hero: {
          title: 'UX/UI Design',
          subtitle: 'We design clear, easy interfaces for websites and apps, so people find what they came for.',
          cta: 'Request a quote',
          viewSamples: 'See samples'
        },
        services: {
          title: 'UX/UI services',
          description: 'Interfaces for web and mobile, built so the user quickly finds what they are looking for.',
          items: [
            { title: 'Interfaces for web and mobile', desc: 'UI for websites, applications, SaaS, mobile.' },
            { title: 'Interactive prototypes', desc: 'Prototypes you can click, so you can try the flow before any code.' },
            { title: 'User flows and wireframes', desc: 'Flow diagrams, wireframes, architecture.' },
            { title: 'User research and personas', desc: 'User research, personas, user journeys.' },
            { title: 'Improving an existing UI', desc: 'Redesign, usability audit, improvements.' },
            { title: 'Responsive design', desc: 'Works on every device and screen size.' },
            { title: 'Testing and improvements', desc: 'A/B testing, feedback, continuous improvement.' }
          ]
        },
        methodology: {
          title: 'Methodology',
          items: [
            { title: 'Understanding the needs', desc: 'Discussion, goals, analysis.' },
            { title: 'User research', desc: 'Personas, user journeys, pain points.' },
            { title: 'Wireframes', desc: 'Structure, flows, wireframes.' },
            { title: 'UI with a design system', desc: 'Style, components, consistency.' },
            { title: 'Testing and review', desc: 'Testing, feedback, iteration.' }
          ]
        },
        samples: {
          title: 'Concept screens',
          description: 'Design concepts for different industries, not released apps. Tap a sample to see it larger.',
          apps: [
            { title: 'Finance app', desc: 'Modern mobile UI for tracking personal finances. Includes dashboard with charts, transaction list, budget progress bar and button to add expenses. Clean light theme with teal and white tones.' },
            { title: 'Food ordering app', desc: 'Friendly UI for ordering food. Homepage with restaurants, popular dishes, search and filters. Vibrant colors (orange, red), clean food images and modern icons.' },
            { title: 'Travel planner app', desc: 'UI for travel planning. Trip overview, daily schedule cards, weather forecast integration and maps. Minimalist style with blue and beige tones.' },
            { title: 'Crypto wallet app', desc: 'Futuristic UI for crypto wallet. Balance dashboard, recent transactions, coin value charts and send/receive interface. Dark theme with electric blue and modern typography.' },
            { title: 'Smart home app', desc: 'High-tech UI for smart home control. Switches for lights, temperature, cameras and devices. Sleek gradients, glassmorphism and icons for easy operation.' },
            { title: 'Dating app', desc: 'Stylish UI for dating app. Profile cards with swipe, feed, messages and filters. Playful pink, purple and white with rounded elements.' },
            { title: 'Book reading app', desc: 'Warm and elegant UI for eBook reader. Library, reading progress, font settings and night mode. Warm tones (cream, brown) and serif fonts.' }
          ],
          closeModal: 'Close'
        },
        finalCta: {
          title: 'Want a design your users understand at first glance?',
          button: 'Ask for free advice'
        }
      },
      seoWebsiteOptimization: {
        hero: {
          title: 'SEO in Thessaloniki: website optimization for Google and AI',
          subtitle: 'Technical SEO, content and structured data, so your website shows up on Google and AI search tools mention it. With a written audit at the start and reports from your own data.',
          cta: 'Request an SEO audit'
        },
        services: {
          title: 'What it includes',
          items: [
            { title: 'On-page SEO', desc: 'Content optimization, headers, meta tags.' },
            { title: 'Technical SEO', desc: 'Speed, schema, mobile display and correct indexing.' },
            { title: 'Keyword research', desc: 'The searches your customers actually make.' },
            { title: 'Competitor analysis', desc: 'Comparison with competitors, opportunities.' },
            { title: 'Google Search Console and Analytics', desc: 'Connection, monitoring, insights.' },
            { title: 'Content plan', desc: 'Which pages to write and what each one answers.' },
            { title: 'SEO reports', desc: 'Detailed reports and dashboards.' }
          ]
        },
        measure: {
          title: 'What we measure and improve',
          subtitle: 'We do not promise numbers before we have seen your website. We track what shows whether SEO is working and show it to you with your own data.',
          items: [
            { title: 'Organic traffic', desc: 'How many people arrive from Google without ads, and which pages they land on.' },
            { title: 'Keyword positions', desc: 'Where you appear for the searches that bring customers, and how that changes over time.' },
            { title: 'Core Web Vitals', desc: 'Loading speed, stability and responsiveness of the page, as Google itself measures them.' },
            { title: 'Form enquiries', desc: 'Forms, calls and bookings that come from organic search, because that is what counts in the end.' }
          ],
          chartTitle: 'You see the progress in every report'
        },
        reporting: {
          title: 'How you see the progress',
          items: [
            { title: 'Initial SEO audit', desc: 'A written list of what we found on your website and what we fix first.' },
            { title: 'Data from the source', desc: 'The numbers come from Google Search Console and Google Analytics, not from our own estimates.' },
            { title: 'Reports you can read', desc: 'What we changed, what changed in the results and what the next step is, in plain language.' },
            { title: 'Realistic goals', desc: 'Nobody can guarantee the top spot on Google. We tell you from the start what is achievable.' }
          ]
        },
        workflow: {
          title: 'How we work',
          items: [
            { title: 'SEO audit', desc: 'Website analysis and technical review.' },
            { title: 'Strategy', desc: 'Research, goals, action plan.' },
            { title: 'Implementation', desc: 'The fixes and changes go live on the website.' },
            { title: 'Monitoring', desc: 'We measure, report and adjust.' }
          ]
        },
        finalCta: {
          title: 'Want people to find you on Google?',
          button: 'Request a free SEO review'
        }
      },
      chatbotsAIAgents: {
        hero: {
          title: 'Chatbots and AI agents for businesses',
          subtitle: 'Digital assistants that answer your customers around the clock, book appointments and collect contact details. On your website, on WhatsApp, on Messenger or inside your app.',
          cta: 'Request a demo'
        },
        advantages: {
          title: 'What it can do for you',
          items: [
            { title: 'Customer service on autopilot', desc: 'Answers at any hour, with no waiting.' },
            { title: 'Contacts and bookings', desc: 'Collects contact details and bookings for you.' },
            { title: 'Sales through chat', desc: 'Suggests products and guides the customer to checkout.' },
            { title: 'Answers to common questions', desc: 'An instant reply to the questions you get every day.' },
            { title: 'Bots for your team', desc: 'Automates internal routine tasks.' }
          ]
        },
        technologies: {
          title: 'Technologies and platforms',
          subtitle: 'The same assistant can answer on Messenger, WhatsApp, Instagram, your website chat and your team\'s Slack.',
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
          title: 'What the business gains',
          description: 'The customer gets an answer right away, even at midnight. You win back the time spent on the same questions every day, and the hard cases go to a person.',
          items: [
            'Customer service and support on autopilot',
            'Contact details collected and organised',
            'Answers based on your own content',
            'Works on every channel you use',
            'Conversation statistics'
          ]
        },
        collaboration: {
          title: 'Your own AI assistant',
          description: 'We train it on your own texts, price lists and common questions, and connect it to the tools you already use.',
          items: [
            'Answers around the clock',
            'Connected to social media, website and apps',
            'Contacts and bookings',
            'Conversation analysis',
            'Easy to manage and update'
          ],
          cta: 'Request a quote'
        }
      },
      databaseCloudInfrastructure: {
        hero: {
          title: 'Databases and cloud infrastructure',
          subtitle: 'We set up and look after databases and secure cloud infrastructure that grows with your business.',
          cta: 'Request a quote',
          learnMore: 'Learn more'
        },
        services: {
          title: 'What we take on',
          description: 'Databases and cloud infrastructure for websites, apps and internal tools.',
          items: [
            { title: 'Cloud infrastructure setup' },
            { title: 'SQL and NoSQL databases' },
            { title: 'Data security and backups' },
            { title: 'Scaling and performance' },
            { title: 'Monitoring and support' }
          ]
        },
        workflow: {
          title: 'How we work',
          description: 'Four steps, with a security check before anything goes to production.',
          items: [
            { title: 'Infrastructure design' },
            { title: 'Setup and configuration' },
            { title: 'Security check' },
            { title: 'Monitoring and support' }
          ]
        },
        whoWeServe: {
          title: 'Who we work with',
          items: [
            { title: 'Businesses with large data needs' },
            { title: 'Startups needing flexible solutions' },
            { title: 'Developers and DevOps teams' }
          ]
        },
        whyUs: {
          title: 'Why choose us?',
          items: [
            'Experience with Supabase, Neon, Netlify and Vercel',
            'Secure and reliable setups',
            'Built for your own needs',
            'Support 7 days a week',
            'Continuous performance tuning'
          ]
        },
        finalCta: {
          title: 'Need a database or cloud setup that holds up?',
          button: 'Request a quote',
          backHome: 'Back to home'
        }
      },
      gameDevelopment: {
        hero: {
          title: 'Game development',
          subtitle: 'Games for mobile, web and VR, from the first idea to launch.',
          cta: 'Request a quote'
        },
        services: {
          title: 'What we take on',
          items: [
            { title: 'Mobile games', desc: 'Games for iOS and Android with controls made for touch.' },
            { title: 'VR and AR experiences', desc: 'Virtual and augmented reality for exhibitions and presentations.' },
            { title: 'Online multiplayer', desc: 'Games for many players that stay stable as the audience grows.' },
            { title: 'Game design and story', desc: 'Gameplay, characters and narrative.' }
          ]
        },
        process: {
          title: 'How we work',
          items: [
            { step: 'Idea and storyboard', desc: 'Idea, script, characters, wireframes.' },
            { step: 'Prototype and design', desc: 'A first prototype, UI and art assets.' },
            { step: 'Development and testing', desc: 'Building, testing and tuning.' },
            { step: 'Launch and support', desc: 'Launch, updates and support.' }
          ]
        },
        technologies: {
          title: 'Technologies and tools'
        },
        gameTypes: {
          title: 'What kind of games we build',
          subtitle: 'The images are illustrative. Every game starts from your own idea.',
          items: [
            { title: 'Mobile games', desc: 'Casual, puzzle and arcade games for iOS and Android, with controls made for touch.' },
            { title: 'Web and HTML5 games', desc: 'Played straight in the browser, with nothing to install. A good fit for campaigns, contests and gamification.' },
            { title: 'VR and AR experiences', desc: 'Virtual and augmented reality for exhibitions, training and product presentations.' },
            { title: 'Multiplayer games', desc: 'Online games for many players, with accounts, leaderboards and real time sync.' }
          ]
        },
        whyUs: {
          title: 'Why choose us?',
          items: [
            'A playable prototype early, so you can test the idea',
            'Short rounds of work, with something to test after each one',
            'Modern engines such as Unity, Godot and Unreal',
            'Design that starts from the player'
          ]
        },
        finalCta: {
          title: 'Have an idea for a game?',
          subtitle: 'Tell us what you have in mind and we will suggest where to start.',
          button: 'Contact us'
        }
      },
      aiIntegrationApplications: {
        hero: {
          title: 'AI in your applications',
          subtitle: 'We add machine learning to your app or website, for data analysis, predictions or smarter features.',
          cta: 'Request a quote'
        },
        services: {
          title: 'What we can add',
          items: [
            { icon: '📊', title: 'Data analysis and predictions', desc: 'Extract insights and predictions from your data.' },
            { icon: '🔍', title: 'Pattern detection and automation', desc: 'Pattern recognition and process automation.' },
            { icon: '🤖', title: 'GPT and NLP models', desc: 'AI conversations, text understanding, automatic content generation.' },
            { icon: '🎯', title: 'Product recommendations', desc: 'Product/service recommendations with AI.' },
            { icon: '✨', title: 'Personalised content', desc: 'AI personalization for every user.' },
            { icon: '💬', title: 'Chatbots and AI agents', desc: 'Smart bots for support, sales, bookings.' }
          ]
        },
        technologies: {
          title: 'Technologies and platforms',
          tabs: [
            { label: 'AI models' },
            { label: 'Backend' },
            { label: 'APIs' }
          ]
        },
        workflow: {
          title: 'How we work',
          items: [
            { title: 'Needs analysis', desc: 'Understanding goals, requirements, data.' },
            { title: 'Data preparation', desc: 'Data gathering, cleaning, preparation.' },
            { title: 'Choosing the model', desc: 'We pick an existing AI model that fits the job and the running cost.' },
            { title: 'Testing', desc: 'Evaluation, testing, fine-tuning.' },
            { title: 'Adding it to the app', desc: 'API integration, frontend connection.' },
            { title: 'Monitoring', desc: 'Continuous monitoring, improvements.' }
          ]
        },
        useCases: {
          title: 'Examples of use',
          subtitle: 'What AI can do for you',
          items: [
            { title: 'For e-shops', desc: 'Product suggestions based on what each customer views and buys, and search that understands what they are looking for.', tech: 'PostgreSQL, OpenAI' },
            { title: 'For customer support', desc: 'An assistant that answers common questions from your own content and hands the tricky ones to a person.', tech: 'OpenAI, LangChain' },
            { title: 'For content', desc: 'First drafts of product descriptions, posts and newsletters, always checked by a person before they go live.', tech: 'OpenAI' },
            { title: 'For internal processes', desc: 'Automatic reading and sorting of emails, invoices and forms, so there is more time for the work that matters.', tech: 'OpenAI, REST API' }
          ],
          techLabel: 'Technologies:'
        },
        finalCta: {
          title: 'Want to try AI in your app?',
          button: 'Request a quote'
        }
      }
    }
  },
  // About
  about: {
    title: 'About us',
    subtitle: 'Full-stack development in Thessaloniki, with one person responsible from start to finish.',
    description: 'We design and build websites, apps and e-shops, from the first idea to launch. We work with clients across Greece and abroad.',
    experience: 'Expertise',
    experienceItems: [
      'Website development',
      'iOS & Android apps',
      'E-shops',
      'Automation',
      'AI chatbots',
      'Social media management',
      'Game development',
      'SEO'
    ],
    stats: {
      projects: 'Projects in our portfolio',
      experience: 'Founded',
      support: 'Days a week'
    }
  },
  // Portfolio (projects themselves live in src/data/work.ts)
  portfolio: {
    title: 'Our work',
    subtitle: 'Websites, web apps and mobile apps we designed and built. Tap a project to open it.',
    viewProject: 'Visit',
    appShowcase: {
      title: 'Apps in the stores'
    }
  },
  // Contact
  contact: {
    title: 'Contact',
    next: {
      title: 'What happens after you write to us',
      items: [
        'We read your message and reply, or call you if something needs clarifying.',
        'We send you a free, written quote with a timeline, with no obligation.',
        'If you agree, we start with the design, which you see and approve before any code.'
      ],
      hours: 'Contact hours: Monday to Sunday, 09:00 to 21:00. Based in Thessaloniki, working with all of Greece.'
    },
    subtitle: 'Tell us what you want to build, or ask us anything.\nFill in the form, call us or send an email. The quote is free.',
    description: 'Tell us what you want to build, or ask us anything.\nFill in the form, call us or send an email. The quote is free.',
    form: {
      name: 'Name',
      nameLabel: 'Name',
      namePlaceholder: 'Enter your name',
      nameRequired: 'Name is required',
      email: 'Email',
      emailLabel: 'Email',
      emailPlaceholder: 'example@email.com',
      emailRequired: 'Enter a valid email',
      phone: 'Phone',
      phoneLabel: 'Phone (optional)',
      phonePlaceholder: '+30 69X XXX XXXX',
      phoneInvalid: 'Please check the phone number',
      service: 'Service',
      serviceLabel: 'Service',
      servicePlaceholder: 'Select service (optional)',
      subject: 'Subject',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Optional subject for your message',
      message: 'Message',
      messageLabel: 'Message',
      messagePlaceholder: 'Write your message here...',
      messageRequired: 'Message is required',
      send: 'Send',
      sending: 'Sending...',
      required: '*'
    },
    services: {
      web: 'Web Development',
      mobile: 'iOS & Android App',
      eshop: 'E-shop',
      booking: 'Booking or appointment system',
      saas: 'SaaS or web app',
      ai: 'AI or chatbot',
      seo: 'SEO',
      social: 'Social media or video',
      other: 'Something else'
    },
    info: {
      location: 'Thessaloniki, Greece',
      phone: '+30 697 198 2563',
      email: 'info@devtaskhub.com'
    },
    success: 'Your message was sent successfully!',
    emailCopied: 'Email copied!',
    mailtoSubject: 'Contact via DevTaskHub'
  },
  // Footer
  footer: {
    description: 'Building modern websites and applications in Thessaloniki',
    rights: 'All rights reserved.',
    terms: 'Terms & Conditions',
    madeWith: 'Φτιαγμένο με',
    inThessaloniki: 'στη Θεσσαλονίκη',
    location: 'Thessaloniki, Greece',
    social: {
      facebook: 'Facebook',
      instagram: 'Instagram',
      tiktok: 'TikTok'
    },
    services: {
      webDevelopment: 'Website Development',
      mobileAppDevelopment: 'Mobile Apps',
      ecommerceDevelopment: 'E-shop & E-commerce',
      seoWebsiteOptimization: 'SEO and Website Optimization',
      uxUIDesign: 'UX/UI Design',
      videoAnimationProduction: 'Video & Animation',
      socialMediaManagement: 'Social Media Management',
      chatbotsAIAgents: 'Chatbots & AI Agents',
      aiIntegrationApplications: 'AI Integration in Applications',
      databaseCloudInfrastructure: 'Database & Cloud',
      gameDevelopment: 'Game Development'
    }
  },
  // Chatbot Section
  chatbot: {
    title: 'Chat with Our Business!',
    subtitle: 'Have questions? Want to learn more about our services?',
    cta: 'Talk to our AI Chatbot!',
    open: 'Open chat',
    close: 'Close chat',
    badge: 'AI Assistant 24/7'
  },
  // FAQ
  faq: {
    title: 'Frequently Asked Questions',
    subtitle: 'Everything you need to know before we start your project.',
    items: [
      {
        q: 'How much does it cost to build a website?',
        a: 'It depends on the size and features of the project. Before we start you get a free, clear quote with no hidden fees.'
      },
      {
        q: 'How long does it take to complete a website?',
        a: 'A presentation website: 2 to 4 weeks. An e-shop: 4 to 8 weeks. Custom apps: depends on the project. You get the timeline up front.'
      },
      {
        q: 'Are your websites mobile- and SEO-optimized?',
        a: 'Yes. Every site is mobile-first, fast and built with proper technical SEO and structured data, for Google and for AI search (ChatGPT, Perplexity).'
      },
      {
        q: 'Do you build apps for iOS and Android?',
        a: 'Yes. We build apps for iPhone, iPad and Android and publish them on the App Store and Google Play. Examples: LifeMuseum, T-Parking, GetFit.'
      },
      {
        q: 'Do you build e-shops with online payments?',
        a: 'Yes. We build e-shops and booking platforms with online payments and an admin panel. Examples with online payments: Hournook and Lumora Predictions.'
      },
      {
        q: 'Do you offer support after delivery?',
        a: 'Yes. We handle technical support, security updates, backups and improvements.'
      },
      {
        q: 'Do you work with clients outside Thessaloniki?',
        a: 'Yes. We are based in Thessaloniki and work remotely with clients across Greece and abroad.'
      },
      {
        q: 'Who owns the website and the accounts?',
        a: 'You do. The domain, the hosting, the store accounts and Stripe are opened in your name. The rights to the code are written in the quote.'
      },
      {
        q: 'Do you build digital menus for restaurants and cafés?',
        a: 'Yes. A menu that opens on the phone, with categories, search, a second language and a panel where you change products and prices yourself. Example: Η Αυλή στο Φάληρο, in Thessaloniki.'
      },
      {
        q: 'How do we get started?',
        a: 'Tell us what you need by phone, email or the form. You get a free quote and a timeline, and you see the design before the first line of code is written.'
      }
    ]
  },
  // Meta tags for pages
  meta: {
    home: {
      title: 'DevTaskHub: Websites, E-shops & Apps | Thessaloniki, Greece',
      description: 'DevTaskHub designs and builds websites, e-shops and iOS & Android apps in Thessaloniki, for clients across Greece and abroad. Get a free quote.'
    },
    services: {
      title: 'Services: Websites, E-shops, Apps & AI | DevTaskHub',
      description: 'Everything DevTaskHub does: websites, e-shops, booking systems, SaaS, iOS and Android apps, AI, SEO, design and video. Find the service that fits you.'
    },
    webDevelopment: {
      title: 'Custom Website Development in Greece | DevTaskHub',
      description: 'Custom websites for businesses: your own design, built for phones first and ready for Google. You see the design before any code is written. Free quote.'
    },
    mobileAppDevelopment: {
      title: 'Mobile App Development in Thessaloniki | DevTaskHub',
      description: 'iOS and Android app development in Thessaloniki, from the first idea to the stores. See apps we have built: LifeMuseum, T-Parking and GetFit.'
    },
    chatbotsAIAgents: {
      title: 'AI Chatbots & AI Agents for Business | DevTaskHub',
      description: 'AI chatbots and agents that answer your customers around the clock from your own content, and hand over to a person when needed. Request a free quote.'
    },
    socialMediaManagement: {
      title: 'Social Media Management in Thessaloniki | DevTaskHub',
      description: 'Social media management for businesses: a steady posting schedule, short videos, graphics, replies and a monthly report with the real numbers.'
    },
    videoAnimationProduction: {
      title: 'Video & Animation Production for Business | DevTaskHub',
      description: 'Promo videos, motion graphics, animation and vertical videos for social media, from the script to the final file. Made in Thessaloniki, Greece.'
    },
    seoWebsiteOptimization: {
      title: 'SEO & Website Optimization in Greece | DevTaskHub',
      description: 'Technical SEO, speed, structured data and content, for Google and for AI search. We start with a written audit and report with your own data.'
    },
    uxUIDesign: {
      title: 'UX/UI Design for Websites & Apps | DevTaskHub',
      description: 'User flows, wireframes, prototypes and finished interfaces for websites and mobile apps. You see and approve the design before any code is written.'
    },
    databaseCloudInfrastructure: {
      title: 'Databases & Cloud Infrastructure | DevTaskHub',
      description: 'Database design, cloud hosting, backups and monitoring for websites, apps and internal tools. Built on PostgreSQL, Supabase, Neon and Netlify.'
    },
    aiIntegrationApplications: {
      title: 'AI Integration for Apps & Websites | DevTaskHub',
      description: 'We add AI to your app or website: smarter search, product suggestions, document reading and automation, always with human review where it matters.'
    },
    ecommerceDevelopment: {
      title: 'E-shop Development in Thessaloniki, Greece | DevTaskHub',
      description: 'E-shops with online payments, stock, shipping and an easy admin panel. Fast on phones and ready for Google. Request a free quote from DevTaskHub.'
    },
    gameDevelopment: {
      title: 'Game Development for Web & Mobile | DevTaskHub',
      description: 'Interactive games for the browser and for phones, from the idea and a playable prototype to launch and support. Tell us about your game idea.'
    },
    contact: {
      title: 'Contact & Free Quote | DevTaskHub Thessaloniki',
      description: 'Talk to DevTaskHub about your website, e-shop or app. Phone +30 697 198 2563, email info@devtaskhub.com or the contact form. The quote is free.'
    },
    portfolio: {
      title: 'Our Work: Websites, E-shops & Apps | DevTaskHub',
      description: 'Work by DevTaskHub: LifeMuseum, T-Parking, GetFit, Hournook, Lumora and more. Websites, web apps, digital menus and iOS & Android apps.'
    },
    notFound: {
      title: 'Page not found | DevTaskHub',
      heading: 'Page not found',
      text: 'This link does not exist or has moved.',
      cta: 'Back to home'
    },
    terms: {
      title: 'Terms of Use & Privacy Policy | DevTaskHub',
      description: 'Terms of use, privacy policy and cookies of DevTaskHub: what the contact form collects, why, for how long, and what your rights are under the GDPR.'
    }
  },
  // HomeShowcase Section
  process: {
    label: 'How we work',
    title: 'From idea to live,',
    kicker: 'in 4 steps',
    subtitle: 'From day one you know what you get, when, and what it costs.',
    steps: [
      { title: 'Talk', text: 'Tell us what you need. You get a free quote and a timeline.' },
      { title: 'Design', text: 'You see the design before the first line of code.' },
      { title: 'Build', text: 'We build it and show you progress at every step.' },
      { title: 'Launch and support', text: 'The project goes live. We stay with you for whatever comes next.' }
    ],
    cta: 'See our work'
  }
};
