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
    home: {
      title: 'Free Astro 7 theme for designers and studios',
      description:
        "Astro Rocket: a free Astro 7 theme for a web designer's or a studio's website, with services, projects, a blog, 8 colour themes and dark mode.",
    },
    about: {
      title: 'About Us',
      description: 'Learn about Velocity and the team behind it.',
    },
    contact: {
      title: 'Contact Us',
      description: 'Get in touch with the Velocity team.',
    },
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
      title: 'Web',
      titleAccent: 'designer',
      titleEnd: '& developer',
      lead: "A free, fast Astro 7 theme for a designer's or a studio's website: services, projects, a blog, and 8 colour themes your visitors can switch.",
      primary: 'Get it on GitHub',
      secondary: 'See the projects',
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

  about: {
    hero: {
      badge: 'Our Story',
      title: 'Built by developers,',
      titleHighlight: 'for developers.',
      description:
        'Velocity was born from the frustration of setting up the same tooling over and over. We decided to create the starter we always wished existed.',
    },
    mission: {
      title: 'Our Mission',
      text: 'To help developers ship beautiful, performant websites faster by eliminating boilerplate and providing sensible defaults.',
    },
    values: {
      title: 'What We Believe',
      performance: {
        title: 'Performance First',
        text: 'Every decision is made with performance in mind. Zero JavaScript by default, optimized images, and minimal CSS.',
      },
      simplicity: {
        title: 'Simplicity Matters',
        text: 'We strip away complexity so you can focus on what matters: building great products for your users.',
      },
      openSource: {
        title: 'Open Source',
        text: 'Velocity is free and open source. We believe in giving back to the community that made this possible.',
      },
    },
  },

  contact: {
    hero: {
      badge: 'Get in Touch',
      title: "Let's",
      titleHighlight: 'connect.',
      description: "Have a question, suggestion, or just want to say hello? We'd love to hear from you.",
    },
    form: {
      title: 'Send us a message',
      submit: 'Send Message',
      success: 'Message sent successfully! We will get back to you soon.',
      nameLabel: 'Your Name',
      emailLabel: 'Email Address',
      namePlaceholder: 'John Doe',
      emailPlaceholder: 'john@example.com',
      subjectPlaceholder: 'How can we help?',
      messagePlaceholder: 'Tell us more about your project or question...',
    },
    map: {
      ariaLabel: 'Map showing {name} location',
      placeholderTitle: 'Our Location',
    },
    other: {
      title: 'Other ways to reach us',
      email: 'Email',
      github: 'GitHub',
      twitter: 'Twitter',
    },
  },
};

export type SiteStrings = typeof en;
export default en;
