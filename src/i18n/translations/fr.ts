/**
 * Site copy — French. A translation of en.ts: same keys, same order.
 */
import type { SiteStrings } from './en';

const fr: SiteStrings = {
  site: {
    tagline: "Un thème Astro gratuit pour le site d'un web designer ou d'un studio.",
  },

  meta: {
    newsletter: {
      title: 'Confirmez votre abonnement',
      description: 'Confirmez que vous souhaitez recevoir les nouveaux articles par e-mail.',
    },
    blog: { title: 'Blog', description: "Comment configurer Astro Rocket et vous l'approprier." },
    services: {
      title: 'Services — design, développement et optimisation web',
      description:
        'Design, développement et optimisation web en freelance : des sites Astro sur mesure, épurés et ultrarapides. Un premier échange gratuit, une proposition claire, un prix fixe.',
    },
    projects: {
      title: 'Projets',
      description: 'Une sélection de travaux : sites web, outils et projets open source.',
    },
    home: {
      title: 'Thème Astro 7 gratuit pour designers et studios',
      description:
        "Astro Rocket : un thème Astro 7 gratuit pour le site d'un web designer ou d'un studio, avec services, projets, blog, 8 thèmes de couleur et mode sombre.",
    },
    about: {
      title: "À propos d'Astro Rocket",
      description:
        "Ce qu'est Astro Rocket et comment il est construit : un thème Astro 7 gratuit sur Velocity 2, avec 8 thèmes de couleur, 4 paires de polices et un mode sombre.",
    },
    contact: {
      title: 'Contact',
      description: 'Vous lancez quelque chose de nouveau ? Parlez-moi de votre projet, je vous répondrai.',
    },
  },

  form: {
    tooMany: 'Trop de tentatives depuis votre connexion. Veuillez réessayer dans une minute.',
    confirmSent: "Presque terminé : vérifiez votre boîte de réception et cliquez sur le lien de l'e-mail pour confirmer.",
  },

  a11y: {
    pauseMotion: 'Mettre en pause la rangée défilante',
    playMotion: 'Relancer la rangée défilante',
  },

  video: {
    watchOn: 'Regarder sur YouTube',
  },

  comments: {
    title: 'Commentaires',
    requiresJs: 'Les commentaires ont besoin de JavaScript pour se charger.',
    loadError: "Les commentaires n'ont pas pu être chargés. Veuillez réessayer plus tard.",
  },

  contactMail: {
    subject: 'Message de {name} via {site}',
    via: 'Envoyé avec le formulaire de contact de {site}. Répondez à cet e-mail pour répondre.',
  },

  newsletterMail: {
    subject: 'Confirmez votre abonnement à {site}',
    intro: 'Veuillez confirmer que vous souhaitez recevoir un e-mail de {site} à chaque nouvel article publié.',
    button: 'Confirmer mon abonnement',
    ignore: "Vous n'avez pas fait cette demande ? Ignorez alors cet e-mail : votre adresse ne sera pas ajoutée.",
  },

  newsletterPage: {
    eyebrow: 'Newsletter',
    title: 'Confirmez votre abonnement',
    text: 'Cliquez sur le bouton pour confirmer que vous souhaitez recevoir les nouveaux articles par e-mail.',
    button: 'Confirmer',
    done: 'Abonnement confirmé',
    doneText: 'Merci. Vous recevrez un e-mail à chaque nouvel article publié.',
    expired: "Ce lien a expiré ou n'est pas valide. Abonnez-vous à nouveau sur le blog pour recevoir un nouveau lien.",
    failed: "Une erreur s'est produite. Veuillez réessayer plus tard.",
    busy: 'Trop de tentatives depuis votre connexion. Veuillez réessayer dans une minute.',
    back: 'Retour au blog',
  },

  announcement: {
    label: 'Annonce',
    first: {
      tag: 'Nouveau',
      title: 'Astro Rocket 3.0',
      text: 'Un nouveau design sur Velocity 2, avec 8 thèmes de couleur et 4 paires de polices.',
    },
  },

  footer: {
    pages: 'Pages',
    theme: 'Le thème',
    components: 'Composants',
    license: 'Licence',
    /** "Réalisé avec Astro Rocket par Hans Martens". */
    creditWith: 'Réalisé avec',
    creditBy: 'par',
    backToTop: 'Retour en haut',
  },

  blog: {
    toc: 'Sur cette page',
  },

  nav: {
    home: 'Accueil',
    navigate: 'Navigation',
    services: 'Services',
    projects: 'Projets',
    letsTalk: 'Discutons',
    github: 'Astro Rocket sur GitHub',
  },

  colors: {
    label: 'Thème de couleur',
    blue: 'Bleu',
    sky: 'Ciel',
    cyan: 'Cyan',
    teal: 'Sarcelle',
    emerald: 'Émeraude',
    indigo: 'Indigo',
    violet: 'Violet',
    purple: 'Pourpre',
  },

  home: {
    hero: {
      badge: 'Disponible pour de nouveaux projets',
      /** Reads "Designer & développeur web", or "Développeur web" … "Designer web" when typing. */
      title: 'Astro Rocket —',
      titleAccent: 'Designer & développeur web',
      titleEnd: '',
      typing: ['Développeur web', 'Designer web', 'Designer & développeur web'],
      typingEnd: '',
      lead: "Un thème Astro 7 gratuit et rapide pour le site d'un designer ou d'un studio : services, projets, blog, et 8 thèmes de couleur que vos visiteurs peuvent changer.",
      primary: 'Récupérer sur GitHub',
      secondary: 'Voir les projets',
    },
    stack: {
      label: 'Réalisé avec',
      items: [
        'Astro 7',
        'Velocity 2.7',
        'Tailwind CSS 4',
        'TypeScript',
        'MDX',
        'îlots React 19',
        'icônes Lucide',
        'recherche Pagefind',
        'tests Playwright et axe',
      ],
    },
    services: {
      eyebrow: 'Ce que je fais',
      title: 'Concevoir, développer,',
      titleAccent: 'optimiser.',
      lead: 'Chaque projet comprend les trois services.',
      design: {
        title: 'Design web',
        text: "Des interfaces qui coulent de source. Des mises en page pensées autour de votre contenu, de votre marque et de la façon dont les gens lisent à l'écran.",
      },
      development: {
        title: 'Développement web',
        text: 'Des sites faits pour durer. Astro, Tailwind et une architecture propre : rapides dès le premier jour, faciles à maintenir au 500e jour.',
      },
      optimisation: {
        title: 'Optimisation web',
        text: 'SEO, Core Web Vitals et accessibilité, intégrés dès le premier jour pour que votre site soit bien classé, se charge bien et fonctionne pour tout le monde.',
      },
      colors: {
        label: 'Thèmes de couleur',
        value: '8',
        text: "Choisissez-en un avec les pastilles de l'en-tête.",
      },
    },
    work: {
      eyebrow: 'Sélection de travaux',
      title: "Les projets que j'ai",
      titleAccent: 'réalisés',
    },
    quote: {
      text: 'Le nouveau site a été lancé dans les délais et a atteint tous les objectifs que nous avions fixés. Les performances se sont nettement améliorées : les temps de chargement ont baissé et les retours de nos clients ont été très largement positifs.',
      name: 'Alex Morgan',
      role: 'Fondateur, Bright Studio',
    },
    cta: {
      title: 'Parlons de',
      titleAccent: 'vos besoins',
      lead: 'Le premier entretien est gratuit et informatif, sans engagement. Et de la première conversation à la livraison finale, vous traitez avec moi.',
      primary: 'Envoyer un message',
    },
  },

  services: {
    eyebrow: 'Services',
    title: 'Design, développement',
    titleAccent: 'et optimisation web',
    lead: 'Trois services, un seul produit : un site Astro sur mesure, épuré et ultrarapide, que vous serez fier de signer de votre nom.',
    included: 'Ce que vous obtenez',
    design: {
      eyebrow: 'Design',
      title: 'Design web',
      p1: "Le design web, c'est l'apparence et l'ambiance de votre site : la mise en page, les couleurs, les images et la façon dont les visiteurs s'y retrouvent.",
      p2: "Je conçois chaque site autour de votre activité — votre marque, votre contenu et les clients que vous voulez toucher — pour qu'il fasse une forte première impression et mène les visiteurs droit à l'essentiel. Épuré, moderne et conçu pour fonctionner sur tous les écrans, du moniteur de bureau au téléphone.",
      items: [
        {
          lead: 'Un design qui vous ressemble',
          text: 'pensé autour de votre activité, de votre marque et des clients que vous voulez toucher.',
        },
        {
          lead: 'Une forte première impression',
          text: "un style épuré et moderne qui montre qui vous êtes dès l'ouverture de la page.",
        },
        {
          lead: 'Une navigation claire',
          text: 'une mise en page qui mène les visiteurs droit à ce qui compte pour eux.',
        },
        {
          lead: 'Un design pour chaque écran',
          text: 'beau et fonctionnel sur téléphone, tablette et ordinateur.',
        },
        {
          lead: 'Votre contenu mis en valeur',
          text: 'vos textes et vos images dans une mise en page qui les rend faciles à lire et agréables à regarder.',
        },
      ],
      cta: "Parler d'un projet de design",
    },
    development: {
      eyebrow: 'Développement',
      title: 'Développement web',
      p1: "Le développement web, c'est la construction de votre site : transformer le design en code qui s'exécute dans le navigateur de vos visiteurs.",
      p2: "Je développe avec Astro, un framework moderne choisi pour certains des sites les plus rapides du web. Votre site se charge donc vite, reste sûr et facile à entretenir pendant des années. Et il vous appartient dès le premier jour, avec le code, le domaine et l'hébergement à votre nom.",
      items: [
        {
          lead: 'Un site ultrarapide',
          text: 'construit avec Astro, le framework derrière certains des sites les plus rapides du web.',
        },
        {
          lead: 'Un site sûr et fiable',
          text: 'qui reste sécurisé et continue de fonctionner, année après année.',
        },
        {
          lead: 'Propriété totale',
          text: "le code, le domaine et l'hébergement à votre nom dès le premier jour.",
        },
        {
          lead: 'Un suivi après la mise en ligne',
          text: 'votre site tenu à jour et sécurisé grâce au contrat de maintenance mensuel, pendant que vous gérez votre activité.',
        },
        {
          lead: 'De la place pour grandir',
          text: 'de quoi ajouter de nouvelles pages et fonctionnalités dès que votre activité en a besoin.',
        },
      ],
      cta: 'Voir les projets récents',
    },
    optimisation: {
      eyebrow: 'Optimisation',
      title: 'Optimisation web',
      p1: "L'optimisation web, c'est le travail qui rend votre site performant : rapide à charger, bien classé dans les moteurs de recherche et utilisable par tous.",
      p2: "J'intègre la vitesse, le SEO et l'accessibilité dès la toute première ligne, pas après coup. Votre site est ainsi facile à trouver et à comprendre pour Google, s'ouvre vite pour chaque visiteur et peut être utilisé par tous ceux qui y arrivent.",
      items: [
        {
          lead: "Un site que Google et l'IA peuvent trouver",
          text: 'conçu pour que les moteurs de recherche et les assistants IA puissent lire, comprendre et recommander vos pages.',
        },
        {
          lead: 'De la vitesse sur tous les appareils',
          text: 'des pages qui restent rapides, même sur un téléphone ou une connexion lente.',
        },
        {
          lead: 'Un site pour tout le monde',
          text: 'accessible à chaque visiteur, quels que soient son appareil ou ses capacités.',
        },
        {
          lead: 'Des scores de performance élevés',
          text: 'de bonnes notes aux contrôles de vitesse et de qualité de Google lui-même (Lighthouse).',
        },
        {
          lead: "L'optimisation dès le premier jour",
          text: 'vitesse, SEO et accessibilité intégrés dès la toute première ligne.',
        },
      ],
      cta: 'Démarrer un projet',
    },
    process: {
      eyebrow: 'Comment ça marche',
      title: "Le déroulement d'un projet",
      lead: 'De votre premier message à un site en ligne.',
      steps: [
        {
          title: 'Premier contact',
          body: 'Vous envoyez un message via le formulaire de contact. Je réponds sous un jour ouvré, et nous prévoyons un échange gratuit et informatif sur vos besoins. Sans engagement.',
        },
        {
          title: 'Proposition',
          body: 'Après notre échange, vous recevez un document clair : ce que je vais réaliser, quand ce sera prêt, et le prix fixe. Vous décidez en ayant toutes les cartes en main.',
        },
        {
          title: 'Design et réalisation',
          body: "Je travaille par cycles courts. Vous suivez l'avancement sur un lien de préproduction et voyez votre site prendre forme.",
        },
        {
          title: 'Mise en ligne et suivi',
          body: 'Votre site est mis en ligne sur votre propre domaine et votre propre hébergement, à votre nom. Ensuite, je reste joignable, et un contrat de maintenance mensuel existe si vous souhaitez des mises à jour régulières.',
        },
      ],
    },
    faq: {
      eyebrow: 'Questions',
      title: 'Questions et réponses',
      lead: 'Ce que les clients demandent avant de commencer.',
      items: [
        {
          question: 'Combien coûte un site web ?',
          answer:
            "Chaque projet a un prix fixe, convenu avant de commencer. Pas de facturation à l'heure, pas de surprise après coup. L'échange gratuit — et l'audit gratuit, si vous avez déjà un site — me dit ce dont votre projet a besoin, et vous recevez le prix dans une proposition claire.",
        },
        {
          question: 'Combien de temps dure un projet ?',
          answer:
            'Cela dépend de la taille du site. La proposition indique le délai en même temps que le prix, pour que vous connaissiez les deux avant de commencer.',
        },
        {
          question: 'Que devient mon site actuel ?',
          answer:
            "Il reste en ligne jusqu'à ce que le nouveau soit prêt. Votre contenu, votre adresse web et votre classement Google sont conservés. J'examine votre site actuel avant notre premier échange, pour vous donner des réponses claires dès le départ.",
        },
        {
          question: "Dois-je m'occuper de l'hébergement ou du nom de domaine ?",
          answer:
            "Non. Je mets en place l'hébergement et le domaine pour vous, à votre nom. Si vous avez déjà un domaine, nous le gardons.",
        },
        {
          question: 'Faut-il se rencontrer en personne ?',
          answer:
            "Ce n'est pas nécessaire. La plupart des projets se déroulent entièrement par téléphone, en visio et par e-mail. Je travaille avec des clients du monde entier, et les fuseaux horaires posent rarement problème.",
        },
        {
          question: 'Êtes-vous une entreprise ou une agence ?',
          answer:
            "Je travaille seul : je suis freelance, pas une agence. Vous travaillez directement avec la personne qui fait le travail, du premier échange au site terminé. Pas d'équipe commerciale, pas de chargés de compte, pas de passages de relais.",
        },
        {
          question: 'Puis-je modifier le site moi-même après la mise en ligne ?',
          answer:
            "Vous pouvez m'envoyer vos modifications : c'est justement à cela que sert le contrat de maintenance mensuel. Si vous voulez modifier le site vous-même, dites-le lors du premier échange et je le configurerai en conséquence.",
        },
        {
          question: 'Créez-vous aussi des boutiques en ligne ?',
          answer:
            'Non. Les grandes boutiques en ligne sont la seule chose que je ne crée pas. Tout le reste qui demande un site Astro sur mesure, je le réalise : dites-moi lors du premier échange ce que vous avez en tête, et je vous dirai franchement si je suis la bonne personne pour le faire.',
        },
        {
          question: "Le site m'appartient-il vraiment ?",
          answer:
            "Entièrement. Le domaine, l'hébergement et le code sont à votre nom dès le premier jour. Si vous voulez un jour passer à autre chose, vous emportez tout : vous n'êtes jamais captif.",
        },
        {
          question: 'Que se passe-t-il si quelque chose ne fonctionne plus après la mise en ligne ?',
          answer:
            "Très peu de choses peuvent casser : le site n'a ni plugins ni base de données susceptibles de tomber en panne. Et je reste joignable après la mise en ligne ; pour des mises à jour et une surveillance régulières, il y a le contrat de maintenance mensuel.",
        },
      ],
    },
  },

  projects: {
    eyebrow: 'Sélection de travaux',
    title: "Les projets que j'ai",
    titleAccent: 'réalisés',
    lead: 'Les travaux dont je suis le plus fier.',
    view: 'Voir le projet',
    source: 'Voir le code source',
    live: 'Visiter le site',
    back: 'Retour aux projets',
    more: 'Autres projets',
    all: 'Tous les projets',
    year: 'Année',
    role: 'Rôle',
    client: 'Client',
    services: 'Services',
    empty: 'Aucun projet trouvé.',
  },

  closing: {
    title: 'Parlons de',
    titleAccent: 'vos besoins',
    lead: 'Le premier entretien est gratuit et informatif, sans engagement. Et de la première conversation à la livraison finale, vous traitez avec moi.',
    primary: 'Envoyer un message',
  },

  blogPage: {
    eyebrow: 'Blog',
    title: 'Notes et',
    titleAccent: 'guides',
    lead: "Comment configurer Astro Rocket et vous l'approprier.",
    tags: 'Étiquettes',
    all: 'Tous les articles',
    tagTitle: 'Articles étiquetés',
    keepReading: 'Continuer la lecture',
  },

  about: {
    eyebrow: 'À propos',
    title: 'Astro Rocket,',
    titleAccent: 'construit sur Velocity',
    lead: "Un thème Astro 7 gratuit et open source pour le site d'un web designer ou d'un studio.",
    get: {
      eyebrow: 'Ce que vous obtenez',
      title: "Tout ce dont un site a besoin",
      lead: 'Les pages, les composants et les réglages sont déjà là. Vous apportez les textes et les images.',
      items: [
        {
          icon: 'component',
          title: '70 composants et sections',
          text: 'Les composants du design system et les sections de page de Velocity, chacun présenté en direct avec son code sur la page des composants.',
        },
        {
          icon: 'layout-template',
          title: 'Des pages pour démarrer',
          text: 'Accueil, services, projets, blog, à propos, contact, recherche et 404, déjà mises en forme et adaptées à tous les écrans.',
        },
        {
          icon: 'palette',
          title: '8 thèmes de couleur',
          text: "Les visiteurs changent la couleur depuis l'en-tête, et tout le site suit. Modes clair et sombre inclus.",
        },
        {
          icon: 'type',
          title: '4 paires de polices',
          text: 'Choisissez une paire avec un seul réglage. Seules les polices choisies sont intégrées au site, servies par le site lui-même.',
        },
        {
          icon: 'book-open',
          title: 'Un blog',
          text: 'Des articles en Markdown ou MDX, un flux RSS et des articles liés sous chaque article.',
        },
        {
          icon: 'image',
          title: 'Des projets avec galeries',
          text: "Une carte par projet et une page avec ses images ou une galerie, les faits et l'histoire du projet.",
        },
        {
          icon: 'search',
          title: 'Recherche sur le site',
          text: 'Un index de recherche statique créé à la génération du site, sans serveur de recherche.',
        },
        {
          icon: 'shield-check',
          title: 'Sécurisé et accessible',
          text: "Une politique de sécurité du contenu (CSP) stricte, et des tests d'accessibilité sur chaque page en mode clair et sombre.",
        },
        {
          icon: 'server',
          title: 'Formulaires et déploiements',
          text: 'Formulaires de contact et de newsletter via les Astro Actions, et déploiement sur Vercel, Netlify, Cloudflare ou un serveur Node.',
        },
      ],
    },
    principles: {
      eyebrow: 'Principes de conception',
      title: 'Des choix réfléchis',
      lead: 'Chaque décision dans Astro Rocket découle des trois mêmes principes.',
      items: [
        {
          icon: 'zap',
          title: "La performance d'abord",
          text: 'Les pages sont du HTML statique. Le JavaScript ne se charge que là où un composant en a besoin.',
        },
        {
          icon: 'award',
          title: 'Expérience développeur',
          text: "TypeScript partout, les réglages dans un seul fichier, et des composants à placer dans n'importe quelle page.",
        },
        {
          icon: 'rocket',
          title: 'Moderne de bout en bout',
          text: 'Astro 7, Tailwind CSS 4 et Velocity 2, avec une structure claire et facile à étendre.',
        },
      ],
    },
    faq: {
      eyebrow: 'Bon à savoir',
      title: 'Questions et réponses',
      lead: "Ce que l'on demande avant de commencer.",
      items: [
        {
          question: 'Est-il gratuit ?',
          answer: 'Oui. Astro Rocket est sous licence MIT : utilisez-le pour vos projets personnels et commerciaux.',
        },
        {
          question: 'Que puis-je créer avec Astro Rocket ?',
          answer:
            "Le site d'un designer ou d'un studio : services, projets et blog. Les composants et les sections conviennent aussi à bien d'autres sites axés sur le contenu.",
        },
        {
          question: 'Comment changer la couleur ?',
          answer:
            "Donnez à color, dans src/config/rocket.config.mjs, la valeur de l'un des huit thèmes. Avec colorSwitch activé, les visiteurs peuvent toujours en choisir un autre dans l'en-tête.",
        },
        {
          question: 'Comment changer les polices ?',
          answer:
            'Donnez à font, dans src/config/rocket.config.mjs, la valeur studio, editorial, grotesk ou geometric.',
        },
        {
          question: "Qu'est-ce que Velocity ?",
          answer:
            'Le starter Astro de Southwell Media sur lequel Astro Rocket est construit. Il apporte les composants, la politique de sécurité du contenu, les formulaires et les tests.',
        },
        {
          question: 'Où signaler des bugs ou proposer des fonctionnalités ?',
          answer: 'Dans les issues sur GitHub.',
        },
      ],
    },
    open: {
      eyebrow: 'Open source',
      title: 'Construit au grand jour',
      lead: 'Astro Rocket est gratuit, open source et sous licence MIT. Parcourez le code, ouvrez une issue, ou clonez-le et lancez-vous.',
      button: 'Voir sur GitHub',
      cards: [
        {
          title: 'Créé par Hans Martens',
          text: 'Conçu et développé par Hans Martens, sur Velocity de Southwell Media.',
        },
        {
          title: 'Licence MIT',
          text: "Libre d'utilisation dans les projets personnels et commerciaux.",
        },
        {
          title: 'Maintenu',
          text: "Tenu à jour avec les nouvelles versions d'Astro.",
        },
      ],
    },
    closing: {
      title: 'Envie de',
      titleAccent: 'construire ?',
      lead: 'Clonez Astro Rocket, choisissez une couleur et une paire de polices, et faites-en le vôtre.',
      button: 'Récupérer sur GitHub',
    },
  },

  contact: {
    eyebrow: 'Démarrer un projet',
    title: 'Parlez-moi de votre',
    titleAccent: 'nouveau projet',
    lead: "Je serai ravi d'avoir de vos nouvelles. Envoyez un message avec le formulaire, ou utilisez l'un des autres canaux.",
    form: {
      title: 'Détails du projet',
      submit: 'Envoyer le message',
      success: 'Merci pour votre message ! Je vous réponds bientôt.',
      nameLabel: 'Votre nom',
      emailLabel: 'Adresse e-mail',
      namePlaceholder: 'Votre nom',
      emailPlaceholder: 'you@example.com',
      subjectPlaceholder: "De quoi s'agit-il ?",
      messagePlaceholder: 'Parlez-moi de votre projet…',
    },
    channels: {
      title: 'Autres canaux',
      lead: 'Vous préférez un contact direct ? Choisissez ce qui vous convient le mieux.',
      email: 'E-mail',
      github: 'GitHub',
      linkedin: 'LinkedIn',
    },
  },
};

export default fr;
