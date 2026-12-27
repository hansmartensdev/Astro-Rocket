/**
 * Site copy — French. A translation of en.ts: same keys, in the same order.
 * Missing keys fall back to English.
 */
import type { SiteStrings } from './en';

const fr: SiteStrings = {
  site: {
    tagline: 'Changelogs et feuilles de route pour les équipes logicielles',
  },
  meta: {
    portfolio: {
      title: 'Thème Astro 7 gratuit et open source',
      description: 'Un thème Astro 7 gratuit, ultrarapide et prêt pour la production, pour les designers et développeurs web.',
    },
    newsletter: {
      title: 'Confirmez votre abonnement',
      description: 'Confirmez que vous souhaitez recevoir les nouveaux articles par e-mail.',
    },
    contact: {
      title: 'Contact',
      description:
        'Vous démarrez quelque chose de nouveau ? Parlez-moi de votre projet et je vous réponds sous un jour ouvré.',
    },
  },
  announcement: {
    label: 'Annonce',
    first: {
      tag: 'Nouveau',
      title: 'Astro Rocket v3.1',
      text: 'Récupérez-le sur GitHub et donnez une étoile au thème',
    },
    docs: { title: 'Docs', text: "Comment installer Astro Rocket et l'adapter à votre site." },
  },
  nav: {
    docs: 'Documentation',
    about: 'À propos',
    navigate: 'Navigation',
    getInTouch: 'Me contacter',
    projects: 'Projets',
    services: 'Services',
    github: 'Astro Rocket sur GitHub',
  },
  // The palette button in the header (site/ColorToggle.astro): its label says
  // what a click does.
  colourSwitch: {
    to: {
      violet: 'Passer la couleur au violet',
      blue: 'Passer la couleur au bleu',
      emerald: "Passer la couleur à l'émeraude",
    },
  },
  footer: {
    backToTop: 'Retour en haut',
    creditWith: 'Réalisé avec',
    creditBy: 'par',
    builtOn: '{theme} est construit sur',
    navigation: 'Navigation',
    contactMe: 'Écrivez-moi',
    findMe: 'Retrouvez-moi',
    theme: 'Le thème',
    license: 'Licence',
  },
  form: {
    tooMany: 'Trop de tentatives depuis votre connexion. Veuillez réessayer dans une minute.',
    confirmSent:
      "Presque terminé : vérifiez votre boîte de réception et cliquez sur le lien de l'e-mail pour confirmer.",
  },
  contactMail: {
    subject: 'Message de {name} via {site}',
    via: 'Envoyé avec le formulaire de contact de {site}. Répondez à cet e-mail pour répondre.',
  },
  newsletterMail: {
    subject: 'Confirmez votre abonnement à {site}',
    intro:
      'Veuillez confirmer que vous souhaitez recevoir un e-mail de {site} à chaque nouvel article publié.',
    button: 'Confirmer mon abonnement',
    ignore:
      "Vous n'avez pas fait cette demande ? Ignorez alors cet e-mail : votre adresse ne sera pas ajoutée.",
  },
  newsletterPage: {
    eyebrow: 'Newsletter',
    title: 'Confirmez votre abonnement',
    text: 'Cliquez sur le bouton pour confirmer que vous souhaitez recevoir les nouveaux articles par e-mail.',
    button: 'Confirmer',
    done: 'Abonnement confirmé',
    doneText: 'Merci. Vous recevrez un e-mail à chaque nouvel article publié.',
    expired:
      "Ce lien a expiré ou n'est pas valide. Abonnez-vous à nouveau en bas de n'importe quelle page pour recevoir un nouveau lien.",
    failed: "Une erreur s'est produite. Veuillez réessayer plus tard.",
    busy: 'Trop de tentatives depuis votre connexion. Veuillez réessayer dans une minute.',
    back: 'Retour au blog',
  },
  privacy: {
    badge: 'Confidentialité',
    title: 'Confidentialité',
    description: 'Ce que ce site fait de vos données personnelles, et vos droits.',
    lead: "Ce que ce site collecte, pourquoi, et ce qu'il en advient.",
    updated: 'Dernière mise à jour : {date}',
    link: 'Confidentialité',
  },
  comments: {
    title: 'Commentaires',
    requiresJs: 'Les commentaires ont besoin de JavaScript pour se charger.',
    loadError: "Les commentaires n'ont pas pu être chargés. Veuillez réessayer plus tard.",
  },
  servicesPage: {
    meta: {
      title: 'Services — design, développement, optimisation et maintenance web',
      description:
        'Design, développement, optimisation et maintenance web en freelance : des sites Astro sur mesure, épurés et ultrarapides. Un premier échange gratuit, une proposition claire, un prix fixe.',
    },
    includedLabel: 'Ce que vous obtenez',
    hero: {
      badge: 'Services',
      titleLead: 'Design, développement,',
      titleHighlight: 'optimisation et maintenance web',
      description:
        'Quatre services, un seul produit : un site Astro sur mesure, épuré et ultrarapide, que vous serez fier de signer de votre nom.',
      jumpNav: 'Les quatre services',
      jumpLabels: ['Design web', 'Développement web', 'Optimisation web', 'Maintenance web'],
    },
    design: {
      badge: 'Design',
      heading: 'Design web',
      paragraphs: [
        "Le design web, c'est l'apparence et l'ambiance de votre site : la mise en page, les couleurs, les images et la façon dont les visiteurs s'y retrouvent.",
        "Je conçois chaque site autour de votre activité — votre marque, votre contenu et les clients que vous voulez toucher — pour qu'il fasse une forte première impression et mène les visiteurs droit à l'essentiel. Épuré, moderne et conçu pour fonctionner sur tous les écrans, du moniteur de bureau au téléphone.",
      ],
      included: [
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
      ctaLabel: "Parler d'un projet de design",
    },
    development: {
      badge: 'Développement',
      heading: 'Développement web',
      paragraphs: [
        "Le développement web, c'est la construction de votre site : transformer le design en code qui s'exécute dans le navigateur de vos visiteurs.",
        "Je développe avec Astro, un framework moderne choisi pour certains des sites les plus rapides du web. Votre site se charge donc vite, reste sûr et facile à entretenir pendant des années. Et il vous appartient dès le premier jour, avec le code, le domaine et l'hébergement à votre nom.",
      ],
      included: [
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
      ctaLabel: 'Voir les projets récents',
    },
    performance: {
      badge: 'Optimisation',
      heading: 'Optimisation web',
      paragraphs: [
        "L'optimisation web, c'est le travail qui rend votre site performant : rapide à charger, bien classé dans les moteurs de recherche et utilisable par tous.",
        "J'intègre la vitesse, le SEO et l'accessibilité dès la toute première ligne, pas après coup. Votre site est ainsi facile à trouver et à comprendre pour Google, s'ouvre vite pour chaque visiteur et peut être utilisé par tous ceux qui y arrivent.",
      ],
      included: [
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
      ctaLabel: 'Démarrer un projet',
    },
    maintenance: {
      badge: "Maintenance",
      heading: "Maintenance web",
      paragraphs: [
        "La maintenance web, c'est le soin dont votre site a besoin après sa mise en ligne : le garder sécurisé, à jour et en bon état de marche.",
        "J'entretiens ce que j'ai construit, et je garde tout sécurisé et à jour à chaque nouvelle version d'Astro. Avec le forfait de maintenance mensuel, votre site continue de fonctionner pendant que vous gérez votre activité.",
      ],
      included: [
        {
          lead: "À jour avec Astro",
          text: "chaque nouvelle version d'Astro intégrée à votre site.",
        },
        {
          lead: "Un site sécurisé",
          text: "tout reste sécurisé, année après année.",
        },
        {
          lead: "Entretenu par celui qui l'a construit",
          text: "la personne qui a construit votre site est celle qui l'entretient.",
        },
        {
          lead: "Le forfait de maintenance mensuel",
          text: "vos mises à jour et modifications prises en charge, pour que vous n'ayez pas à y penser.",
        },
        {
          lead: "Quelqu'un à qui demander",
          text: "je reste joignable après la mise en ligne, pour toute question sur votre site.",
        },
      ],
      ctaLabel: "Demander le forfait de maintenance",
    },
    process: {
      badge: 'Comment ça marche',
      heading: "Le déroulement d'un projet",
      lead: 'De votre premier message à un site en ligne.',
      steps: [
        {
          title: 'Premier contact',
          description:
            'Vous envoyez un message via le formulaire de contact. Je réponds sous un jour ouvré, et nous prévoyons un échange gratuit et informatif sur vos besoins. Sans engagement.',
        },
        {
          title: 'Proposition',
          description:
            'Après notre échange, vous recevez un document clair : ce que je vais réaliser, quand ce sera prêt, et le prix fixe. Vous décidez en ayant toutes les cartes en main.',
        },
        {
          title: 'Design et réalisation',
          description:
            "Je travaille par cycles courts. Vous suivez l'avancement sur un lien de préproduction et voyez votre site prendre forme.",
        },
        {
          title: 'Mise en ligne et suivi',
          description:
            'Votre site est mis en ligne sur votre propre domaine et votre propre hébergement, à votre nom. Ensuite, je reste joignable, et un contrat de maintenance mensuel existe si vous souhaitez des mises à jour régulières.',
        },
      ],
    },
    faq: {
      badge: 'Questions',
      heading: 'Questions et réponses',
      lead: 'Ce que les clients demandent avant de commencer.',
      cards: [
        {
          icon: 'tag',
          title: 'Avant de commencer',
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
          ],
        },
        {
          icon: 'user',
          title: 'Travailler avec moi',
          items: [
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
              question:
                'Que se passe-t-il si quelque chose ne fonctionne plus après la mise en ligne ?',
              answer:
                "Très peu de choses peuvent casser : le site n'a ni plugins ni base de données susceptibles de tomber en panne. Et je reste joignable après la mise en ligne ; pour des mises à jour et une surveillance régulières, il y a le contrat de maintenance mensuel.",
            },
          ],
        },
      ],
    },
    cta: {
      badge: 'Discutons',
      heading: 'Parlons de ce dont vous avez besoin',
      description:
        "Le premier entretien est gratuit et informatif, sans engagement : par téléphone, en visio ou par email. Vous obtenez des réponses franches et, après l'entretien, une proposition claire avec un calendrier et un prix fixe.",
      primary: 'Envoyer un message',
      secondary: 'En savoir plus sur moi',
    },
  },
  closingContact: {
    eyebrow: 'Discutons',
    title: 'Parlons de ce dont vous avez besoin',
    lead: 'Le premier entretien est gratuit et informatif, sans engagement. Et de la première conversation à la livraison finale, vous traitez avec moi.',
    primary: 'Envoyer un message',
    secondary: 'Voir les projets',
    blog: 'Lire le blog',
  },
  portfolio: {
    hero: {
      shotAlt: "La page d'accueil de ce site web sur un ordinateur portable",
      badge: 'Disponible pour de nouveaux projets',
      role: 'Designer & développeur web',
      lead: "Je conçois et réalise de beaux sites web rapides avec Astro, du premier croquis jusqu'à la mise en ligne.",
      primary: 'Voir mes réalisations',
      secondary: 'Me contacter',
    },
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
      eyebrow: 'Du design à la maintenance',
      title: 'Ce que je fais',
      lead: 'Chaque projet comprend les quatre services.',
      learnMore: 'En savoir plus',
      items: [
        {
          icon: 'layout',
          title: 'Design web',
          body: 'Des interfaces qui vont de soi. Des mises en page pensées pour votre contenu, votre marque et la façon dont on lit sur un écran.',
        },
        {
          icon: 'code',
          title: 'Développement web',
          body: 'Des sites faits pour durer. Astro, Tailwind et une architecture propre : rapides dès le premier jour, faciles à maintenir au 500e jour.',
        },
        {
          icon: 'trending-up',
          title: 'Optimisation web',
          body: 'SEO, Core Web Vitals et accessibilité, intégrés dès le premier jour pour que votre site soit bien classé, se charge bien et fonctionne pour chaque visiteur.',
        },
        {
          icon: 'wrench',
          title: 'Maintenance web',
          body: "J'entretiens ce que j'ai construit, et je garde tout sécurisé et à jour à chaque nouvelle version d'Astro.",
        },
      ],
    },
    workWithMe: {
      eyebrow: 'Travaillons ensemble',
      title: 'Construisons votre site web',
      lead: 'Ce que vous obtenez quand nous travaillons ensemble.',
      cta: 'Lire ma page de services',
      items: [
        {
          icon: 'palette',
          title: 'Un design sur mesure',
          body: 'Conçu autour de votre activité, de votre contenu et de vos clients.',
        },
        {
          icon: 'zap',
          title: 'Un site ultrarapide',
          body: "Des pages qui s'ouvrent instantanément, sur tous les téléphones et toutes les connexions.",
        },
        {
          icon: 'search',
          title: "Trouvé par Google et l'IA",
          body: 'Chaque page est construite pour que les moteurs de recherche et les assistants IA la lisent correctement et que vos clients vous trouvent.',
        },
        {
          icon: 'shield-check',
          title: 'Zéro maintenance',
          body: 'Tenu à jour et sécurisé grâce au forfait de maintenance, pour que vous puissiez vous concentrer sur votre activité.',
        },
      ],
    },
    work: {
      eyebrow: 'Sélection de travaux',
      title: "Projets que j'ai réalisés",
      all: 'Voir tous les projets',
    },
    quotes: {
      eyebrow: 'Témoignages',
      title: "Ce qu'en disent les clients",
      stars: '{n} étoiles sur 5',
      items: [
        {
          quote:
            'Le nouveau site a été lancé dans les délais et a atteint tous les objectifs que nous avions fixés. Les performances se sont nettement améliorées : les temps de chargement ont baissé et les retours de nos clients ont été très largement positifs.',
          name: 'Alex Morgan',
          role: 'Fondateur, Bright Studio',
          label: 'Bright Studio',
          stars: 5,
        },
        {
          quote:
            'Simple, de la première conversation à la livraison finale. Les bonnes questions ont été posées, nous avons été tenus informés tout au long du projet, et le résultat a dépassé ce que nous imaginions. Je le recommande sans hésiter.',
          name: 'Sarah Chen',
          role: 'PDG, Luma Agency',
          label: 'Luma Agency',
          stars: 5,
        },
      ],
    },
    about: {
      eyebrow: 'À propos de moi',
      title: 'Designer, développeur',
      titleHighlight: 'et blogueur.',
      body: "Dix ans d'expérience concrète, basé à Bristol et disponible pour des clients du monde entier. Je travaille avec Astro parce qu'il correspond à ma vision du web : léger, réfléchi et fait pour durer.",
      body2: 'Sur le blog, je partage les idées et les choix qui façonnent mon travail.',
      more: 'En savoir plus sur moi',
      statsIntro: 'Quelques mots sur moi.',
      years: '16',
      yearsLabel: "ans d'expérience",
      astro: 'Je construis avec Astro',
      worldwide: 'Je travaille dans le monde entier',
      basedIn: 'Basé à Bristol',
    },
    posts: {
      eyebrow: 'Du blog',
      title: 'À la une',
      all: 'Voir tous les articles',
    },
  },
  projectsPage: {
    readMore: 'Voir le projet',
    /** The gallery in a project's split hero (site/ProjectCarousel.astro). */
    gallery: {
      roledescription: 'galerie',
      slide: 'image',
      position: '{n} sur {total}',
      previous: 'Image précédente',
      next: 'Image suivante',
      choose: 'Choisir une image',
      goTo: "Aller à l'image {n}",
      label: '{title} : images',
      picture: 'Image {n} sur {total}',
      show: "Afficher l'image {n}",
      video: 'Vidéo {n} sur {total}',
      showVideo: 'Afficher la vidéo',
      pause: 'Mettre les images en pause',
      play: 'Relancer les images',
    },
    title: 'Projets',
    description:
      'Une sélection de réalisations : sites web, outils et projets open source créés par Astro Rocket.',
    heroBadge: 'Sélection de travaux',
    heroDescription: 'Les travaux dont je suis le plus fier.',
    tags: 'Projets par thème',
    pageTitle: 'Projets — Page {page}',
    pageDescription:
      "Page {page} sur {total} — une sélection de réalisations, d'outils et de projets open source d'Astro Rocket.",
    pageBadge: 'Page {page} sur {total}',
    pagination: 'Plus de pages de projets',
    tagTitle: '#{tag} — Projets',
    tagDescription: 'Projets avec le tag « {tag} ».',
    tagBadge: 'Tag',
    tagCountOne: '{count} projet avec le tag « {tag} ».',
    tagCountOther: '{count} projets avec le tag « {tag} ».',
    tagBackToAll: 'Retour à tous les projets',
    empty: 'Aucun projet trouvé.',
    back: 'Retour aux projets',
    more: 'Autres projets',
    allProjects: 'Tous les projets',
    facts: 'À propos du projet',
    client: 'Client',
    category: 'Catégorie',
    year: 'Année',
    services: 'Services',
    visit: 'Visiter le site',
    code: 'Voir le code',
    cta: {
      badge: 'Discutons',
      heading: 'Parlons de ce dont vous avez besoin',
      lead: 'Chaque site que je réalise est un design sur mesure, fait avec le soin que vous voyez ici. Dites-moi ce que vous avez en tête.',
      primary: 'Envoyer un message',
      secondary: 'En savoir plus sur moi',
    },
    closing: {
      heading: 'Un projet en tête ?',
      lead: "Qu'il s'agisse d'un nouveau projet ou de quelque chose qui a besoin d'un regard neuf, j'aimerais en entendre parler.",
    },
    categories: {
      all: 'Tous',
      website: 'Site web',
      product: 'Produit',
      'open-source': 'Open source',
    },
  },
  /** La barre flottante sous un article (components/blog/ShareBar.astro). */
  shareBar: {
    label: 'Partager cet article',
    share: 'Partager',
    copy: 'Copier le lien',
    copied: 'Le lien a été copié.',
    shareOn: 'Partager sur {network}',
  },
  blogPage: {
    readMore: 'Lire l\'article',
    description:
      "Le blog d'Astro Rocket : des guides pratiques pour installer, configurer et construire avec le thème.",
    heroBadge: 'Tous les articles',
    heroDescription:
      "Tout ce qu'il faut savoir sur Astro Rocket, expliqué dans des guides pratiques.",
    featured: 'À la une',
    allPosts: 'Tous les articles',
    newestPosts: 'Articles les plus récents',
    pageTitle: 'Blog — Page {page}',
    pageDescription:
      'Page {page} sur {total} — des guides pratiques pour installer, configurer et construire avec Astro Rocket.',
    pageBadge: 'Page {page} sur {total}',
    pagination: "Plus de pages d'articles",
    tags: 'Articles par thème',
    tagTitle: '#{tag} — Blog',
    tagDescription: 'Articles avec le tag « {tag} ».',
    tagBadge: 'Tag',
    tagCountOne: '{count} article avec le tag « {tag} ».',
    tagCountOther: '{count} articles avec le tag « {tag} ».',
    tagBackToAll: 'Retour à tous les articles',
    empty: 'Aucun article trouvé.',
    toc: 'Sur cette page',
    cta: {
      badge: 'Démarrer',
      heading: 'Prêt à construire ?',
      lead: 'Clonez Astro Rocket, choisissez un thème et lancez votre prochain projet en quelques minutes.',
      button: 'Commencer',
    },
    categories: {
      all: 'Tous',
      product: 'Produit',
      engineering: 'Ingénierie',
      writing: 'Rédaction',
    },
  },
  about: {
    title: 'À propos de moi',
    description: "Qui je suis, comment je travaille et les outils que j'utilise.",
    hero: {
      badge: 'À propos de moi',
      lead: 'Je conçois et réalise des sites web pour des petites entreprises et des indépendants, depuis Bristol, pour des clients partout.',
    },
    who: {
      eyebrow: 'Qui je suis',
      title: 'Dix ans à construire pour le web',
      body: [
        "Je conçois et réalise des sites web depuis dix ans. Aujourd'hui, je les construis avec Astro, Tailwind CSS et TypeScript, les outils avec lesquels ce site est fait.",
        "Je travaille seul : vous parlez donc à la personne qui fait le travail, de la première conversation jusqu'à la mise en ligne de votre site.",
        'Je suis basé à Bristol et je travaille avec des clients du monde entier, par email, téléphone et visio.',
      ],
    },
    how: {
      eyebrow: 'Comment je travaille',
      title: 'Ce que chaque site que je réalise obtient',
      items: [
        {
          icon: 'zap',
          title: 'Des pages rapides',
          body: "Les pages se chargent vite sur tous les téléphones et toutes les connexions. Je n'ajoute de scripts que si une page en a besoin, et je vérifie chaque site avec Lighthouse.",
        },
        {
          icon: 'users',
          title: 'Fait pour tout le monde',
          body: "Un texte lisible, des boutons faciles à atteindre et des pages qui fonctionnent au clavier ou avec un lecteur d'écran.",
        },
        {
          icon: 'wrench',
          title: 'Facile à entretenir',
          body: 'Un code propre sur Astro 7 et Tailwind CSS 4, pour que le site soit facile à modifier et à tenir à jour.',
        },
      ],
    },
    tools: {
      eyebrow: "Les outils que j'utilise",
      title: 'Les outils derrière mon travail',
    },
  },
  contact: {
    hero: {
      badge: 'Démarrer un projet',
      title: 'Parlez-moi de votre nouveau projet',
      description:
        "J'aimerais avoir de vos nouvelles. Envoyez un message avec le formulaire ci-dessous, ou contactez-moi par l'un des autres canaux.",
    },
    form: {
      title: 'Détails du projet',
      submit: 'Envoyer le message',
      success: 'Merci, votre message est en route. Je vous réponds sous un jour ouvré.',
      nameLabel: 'Votre nom',
      emailLabel: 'Adresse e-mail',
      namePlaceholder: 'Marie Dupont',
      emailPlaceholder: 'claire@exemple.fr',
      subjectPlaceholder: 'Un nouveau site web',
      messagePlaceholder: 'Parlez-moi de votre projet…',
    },
    map: {
      ariaLabel: "Carte indiquant l'emplacement de {name}",
      placeholderTitle: 'Où nous trouver',
    },
    other: {
      title: 'Autres canaux',
      lead: 'Vous préférez un contact direct ? Choisissez ce qui vous convient le mieux.',
      email: 'E-mail',
      emailNote: 'Écrivez-moi',
      socialNote: 'Suivez-moi',
      github: 'GitHub',
      linkedin: 'LinkedIn',
    },
  },
  // The search page's line and its field: the whole site, not only articles.
  search: {
    description: 'Recherchez sur ce site.',
    placeholder: 'Rechercher sur ce site…',
    topicsBadge: 'Sujets',
    topicsTitle: 'Parcourir par sujet',
    topicsLead: 'De quoi parlent les articles et les projets.',
    filterLabel: 'Afficher',
    filterAll: 'Tout',
    filterPosts: 'Articles',
    filterProjects: 'Projets',
    filterPages: 'Pages',
    typePost: 'Article',
    typeProject: 'Projet',
    typePage: 'Page',
  },
};

export default fr;
