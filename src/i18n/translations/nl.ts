/**
 * Site copy — Dutch. A translation of en.ts: same keys, in the same order.
 * Velocity's ui.ts doesn't translate Dutch, so its strings are here too.
 */
import type { UIStrings } from '../ui';
import type { SiteStrings } from './en';

const nl: SiteStrings & UIStrings = {
  site: {
    tagline: 'Changelogs en roadmaps voor softwareteams',
  },
  meta: {
    portfolio: {
      title: 'Gratis open-source Astro 7 thema',
      description: 'Een gratis, razendsnel en productieklaar Astro 7-thema voor webdesigners en -developers.',
    },
    newsletter: {
      title: 'Bevestig je aanmelding',
      description: 'Bevestig dat je nieuwe berichten per e-mail wilt ontvangen.',
    },
    contact: {
      title: 'Contact',
      description:
        'Begin je iets nieuws? Vertel me over je project, dan hoor je binnen één werkdag van me.',
    },
  },
  announcement: {
    label: 'Aankondiging',
    first: {
      tag: 'Nieuw',
      title: 'Astro Rocket v3.1',
      text: 'Haal het op GitHub en geef het thema een ster',
    },
    docs: { title: 'Docs', text: 'Hoe je Astro Rocket installeert en eigen maakt.' },
  },
  nav: {
    navigate: 'Navigatie',
    getInTouch: 'Neem contact op',
    projects: 'Projecten',
    services: 'Diensten',
    github: 'Astro Rocket op GitHub',
    home: 'Home',
    blog: 'Blog',
    about: 'Over mij',
    contact: 'Contact',
    components: 'Componenten',
    search: 'Zoeken',
    features: 'Functies',
    docs: 'Documentatie',
  },
  // The palette button in the header (site/ColorToggle.astro): its label says
  // what a click does.
  colourSwitch: {
    to: {
      violet: 'Kleur wisselen naar violet',
      blue: 'Kleur wisselen naar blauw',
      emerald: "Kleur wisselen naar smaragd",
    },
  },
  footer: {
    backToTop: 'Terug naar boven',
    creditWith: 'Gemaakt met',
    creditBy: 'door',
    builtOn: '{theme} is gebouwd op',
    navigation: 'Navigatie',
    contactMe: 'Neem contact op',
    findMe: 'Vind mij',
    theme: 'Het thema',
    license: 'Licentie',
    rights: '© {year} {name}. Alle rechten voorbehouden.',
    builtWith: 'Gemaakt met Velocity',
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
    noResults: 'Geen resultaten',
    chooseOption: 'Kies een optie uit de lijst.',
    showOptions: 'Opties tonen',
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
  contactMail: {
    subject: 'Bericht van {name} via {site}',
    via: 'Verstuurd met het contactformulier op {site}. Beantwoord deze e-mail om te reageren.',
  },
  newsletterMail: {
    subject: 'Bevestig je aanmelding bij {site}',
    intro:
      'Bevestig dat je een e-mail van {site} wilt ontvangen als er een nieuw bericht verschijnt.',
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
    expired:
      'Deze link is verlopen of ongeldig. Schrijf je opnieuw in onderaan een willekeurige pagina om een nieuwe link te krijgen.',
    failed: 'Er ging iets mis. Probeer het later opnieuw.',
    busy: 'Te veel pogingen vanaf je verbinding. Probeer het over een minuut opnieuw.',
    back: 'Naar de blog',
  },
  privacy: {
    badge: 'Privacy',
    title: 'Privacy',
    description: 'Wat deze website met je persoonsgegevens doet, en je rechten.',
    lead: 'Wat deze website verzamelt, waarom, en wat ermee gebeurt.',
    updated: 'Laatst bijgewerkt: {date}',
    link: 'Privacy',
  },
  comments: {
    title: 'Reacties',
    requiresJs: 'Voor de reacties is JavaScript nodig.',
    loadError: 'De reacties konden niet worden geladen. Probeer het later opnieuw.',
  },
  servicesPage: {
    meta: {
      title: 'Diensten — webdesign, -development, -optimalisatie en -onderhoud',
      description:
        'Freelance webdesign, -development, -optimalisatie en -onderhoud: strakke, razendsnelle Astro-websites op maat. Een gratis eerste gesprek, één helder voorstel, één vaste prijs.',
    },
    includedLabel: 'Wat je krijgt',
    hero: {
      badge: 'Diensten',
      titleLead: 'Webdesign, webdevelopment,',
      titleHighlight: 'optimalisatie en onderhoud',
      description:
        'Vier diensten, één product: een strakke, razendsnelle Astro-website op maat waar je met trots je naam onder zet.',
      jumpNav: 'De vier diensten',
      jumpLabels: ['Webdesign', 'Webdevelopment', 'Weboptimalisatie', 'Webonderhoud'],
    },
    design: {
      badge: 'Design',
      heading: 'Webdesign',
      paragraphs: [
        'Webdesign is hoe je website eruitziet en aanvoelt: de lay-out, de kleuren, de afbeeldingen en de manier waarop bezoekers hun weg vinden.',
        'Ik ontwerp elke website rond je bedrijf — je merk, je content en de klanten die je wilt bereiken — zodat hij een sterke eerste indruk maakt en mensen direct naar de kern leidt. Strak, modern en gemaakt voor elk scherm, van een desktopmonitor tot een telefoon.',
      ],
      included: [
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
      ctaLabel: 'Bespreek een designproject',
    },
    development: {
      badge: 'Development',
      heading: 'Webdevelopment',
      paragraphs: [
        'Webdevelopment is het bouwen van je website: het ontwerp omzetten in de code die in de browser van je bezoeker draait.',
        'Ik bouw met Astro, een modern framework waarop enkele van de snelste websites online draaien. Daardoor laadt je site snel, is hij veilig en blijft hij jarenlang makkelijk te onderhouden. En hij is vanaf dag één van jou: de code, het domein en de hosting staan allemaal op jouw naam.',
      ],
      included: [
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
      ctaLabel: 'Bekijk recente projecten',
    },
    performance: {
      badge: 'Optimalisatie',
      heading: 'Weboptimalisatie',
      paragraphs: [
        'Weboptimalisatie is het werk dat je website laat presteren: snel laden, goed vindbaar zijn in zoekmachines en werken voor iedereen.',
        'Snelheid, SEO en toegankelijkheid bouw ik in vanaf de allereerste regel, niet achteraf. Zo kan Google je website makkelijk vinden en begrijpen, opent hij snel voor elke bezoeker en kan iedereen die erop terechtkomt hem gebruiken.',
      ],
      included: [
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
      ctaLabel: 'Start een project',
    },
    maintenance: {
      badge: "Onderhoud",
      heading: "Webonderhoud",
      paragraphs: [
        "Webonderhoud is de zorg die je website na de lancering nodig heeft: veilig houden, up-to-date houden en laten werken zoals het hoort.",
        "Ik onderhoud wat ik heb gebouwd, en houd alles veilig en up-to-date bij elke nieuwe versie van Astro. Met het maandelijkse onderhoudsplan blijft je website werken terwijl jij je bedrijf runt.",
      ],
      included: [
        {
          lead: "Up-to-date met Astro",
          text: "elke nieuwe versie van Astro in je website doorgevoerd.",
        },
        {
          lead: "Een veilige website",
          text: "alles veilig, jaar na jaar.",
        },
        {
          lead: "Onderhouden door de maker",
          text: "wie je website heeft gebouwd, onderhoudt hem ook.",
        },
        {
          lead: "Het maandelijkse onderhoudsplan",
          text: "je updates en wijzigingen geregeld, zodat jij er niet aan hoeft te denken.",
        },
        {
          lead: "Iemand om te vragen",
          text: "ik blijf bereikbaar na de lancering, voor elke vraag over je website.",
        },
      ],
      ctaLabel: "Vraag naar het onderhoudsplan",
    },
    process: {
      badge: 'Zo werkt het',
      heading: 'Zo verloopt een project',
      lead: 'Van je eerste bericht tot een live website.',
      steps: [
        {
          title: 'Eerste contact',
          description:
            'Je stuurt een bericht via het contactformulier. Ik reageer binnen een werkdag, en we plannen een gratis, informatief gesprek over wat je nodig hebt. Zonder verplichtingen.',
        },
        {
          title: 'Voorstel',
          description:
            'Na ons gesprek krijg je één helder document: wat ik bouw, wanneer het klaar is en de vaste prijs. Je beslist met alles op tafel.',
        },
        {
          title: 'Ontwerp en bouw',
          description:
            'Ik werk in korte cycli. Je volgt de voortgang via een link naar de testversie en ziet je website vorm krijgen.',
        },
        {
          title: 'Lancering en support',
          description:
            'Je website gaat live op je eigen domein en hosting, op jouw naam. Daarna blijf ik bereikbaar, en er is een maandelijks onderhoudsplan als je regelmatig updates wilt.',
        },
      ],
    },
    faq: {
      badge: 'Vragen',
      heading: 'Vragen en antwoorden',
      lead: 'Wat klanten vragen voordat we beginnen.',
      cards: [
        {
          icon: 'tag',
          title: 'Voordat we beginnen',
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
          ],
        },
        {
          icon: 'user',
          title: 'Samenwerken met mij',
          items: [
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
      ],
    },
    cta: {
      badge: 'Neem contact op',
      heading: 'Laten we het over jouw wensen hebben',
      description:
        'Het eerste gesprek is gratis en informatief, geheel vrijblijvend: per telefoon, video of e-mail. Je krijgt eerlijke antwoorden, en na het gesprek één helder voorstel met een planning en een vaste prijs.',
      primary: 'Stuur een bericht',
      secondary: 'Meer over mij',
    },
  },
  closingContact: {
    eyebrow: 'Neem contact op',
    title: 'Laten we het over jouw wensen hebben',
    lead: 'Het eerste gesprek is gratis en informatief, zonder verplichtingen. En van het eerste gesprek tot de oplevering heb je met mij te maken.',
    primary: 'Stuur een bericht',
    secondary: 'Bekijk de projecten',
    blog: 'Lees het blog',
  },
  portfolio: {
    hero: {
      shotAlt: 'De homepage van deze website op een laptop',
      badge: 'Beschikbaar voor nieuwe projecten',
      role: 'Webdesigner & -developer',
      lead: 'Ik ontwerp en bouw snelle, mooie websites met Astro, van de eerste schets tot de dag dat de site live gaat.',
      primary: 'Bekijk mijn werk',
      secondary: 'Neem contact op',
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
      eyebrow: 'Van ontwerp tot onderhoud',
      title: 'Wat ik doe',
      lead: 'Elk project krijgt alle vier de diensten.',
      learnMore: 'Meer weten',
      items: [
        {
          icon: 'layout',
          title: 'Webdesign',
          body: 'Interfaces die vanzelfsprekend aanvoelen. Lay-outs gevormd rond je content, je merk en hoe mensen echt lezen op een scherm.',
        },
        {
          icon: 'code',
          title: 'Webdevelopment',
          body: 'Sites die lang meegaan. Astro, Tailwind en een heldere opbouw: snel op dag één, makkelijk te onderhouden op dag 500.',
        },
        {
          icon: 'trending-up',
          title: 'Weboptimalisatie',
          body: 'SEO, Core Web Vitals en toegankelijkheid, vanaf dag één ingebouwd, zodat je site scoort, snel laadt en werkt voor elke bezoeker.',
        },
        {
          icon: 'wrench',
          title: 'Webonderhoud',
          body: 'Ik onderhoud wat ik heb gebouwd, en houd alles veilig en up-to-date bij elke nieuwe versie van Astro.',
        },
      ],
    },
    workWithMe: {
      eyebrow: 'Samenwerken',
      title: 'Laten we jouw website bouwen',
      lead: 'Wat je krijgt als we samenwerken.',
      cta: 'Lees mijn dienstenpagina',
      items: [
        {
          icon: 'palette',
          title: 'Custom design',
          body: 'Ontworpen rond je bedrijf, je content en je klanten.',
        },
        {
          icon: 'zap',
          title: 'Een razendsnelle website',
          body: "Pagina's die direct openen, op elke telefoon en elke verbinding.",
        },
        {
          icon: 'search',
          title: 'Gevonden door Google en AI',
          body: 'Elke pagina zo gebouwd dat zoekmachines en AI-assistenten hem goed lezen en klanten je vinden.',
        },
        {
          icon: 'shield-check',
          title: 'Geen onderhoud',
          body: 'Bijgehouden en beveiligd met het onderhoudsplan, zodat jij je op je bedrijf kunt richten.',
        },
      ],
    },
    work: {
      eyebrow: 'Geselecteerd werk',
      title: 'Projecten die ik heb gebouwd',
      all: 'Bekijk alle projecten',
    },
    quotes: {
      eyebrow: 'Aanbevelingen',
      title: 'Wat klanten zeggen',
      stars: '{n} van de 5 sterren',
      items: [
        {
          quote:
            'De nieuwe site ging op tijd live en haalde elk doel dat we hadden gesteld. De prestaties zijn enorm verbeterd: de laadtijden gingen omlaag en de reacties van onze klanten zijn overweldigend positief.',
          name: 'Alex Morgan',
          role: 'Oprichter, Bright Studio',
          label: 'Bright Studio',
          stars: 5,
        },
        {
          quote:
            'Helder van het eerste gesprek tot de uiteindelijke oplevering. De juiste vragen werden gesteld, we werden overal bij betrokken en het eindresultaat overtrof wat we ons hadden voorgesteld. Een aanrader zonder twijfel.',
          name: 'Sarah Chen',
          role: 'CEO, Luma Agency',
          label: 'Luma Agency',
          stars: 5,
        },
      ],
    },
    about: {
      eyebrow: 'Over mij',
      title: 'Designer, ontwikkelaar,',
      titleHighlight: 'en blogger.',
      body: 'Tien jaar praktijkervaring, gevestigd in Bristol en beschikbaar voor klanten wereldwijd. Ik bouw met Astro omdat het past bij hoe ik over het web denk: licht, doelgericht en gemaakt om lang mee te gaan.',
      body2: 'Op de blog deel ik de ideeën en keuzes die mijn werk vormgeven.',
      more: 'Meer over mij',
      statsIntro: 'Een paar dingen over mij.',
      years: '16',
      yearsLabel: 'jaar ervaring',
      astro: 'Bouwen met Astro',
      worldwide: 'Wereldwijd werkzaam',
      basedIn: 'Gevestigd in Bristol',
    },
    posts: {
      eyebrow: 'Van de blog',
      title: 'Uitgelicht',
      all: 'Bekijk alle berichten',
    },
  },
  projectsPage: {
    readMore: 'Bekijk het project',
    /** The gallery in a project's split hero (site/ProjectCarousel.astro). */
    gallery: {
      roledescription: 'galerij',
      slide: 'afbeelding',
      position: '{n} van {total}',
      previous: 'Vorige afbeelding',
      next: 'Volgende afbeelding',
      choose: 'Kies een afbeelding',
      goTo: 'Ga naar afbeelding {n}',
      label: '{title}: afbeeldingen',
      picture: 'Afbeelding {n} van {total}',
      show: 'Toon afbeelding {n}',
      video: 'Video {n} van {total}',
      showVideo: 'Toon de video',
      pause: 'Pauzeer de afbeeldingen',
      play: 'Speel de afbeeldingen af',
    },
    title: 'Projecten',
    description:
      'Geselecteerd werk — websites, tools en open-source projecten gebouwd door Astro Rocket.',
    heroBadge: 'Geselecteerd werk',
    heroDescription: 'Werk waar ik het meest trots op ben.',
    tags: 'Projecten per onderwerp',
    pageTitle: 'Projecten — Pagina {page}',
    pageDescription:
      'Pagina {page} van {total} — geselecteerd werk, tools en open-source projecten door Astro Rocket.',
    pageBadge: 'Pagina {page} van {total}',
    pagination: "Meer pagina's met projecten",
    tagTitle: '#{tag} — Projecten',
    tagDescription: 'Projecten met tag "{tag}".',
    tagBadge: 'Tag',
    tagCountOne: '{count} project met tag "{tag}".',
    tagCountOther: '{count} projecten met tag "{tag}".',
    tagBackToAll: 'Terug naar alle projecten',
    empty: 'Geen projecten gevonden.',
    back: 'Terug naar projecten',
    more: 'Meer projecten',
    allProjects: 'Alle projecten',
    facts: 'Over het project',
    client: 'Klant',
    category: 'Categorie',
    year: 'Jaar',
    services: 'Diensten',
    visit: 'Bezoek de site',
    code: 'Bekijk de code',
    cta: {
      badge: 'Neem contact op',
      heading: 'Laten we het over jouw wensen hebben',
      lead: 'Elke website die ik bouw is een eigen custom ontwerp, gemaakt met de zorg die je hier ziet. Vertel me wat je in gedachten hebt.',
      primary: 'Stuur een bericht',
      secondary: 'Meer over mij',
    },
    closing: {
      heading: 'Een project in gedachten?',
      lead: 'Of het nu een nieuwe build is of iets dat een frisse blik nodig heeft — ik hoor er graag over.',
    },
    categories: {
      all: 'Alle',
      website: 'Website',
      product: 'Product',
      'open-source': 'Open source',
    },
  },
  /** De zwevende balk onder een bericht (components/blog/ShareBar.astro). */
  shareBar: {
    label: 'Dit bericht delen',
    share: 'Delen',
    copy: 'De link kopiëren',
    copied: 'De link is gekopieerd.',
    shareOn: 'Delen op {network}',
  },
  blogPage: {
    readMore: 'Lees het artikel',
    description:
      'De Astro Rocket-blog: praktische gidsen voor het instellen, configureren en bouwen met het thema.',
    heroBadge: 'Alle berichten',
    heroDescription:
      'Alles wat je moet weten over Astro Rocket, uitgelegd in praktische handleidingen.',
    featured: 'Uitgelicht',
    allPosts: 'Alle berichten',
    newestPosts: 'Nieuwste berichten',
    pageTitle: 'Blog — Pagina {page}',
    pageDescription:
      'Pagina {page} van {total} — praktische gidsen voor het instellen, configureren en bouwen met Astro Rocket.',
    pageBadge: 'Pagina {page} van {total}',
    pagination: "Meer pagina's met berichten",
    tags: 'Berichten per onderwerp',
    tagTitle: '#{tag} — Blog',
    tagDescription: 'Berichten met tag "{tag}".',
    tagBadge: 'Tag',
    tagCountOne: '{count} bericht met tag "{tag}".',
    tagCountOther: '{count} berichten met tag "{tag}".',
    tagBackToAll: 'Terug naar alle berichten',
    empty: 'Geen berichten gevonden.',
    toc: 'Op deze pagina',
    cta: {
      badge: 'Aan de slag',
      heading: 'Klaar om te bouwen?',
      lead: 'Kloon Astro Rocket, kies een thema en lanceer je volgende project in minuten.',
      button: 'Aan de slag',
    },
    categories: {
      all: 'Alle',
      product: 'Product',
      engineering: 'Engineering',
      writing: 'Schrijven',
    },
  },
  about: {
    title: 'Over mij',
    description: 'Wie ik ben, hoe ik werk en welke tools ik gebruik.',
    hero: {
      badge: 'Over mij',
      lead: 'Ik ontwerp en bouw websites voor kleine bedrijven en zelfstandigen, vanuit Bristol, voor klanten overal.',
    },
    who: {
      eyebrow: 'Wie ik ben',
      title: 'Tien jaar bouwen voor het web',
      body: [
        'Ik ontwerp en bouw al tien jaar websites. Tegenwoordig bouw ik ze met Astro, Tailwind CSS en TypeScript, de tools waarmee deze site is gemaakt.',
        'Ik werk alleen, dus je praat met degene die het werk doet, van het eerste gesprek tot de dag dat je site live gaat.',
        'Ik zit in Bristol en werk met klanten wereldwijd, via e-mail, telefoon en video.',
      ],
    },
    how: {
      eyebrow: 'Hoe ik werk',
      title: 'Wat elke website die ik bouw krijgt',
      items: [
        {
          icon: 'zap',
          title: "Snelle pagina's",
          body: "Pagina's laden snel op elke telefoon en verbinding. Ik laat scripts weg tenzij een pagina ze nodig heeft, en controleer elke site met Lighthouse.",
        },
        {
          icon: 'users',
          title: 'Voor iedereen gemaakt',
          body: "Tekst die mensen kunnen lezen, knoppen die ze kunnen bereiken, en pagina's die werken met een toetsenbord of een schermlezer.",
        },
        {
          icon: 'wrench',
          title: 'Makkelijk te onderhouden',
          body: 'Nette code op Astro 7 en Tailwind CSS 4, zodat de site makkelijk aan te passen en up-to-date te houden is.',
        },
      ],
    },
    tools: {
      eyebrow: 'Tools die ik gebruik',
      title: 'De tools achter mijn werk',
    },
  },
  contact: {
    hero: {
      badge: 'Start een project',
      title: 'Vertel me over je nieuwe project',
      description:
        'Ik hoor graag van je. Stuur een bericht via het formulier hieronder, of gebruik een van de andere kanalen hieronder.',
    },
    form: {
      title: 'Over je project',
      submit: 'Verstuur bericht',
      success: 'Bedankt, je bericht is onderweg. Je hoort binnen één werkdag van me.',
      nameLabel: 'Je naam',
      emailLabel: 'E-mailadres',
      namePlaceholder: 'Jan Jansen',
      emailPlaceholder: 'jan@voorbeeld.nl',
      subjectPlaceholder: 'Een nieuwe website',
      messagePlaceholder: 'Vertel me over je project…',
    },
    map: {
      ariaLabel: 'Kaart met de locatie van {name}',
      placeholderTitle: 'Onze locatie',
    },
    other: {
      title: 'Andere kanalen',
      lead: 'Liever direct contact? Kies wat voor jou het beste werkt.',
      email: 'E-mail',
      emailNote: 'Stuur me een bericht',
      socialNote: 'Volg mee',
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
  a11y: {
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
    pauseMotion: 'Pauzeer de animatie',
    playMotion: 'Speel de animatie af',
    error: 'Fout',
    slideLabel: '{n} van {total}',
    slideStatus: 'Dia {n} van {total}',
    goToSlide: 'Ga naar dia {n}',
    slides: "Dia's",
    carousel: 'carrousel',
    slide: 'dia',
  },
  blog: {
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
  search: {
    title: 'Zoeken',
    description: 'Doorzoek deze site.',
    label: 'Doorzoek de site',
    placeholder: 'Zoek op deze site…',
    topicsBadge: 'Onderwerpen',
    topicsTitle: 'Zoek op onderwerp',
    topicsLead: 'Waar de artikelen en projecten over gaan.',
    filterLabel: 'Toon',
    filterAll: 'Alles',
    filterPosts: 'Artikelen',
    filterProjects: 'Projecten',
    filterPages: "Pagina's",
    typePost: 'Artikel',
    typeProject: 'Project',
    typePage: 'Pagina',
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
