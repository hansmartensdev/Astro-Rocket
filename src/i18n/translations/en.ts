/**
 * Site copy — English (default locale).
 *
 * This file is yours: upgrades never overwrite it. Put page copy here and use
 * it with `const t = useTranslations(locale); t('home.hero.title')`.
 * Any key from src/i18n/ui.ts can also be overridden here.
 *
 * Other locales live next to this file (es.ts, fr.ts, …). Missing keys fall
 * back to English.
 */
const en = {
  site: {
    tagline: "A free Astro theme for a web designer's or a studio's website.",
  },

  meta: {
    newsletter: {
      title: 'Confirm your subscription',
      description: 'Confirm that you want new posts by email.',
    },
    blog: { title: 'Blog', description: 'How to set up Astro Rocket and make it yours.' },
    services: {
      title: 'Services — Web Design, Development & Optimisation',
      description:
        'Freelance web design, development, and optimisation: sleek, lightning-fast custom Astro websites. A free first talk, one clear proposal, one fixed price.',
    },
    projects: {
      title: 'Projects',
      description: 'Selected work: websites, tools and open-source projects.',
    },
    home: {
      title: 'Free Astro 7 theme for designers and studios',
      description:
        "Astro Rocket: a free Astro 7 theme for a web designer's or a studio's website, with services, projects, a blog, 8 colour themes and dark mode.",
    },
    about: {
      title: 'About Astro Rocket',
      description:
        'What Astro Rocket is and how it is built: a free Astro 7 theme on Velocity 2, with 8 colour themes, 4 font pairs and dark mode.',
    },
    contact: {
      title: 'Contact',
      description: 'Starting something new? Tell me about your project and I will get back to you.',
    },
  },

  /**
   * The forms' own messages, beside Velocity's under `form` in src/i18n/ui.ts
   * (patterns/ContactForm.astro, patterns/NewsletterForm.astro).
   */
  form: {
    tooMany: 'Too many attempts from your connection. Please try again in a minute.',
    confirmSent: 'Almost done: check your inbox and click the link in the email to confirm.',
  },

  /** Labels of the moving parts (site/Ticker.astro, site/BackToTop.astro). */
  a11y: {
    pauseMotion: 'Pause the moving row',
    playMotion: 'Play the moving row',
  },

  /** A YouTube video in a post (patterns/YouTube.astro), shown without JavaScript. */
  video: {
    watchOn: 'Watch on YouTube',
  },

  /** Comments under a post (site/Comments.astro, rocket.config.mjs → comments). */
  comments: {
    title: 'Comments',
    requiresJs: 'The comments need JavaScript to load.',
    loadError: "The comments couldn't be loaded. Please try again later.",
  },

  /** The email a contact form message arrives in (src/lib/resend.ts). {name}, {site}. */
  contactMail: {
    subject: 'Message from {name} via {site}',
    via: "Sent with the contact form on {site}. Reply to answer.",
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
    expired: "This link has expired or isn't valid. Subscribe again on the blog to get a new link.",
    failed: 'Something went wrong. Please try again later.',
    busy: 'Too many attempts from your connection. Please try again in a minute.',
    back: 'To the blog',
  },

  /** The bar above the header (site/AnnounceBar.astro, rocket.config.mjs → announcement). */
  announcement: {
    label: 'Announcement',
    first: {
      tag: 'New',
      title: 'Astro Rocket 3.0',
      text: 'A new design on Velocity 2, with 8 colour themes and 4 font pairs.',
    },
  },

  footer: {
    pages: 'Pages',
    theme: 'The theme',
    components: 'Components',
    license: 'Licence',
    /** The credit beside the copyright: "Built with Astro Rocket by Hans Martens". */
    creditWith: 'Built with',
    creditBy: 'by',
    /** The round button bottom right (site/BackToTop.astro). */
    backToTop: 'Back to top',
  },

  blog: {
    toc: 'On this page',
  },

  nav: {
    home: 'Home',
    navigate: 'Navigate',
    services: 'Services',
    projects: 'Projects',
    letsTalk: "Let's talk",
    github: 'Astro Rocket on GitHub',
  },

  /** The colour swatches in the header (site/ColorSwitch.astro). */
  colors: {
    label: 'Colour theme',
    blue: 'Blue',
    sky: 'Sky',
    cyan: 'Cyan',
    teal: 'Teal',
    emerald: 'Emerald',
    indigo: 'Indigo',
    violet: 'Violet',
    purple: 'Purple',
  },

  /** The homepage (views/HomeView.astro). An <em> word is set in the accent font. */
  home: {
    hero: {
      badge: 'Available for new projects',
      title: 'Astro Rocket —',
      titleAccent: 'Web Designer & Developer',
      titleEnd: '',
      /**
       * The heading: `title` on the first line, `titleAccent` in italics on
       * the second, then `titleEnd`. With effects.typing on, the second line
       * types the `typing` phrases in turn and stays on the last, which should
       * be the same as titleAccent; `typingEnd` follows it. Any part may be ''.
       */
      typing: ['Web Developer', 'Web Designer', 'Web Designer & Developer'],
      typingEnd: '',
      lead: "A free, fast Astro 7 theme for a designer's or a studio's website: services, projects, a blog, and 8 colour themes your visitors can switch.",
      primary: 'Get it on GitHub',
      secondary: 'See the projects',
    },
    /** The running row of tools (effects.stack in rocket.config.mjs). */
    stack: {
      label: 'Built with',
      items: [
        'Astro 7',
        'Velocity 2.7',
        'Tailwind CSS 4',
        'TypeScript',
        'MDX',
        'React 19 islands',
        'Lucide icons',
        'Pagefind search',
        'Playwright and axe tests',
      ],
    },
    services: {
      eyebrow: 'What I do',
      title: 'Design, build,',
      titleAccent: 'optimise.',
      lead: 'Every project gets all three services.',
      design: {
        title: 'Web Design',
        text: 'Interfaces that feel obvious. Layouts shaped around your content, your brand, and how people actually read on screens.',
      },
      development: {
        title: 'Web Development',
        text: 'Sites built to last. Astro, Tailwind, and a clean architecture: fast on day one, easy to maintain on day 500.',
      },
      optimisation: {
        title: 'Web Optimisation',
        text: 'SEO, Core Web Vitals, and accessibility, built in from day one so your site ranks, loads well, and works for everyone.',
      },
      colors: {
        label: 'Colour themes',
        value: '8',
        text: 'Pick one with the swatches in the header.',
      },
    },
    work: {
      eyebrow: 'Selected work',
      title: "Projects I've",
      titleAccent: 'built',
    },
    quote: {
      text: 'The new site launched on time and hit every goal we set. Performance improved dramatically: load times dropped and the feedback from our customers has been overwhelmingly positive.',
      name: 'Alex Morgan',
      role: 'Founder, Bright Studio',
    },
    cta: {
      title: "Let's talk about",
      titleAccent: 'what you need',
      lead: "The first talk is free and informative, with no obligations. And from the first conversation to the final delivery, it's me.",
      primary: 'Send a message',
    },
  },

  /** The Services page (views/ServicesView.astro), from Rocket 2.7's demo. */
  services: {
    eyebrow: 'Services',
    title: 'Web design, development,',
    titleAccent: 'and optimisation',
    lead: "Three services, one product: a sleek, lightning-fast custom Astro website you're proud to put your name on.",
    included: 'What you get',
    design: {
      eyebrow: 'Design',
      title: 'Web design',
      p1: 'Web design is how your website looks and feels: the layout, the colours, the images, and the way visitors find their way around.',
      p2: 'I design every website around your business — your brand, your content, and the customers you want to reach — so it makes a strong first impression and guides people straight to what matters. Clean, modern, and made to work on every screen, from a desktop monitor to a phone.',
      items: [
        {
          lead: "A design that's yours",
          text: 'shaped around your business, your brand, and the customers you want to reach.',
        },
        {
          lead: 'A strong first impression',
          text: 'a clean, modern look that shows people who you are the moment your page opens.',
        },
        {
          lead: 'Clear navigation',
          text: 'a layout that guides visitors straight to what matters to them.',
        },
        {
          lead: 'A design for every screen',
          text: 'looks and works beautifully on phone, tablet, and desktop.',
        },
        {
          lead: 'Your content at its best',
          text: 'your words and images given a layout that makes them easy to read and good to look at.',
        },
      ],
      cta: 'Discuss a design project',
    },
    development: {
      eyebrow: 'Development',
      title: 'Web development',
      p1: "Web development is the building of your website: turning the design into the code that runs in your visitor's browser.",
      p2: "I build with Astro, a modern framework trusted for some of the fastest websites online. That makes your site quick to load, safe, and easy to look after for years to come. And it's yours from day one, with the code, the domain, and the hosting all in your name.",
      items: [
        {
          lead: 'A lightning-fast website',
          text: 'built with Astro, the framework behind some of the fastest websites online.',
        },
        {
          lead: 'A secure, reliable website',
          text: 'one that stays safe and keeps working, year after year.',
        },
        {
          lead: 'Full ownership',
          text: 'the code, the domain, and the hosting all in your name from day one.',
        },
        {
          lead: 'Care after launch',
          text: 'your website kept updated and secure with the monthly care plan, while you run your business.',
        },
        {
          lead: 'Room to grow',
          text: 'space to add new pages and features whenever your business needs them.',
        },
      ],
      cta: 'See recent projects',
    },
    optimisation: {
      eyebrow: 'Optimisation',
      title: 'Web optimisation',
      p1: 'Web optimisation is the work that makes your website perform: loading quickly, ranking well in search, and working for everyone.',
      p2: 'I build speed, SEO, and accessibility in from the very first line, not as an afterthought. That means your website is easy for Google to find and understand, opens fast for every visitor, and can be used by everyone who lands on it.',
      items: [
        {
          lead: 'A website Google and AI can find',
          text: 'built so search engines and AI assistants can read, understand, and recommend your pages.',
        },
        {
          lead: 'Speed on every device',
          text: 'pages that stay quick, even on a phone or a slower connection.',
        },
        {
          lead: 'A website for everyone',
          text: 'accessible for every visitor, whatever their device or ability.',
        },
        {
          lead: 'High performance scores',
          text: "strong marks on Google's own speed and quality checks (Lighthouse).",
        },
        {
          lead: 'Optimisation from day one',
          text: 'speed, SEO, and accessibility built in from the very first line.',
        },
      ],
      cta: 'Start a project',
    },
    process: {
      eyebrow: 'How it works',
      title: 'How a project runs',
      lead: 'From your first message to a live website.',
      steps: [
        {
          title: 'First contact',
          body: 'You send a message through the contact form. I reply within a working day, and we plan a free, informational talk about what you need. No obligations.',
        },
        {
          title: 'Proposal',
          body: "After our talk you get one clear document: what I'll build, when it's ready, and the fixed price. You decide with everything on the table.",
        },
        {
          title: 'Design & build',
          body: 'I work in short cycles. You follow the progress on a staging link, and you see your website take shape.',
        },
        {
          title: 'Launch & support',
          body: "Your website goes live on your own domain and hosting, in your name. Afterwards I stay reachable, and there's a monthly care plan if you want regular updates.",
        },
      ],
    },
    faq: {
      eyebrow: 'Questions',
      title: 'Questions and answers',
      lead: 'The things clients ask before we start.',
      items: [
        {
          question: 'What does a website cost?',
          answer:
            "Every project gets one fixed price, agreed before we start. No hourly billing, no surprises afterwards. The free talk — and the free check, if there's already a website — tells me what your project needs, and you get the price in one clear proposal.",
        },
        {
          question: 'How long does a project take?',
          answer:
            'That depends on the size of the website. The proposal names the timeline together with the price, so you know both before we start.',
        },
        {
          question: 'What happens with my current website?',
          answer:
            'It stays online until the new one is ready. Your content, your web address, and your Google rankings come along. I check your current website before our first talk, so you get clear answers from the start.',
        },
        {
          question: 'Do I need to arrange hosting or a domain?',
          answer:
            'No. I set up the hosting and the domain for you, in your own name. If you already have a domain, we simply keep it.',
        },
        {
          question: 'Do we need to meet in person?',
          answer:
            "It's not needed. Most projects run entirely by phone, video, and email. I work with clients worldwide, and time zones are rarely a problem.",
        },
        {
          question: 'Are you a company or agency?',
          answer:
            "I'm a one-person business: a freelancer, not an agency. You work directly with the person doing the work, from the first talk to the finished website. No sales team, no account managers, no handoffs.",
        },
        {
          question: 'Can I change the website myself after launch?',
          answer:
            'You can simply send me your changes, and the monthly care plan exists exactly for that. If you want to edit the website yourself, say so in the first talk and I set the site up for it.',
        },
        {
          question: 'Do you also build webshops?',
          answer:
            "No. Big online shops are the one thing I don't build. Everything else that needs a custom Astro website, I build: tell me in the first talk what you have in mind, and I'll be honest about whether I'm the right builder for it.",
        },
        {
          question: 'Is the website really mine?',
          answer:
            "Completely. The domain, the hosting, and the code are in your name from day one. If you ever want to move on, you take everything with you: you're never locked in.",
        },
        {
          question: 'What happens if something breaks after launch?',
          answer:
            'Very little can break: the website has no plugins and no database to fail. And I stay reachable after launch; for regular updates and monitoring there is the monthly care plan.',
        },
      ],
    },
  },

  /** The projects overview and pages (views/Projects*.astro). */
  projects: {
    eyebrow: 'Selected work',
    title: "Projects I've",
    titleAccent: 'built',
    lead: "Work I'm most proud of.",
    view: 'View project',
    source: 'View source',
    live: 'Visit the site',
    back: 'Back to Projects',
    more: 'More projects',
    all: 'All projects',
    year: 'Year',
    role: 'Role',
    client: 'Client',
    services: 'Services',
    empty: 'No projects found.',
  },

  /** The closing band at the foot of most pages (site/ClosingBand.astro). */
  closing: {
    title: "Let's talk about",
    titleAccent: 'what you need',
    lead: "The first talk is free and informative, with no obligations. And from the first conversation to the final delivery, it's me.",
    primary: 'Send a message',
  },

  /** The About page (views/AboutView.astro): the theme's facts, checked against the code. */
  /** The blog (views/BlogIndexView.astro, layouts/BlogLayout.astro). */
  blogPage: {
    eyebrow: 'Blog',
    title: 'Notes and',
    titleAccent: 'guides',
    lead: 'How to set up Astro Rocket and make it yours.',
    tags: 'Tags',
    all: 'All posts',
    tagTitle: 'Posts tagged',
    keepReading: 'Keep reading',
  },

  about: {
    eyebrow: 'About',
    title: 'Astro Rocket,',
    titleAccent: 'built on Velocity',
    lead: "A free, open-source Astro 7 theme for a web designer's or a studio's website.",
    get: {
      eyebrow: 'What you get',
      title: 'Everything a website needs',
      lead: 'The pages, the components and the settings are already there. You bring the words and the pictures.',
      items: [
        {
          icon: 'component',
          title: '70 components and sections',
          text: "Velocity's design-system components and page sections, each shown live with its code on the components page.",
        },
        {
          icon: 'layout-template',
          title: 'Pages to start from',
          text: 'Home, services, projects, blog, about, contact, search and 404, designed and responsive.',
        },
        {
          icon: 'palette',
          title: '8 colour themes',
          text: 'Visitors switch the colour from the header, and the whole site follows. Light and dark mode included.',
        },
        {
          icon: 'type',
          title: '4 font pairs',
          text: 'Pick a pair in one setting. Only the chosen fonts are built into the site, served from the site itself.',
        },
        {
          icon: 'book-open',
          title: 'A blog',
          text: 'Posts in Markdown or MDX, an RSS feed and related posts under each post.',
        },
        {
          icon: 'image',
          title: 'Projects with galleries',
          text: 'A card per project and a page with its pictures or a gallery, the facts and the story.',
        },
        {
          icon: 'search',
          title: 'Site search',
          text: 'A static search index made when the site builds, with no search server.',
        },
        {
          icon: 'shield-check',
          title: 'Secure and accessible',
          text: 'A strict Content Security Policy, and accessibility tests on every page in light and dark mode.',
        },
        {
          icon: 'server',
          title: 'Forms and deploys',
          text: 'Contact and newsletter forms through Astro Actions, and deploys to Vercel, Netlify, Cloudflare or a Node server.',
        },
      ],
    },
    principles: {
      eyebrow: 'Design principles',
      title: 'Built with intention',
      lead: 'Every decision in Astro Rocket comes from the same three principles.',
      items: [
        {
          icon: 'zap',
          title: 'Performance first',
          text: 'Pages are static HTML. JavaScript loads only where a component needs it.',
        },
        {
          icon: 'award',
          title: 'Developer experience',
          text: 'TypeScript throughout, settings in one file, and components you can drop into any page.',
        },
        {
          icon: 'rocket',
          title: 'Modern from the ground up',
          text: 'Astro 7, Tailwind CSS 4 and Velocity 2, with a clean structure that is easy to extend.',
        },
      ],
    },
    faq: {
      eyebrow: 'Good to know',
      title: 'Questions and answers',
      lead: 'What people ask before they start.',
      items: [
        {
          question: 'Is it free to use?',
          answer: 'Yes. Astro Rocket is MIT-licensed: use it for personal and commercial projects.',
        },
        {
          question: 'What can I build with Astro Rocket?',
          answer:
            "A designer's or a studio's website: services, projects and a blog. The components and sections fit many other content-driven sites too.",
        },
        {
          question: 'How do I change the colour?',
          answer:
            'Set color in src/config/rocket.config.mjs to one of the eight themes. With colorSwitch on, visitors can still pick another in the header.',
        },
        {
          question: 'How do I change the fonts?',
          answer:
            'Set font in src/config/rocket.config.mjs to studio, editorial, grotesk or geometric.',
        },
        {
          question: 'What is Velocity?',
          answer:
            'The Astro starter by Southwell Media that Astro Rocket is built on. It brings the components, the Content Security Policy, the forms and the tests.',
        },
        {
          question: 'Where do I report bugs or suggest features?',
          answer: 'In the issues on GitHub.',
        },
      ],
    },
    open: {
      eyebrow: 'Open source',
      title: 'Built in the open',
      lead: 'Astro Rocket is free, open source and MIT-licensed. Browse the code, open an issue, or clone it and build.',
      button: 'View on GitHub',
      cards: [
        {
          title: 'Made by Hans Martens',
          text: 'Designed and built by Hans Martens, on Velocity by Southwell Media.',
        },
        {
          title: 'MIT licence',
          text: 'Free to use in personal and commercial projects.',
        },
        {
          title: 'Maintained',
          text: 'Kept up to date with new Astro releases.',
        },
      ],
    },
    closing: {
      title: 'Ready to',
      titleAccent: 'build?',
      lead: 'Clone Astro Rocket, pick a colour and a font pair, and make it yours.',
      button: 'Get it on GitHub',
    },
  },

  /** The Contact page (views/ContactView.astro), from Rocket 2.7's demo. */
  contact: {
    eyebrow: 'Start a project',
    title: 'Tell me about your',
    titleAccent: 'new project',
    lead: "I'd love to hear from you. Send a message with the form, or use one of the other channels.",
    form: {
      title: 'Project details',
      submit: 'Send message',
      success: "Thanks for your message! I'll get back to you soon.",
      nameLabel: 'Your name',
      emailLabel: 'Email address',
      namePlaceholder: 'Your name',
      emailPlaceholder: 'you@example.com',
      subjectPlaceholder: 'What is it about?',
      messagePlaceholder: 'Tell me about your project…',
    },
    channels: {
      title: 'Other channels',
      lead: 'Prefer a direct channel? Pick whichever works best.',
      email: 'Email',
      github: 'GitHub',
      linkedin: 'LinkedIn',
    },
  },
};

export type SiteStrings = typeof en;
export default en;
