/**
 * Site copy — English (default locale).
 *
 * Put page copy here and use
 * it with `const t = useTranslations(locale); t('portfolio.hero.role')`.
 * Any key from src/i18n/ui.ts can also be overridden here.
 *
 * Other locales live next to this file (es.ts, fr.ts, …). Missing keys fall
 * back to English.
 */
const en = {
  site: {
    tagline: 'Changelogs and roadmaps for software teams',
  },

  meta: {
    portfolio: {
      title: 'Free open-source Astro 7 theme',
      description: 'A free, lightning-fast, production-ready Astro 7 theme for web designers and developers.',
    },
    newsletter: {
      title: 'Confirm your subscription',
      description: 'Confirm that you want new posts by email.',
    },
    contact: {
      title: 'Contact',
      description: "Starting something new? Tell me about your project and I'll get back to you within one working day.",
    },
  },

  announcement: {
    label: 'Announcement',
    /** The demo's bar: switch it off in aurora.config.mjs → announcement.show. */
    first: { tag: 'New', title: 'Astro Rocket v3.1', text: 'Get it on GitHub and give the theme a star' },
    docs: { title: 'Docs', text: 'How to set up Astro Rocket and make it yours.' },
  },

  nav: {
    docs: 'Docs',
    /** The About page in the menu: one person's site. */
    about: 'About',
    navigate: 'Navigate',
    getInTouch: 'Get in touch',
    projects: 'Projects',
    services: 'Services',
    github: 'Astro Rocket on GitHub',
  },

  // The palette button in the header (site/ColorToggle.astro): its label says
  // what a click does.
  colourSwitch: {
    to: {
      violet: 'Switch the colour to violet',
      blue: 'Switch the colour to blue',
      emerald: "Switch the colour to emerald",
    },
  },
  footer: {
    backToTop: 'Back to top',
    /** The credit beside the copyright: "Built with Astro Rocket by Hans Martens".
     *  It links to the theme and to its maker; MIT lets you remove it. */
    creditWith: 'Built with',
    creditBy: 'by',
    /** The line under the credit: "Astro Rocket is built on Velocity", Velocity linked to its code. */
    builtOn: '{theme} is built on',
    /** The footer's columns: the site's pages, the email and the profiles. */
    navigation: 'Navigation',
    contactMe: 'Contact me',
    findMe: 'Find me',
    /** The demo's column with the theme's links (aurora.config.mjs → showcase). */
    theme: 'The theme',
    license: 'License',
  },



  /**
   * The forms' own messages, beside Velocity's under `form` in src/i18n/ui.ts
   * (patterns/ContactForm.astro, patterns/NewsletterForm.astro).
   */
  form: {
    tooMany: 'Too many attempts from your connection. Please try again in a minute.',
    confirmSent: 'Almost done: check your inbox and click the link in the email to confirm.',
  },

  /** The email a contact form message arrives in (src/lib/resend.ts). {name}, {site}. */
  contactMail: {
    subject: 'Message from {name} via {site}',
    via: 'Sent with the contact form on {site}. Reply to answer.',
  },

  /** The email that confirms a newsletter signup (src/lib/resend.ts). {site}. */
  newsletterMail: {
    subject: 'Confirm your subscription to {site}',
    intro: 'Please confirm that you want an email from {site} when a new post is published.',
    button: 'Confirm my subscription',
    ignore: "Didn't ask for this? Then ignore this email: your address won't be added.",
  },

  /** The page the confirmation link opens (views/NewsletterView.astro). */
  newsletterPage: {
    eyebrow: 'Newsletter',
    title: 'Confirm your subscription',
    text: 'Click the button to confirm that you want new posts by email.',
    button: 'Confirm',
    done: 'Subscription confirmed',
    doneText: "Thanks. You'll get an email when a new post is published.",
    expired: "This link has expired or isn't valid. Subscribe again in the footer of any page to get a new link.",
    failed: 'Something went wrong. Please try again later.',
    busy: 'Too many attempts from your connection. Please try again in a minute.',
    back: 'To the blog',
  },

  /** The privacy page (views/PrivacyView.astro); its text is in src/i18n/privacy/. */
  privacy: {
    badge: 'Privacy',
    title: 'Privacy',
    description: 'What this website does with your personal data, and your rights.',
    lead: 'What this website collects, why, and what happens to it.',
    updated: 'Last updated: {date}',
    link: 'Privacy',
  },

  /** Comments under a post (site/Comments.astro). */
  comments: {
    title: 'Comments',
    requiresJs: 'The comments need JavaScript to load.',
    loadError: "The comments couldn't be loaded. Please try again later.",
  },

  /** The Services page (views/ServicesView.astro): Rocket 2.7's text. */
  servicesPage: {
    "meta": {
      "title": "Services — Web Design, Development, Optimisation & Maintenance",
      "description": "Freelance web design, development, optimisation, and maintenance: sleek, lightning-fast custom Astro websites. A free first talk, one clear proposal, one fixed price."
    },
    "includedLabel": "What you get",
    "hero": {
      "badge": "Services",
      "titleLead": "Web design, development,",
      "titleHighlight": "optimisation and maintenance",
      "description": "Four services, one product: a sleek, lightning-fast custom Astro website you're proud to put your name on.",
      "jumpNav": "The four services",
      "jumpLabels": [
        "Web design",
        "Web development",
        "Web optimisation",
        "Web maintenance"
      ]
    },
    "design": {
      "badge": "Design",
      "heading": "Web design",
      "paragraphs": [
        "Web design is how your website looks and feels: the layout, the colours, the images, and the way visitors find their way around.",
        "I design every website around your business — your brand, your content, and the customers you want to reach — so it makes a strong first impression and guides people straight to what matters. Clean, modern, and made to work on every screen, from a desktop monitor to a phone."
      ],
      "included": [
        {
          "lead": "A design that's yours",
          "text": "shaped around your business, your brand, and the customers you want to reach."
        },
        {
          "lead": "A strong first impression",
          "text": "a clean, modern look that shows people who you are the moment your page opens."
        },
        {
          "lead": "Clear navigation",
          "text": "a layout that guides visitors straight to what matters to them."
        },
        {
          "lead": "A design for every screen",
          "text": "looks and works beautifully on phone, tablet, and desktop."
        },
        {
          "lead": "Your content at its best",
          "text": "your words and images given a layout that makes them easy to read and good to look at."
        }
      ],
      "ctaLabel": "Discuss a design project"
    },
    "development": {
      "badge": "Development",
      "heading": "Web development",
      "paragraphs": [
        "Web development is the building of your website: turning the design into the code that runs in your visitor's browser.",
        "I build with Astro, a modern framework trusted for some of the fastest websites online. That makes your site quick to load, safe, and easy to look after for years to come. And it's yours from day one, with the code, the domain, and the hosting all in your name."
      ],
      "included": [
        {
          "lead": "A lightning-fast website",
          "text": "built with Astro, the framework behind some of the fastest websites online."
        },
        {
          "lead": "A secure, reliable website",
          "text": "one that stays safe and keeps working, year after year."
        },
        {
          "lead": "Full ownership",
          "text": "the code, the domain, and the hosting all in your name from day one."
        },
        {
          "lead": "Care after launch",
          "text": "your website kept updated and secure with the monthly care plan, while you run your business."
        },
        {
          "lead": "Room to grow",
          "text": "space to add new pages and features whenever your business needs them."
        }
      ],
      "ctaLabel": "See recent projects"
    },
    "performance": {
      "badge": "Optimisation",
      "heading": "Web optimisation",
      "paragraphs": [
        "Web optimisation is the work that makes your website perform: loading quickly, ranking well in search, and working for everyone.",
        "I build speed, SEO, and accessibility in from the very first line, not as an afterthought. That means your website is easy for Google to find and understand, opens fast for every visitor, and can be used by everyone who lands on it."
      ],
      "included": [
        {
          "lead": "A website Google and AI can find",
          "text": "built so search engines and AI assistants can read, understand, and recommend your pages."
        },
        {
          "lead": "Speed on every device",
          "text": "pages that stay quick, even on a phone or a slower connection."
        },
        {
          "lead": "A website for everyone",
          "text": "accessible for every visitor, whatever their device or ability."
        },
        {
          "lead": "High performance scores",
          "text": "strong marks on Google's own speed and quality checks (Lighthouse)."
        },
        {
          "lead": "Optimisation from day one",
          "text": "speed, SEO, and accessibility built in from the very first line."
        }
      ],
      "ctaLabel": "Start a project"
    },
    "maintenance": {
      "badge": "Maintenance",
      "heading": "Web maintenance",
      "paragraphs": [
        "Web maintenance is the care your website needs after launch: keeping it secure, up to date, and working as it should.",
        "I maintain what I've built, and keep everything secure and up to date with each new version of Astro. With the monthly care plan, your website keeps working while you run your business."
      ],
      "included": [
        {
          "lead": "Up to date with Astro",
          "text": "each new version of Astro brought into your website."
        },
        {
          "lead": "A secure website",
          "text": "everything kept secure, year after year."
        },
        {
          "lead": "Looked after by its maker",
          "text": "the person who built your website is the one who maintains it."
        },
        {
          "lead": "The monthly care plan",
          "text": "your updates and changes taken care of, so you don't have to think about them."
        },
        {
          "lead": "Someone to ask",
          "text": "I stay reachable after launch, for any question about your website."
        }
      ],
      "ctaLabel": "Ask about the care plan"
    },
    "process": {
      "badge": "How it works",
      "heading": "How a project runs",
      "lead": "From your first message to a live website.",
      "steps": [
        {
          "title": "First contact",
          "description": "You send a message through the contact form. I reply within a working day, and we plan a free, informational talk about what you need. No obligations."
        },
        {
          "title": "Proposal",
          "description": "After our talk you get one clear document: what I'll build, when it's ready, and the fixed price. You decide with everything on the table."
        },
        {
          "title": "Design & build",
          "description": "I work in short cycles. You follow the progress on a staging link, and you see your website take shape."
        },
        {
          "title": "Launch & support",
          "description": "Your website goes live on your own domain and hosting, in your name. Afterwards I stay reachable, and there's a monthly care plan if you want regular updates."
        }
      ]
    },
    "faq": {
      "badge": "Questions",
      "heading": "Questions and answers",
      "lead": "The things clients ask before we start.",
      "cards": [
        {
          "icon": "tag",
          "title": "Before we start",
          "items": [
            {
              "question": "What does a website cost?",
              "answer": "Every project gets one fixed price, agreed before we start. No hourly billing, no surprises afterwards. The free talk — and the free check, if there's already a website — tells me what your project needs, and you get the price in one clear proposal."
            },
            {
              "question": "How long does a project take?",
              "answer": "That depends on the size of the website. The proposal names the timeline together with the price, so you know both before we start."
            },
            {
              "question": "What happens with my current website?",
              "answer": "It stays online until the new one is ready. Your content, your web address, and your Google rankings come along. I check your current website before our first talk, so you get clear answers from the start."
            },
            {
              "question": "Do I need to arrange hosting or a domain?",
              "answer": "No. I set up the hosting and the domain for you, in your own name. If you already have a domain, we simply keep it."
            },
            {
              "question": "Do we need to meet in person?",
              "answer": "It's not needed. Most projects run entirely by phone, video, and email. I work with clients worldwide, and time zones are rarely a problem."
            }
          ]
        },
        {
          "icon": "user",
          "title": "Working with me",
          "items": [
            {
              "question": "Are you a company or agency?",
              "answer": "I'm a one-person business: a freelancer, not an agency. You work directly with the person doing the work, from the first talk to the finished website. No sales team, no account managers, no handoffs."
            },
            {
              "question": "Can I change the website myself after launch?",
              "answer": "You can simply send me your changes, and the monthly care plan exists exactly for that. If you want to edit the website yourself, say so in the first talk and I set the site up for it."
            },
            {
              "question": "Do you also build webshops?",
              "answer": "No. Big online shops are the one thing I don't build. Everything else that needs a custom Astro website, I build: tell me in the first talk what you have in mind, and I'll be honest about whether I'm the right builder for it."
            },
            {
              "question": "Is the website really mine?",
              "answer": "Completely. The domain, the hosting, and the code are in your name from day one. If you ever want to move on, you take everything with you: you're never locked in."
            },
            {
              "question": "What happens if something breaks after launch?",
              "answer": "Very little can break: the website has no plugins and no database to fail. And I stay reachable after launch; for regular updates and monitoring there is the monthly care plan."
            }
          ]
        }
      ]
    },
    "cta": {
      "badge": "Let's talk",
      "heading": "Let's talk about what you need",
      "description": "The first talk is free and informative, with no obligations: by phone, video, or email. You get honest answers, and after the talk one clear proposal with a timeline and a fixed price.",
      "primary": "Send a message",
      "secondary": "More about me"
    }
  },

  // With aurora.config.mjs → pricing off, the closing band uses these.
  closingContact: {
    eyebrow: "Let's talk",
    title: "Let's talk about what you need",
    lead: 'The first talk is free and informative, with no obligations. And from the first conversation to the final delivery, it\'s me.',
    primary: 'Send a message',
    secondary: 'See the projects',
    blog: 'Read the blog',
  },

  // The portfolio homepage (aurora.config.mjs → homepage: 'portfolio').
  /** The homepage (views/PortfolioHomeView.astro): Astro Rocket 2.7's words. */
  portfolio: {
    hero: {
      /** The picture under the buttons: this site's homepage on a laptop
       *  (src/assets/hero/rocket.webp). */
      shotAlt: 'The homepage of this website on a laptop',
      badge: 'Available for new projects',
      /** On the homepage and About the heading is the site's name
       *  (site.config.ts → name) and this role under it.
       *  A developer writes 'Developer', a designer 'Web Designer'. */
      role: 'Web Designer & Developer',
      lead: 'I design and build fast, beautiful websites with Astro, from the first sketch to the day the site goes live.',
      /** To the projects (to About with projects off). */
      primary: 'See my work',
      /** To the contact page. */
      secondary: 'Get in touch',
    },
    /** The running row under the hero: 2.7's stack strip. */
    ticker: {
      p1: 'Astro',
      p2: 'Tailwind CSS',
      p3: 'TypeScript',
      p4: 'React',
      p5: 'GitHub',
      p6: 'Vercel',
      p7: 'Claude',
      p8: 'Cloudflare',
    },
    services: {
      eyebrow: 'From design to maintenance',
      title: 'What I do',
      lead: 'Every project gets all four services.',
      learnMore: 'Learn more',
      items: [
        { icon: 'layout', title: 'Web Design', body: 'Interfaces that feel obvious. Layouts shaped around your content, your brand, and how people actually read on a screen.' },
        { icon: 'code', title: 'Web Development', body: 'Sites built to last. Astro, Tailwind, and a clean architecture: fast on day one, easy to maintain on day 500.' },
        { icon: 'trending-up', title: 'Web Optimisation', body: 'SEO, Core Web Vitals, and accessibility, built in from day one so your site ranks, loads well, and works for every visitor.' },
        { icon: 'wrench', title: 'Web Maintenance', body: "I maintain what I've built, and keep everything secure and up to date with each new version of Astro." },
      ],
    },
    workWithMe: {
      eyebrow: 'Work with me',
      title: "Let's build your website",
      lead: 'What you get when we work together.',
      cta: 'Read my services page',
      items: [
        { icon: 'palette', title: 'Custom design', body: 'Designed around your business, your content, and your customers.' },
        { icon: 'zap', title: 'A lightning-fast website', body: 'Pages that open instantly, on every phone and every connection.' },
        { icon: 'search', title: 'Found by Google and AI', body: 'Every page built so search engines and AI assistants read it cleanly and customers can find you.' },
        { icon: 'shield-check', title: 'Zero maintenance', body: 'Kept up to date and secure with the care plan, so you can focus on your business.' },
      ],
    },
    work: {
      eyebrow: 'Selected work',
      title: "Projects I've built",
      all: 'View all projects',
    },
    quotes: {
      eyebrow: 'Testimonials',
      title: 'What clients say',
      /** Read out for the row of stars on each card; {n} is the card's stars. */
      stars: '{n} out of 5 stars',
      items: [
        { quote: 'The new site launched on time and hit every goal we set. Performance improved dramatically: load times dropped and the feedback from our customers has been overwhelmingly positive.', name: 'Alex Morgan', role: 'Founder, Bright Studio', label: 'Bright Studio', stars: 5 },
        { quote: 'Straightforward from first conversation to final handover. The right questions were asked, we were kept in the loop throughout, and the end result exceeded what we imagined. Would recommend without hesitation.', name: 'Sarah Chen', role: 'CEO, Luma Agency', label: 'Luma Agency', stars: 5 },
      ],
    },
    about: {
      eyebrow: 'About me',
      title: 'Designer, developer,',
      titleHighlight: 'and blogger.',
      body: 'Ten years of hands-on experience, based in Bristol and available for clients worldwide. I build with Astro because it aligns with how I think about the web: lean, purposeful, and built to last.',
      body2: 'On the blog, I share the ideas and decisions that shape my work.',
      more: 'More about me',
      statsIntro: 'A few things about me.',
      years: '16',
      yearsLabel: 'Years Experience',
      astro: 'Building with Astro',
      worldwide: 'Working worldwide',
      basedIn: 'Based in Bristol',
    },
    posts: {
      eyebrow: 'From the blog',
      title: 'Featured',
      all: 'View all posts',
    },
  },



  /** The projects overview and a project's page (views/ProjectsIndexView.astro,
   *  views/ProjectView.astro): Rocket 2.7's text. */
  projectsPage: {
    readMore: 'View the project',
    /** The gallery in a project's split hero (site/ProjectCarousel.astro). */
    gallery: {
      roledescription: 'gallery',
      slide: 'slide',
      position: '{n} of {total}',
      previous: 'Previous picture',
      next: 'Next picture',
      choose: 'Choose a picture',
      goTo: 'Go to picture {n}',
      label: '{title}: pictures',
      picture: 'Picture {n} of {total}',
      show: 'Show picture {n}',
      video: 'Video {n} of {total}',
      showVideo: 'Show the video',
      pause: 'Pause the slides',
      play: 'Play the slides',
    },
    title: 'Projects',
    description: 'Selected work — websites, tools, and open-source projects built by Astro Rocket.',
    heroBadge: 'Selected work',
    heroDescription: "Work I'm most proud of.",
    tags: 'Projects by topic',
    pageTitle: 'Projects — Page {page}',
    pageDescription: 'Page {page} of {total} — selected work, tools, and open-source projects by Astro Rocket.',
    pageBadge: 'Page {page} of {total}',
    pagination: 'More pages of projects',
    tagTitle: '#{tag} — Projects',
    tagDescription: 'Projects tagged "{tag}".',
    tagBadge: 'Tag',
    tagCountOne: '{count} project tagged "{tag}".',
    tagCountOther: '{count} projects tagged "{tag}".',
    tagBackToAll: 'Back to all projects',
    empty: 'No projects found.',
    back: 'Back to Projects',
    more: 'More projects',
    allProjects: 'All projects',
    facts: 'About the project',
    client: 'Client',
    category: 'Category',
    year: 'Year',
    services: 'Services',
    visit: 'Visit the site',
    code: 'View the code',
    cta: {
      badge: "Let's talk",
      heading: "Let's talk about what you need",
      lead: "Every website I build is its own custom design, made with the care you see here. Tell me what you have in mind.",
      primary: 'Send a message',
      secondary: 'More about me',
    },
    closing: {
      heading: 'Have a project in mind?',
      lead: "Whether it's a new build or something that needs a fresh perspective — I'd love to hear about it.",
    },
    categories: {
      all: 'All',
      website: 'Website',
      product: 'Product',
      'open-source': 'Open source',
    },
  },

  /** The blog overview, its pages and tag pages, and a post's page
   *  (views/BlogIndexView.astro, layouts/BlogLayout.astro): Rocket 2.7's text. */
  /** The floating bar under a post (components/blog/ShareBar.astro). */
  shareBar: {
    label: 'Share this post',
    share: 'Share',
    copy: 'Copy the link',
    copied: 'The link was copied.',
    shareOn: 'Share on {network}',
  },
  blogPage: {
    readMore: 'Read the post',
    description: 'The Astro Rocket blog: practical guides to setting up, configuring, and building with the theme.',
    heroBadge: 'All posts',
    heroDescription: 'Everything you need to know about Astro Rocket, explained in practical guides.',
    featured: 'Featured',
    allPosts: 'All posts',
    newestPosts: 'Newest posts',
    pageTitle: 'Blog — Page {page}',
    pageDescription: 'Page {page} of {total} — practical guides to setting up, configuring, and building with Astro Rocket.',
    pageBadge: 'Page {page} of {total}',
    pagination: 'More pages of posts',
    tags: 'Posts by topic',
    tagTitle: '#{tag} — Blog',
    tagDescription: 'Posts tagged "{tag}".',
    tagBadge: 'Tag',
    tagCountOne: '{count} post tagged "{tag}".',
    tagCountOther: '{count} posts tagged "{tag}".',
    tagBackToAll: 'Back to all posts',
    empty: 'No posts found.',
    toc: 'On this page',
    cta: {
      badge: 'Get started',
      heading: 'Ready to build?',
      lead: 'Clone Astro Rocket, pick a theme, and launch your next project in minutes.',
      button: 'Get Started',
    },
    categories: {
      all: 'All',
      product: 'Product',
      engineering: 'Engineering',
      writing: 'Writing',
    },
  },

  /** The About page (views/AboutView.astro): a person's page, the demo's
   *  web designer. The heading is the site's name and portfolio.hero.role. */
  about: {
    title: 'About me',
    description: 'Who I am, how I work and the tools I use.',
    hero: {
      badge: 'About me',
      lead: 'I design and build websites for small businesses and independent professionals, from Bristol, for clients anywhere.',
    },
    who: {
      eyebrow: 'Who I am',
      title: 'Ten years of building for the web',
      /** One paragraph each; add or remove lines as you like. */
      body: [
        "I've designed and built websites for ten years. Today I build them with Astro, Tailwind CSS and TypeScript, the tools this site is made with.",
        'I work on my own, so you talk to the person who does the work, from the first conversation to the day your site goes live.',
        "I'm based in Bristol and work with clients worldwide, by email, phone and video.",
      ],
    },
    how: {
      eyebrow: 'How I work',
      title: 'What every website I build gets',
      items: [
        { icon: 'zap', title: 'Fast pages', body: 'Pages load quickly on every phone and connection. I leave scripts out unless a page needs them, and check every site with Lighthouse.' },
        { icon: 'users', title: 'Built for everyone', body: 'Text people can read, buttons people can reach, and pages that work with a keyboard or a screen reader.' },
        { icon: 'wrench', title: 'Easy to look after', body: 'Clean code on Astro 7 and Tailwind CSS 4, so the site is easy to change and to keep up to date.' },
      ],
    },
    tools: {
      eyebrow: 'Tools I use',
      title: 'The tools behind my work',
    },
  },

  /** The Contact page (views/ContactView.astro): Rocket 2.7's text. */
  contact: {
    hero: {
      badge: 'Start a project',
      title: 'Tell me about your new project',
      description: "I'd love to hear from you. Send a message with the form below, or reach out on one of the other channels below.",
    },
    form: {
      title: 'Project details',
      submit: 'Send message',
      success: "Thanks, your message is on its way. I'll get back to you within one working day.",
      nameLabel: 'Your name',
      emailLabel: 'Email address',
      namePlaceholder: 'Jane Doe',
      emailPlaceholder: 'jane@example.com',
      subjectPlaceholder: 'A new website',
      messagePlaceholder: 'Tell me about your project…',
    },
    map: {
      ariaLabel: 'Map showing {name} location',
      placeholderTitle: 'Our location',
    },
    other: {
      title: 'Other channels',
      lead: 'Prefer a direct channel? Pick whichever works best.',
      email: 'Email',
      emailNote: 'Drop me a line',
      socialNote: 'Follow along',
      github: 'GitHub',
      linkedin: 'LinkedIn',
    },
  },
  // The search page's line and its field: the whole site, not only articles.
  search: {
    description: 'Search this site.',
    placeholder: 'Search this site…',
    topicsBadge: 'Topics',
    topicsTitle: 'Browse by topic',
    topicsLead: 'What the posts and projects are about.',
    filterLabel: 'Show',
    filterAll: 'All',
    filterPosts: 'Posts',
    filterProjects: 'Projects',
    filterPages: 'Pages',
    typePost: 'Post',
    typeProject: 'Project',
    typePage: 'Page',
  },
};

export type SiteStrings = typeof en;
export default en;
