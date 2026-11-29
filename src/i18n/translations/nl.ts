/** Dutch: the site copy (en.ts) and Velocity's UI strings (ui.ts → en), translated. */
import type { UIStrings } from '../ui';
import type { SiteStrings } from './en';

const nl: SiteStrings & UIStrings = {
  site: {
    tagline: 'Een gratis Astro-thema voor de website van een webdesigner of een studio.',
  },

  meta: {
    newsletter: {
      title: 'Bevestig je aanmelding',
      description: 'Bevestig dat je nieuwe berichten per e-mail wilt ontvangen.',
    },
    blog: { title: 'Blog', description: 'Zo richt je Astro Rocket in en maak je het tot je eigen site.' },
    services: {
      title: 'Diensten — webdesign, -development en -optimalisatie',
      description:
        'Freelance webdesign, -development en -optimalisatie: strakke, razendsnelle Astro-websites op maat. Een gratis eerste gesprek, één helder voorstel, één vaste prijs.',
    },
    projects: {
      title: 'Projecten',
      description: 'Geselecteerd werk: websites, tools en opensourceprojecten.',
    },
    home: {
      title: "Gratis Astro 7-thema voor ontwerpers en studio's",
      description:
        "Astro Rocket: een gratis Astro 7-thema voor de website van een webdesigner of een studio, met diensten, projecten, een blog, 8 kleurthema's en een donkere modus.",
    },
    about: {
      title: 'Over Astro Rocket',
      description:
        "Wat Astro Rocket is en hoe het is gebouwd: een gratis Astro 7-thema op Velocity 2, met 8 kleurthema's, 4 lettertypecombinaties en een donkere modus.",
    },
    contact: {
      title: 'Contact',
      description: 'Begin je aan iets nieuws? Vertel me over je project, dan neem ik contact met je op.',
    },
  },

  form: {
    tooMany: 'Te veel pogingen vanaf je verbinding. Probeer het over een minuut opnieuw.',
    confirmSent: 'Bijna klaar: kijk in je inbox en klik op de link in de e-mail om te bevestigen.',
    name: 'Naam',
    email: 'E-mail',
    emailAddress: 'E-mailadres',
    subject: 'Onderwerp',
    message: 'Bericht',
    submit: 'Versturen',
    sending: 'Bezig met versturen...',
    sent: 'Bericht verstuurd!',
    sendFailed: 'Bericht versturen mislukt. Probeer het opnieuw.',
    genericError: 'Er ging iets mis',
    invalidEmail: 'Vul een geldig e-mailadres in',
    emailPlaceholder: 'Vul je e-mailadres in',
    subscribe: 'Abonneren',
    subscribing: 'Bezig met abonneren...',
    subscribed: 'Bedankt voor je aanmelding!',
    subscribeFailed: 'Aanmelden mislukt. Probeer het opnieuw.',
    errors: {
      nameTooShort: 'Naam moet minstens 2 tekens hebben',
      nameTooLong: 'Naam mag hoogstens 100 tekens hebben',
      invalidEmail: 'Vul een geldig e-mailadres in',
      subjectTooLong: 'Onderwerp mag hoogstens 200 tekens hebben',
      messageTooShort: 'Bericht moet minstens 10 tekens hebben',
      messageTooLong: 'Bericht mag hoogstens 5000 tekens hebben',
    },
    validation: {
      required: 'Vul dit veld in.',
      email: 'Vul een e-mailadres in, zoals naam@voorbeeld.nl.',
      url: 'Vul een webadres in, zoals https://voorbeeld.nl.',
      tooShort: 'Gebruik minstens {min} tekens (je hebt er {count}).',
      tooLong: 'Gebruik hoogstens {max} tekens (je hebt er {count}).',
      rangeUnderflow: 'Vul {min} of meer in.',
      rangeOverflow: 'Vul {max} of minder in.',
    },
  },

  a11y: {
    pauseMotion: 'Pauzeer de bewegende rij',
    playMotion: 'Speel de bewegende rij af',
    skipToContent: 'Naar de inhoud',
    mainNav: 'Hoofdnavigatie',
    mobileNav: 'Mobiele navigatie',
    toggleMenu: 'Menu openen of sluiten',
    toggleTheme: 'Thema wisselen',
    breadcrumb: 'Kruimelpad',
    languageSwitcher: 'Kies taal',
    togglePassword: 'Wachtwoord tonen of verbergen',
    loading: 'Laden',
    close: 'Sluiten',
    dismiss: 'Negeren',
    previous: 'Vorige',
    next: 'Volgende',
    error: 'Fout',
    slideLabel: '{n} van {total}',
    slideStatus: 'Dia {n} van {total}',
    goToSlide: 'Ga naar dia {n}',
    slides: "Dia's",
    carousel: 'carrousel',
    slide: 'dia',
  },

  video: {
    watchOn: 'Bekijk op YouTube',
  },

  comments: {
    title: 'Reacties',
    requiresJs: 'Voor de reacties is JavaScript nodig.',
    loadError: 'De reacties konden niet worden geladen. Probeer het later opnieuw.',
  },

  contactMail: {
    subject: 'Bericht van {name} via {site}',
    via: 'Verstuurd met het contactformulier op {site}. Beantwoord deze e-mail om te reageren.',
  },

  newsletterMail: {
    subject: 'Bevestig je aanmelding bij {site}',
    intro: 'Bevestig dat je een e-mail van {site} wilt ontvangen als er een nieuw bericht verschijnt.',
    button: 'Bevestig mijn aanmelding',
    ignore: 'Heb je hier niet om gevraagd? Negeer deze e-mail dan: je adres wordt niet toegevoegd.',
  },

  newsletterPage: {
    eyebrow: 'Nieuwsbrief',
    title: 'Bevestig je aanmelding',
    text: 'Klik op de knop om te bevestigen dat je nieuwe berichten per e-mail wilt ontvangen.',
    button: 'Bevestigen',
    done: 'Aanmelding bevestigd',
    doneText: 'Bedankt. Je krijgt een e-mail als er een nieuw bericht verschijnt.',
    expired: 'Deze link is verlopen of ongeldig. Meld je opnieuw aan op de blog om een nieuwe link te krijgen.',
    failed: 'Er ging iets mis. Probeer het later opnieuw.',
    busy: 'Te veel pogingen vanaf je verbinding. Probeer het over een minuut opnieuw.',
    back: 'Naar de blog',
  },

  announcement: {
    label: 'Aankondiging',
    first: {
      tag: 'Nieuw',
      title: 'Astro Rocket 3.0',
      text: "Een nieuw ontwerp op Velocity 2, met 8 kleurthema's en 4 lettertypecombinaties.",
    },
  },

  footer: {
    pages: "Pagina's",
    theme: 'Het thema',
    components: 'Componenten',
    license: 'Licentie',
    /** "Gemaakt met Astro Rocket door Hans Martens". */
    creditWith: 'Gemaakt met',
    creditBy: 'door',
    backToTop: 'Terug naar boven',
    rights: '© {year} {name}. Alle rechten voorbehouden.',
    builtWith: 'Gemaakt met Velocity',
  },

  blog: {
    toc: 'Op deze pagina',
    title: 'Blog',
    minRead: '{minutes} min lezen',
    description: 'Nieuwste artikelen en updates',
    allPosts: 'Alle berichten',
    updated: 'Bijgewerkt op {date}',
    featured: 'Uitgelicht',
    readMore: 'Lees meer',
    relatedPosts: 'Gerelateerde berichten',
    share: 'Delen:',
    shareOn: 'Delen op {network}',
    copyLink: 'Link kopiëren',
    linkCopied: 'Link gekopieerd',
    backToBlog: 'Terug naar de blog',
    noPosts: 'Nog geen berichten',
    noPostsHint: 'Kom binnenkort terug voor nieuwe artikelen.',
    latest: 'Nieuwste artikelen',
    subscribeTitle: 'Abonneren',
    subscribeText: 'Ontvang de nieuwste artikelen en updates in je inbox.',
  },

  nav: {
    home: 'Home',
    navigate: 'Navigatie',
    services: 'Diensten',
    projects: 'Projecten',
    letsTalk: 'Neem contact op',
    github: 'Astro Rocket op GitHub',
    blog: 'Blog',
    about: 'Over',
    contact: 'Contact',
    components: 'Componenten',
    search: 'Zoeken',
    features: 'Functies',
    docs: 'Documentatie bekijken',
  },

  colors: {
    label: 'Kleurthema',
    blue: 'Blauw',
    sky: 'Hemelsblauw',
    cyan: 'Cyaan',
    teal: 'Blauwgroen',
    emerald: 'Smaragd',
    indigo: 'Indigo',
    violet: 'Violet',
    purple: 'Paars',
  },

  home: {
    hero: {
      badge: 'Beschikbaar voor nieuwe projecten',
      title: 'Astro Rocket —',
      titleAccent: 'Webdesigner & -developer',
      titleEnd: '',
      typing: ['Webdeveloper', 'Webdesigner', 'Webdesigner & -developer'],
      typingEnd: '',
      lead: "Een gratis, snel Astro 7-thema voor de website van een designer of een studio: diensten, projecten, een blog en 8 kleurthema's waartussen je bezoekers kunnen wisselen.",
      primary: 'Download op GitHub',
      secondary: 'Bekijk de projecten',
    },
    stack: {
      label: 'Gebouwd met',
      items: [
        'Astro 7',
        'Velocity 2.7',
        'Tailwind CSS 4',
        'TypeScript',
        'MDX',
        'React 19-eilanden',
        'Lucide-iconen',
        'Zoeken met Pagefind',
        'Tests met Playwright en axe',
      ],
    },
    services: {
      eyebrow: 'Wat ik doe',
      title: 'Ontwerpen, bouwen,',
      titleAccent: 'optimaliseren.',
      lead: 'Elk project krijgt alle drie de diensten.',
      design: {
        title: 'Webdesign',
        text: 'Interfaces die vanzelf spreken. Lay-outs afgestemd op je content, je merk en hoe mensen echt lezen op een scherm.',
      },
      development: {
        title: 'Webdevelopment',
        text: 'Sites die lang meegaan. Astro, Tailwind en een heldere opbouw: snel op dag één, makkelijk te onderhouden op dag 500.',
      },
      optimisation: {
        title: 'Weboptimalisatie',
        text: 'SEO, Core Web Vitals en toegankelijkheid, vanaf dag één ingebouwd, zodat je site goed vindbaar is, vlot laadt en voor iedereen werkt.',
      },
      colors: {
        label: "Kleurthema's",
        value: '8',
        text: 'Kies er een met de kleurstalen in de header.',
      },
    },
    work: {
      eyebrow: 'Geselecteerd werk',
      title: 'Projecten die ik heb',
      titleAccent: 'gebouwd',
    },
    quote: {
      text: 'De nieuwe site ging op tijd live en haalde elk doel dat we hadden gesteld. De prestaties zijn enorm verbeterd: de laadtijden gingen omlaag en de reacties van onze klanten zijn overweldigend positief.',
      name: 'Alex Morgan',
      role: 'Oprichter, Bright Studio',
    },
    cta: {
      title: 'Laten we praten over',
      titleAccent: 'wat je nodig hebt',
      lead: 'Het eerste gesprek is gratis en informatief, zonder verplichtingen. En van het eerste gesprek tot de oplevering heb je met mij te maken.',
      primary: 'Stuur een bericht',
    },
  },

  services: {
    eyebrow: 'Diensten',
    title: 'Webdesign, webdevelopment',
    titleAccent: 'en optimalisatie',
    lead: 'Drie diensten, één product: een strakke, razendsnelle Astro-website op maat waar je met trots je naam onder zet.',
    included: 'Wat je krijgt',
    design: {
      eyebrow: 'Design',
      title: 'Webdesign',
      p1: 'Webdesign is hoe je website eruitziet en aanvoelt: de lay-out, de kleuren, de afbeeldingen en de manier waarop bezoekers hun weg vinden.',
      p2: 'Ik ontwerp elke website rond je bedrijf — je merk, je content en de klanten die je wilt bereiken — zodat hij een sterke eerste indruk maakt en mensen direct naar de kern leidt. Strak, modern en gemaakt voor elk scherm, van een desktopmonitor tot een telefoon.',
      items: [
        {
          lead: 'Een eigen ontwerp',
          text: 'afgestemd op je bedrijf, je merk en de klanten die je wilt bereiken.',
        },
        {
          lead: 'Een sterke eerste indruk',
          text: 'een strakke, moderne uitstraling die mensen meteen laat zien wie je bent zodra je pagina opent.',
        },
        {
          lead: 'Heldere navigatie',
          text: 'een lay-out die bezoekers direct leidt naar wat voor hen belangrijk is.',
        },
        {
          lead: 'Een ontwerp voor elk scherm',
          text: 'ziet er mooi uit en werkt goed op telefoon, tablet en desktop.',
        },
        {
          lead: 'Je content op zijn best',
          text: 'je teksten en afbeeldingen in een lay-out die ze prettig leesbaar en mooi om te zien maakt.',
        },
      ],
      cta: 'Bespreek een designproject',
    },
    development: {
      eyebrow: 'Development',
      title: 'Webdevelopment',
      p1: 'Webdevelopment is het bouwen van je website: het ontwerp omzetten in de code die in de browser van je bezoeker draait.',
      p2: 'Ik bouw met Astro, een modern framework waarop enkele van de snelste websites online draaien. Daardoor laadt je site snel, is hij veilig en blijft hij jarenlang makkelijk te onderhouden. En hij is vanaf dag één van jou: de code, het domein en de hosting staan allemaal op jouw naam.',
      items: [
        {
          lead: 'Een razendsnelle website',
          text: 'gebouwd met Astro, het framework achter enkele van de snelste websites online.',
        },
        {
          lead: 'Een veilige, betrouwbare website',
          text: 'een die veilig blijft en blijft werken, jaar na jaar.',
        },
        {
          lead: 'Volledig eigendom',
          text: 'de code, het domein en de hosting vanaf dag één op jouw naam.',
        },
        {
          lead: 'Zorg na de lancering',
          text: 'met het maandelijkse onderhoudsplan blijft je website bijgewerkt en veilig, terwijl jij je bedrijf runt.',
        },
        {
          lead: 'Ruimte om te groeien',
          text: "ruimte om nieuwe pagina's en functies toe te voegen wanneer je bedrijf ze nodig heeft.",
        },
      ],
      cta: 'Bekijk recente projecten',
    },
    optimisation: {
      eyebrow: 'Optimalisatie',
      title: 'Weboptimalisatie',
      p1: 'Weboptimalisatie is het werk dat je website laat presteren: snel laden, goed vindbaar zijn in zoekmachines en werken voor iedereen.',
      p2: 'Snelheid, SEO en toegankelijkheid bouw ik in vanaf de allereerste regel, niet achteraf. Zo kan Google je website makkelijk vinden en begrijpen, opent hij snel voor elke bezoeker en kan iedereen die erop terechtkomt hem gebruiken.',
      items: [
        {
          lead: 'Een website die Google en AI kunnen vinden',
          text: "zo gebouwd dat zoekmachines en AI-assistenten je pagina's kunnen lezen, begrijpen en aanbevelen.",
        },
        {
          lead: 'Snelheid op elk apparaat',
          text: "pagina's die snel blijven, ook op een telefoon of een tragere verbinding.",
        },
        {
          lead: 'Een website voor iedereen',
          text: 'toegankelijk voor elke bezoeker, met welk apparaat of welke beperking dan ook.',
        },
        {
          lead: 'Hoge prestatiescores',
          text: 'goede scores in de eigen snelheids- en kwaliteitstests van Google (Lighthouse).',
        },
        {
          lead: 'Optimalisatie vanaf dag één',
          text: 'snelheid, SEO en toegankelijkheid ingebouwd vanaf de allereerste regel.',
        },
      ],
      cta: 'Start een project',
    },
    process: {
      eyebrow: 'Zo werkt het',
      title: 'Zo verloopt een project',
      lead: 'Van je eerste bericht tot een live website.',
      steps: [
        {
          title: 'Eerste contact',
          body: 'Je stuurt een bericht via het contactformulier. Ik reageer binnen een werkdag, en we plannen een gratis, informatief gesprek over wat je nodig hebt. Zonder verplichtingen.',
        },
        {
          title: 'Voorstel',
          body: 'Na ons gesprek krijg je één helder document: wat ik bouw, wanneer het klaar is en de vaste prijs. Je beslist met alles op tafel.',
        },
        {
          title: 'Ontwerp en bouw',
          body: 'Ik werk in korte cycli. Je volgt de voortgang via een link naar de testversie en ziet je website vorm krijgen.',
        },
        {
          title: 'Lancering en support',
          body: 'Je website gaat live op je eigen domein en hosting, op jouw naam. Daarna blijf ik bereikbaar, en er is een maandelijks onderhoudsplan als je regelmatig updates wilt.',
        },
      ],
    },
    faq: {
      eyebrow: 'Vragen',
      title: 'Vragen en antwoorden',
      lead: 'Wat klanten vragen voordat we beginnen.',
      items: [
        {
          question: 'Wat kost een website?',
          answer:
            'Elk project krijgt één vaste prijs, afgesproken voordat we beginnen. Geen uurtarief, geen verrassingen achteraf. Uit het gratis gesprek — en de gratis check, als er al een website is — blijkt wat je project nodig heeft, en je krijgt de prijs in één helder voorstel.',
        },
        {
          question: 'Hoe lang duurt een project?',
          answer:
            'Dat hangt af van de omvang van de website. Het voorstel noemt de planning samen met de prijs, zodat je beide weet voordat we beginnen.',
        },
        {
          question: 'Wat gebeurt er met mijn huidige website?',
          answer:
            'Die blijft online tot de nieuwe klaar is. Je content, je webadres en je posities in Google gaan mee. Ik bekijk je huidige website vóór ons eerste gesprek, zodat je vanaf het begin duidelijke antwoorden krijgt.',
        },
        {
          question: 'Moet ik zelf hosting of een domein regelen?',
          answer:
            'Nee. Ik regel de hosting en het domein voor je, op je eigen naam. Heb je al een domein, dan houden we dat gewoon.',
        },
        {
          question: 'Moeten we elkaar persoonlijk ontmoeten?',
          answer:
            'Dat is niet nodig. De meeste projecten lopen volledig via telefoon, video en e-mail. Ik werk met klanten over de hele wereld, en tijdzones zijn zelden een probleem.',
        },
        {
          question: 'Ben je een bedrijf of een bureau?',
          answer:
            'Ik ben een eenmanszaak: een freelancer, geen bureau. Je werkt direct met degene die het werk doet, van het eerste gesprek tot de afgeronde website. Geen salesteam, geen accountmanagers, geen overdrachten.',
        },
        {
          question: 'Kan ik de website na de lancering zelf aanpassen?',
          answer:
            'Je kunt je wijzigingen gewoon naar mij sturen; daar is het maandelijkse onderhoudsplan precies voor. Wil je de website zelf bewerken, zeg dat dan in het eerste gesprek, dan richt ik de site daarvoor in.',
        },
        {
          question: 'Bouw je ook webshops?',
          answer:
            'Nee. Grote webshops zijn het enige wat ik niet bouw. Al het andere waarvoor een Astro-website op maat nodig is, bouw ik wel: vertel me in het eerste gesprek wat je in gedachten hebt, en ik zeg je eerlijk of ik er de juiste bouwer voor ben.',
        },
        {
          question: 'Is de website echt van mij?',
          answer:
            'Helemaal. Het domein, de hosting en de code staan vanaf dag één op jouw naam. Wil je ooit verder, dan neem je alles mee: je zit nergens aan vast.',
        },
        {
          question: 'Wat als er na de lancering iets kapotgaat?',
          answer:
            'Er kan weinig kapotgaan: de website heeft geen plug-ins en geen database die kan uitvallen. En ik blijf bereikbaar na de lancering; voor regelmatige updates en monitoring is er het maandelijkse onderhoudsplan.',
        },
      ],
    },
  },

  projects: {
    eyebrow: 'Geselecteerd werk',
    title: 'Projecten die ik heb',
    titleAccent: 'gebouwd',
    lead: 'Werk waar ik het meest trots op ben.',
    view: 'Bekijk project',
    source: 'Bekijk de broncode',
    live: 'Bezoek de site',
    back: 'Terug naar projecten',
    more: 'Meer projecten',
    all: 'Alle projecten',
    year: 'Jaar',
    role: 'Rol',
    client: 'Klant',
    services: 'Diensten',
    empty: 'Geen projecten gevonden.',
  },

  closing: {
    title: 'Laten we praten over',
    titleAccent: 'wat je nodig hebt',
    lead: 'Het eerste gesprek is gratis en informatief, zonder verplichtingen. En van het eerste gesprek tot de oplevering heb je met mij te maken.',
    primary: 'Stuur een bericht',
  },

  blogPage: {
    eyebrow: 'Blog',
    title: 'Notities en',
    titleAccent: 'handleidingen',
    lead: 'Zo richt je Astro Rocket in en maak je het tot je eigen site.',
    tags: 'Tags',
    all: 'Alle berichten',
    tagTitle: 'Berichten met de tag',
    keepReading: 'Lees verder',
  },

  about: {
    eyebrow: 'Over',
    title: 'Astro Rocket,',
    titleAccent: 'gebouwd op Velocity',
    lead: 'Een gratis opensource Astro 7-thema voor de website van een webdesigner of een studio.',
    get: {
      eyebrow: 'Wat je krijgt',
      title: 'Alles wat een website nodig heeft',
      lead: "De pagina's, de componenten en de instellingen staan al klaar. Jij zorgt voor de teksten en de afbeeldingen.",
      items: [
        {
          icon: 'component',
          title: '70 componenten en secties',
          text: 'De designsysteemcomponenten en paginasecties van Velocity, elk live getoond met de code op de componentenpagina.',
        },
        {
          icon: 'layout-template',
          title: "Pagina's om mee te beginnen",
          text: 'Home, diensten, projecten, blog, over, contact, zoeken en 404, ontworpen en responsive.',
        },
        {
          icon: 'palette',
          title: "8 kleurthema's",
          text: 'Bezoekers kiezen de kleur in de header, en de hele site past zich aan. Met lichte en donkere modus.',
        },
        {
          icon: 'type',
          title: '4 lettertypecombinaties',
          text: 'Kies een combinatie met één instelling. Alleen de gekozen lettertypen komen in de site, en de site serveert ze zelf.',
        },
        {
          icon: 'book-open',
          title: 'Een blog',
          text: 'Berichten in Markdown of MDX, een RSS-feed en gerelateerde berichten onder elk bericht.',
        },
        {
          icon: 'image',
          title: 'Projecten met galerijen',
          text: 'Een kaart per project en een pagina met de afbeeldingen of een galerij, de feiten en het verhaal.',
        },
        {
          icon: 'search',
          title: 'Zoeken op de site',
          text: 'Een statische zoekindex die bij het bouwen van de site wordt gemaakt, zonder zoekserver.',
        },
        {
          icon: 'shield-check',
          title: 'Veilig en toegankelijk',
          text: 'Een strikte Content Security Policy en toegankelijkheidstests op elke pagina, in lichte en donkere modus.',
        },
        {
          icon: 'server',
          title: 'Formulieren en deploys',
          text: 'Contact- en nieuwsbriefformulieren via Astro Actions, en deploys naar Vercel, Netlify, Cloudflare of een Node-server.',
        },
      ],
    },
    principles: {
      eyebrow: 'Ontwerpprincipes',
      title: 'Bewust gebouwd',
      lead: 'Elke keuze in Astro Rocket komt voort uit dezelfde drie principes.',
      items: [
        {
          icon: 'zap',
          title: 'Prestaties eerst',
          text: "Pagina's zijn statische HTML. JavaScript laadt alleen waar een component het nodig heeft.",
        },
        {
          icon: 'award',
          title: 'Ontwikkelaarservaring',
          text: 'Overal TypeScript, de instellingen in één bestand, en componenten die je op elke pagina kunt plaatsen.',
        },
        {
          icon: 'rocket',
          title: 'Modern vanaf de basis',
          text: 'Astro 7, Tailwind CSS 4 en Velocity 2, met een heldere structuur die makkelijk uit te breiden is.',
        },
      ],
    },
    faq: {
      eyebrow: 'Goed om te weten',
      title: 'Vragen en antwoorden',
      lead: 'Wat mensen vragen voordat ze beginnen.',
      items: [
        {
          question: 'Is het gratis te gebruiken?',
          answer: 'Ja. Astro Rocket heeft een MIT-licentie: gebruik het voor persoonlijke en commerciële projecten.',
        },
        {
          question: 'Wat kan ik bouwen met Astro Rocket?',
          answer:
            'De website van een designer of een studio: diensten, projecten en een blog. De componenten en secties passen ook bij veel andere sites die om content draaien.',
        },
        {
          question: 'Hoe verander ik de kleur?',
          answer:
            "Zet color in src/config/rocket.config.mjs op een van de acht thema's. Met colorSwitch aan kunnen bezoekers in de header nog een andere kiezen.",
        },
        {
          question: 'Hoe verander ik de lettertypen?',
          answer:
            'Zet font in src/config/rocket.config.mjs op studio, editorial, grotesk of geometric.',
        },
        {
          question: 'Wat is Velocity?',
          answer:
            'De Astro-starter van Southwell Media waarop Astro Rocket is gebouwd. Velocity levert de componenten, de Content Security Policy, de formulieren en de tests.',
        },
        {
          question: 'Waar meld ik bugs of stel ik functies voor?',
          answer: 'In de issues op GitHub.',
        },
      ],
    },
    open: {
      eyebrow: 'Open source',
      title: 'In het openbaar gebouwd',
      lead: 'Astro Rocket is gratis, open source en heeft een MIT-licentie. Bekijk de code, open een issue, of clone het en ga bouwen.',
      button: 'Bekijk op GitHub',
      cards: [
        {
          title: 'Gemaakt door Hans Martens',
          text: 'Ontworpen en gebouwd door Hans Martens, op Velocity van Southwell Media.',
        },
        {
          title: 'MIT-licentie',
          text: 'Gratis te gebruiken in persoonlijke en commerciële projecten.',
        },
        {
          title: 'Onderhouden',
          text: 'Bijgewerkt bij nieuwe releases van Astro.',
        },
      ],
    },
    closing: {
      title: 'Klaar om te',
      titleAccent: 'bouwen?',
      lead: 'Clone Astro Rocket, kies een kleur en een lettertypecombinatie, en maak het tot je eigen site.',
      button: 'Download op GitHub',
    },
  },

  contact: {
    eyebrow: 'Start een project',
    title: 'Vertel me over je',
    titleAccent: 'nieuwe project',
    lead: 'Ik hoor graag van je. Stuur een bericht met het formulier, of gebruik een van de andere kanalen.',
    form: {
      title: 'Over je project',
      submit: 'Verstuur bericht',
      success: 'Bedankt voor je bericht! Ik neem snel contact met je op.',
      nameLabel: 'Je naam',
      emailLabel: 'E-mailadres',
      namePlaceholder: 'Je naam',
      emailPlaceholder: 'naam@voorbeeld.nl',
      subjectPlaceholder: 'Waar gaat het over?',
      messagePlaceholder: 'Vertel me over je project…',
    },
    channels: {
      title: 'Andere kanalen',
      lead: 'Liever direct contact? Kies wat voor jou het beste werkt.',
      email: 'E-mail',
      github: 'GitHub',
      linkedin: 'LinkedIn',
    },
  },

  media: {
    photo: 'Foto',
    placeholder: 'Plaatshouder voor afbeelding: {name}',
    play: 'Video afspelen: {title}',
    playsFrom: 'Speelt af via {provider}',
  },

  sections: {
    rating: 'Beoordeeld met {rating} van 5',
    day: 'Dag',
    hours: 'Openingstijden',
  },

  search: {
    title: 'Zoeken',
    description: "Doorzoek artikelen en pagina's.",
    label: 'Doorzoek de site',
    placeholder: "Zoek in artikelen en pagina's…",
    resultOne: '1 resultaat voor “{query}”',
    resultMany: '{count} resultaten voor “{query}”',
    noResults: 'Geen resultaten voor “{query}”',
    unavailable: 'Zoeken werkt na een productiebuild (pnpm build && pnpm preview).',
  },

  notFound: {
    title: 'Pagina niet gevonden',
    description: 'De pagina die je zoekt bestaat niet.',
    heading: 'Je lijkt van koers te zijn geraakt',
    text: 'De pagina die je zoekt is verplaatst, verwijderd of heeft nooit bestaan.',
    backHome: 'Terug naar home',
    browseBlog: 'Bekijk de blog',
    quickLinks: 'Snelle links:',
  },

  starter: {
    title: 'Welkom',
    heading: 'Welkom bij',
    description: 'Je nieuwe Astro-site is klaar. Bewerk deze pagina in {file}.',
    agent: 'Of vraag je AI-codeassistent: “Richt deze site in voor mijn bedrijf.”',
    readBlog: 'Lees de blog',
    astroDocs: 'Astro-documentatie',
  },
};

export default nl;
