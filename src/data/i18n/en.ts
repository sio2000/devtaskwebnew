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
    cta: 'View Our Services',
    contact: 'Contact Us',
    websiteSamples: 'Website Samples',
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
    subtitle: 'Everything your business needs online: website, e-shop, app, AI chatbot and SEO.',
    more: 'More',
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
          title: 'Website Development in Thessaloniki',
          subtitle: 'Elevate your business with a website that stands out for its speed, aesthetics, and effectiveness. We create premium web experiences that turn visitors into customers.'
        },
        buttons: {
          startProject: 'Start Your Project',
          viewSamples: 'View Samples'
        },
        whyUs: {
          title: 'Why Choose Us?',
          description: 'We specialize in creating modern, fast, and efficient websites that perfectly adapt to your needs.',
          support: 'direct support',
          transparency: 'transparency',
          quality: 'top quality',
          fromTo: 'From the first brief to final delivery, we offer'
        },
        features: {
          title: 'Features & Benefits',
          items: [
            {
              title: 'Impressive Design',
              desc: 'First impressions matter. Get a website that attracts and stands out.'
            },
            {
              title: 'Mobile-First Experience',
              desc: 'Absolute performance and beauty on every device, for every visitor.'
            },
            {
              title: 'SEO from Day One',
              desc: 'Clean structure, fast loading and proper meta tags, so Google can find and understand every page.'
            },
            {
              title: 'Continuous Support',
              desc: 'I\'m with you every step of the way, with immediate technical support.'
            }
          ]
        },
        samples: {
          title: 'Project Samples',
          viewProject: 'View Project'
        },
        process: {
          title: 'Implementation Process',
          description: 'We follow a structured process to ensure the success of every web development project.',
          steps: [
            { title: 'Analysis', desc: 'We understand your needs and goals.' },
            { title: 'Design', desc: 'We create wireframes and mockups.' },
            { title: 'Implementation', desc: 'We develop the site with modern technologies.' },
            { title: 'Delivery', desc: 'We deliver and support your project.' }
          ]
        },
        technologies: {
          title: 'Technologies & Tools'
        },
        stats: {
          title: 'At a Glance',
          items: [
            { label: 'Founded' },
            { label: 'Mobile-first on every project' },
            { label: 'Days a week, 09:00 to 21:00' }
          ]
        }
      },
      mobileAppDevelopment: {
        hero: {
          title: 'Mobile App Development for iOS and Android',
          subtitle: 'From idea to App Store & Google Play. Expertise in iOS, Android & cross-platform solutions with focus on speed, design and security.',
          cta: 'Request a Quote'
        },
        appTypes: {
          title: 'Types of Mobile Apps',
          description: 'Choose the type of app that best fits your needs. Each option has its own advantages and is ideal for different cases.',
          cards: {
            ios: {
              title: 'iPhone & iPad Apps',
              badge: 'Best for Apple users',
              description: 'Ideal if your audience primarily uses iPhone or iPad. Offers the smoothest experience and fully utilizes Apple\'s capabilities.',
              detail: 'Easy distribution via App Store.'
            },
            android: {
              title: 'Android Apps',
              badge: 'Best for Android users',
              description: 'The best choice if your audience has Android devices. Offers excellent performance and user experience on all Android phones and tablets.',
              detail: 'Distribution via Google Play Store.'
            },
            pwa: {
              title: 'Progressive Web Apps',
              badge: 'Best for all devices',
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
          title: 'Advantages',
          items: [
            { title: 'Speed & Performance', desc: 'Apps that load instantly and work flawlessly.' },
            { title: 'Security First', desc: 'Encryption, secure data management, GDPR.' },
            { title: 'Amazing UI/UX Design', desc: 'User experience that stands out and impresses.' },
            { title: 'App Store Ready', desc: 'Publication & support from day one.' }
          ]
        },
        process: {
          title: 'Implementation Process',
          description: 'We follow a structured process to ensure the success of every mobile app development project.',
          steps: [
            { title: 'Idea Discovery', desc: 'Discussion, analysis, goals.' },
            { title: 'UI/UX Design', desc: 'Wireframes, prototypes, design.' },
            { title: 'Implementation', desc: 'Development, testing, optimization.' },
            { title: 'Launch', desc: 'App Store, Google Play, support.' },
            { title: 'Support', desc: 'Continuous improvement & updates.' }
          ]
        },
        useCases: {
          title: 'Use Cases',
          subtitle: 'Apps that cover every need',
          items: [
            { title: 'E-commerce', desc: 'Mobile apps for e-stores.' },
            { title: 'Health & Wellness', desc: 'Apps for health, fitness, wellness.' },
            { title: 'Education', desc: 'Educational apps, e-learning, quizzes.' },
            { title: 'On-Demand', desc: 'Delivery, booking, on-demand services.' },
            { title: 'Social', desc: 'Social networking, chat, communities.' }
          ]
        },
        tools: {
          title: 'Tools & Technologies'
        },
        uiSamples: {
          title: 'UI/UX App Samples',
          description: 'See some examples of modern UI/UX design for apps that cover different needs and industries. Each sample is accompanied by a description and the corresponding graphic.',
          apps: {
            finance: {
              title: 'Finance App',
              description: 'Modern mobile UI for tracking personal finances. Includes dashboard with charts, transaction list, budget progress bar, and button to add expenses. Clean light theme with teal and white tones.'
            },
            food: {
              title: 'Food Ordering App',
              description: 'Friendly UI for food ordering. Home screen with restaurants, popular dishes, search and filters. Vibrant colors (orange, red), clean food images and modern icons.'
            },
            travel: {
              title: 'Travel Planner App',
              description: 'Beautiful UI for travel planning. Trip overview, daily schedule cards, weather forecast integration, and maps. Minimalist style with blue and beige tones.'
            },
            crypto: {
              title: 'Crypto Wallet App',
              description: 'Futuristic UI for crypto wallet. Balance dashboard, recent transactions, currency value charts, and send/receive interface. Dark theme with electric blue and modern typography.'
            },
            smartHome: {
              title: 'Smart Home App',
              description: 'High-tech UI for smart home control. Switches for lights, temperature, cameras, and devices. Sleek gradients, glassmorphism, and icons for easy handling.'
            },
            dating: {
              title: 'Dating App',
              description: 'Stylish UI for dating app. Profile cards with swipe, feed, messages, and filters. Playful pink, purple, and white with rounded elements.'
            },
            book: {
              title: 'Book Reading App',
              description: 'Warm and elegant UI for eBook reader. Library, reading progress, font settings, and night mode. Warm tones (cream, brown) and serif fonts.'
            }
          },
          modalClose: 'Close'
        },
        portfolio: {
          title: 'App Work Samples',
          viewApp: 'View App'
        },
        finalCta: {
          title: 'Have an Idea for a Mobile App? Let\'s Build It Together.',
          button: 'Request a Quote'
        }
      },
      ecommerceDevelopment: {
        hero: {
          title: 'E-shop Development in Thessaloniki',
          subtitle: 'Custom E-shops for every need and device',
          cta: 'Request a Quote'
        },
        offers: {
          title: 'What We Offer',
          items: [
            { title: 'Custom E-shop', desc: 'Design & development of customized e-shop.' },
            { title: 'Responsive Design', desc: 'Perfect experience on desktop & mobile.' },
            { title: 'ERP/CRM Integration', desc: 'Integration with third-party systems.' },
            { title: 'Automated Workflows', desc: 'Automatic order management.' },
            { title: 'Payments', desc: 'Viva, PayPal, cards, multiple methods.' },
            { title: 'Product Management', desc: 'Easy management of products & categories.' },
            { title: 'SEO Friendly', desc: 'Search engine friendly implementation.' }
          ]
        },
        technologies: {
          title: 'Technologies',
          tabs: [
            { label: 'E-commerce Platforms' },
            { label: 'Payments & Analytics' },
            { label: 'APIs & Headless' }
          ]
        },
        useCases: {
          title: 'Use Cases',
          items: [
            { title: 'B2C / Retail', desc: 'Online stores for consumers.' },
            { title: 'B2B Portal', desc: 'Platforms for resellers & partners.' },
            { title: 'Marketplace', desc: 'Multi-stores & markets.' },
            { title: 'Multilingual', desc: 'Support for multiple languages & countries.' }
          ]
        },
        uxFocus: {
          title: 'UX Design Focus',
          items: [
            { title: 'Mobile-first', desc: 'Priority on mobile experience.' },
            { title: 'Fast Checkout', desc: 'Instant and friendly purchase process.' },
            { title: 'Real-time Warehouse', desc: 'Inventory management & tracking.' },
            { title: 'Conversion Design', desc: 'Design aimed at making every purchase easy to complete.' }
          ]
        },
        portfolio: {
          title: 'Live Projects with Online Payments & Bookings',
          viewProject: 'View Project'
        },
        finalCta: {
          title: 'Turn visits into sales',
          button: 'Get Started Now'
        }
      },
      videoAnimationProduction: {
        hero: {
          title: 'Video & Animation Production That Impresses',
          subtitle: 'Creative video and animation production for promotional, educational, or commercial purposes.',
          cta: 'Request a Quote',
          viewExamples: 'Video Types',
          contact: 'Contact Us'
        },
        offers: {
          title: 'What We Offer',
          items: [
            { title: 'Video Production & Editing' },
            { title: '2D & 3D Animation' },
            { title: 'Motion Graphics' },
            { title: 'Promotional Videos' },
            { title: 'Educational Videos' },
            { title: 'Commercial & Product Videos' },
            { title: 'Social Media Clips' },
            { title: 'Video Content Strategy' }
          ]
        },
        process: {
          title: 'Our Production Process',
          items: [
            { title: 'Consultation & Requirement Gathering' },
            { title: 'Strategy & Scriptwriting' },
            { title: 'Video & Animation Production' },
            { title: 'Editing & Refinement' },
            { title: 'Delivery & Support' }
          ]
        },
        whyUs: {
          title: 'Why Choose DevTaskHub?',
          items: [
            'Professional production quality',
            'Creative and unique approach',
            'Experience across video and animation types',
            'Collaboration from concept to delivery',
            'Compatible with all platforms and devices',
            'Post-delivery support'
          ]
        },
        videoTypes: {
          title: 'Types of Video We Make',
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
          title: 'Have a project or idea for video & animation? Let\'s talk!',
          button: 'Request a Quote',
          callUs: 'Call Us'
        }
      },
      socialMediaManagement: {
        hero: {
          title: 'Social Media Management',
          subtitle: 'Strategy & daily management of social profiles for professionals and businesses. We provide creative content, scheduled posts, strategy, community, analytics and advertising: all to grow your brand and increase engagement.',
          cta: 'Request a Proposal',
          viewTransformations: 'Sample Transformations'
        },
        services: {
          title: 'What We Offer',
          items: [
            { title: 'Content Strategy & Planning', desc: 'Analytical strategy, themes, calendar and scheduled posts.' },
            { title: 'Visual Content Creation', desc: 'Graphics, Reels, Stories, videos and photos that stand out.' },
            { title: 'Social Ads', desc: 'Meta Ads, TikTok, Instagram, LinkedIn: campaigns with a clear goal and proper tracking.' },
            { title: 'Community Management', desc: 'Interaction, responses, comment & DM management.' },
            { title: 'Reports & Insights', desc: 'Detailed reports, statistics and improvement suggestions.' },
            { title: 'AI-Enhanced Content', desc: 'Using AI for ideas, captions, hashtags and optimization.' }
          ]
        },
        platforms: {
          title: 'Platforms We Support'
        },
        logoTransformations: {
          title: 'Your Logo in New Styles for Social Media',
          subtitle: 'A logo has to stand out in a tiny profile picture and in a fast moving feed. See how one simple logo can take on different styles for posts, Reels and Stories, so people recognise your brand at a glance.',
          whyUsTitle: 'How We Work on Social Media',
          whyUsItems: [
            'Strategic analysis of your audience and the trends',
            'Content made for each platform',
            'Logo variations for posts, Reels and Stories',
            'Decisions based on your own account data'
          ],
          promiseTitle: 'Honest reports',
          promiseDesc: 'You see the real numbers of your accounts, exactly as the platforms report them. We do not promise going viral, we work for steady progress.',
          showcaseTitle: 'Logo Transformation Samples for Social Media',
          items: [
            { title: 'Knitted Style', desc: 'Logo in knitted style with texture that resembles knitted fabric.' },
            { title: 'Balloon Style', desc: 'The same logo in balloon style with aerodynamic shapes and elasticity.' },
            { title: 'Jersey Emblem Style', desc: 'Logo in jersey emblem style with sports appeal and team spirit.' },
            { title: 'Water Style', desc: 'Logo in water style with fluid effects and flowing shapes.' },
            { title: 'Skyscraper Windows Style', desc: 'Logo in style that resembles skyscraper windows with geometric shapes.' }
          ],
          clickToZoom: 'Click to zoom',
          closeModal: 'Close'
        },
        trends: {
          title: 'Social Media Trends & Insights',
          items: [
            { title: 'Video Content Growth', desc: 'Video content dominates social media, increasing engagement and brand reach.' },
            { title: 'Stories & Reels', desc: 'Stories and Reels offer instant interaction and create loyal audiences.' },
            { title: 'AI & Automation', desc: 'Using AI for planning, analysis and content automation is now essential.' },
            { title: 'Micro-Influencers', desc: 'Micro-influencers bring authenticity and higher engagement to specialized audiences.' },
            { title: 'Analytics & Insights', desc: 'Data analysis leads to better decisions and strategy optimization.' },
            { title: 'Personalized Content', desc: 'Personalized content increases interaction and connection with the brand.' }
          ]
        },
        workflow: {
          title: 'How We Work',
          items: [
            { title: 'Profile Analysis', desc: 'Reviewing presence & goals.' },
            { title: 'Strategy Creation', desc: 'Planning & theme development.' },
            { title: 'Creative & Content', desc: 'Producing visuals, videos, captions.' },
            { title: 'Posting & Engagement', desc: 'Publishing & community management.' },
            { title: 'Analytics & Optimization', desc: 'Reports & suggestions.' }
          ]
        },
        finalCta: {
          title: 'Upgrade your socials. Contact us now.',
          button: 'Get Started Today'
        }
      },
      uxUIDesign: {
        hero: {
          title: 'UX/UI Design',
          subtitle: 'We design user-friendly and efficient interfaces with emphasis on usability and experience.',
          cta: 'Request a Quote',
          viewSamples: 'View Samples'
        },
        services: {
          title: 'UX/UI Services',
          description: 'We design premium interfaces for web & mobile, with emphasis on usability, aesthetics and results.',
          items: [
            { title: 'Interface Design for Web & Mobile', desc: 'UI for websites, applications, SaaS, mobile.' },
            { title: 'Interactive Prototypes', desc: 'Figma, Adobe XD, clickable prototypes.' },
            { title: 'User Flows & Wireframing', desc: 'Flow diagrams, wireframes, architecture.' },
            { title: 'UX Research & Personas', desc: 'User research, personas, user journeys.' },
            { title: 'Existing UI Optimization', desc: 'Redesign, usability audit, improvements.' },
            { title: 'Responsive Design', desc: 'Adaptation for every device & screen.' },
            { title: 'Testing & Iteration', desc: 'A/B testing, feedback, continuous improvement.' }
          ]
        },
        methodology: {
          title: 'Methodology',
          items: [
            { title: 'Understanding Needs', desc: 'Discussion, goals, analysis.' },
            { title: 'User Research', desc: 'Personas, user journeys, pain points.' },
            { title: 'Wireframe Design', desc: 'Structure, flows, wireframes.' },
            { title: 'UI Creation with Design System', desc: 'Style, components, consistency.' },
            { title: 'Adaptation & Evaluation', desc: 'Testing, feedback, iteration.' }
          ]
        },
        samples: {
          title: 'UI/UX Application Samples',
          description: 'View some examples of modern UI/UX design for applications covering different needs and industries. Each sample is accompanied by a description and the corresponding graphic.',
          apps: [
            { title: 'Finance App', desc: 'Modern mobile UI for tracking personal finances. Includes dashboard with charts, transaction list, budget progress bar and button to add expenses. Clean light theme with teal and white tones.' },
            { title: 'Food Ordering App', desc: 'Friendly UI for ordering food. Homepage with restaurants, popular dishes, search and filters. Vibrant colors (orange, red), clean food images and modern icons.' },
            { title: 'Travel Planner App', desc: 'Beautiful UI for travel planning. Trip overview, daily schedule cards, weather forecast integration and maps. Minimalist style with blue and beige tones.' },
            { title: 'Crypto Wallet App', desc: 'Futuristic UI for crypto wallet. Balance dashboard, recent transactions, coin value charts and send/receive interface. Dark theme with electric blue and modern typography.' },
            { title: 'Smart Home Control App', desc: 'High-tech UI for smart home control. Switches for lights, temperature, cameras and devices. Sleek gradients, glassmorphism and icons for easy operation.' },
            { title: 'Dating App', desc: 'Stylish UI for dating app. Profile cards with swipe, feed, messages and filters. Playful pink, purple and white with rounded elements.' },
            { title: 'Book Reading App', desc: 'Warm and elegant UI for eBook reader. Library, reading progress, font settings and night mode. Warm tones (cream, brown) and serif fonts.' }
          ],
          closeModal: 'Close'
        },
        finalCta: {
          title: 'Want to impress your users with flawless design?',
          button: 'Request Free Consultation'
        }
      },
      seoWebsiteOptimization: {
        hero: {
          title: 'SEO in Thessaloniki: Website Optimization for Google and AI',
          subtitle: 'Boost your website\'s Google ranking with technical SEO, content optimization, and modern strategies. Professional analysis, measurable results, and increased organic traffic.',
          cta: 'Request SEO Audit'
        },
        services: {
          title: 'SEO Services',
          items: [
            { title: 'On-page SEO', desc: 'Content optimization, headers, meta tags.' },
            { title: 'Technical SEO', desc: 'Speed, schema, mobile optimization, crawlability.' },
            { title: 'Keyword Research', desc: 'Research and analysis of keywords.' },
            { title: 'Competitor Analysis', desc: 'Comparison with competitors, opportunities.' },
            { title: 'Google Search Console & Analytics', desc: 'Connection, monitoring, insights.' },
            { title: 'Content Strategy', desc: 'Content strategy for SEO.' },
            { title: 'SEO Reports & Dashboard', desc: 'Detailed reports and dashboards.' }
          ]
        },
        measure: {
          title: 'What We Measure and Improve',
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
          title: 'How You See the Progress',
          items: [
            { title: 'Initial SEO audit', desc: 'A written list of what we found on your website and what we fix first.' },
            { title: 'Data from the source', desc: 'The numbers come from Google Search Console and Google Analytics, not from our own estimates.' },
            { title: 'Reports you can read', desc: 'What we changed, what changed in the results and what the next step is, in plain language.' },
            { title: 'Realistic goals', desc: 'Nobody can guarantee the top spot on Google. We tell you from the start what is achievable.' }
          ]
        },
        workflow: {
          title: 'How We Work',
          items: [
            { title: 'SEO Audit', desc: 'Website analysis & technical review.' },
            { title: 'Analysis & Strategy', desc: 'Research, goals, action plan.' },
            { title: 'Technical Implementation', desc: 'Application of improvements & changes.' },
            { title: 'Monitoring & Optimization', desc: 'Continuous analysis & adjustment.' }
          ]
        },
        finalCta: {
          title: 'Want to appear on Google\'s first page?',
          button: 'Request Free SEO Analysis'
        }
      },
      chatbotsAIAgents: {
        hero: {
          title: 'Chatbots & AI Agents for Businesses',
          subtitle: 'Smart digital assistants that automate communication, improve customer experience and increase your business efficiency. Support for Facebook Messenger, WhatsApp, websites, mobile apps & custom platforms.',
          cta: 'Request Demo'
        },
        advantages: {
          title: 'Advantages & Applications',
          items: [
            { title: 'Automatic customer service', desc: '24/7 responses, no waiting.' },
            { title: 'Lead & booking collection', desc: 'Automatic collection of information and bookings.' },
            { title: 'Sales via chat', desc: 'Increase sales with conversational commerce.' },
            { title: 'FAQ & Support Bots', desc: 'Instant response to frequent questions.' },
            { title: 'Internal bots', desc: 'Process automation for your team.' }
          ]
        },
        technologies: {
          title: 'Technologies & Platforms',
          subtitle: 'Chatbots and AI agents connect with the most modern communication platforms and technologies, such as Messenger, WhatsApp, Instagram, Webchat, Slack, and APIs. This way, your business can offer automated, instant and personalized service on every channel your customers use.',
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
          title: 'The future of communication is here',
          description: 'Chatbots and AI agents are transforming the way businesses communicate with their customers. They provide instant responses, automate processes, collect leads and offer personalized experience 24/7. They integrate easily into websites, social media and applications, providing competitive advantage and time savings.',
          items: [
            'Automatic customer service & support',
            'Lead collection and management',
            'Personalized responses with AI',
            'Integration on every platform',
            'Conversation analysis & statistics'
          ]
        },
        collaboration: {
          title: 'Collaborate with AI Agent',
          description: 'Create your own digital assistant or chatbot with advanced AI capabilities, natural language and automations that match your business needs. Enhance service, automate processes and offer unique experience to your customers.',
          items: [
            'Personalized responses 24/7',
            'Integration with social, site, apps',
            'Lead & booking collection',
            'Advanced conversation analysis',
            'Easy management & training'
          ],
          cta: 'Request a Quote'
        }
      },
      databaseCloudInfrastructure: {
        hero: {
          title: 'Database & Cloud Infrastructure',
          subtitle: 'We manage databases and implement secure, scalable cloud-based solutions.',
          cta: 'Request a Quote',
          learnMore: 'Learn More'
        },
        services: {
          title: 'Our Services',
          description: 'We deliver cloud infrastructure, database and security solutions for every need.',
          items: [
            { title: 'Cloud Infrastructure Setup' },
            { title: 'SQL & NoSQL Database Management' },
            { title: 'Data Security & Backup Solutions' },
            { title: 'Scalability & Performance Optimization' },
            { title: 'Monitoring & Support' }
          ]
        },
        workflow: {
          title: 'How We Work',
          description: 'We follow a structured process to ensure project success.',
          items: [
            { title: 'Infrastructure Design' },
            { title: 'Implementation & Configuration' },
            { title: 'Security Auditing' },
            { title: 'Monitoring & Support' }
          ]
        },
        whoWeServe: {
          title: 'Who We Serve',
          items: [
            { title: 'Businesses with large data needs' },
            { title: 'Startups needing flexible solutions' },
            { title: 'Developers & DevOps teams' }
          ]
        },
        whyUs: {
          title: 'Why Choose Us?',
          items: [
            'Experience with Supabase, Neon, Netlify and Vercel',
            'Secure & reliable implementations',
            'Custom-tailored solutions',
            'Support 7 days a week',
            'Continuous performance tuning'
          ]
        },
        finalCta: {
          title: 'Need secure, scalable database and cloud solutions? Contact us!',
          button: 'Request a Quote',
          backHome: 'Back to Home'
        }
      },
      gameDevelopment: {
        hero: {
          title: 'Innovative Game Development Services',
          subtitle: 'Develop your next successful game with expertise, creativity, and cutting-edge technology.',
          cta: 'Start Your Game Project'
        },
        services: {
          title: 'Our Services',
          items: [
            { title: 'Mobile Game Development', desc: 'Game creation for iOS & Android with top UX.' },
            { title: 'VR/AR Experiences', desc: 'Immersive virtual & augmented reality experiences.' },
            { title: 'Multiplayer Online Games', desc: 'Online multiplayer with stability & scaling.' },
            { title: 'Game Design & Storytelling', desc: 'Gameplay, character & story design.' }
          ]
        },
        process: {
          title: 'Development Process',
          items: [
            { step: 'Concept & Storyboarding', desc: 'Idea, script, characters, wireframes.' },
            { step: 'Prototype & Design', desc: 'Prototype creation, UI/UX & art assets.' },
            { step: 'Development & Testing', desc: 'Implementation, testing & optimization.' },
            { step: 'Launch & Support', desc: 'Launch, updates & support.' }
          ]
        },
        technologies: {
          title: 'Technologies & Tools'
        },
        gameTypes: {
          title: 'What Kind of Games We Build',
          subtitle: 'The images are illustrative. Every game starts from your own idea.',
          items: [
            { title: 'Mobile games', desc: 'Casual, puzzle and arcade games for iOS and Android, with controls made for touch.' },
            { title: 'Web and HTML5 games', desc: 'Played straight in the browser, with nothing to install. A good fit for campaigns, contests and gamification.' },
            { title: 'VR and AR experiences', desc: 'Virtual and augmented reality for exhibitions, training and product presentations.' },
            { title: 'Multiplayer games', desc: 'Online games for many players, with accounts, leaderboards and real time sync.' }
          ]
        },
        whyUs: {
          title: 'Why Choose Us?',
          items: [
            'A playable prototype early, so you can test the idea',
            'Agile development methodology',
            'Modern engines such as Unity, Godot and Unreal',
            'Player-centric design approach'
          ]
        },
        finalCta: {
          title: 'Ready to build your next hit game?',
          subtitle: 'Contact us to start your next gaming project.',
          button: 'Contact Us Today'
        }
      },
      aiIntegrationApplications: {
        hero: {
          title: 'AI in Your Applications: From Vision to Implementation',
          subtitle: 'We use machine learning techniques for data analysis, prediction creation, or smart application features.',
          cta: 'Request a Quote'
        },
        services: {
          title: 'AI Services',
          items: [
            { icon: '📊', title: 'Data Analysis & Predictions with ML', desc: 'Extract insights and predictions from your data.' },
            { icon: '🔍', title: 'Pattern Detection & Automation', desc: 'Pattern recognition and process automation.' },
            { icon: '🤖', title: 'GPT & NLP Model Integration', desc: 'AI conversations, text understanding, automatic content generation.' },
            { icon: '🎯', title: 'Custom Recommendation Engines', desc: 'Product/service recommendations with AI.' },
            { icon: '✨', title: 'Content Personalization', desc: 'AI personalization for every user.' },
            { icon: '💬', title: 'Real-time Chatbots & AI Agents', desc: 'Smart bots for support, sales, bookings.' }
          ]
        },
        technologies: {
          title: 'Technologies & Platforms',
          tabs: [
            { label: 'AI Frameworks' },
            { label: 'Backend' },
            { label: 'APIs' }
          ]
        },
        workflow: {
          title: 'How I Work',
          items: [
            { title: 'Needs Analysis', desc: 'Understanding goals, requirements, data.' },
            { title: 'Data Collection & Cleaning', desc: 'Data gathering, cleaning, preparation.' },
            { title: 'Model Training', desc: 'ML training, algorithm selection.' },
            { title: 'Experimentation & Testing', desc: 'Evaluation, testing, fine-tuning.' },
            { title: 'UI Integration', desc: 'API integration, frontend connection.' },
            { title: 'Monitoring & Updates', desc: 'Continuous monitoring, improvements.' }
          ]
        },
        useCases: {
          title: 'Use Cases',
          subtitle: 'What AI can do for you',
          items: [
            { title: 'For e-shops', desc: 'Product suggestions based on what each customer views and buys, and search that understands what they are looking for.', tech: 'Python, TensorFlow' },
            { title: 'For customer support', desc: 'An assistant that answers common questions from your own content and hands the tricky ones to a person.', tech: 'OpenAI, LangChain' },
            { title: 'For content', desc: 'First drafts of product descriptions, posts and newsletters, always checked by a person before they go live.', tech: 'OpenAI' },
            { title: 'For internal processes', desc: 'Automatic reading and sorting of emails, invoices and forms, so there is more time for the work that matters.', tech: 'Python, REST API' }
          ],
          techLabel: 'Technologies:'
        },
        finalCta: {
          title: 'Give intelligence to your application',
          button: 'Start Now'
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
      'Modern JavaScript/TypeScript & React',
      'Backend Development (Node.js, Python)',
      'Mobile Development (React Native, Flutter)',
      'AI/ML Integration & Chatbots',
      'Cloud Infrastructure (Supabase, Netlify)',
      'Database Design & Optimization'
    ],
    stats: {
      projects: 'Projects in our portfolio',
      experience: 'Founded',
      support: 'Days a week'
    }
  },
  // Portfolio (projects themselves live in src/data/work.ts)
  portfolio: {
    title: 'Portfolio',
    subtitle: 'Projects that are live right now. Tap any of them to see it.',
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
    subtitle: 'Are you ready to start your next project or have questions?\nFill out the form or contact us directly for immediate response and technical reliability.',
    description: 'Are you ready to start your next project or have questions?\nFill out the form or contact us directly for immediate response and technical reliability.',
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
      eshop: 'e-shop',
      ai: 'AI',
      social: 'Social Media',
      other: 'Other..'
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
        a: 'Yes. We build e-shops and booking platforms with online payments and an admin panel. Examples: Hournook, Lumora Predictions, Leonidion Houses.'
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
        q: 'How do we get started?',
        a: 'Tell us what you need by phone, email or the form. You get a free quote and a timeline, and you see the design before the first line of code is written.'
      }
    ]
  },
  // Meta tags for pages
  meta: {
    home: {
      title: 'Website & App Development Thessaloniki | DevTaskHub',
      description: 'Websites, e-shops and iOS & Android apps built in Thessaloniki, Greece. AI chatbots and SEO. See our live work and get a free quote.'
    },
    services: {
      title: 'Website & App Development Services | DevTaskHub',
      description: 'Websites, e-shops, iOS and Android apps, AI chatbots and SEO from Thessaloniki, Greece. See what we do and get a free quote.'
    },
    webDevelopment: {
      title: 'Website Development Thessaloniki | React, Next.js | DevTaskHub',
      description: 'Modern website development with React & Next.js in Thessaloniki. Fast, Secure, SEO-Optimized. Contact for a quote!'
    },
    mobileAppDevelopment: {
      title: 'Mobile Apps Thessaloniki | iOS & Android Development | DevTaskHub',
      description: 'Mobile app development for iOS & Android in Thessaloniki. Native & Cross-platform. Contact for a quote!'
    },
    chatbotsAIAgents: {
      title: 'Chatbots & AI Agents Thessaloniki | DevTaskHub',
      description: 'Smart chatbots and AI agents for communication automation in Thessaloniki. 24/7 customer support. Request a quote!'
    },
    socialMediaManagement: {
      title: 'Social Media Management Thessaloniki | DevTaskHub',
      description: 'Social media management and content creation in Thessaloniki. Increase engagement & conversions. Contact us!'
    },
    videoAnimationProduction: {
      title: 'Video & Animation Production Thessaloniki | DevTaskHub',
      description: 'Professional video and animation production in Thessaloniki. Promotion, education, advertising. Request a quote!'
    },
    seoWebsiteOptimization: {
      title: 'SEO Thessaloniki | Website Optimization | DevTaskHub',
      description: 'SEO and website optimization in Thessaloniki. Increase organic traffic & conversions. Contact us!'
    },
    uxUIDesign: {
      title: 'UX/UI Design Thessaloniki | DevTaskHub',
      description: 'UX/UI interface design in Thessaloniki. User-friendly & efficient designs. Contact for a quote!'
    },
    databaseCloudInfrastructure: {
      title: 'Database & Cloud Infrastructure Thessaloniki | DevTaskHub',
      description: 'Database management & cloud solutions in Thessaloniki. Scalable & secure. Contact for a quote!'
    },
    aiIntegrationApplications: {
      title: 'AI Integration Applications Thessaloniki | DevTaskHub',
      description: 'AI & machine learning integration in applications in Thessaloniki. Data analysis & automation. Request a quote!'
    },
    ecommerceDevelopment: {
      title: 'E-shop & E-commerce Development Thessaloniki | DevTaskHub',
      description: 'E-shop and online store development in Thessaloniki. Complete e-commerce solution. Contact us!'
    },
    gameDevelopment: {
      title: 'Game Development Thessaloniki | Web, Mobile Games | DevTaskHub',
      description: 'Interactive game development in Thessaloniki. Web, desktop & mobile platforms. Request a quote!'
    },
    contact: {
      title: 'Contact | DevTaskHub Thessaloniki',
      description: 'Contact DevTaskHub in Thessaloniki for a free quote. Phone, email or contact form.'
    },
    portfolio: {
      title: 'Work & Portfolio | Websites and Apps | DevTaskHub',
      description: 'Live work by DevTaskHub: LifeMuseum, Hournook, Lumora, KLINARITI, T-Parking, Advanced Derma and more. Websites, e-shops and iOS & Android apps.'
    },
    notFound: {
      title: 'Page not found | DevTaskHub',
      heading: 'Page not found',
      text: 'This link does not exist or has moved.',
      cta: 'Back to home'
    },
    terms: {
      title: 'Terms & Conditions | DevTaskHub',
      description: 'Terms of use and conditions for DevTaskHub services.'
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
