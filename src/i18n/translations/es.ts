/**
 * Site copy — Spanish. A translation of en.ts: same keys, in the same order.
 * Missing keys fall back to English.
 */
import type { SiteStrings } from './en';

const es: SiteStrings = {
  site: {
    tagline: 'Changelogs y roadmaps para equipos de software',
  },
  meta: {
    portfolio: {
      title: 'Tema gratuito y de código abierto para Astro 7',
      description:
        'Un tema para Astro 7 gratuito, ultrarrápido y listo para producción, para diseñadores y desarrolladores web.',
    },
    newsletter: {
      title: 'Confirma tu suscripción',
      description: 'Confirma que quieres recibir los nuevos artículos por email.',
    },
    contact: {
      title: 'Contacto',
      description: '¿Empiezas algo nuevo? Cuéntame tu proyecto y te respondo en un día laborable.',
    },
  },
  announcement: {
    label: 'Anuncio',
    first: {
      tag: 'Nuevo',
      title: 'Astro Rocket v3.1',
      text: 'Consíguelo en GitHub y dale una estrella al tema',
    },
    docs: { title: 'Docs', text: 'Cómo configurar Astro Rocket y hacerlo tuyo.' },
  },
  nav: {
    docs: 'Documentación',
    about: 'Sobre mí',
    navigate: 'Navegar',
    getInTouch: 'Contáctame',
    projects: 'Proyectos',
    services: 'Servicios',
    github: 'Astro Rocket en GitHub',
  },
  // The palette button in the header (site/ColorToggle.astro): its label says
  // what a click does.
  colourSwitch: {
    to: {
      violet: 'Cambiar el color a violeta',
      blue: 'Cambiar el color a azul',
      emerald: "Cambiar el color a esmeralda",
    },
  },
  footer: {
    backToTop: 'Volver arriba',
    creditWith: 'Hecho con',
    creditBy: 'de',
    builtOn: '{theme} está construido sobre',
    navigation: 'Navegación',
    contactMe: 'Escríbeme',
    findMe: 'Encuéntrame',
    theme: 'El tema',
    license: 'Licencia',
  },
  form: {
    tooMany: 'Demasiados intentos desde tu conexión. Inténtalo de nuevo en un minuto.',
    confirmSent:
      'Ya casi está: revisa tu bandeja de entrada y haz clic en el enlace del email para confirmar.',
  },
  contactMail: {
    subject: 'Mensaje de {name} a través de {site}',
    via: 'Enviado con el formulario de contacto de {site}. Responde a este email para contestar.',
  },
  newsletterMail: {
    subject: 'Confirma tu suscripción a {site}',
    intro: 'Confirma que quieres recibir un email de {site} cuando se publique un artículo nuevo.',
    button: 'Confirmar mi suscripción',
    ignore: '¿No lo has pedido? Ignora este email: no se añadirá tu dirección.',
  },
  newsletterPage: {
    eyebrow: 'Newsletter',
    title: 'Confirma tu suscripción',
    text: 'Pulsa el botón para confirmar que quieres recibir los nuevos artículos por email.',
    button: 'Confirmar',
    done: 'Suscripción confirmada',
    doneText: 'Gracias. Recibirás un email cuando se publique un artículo nuevo.',
    expired:
      'Este enlace ha caducado o no es válido. Suscríbete de nuevo en el pie de cualquier página para recibir un enlace nuevo.',
    failed: 'Algo ha salido mal. Inténtalo de nuevo más tarde.',
    busy: 'Demasiados intentos desde tu conexión. Inténtalo de nuevo en un minuto.',
    back: 'Ir al blog',
  },
  privacy: {
    badge: 'Privacidad',
    title: 'Privacidad',
    description: 'Qué hace este sitio con tus datos personales, y tus derechos.',
    lead: 'Qué recoge este sitio, por qué y qué ocurre con ello.',
    updated: 'Última actualización: {date}',
    link: 'Privacidad',
  },
  comments: {
    title: 'Comentarios',
    requiresJs: 'Los comentarios necesitan JavaScript para cargarse.',
    loadError: 'No se pudieron cargar los comentarios. Inténtalo de nuevo más tarde.',
  },
  servicesPage: {
    meta: {
      title: 'Servicios — Diseño, desarrollo, optimización y mantenimiento web',
      description:
        'Diseño, desarrollo, optimización y mantenimiento web freelance: webs de Astro a medida, elegantes y ultrarrápidas. Una primera charla gratuita, una propuesta clara y un precio cerrado.',
    },
    includedLabel: 'Lo que obtienes',
    hero: {
      badge: 'Servicios',
      titleLead: 'Diseño, desarrollo,',
      titleHighlight: 'optimización y mantenimiento web',
      description:
        'Cuatro servicios, un solo producto: una web de Astro a medida, elegante y ultrarrápida, que puedes firmar con orgullo.',
      jumpNav: 'Los cuatro servicios',
      jumpLabels: ['Diseño web', 'Desarrollo web', 'Optimización web', 'Mantenimiento web'],
    },
    design: {
      badge: 'Diseño',
      heading: 'Diseño web',
      paragraphs: [
        'El diseño web es cómo se ve y se siente tu sitio: la estructura, los colores, las imágenes y la forma en que los visitantes se orientan en él.',
        'Diseño cada sitio web en torno a tu negocio —tu marca, tu contenido y los clientes a los que quieres llegar— para que cause una buena primera impresión y lleve a la gente directamente a lo importante. Limpio, moderno y pensado para funcionar en cualquier pantalla, desde un monitor de escritorio hasta un móvil.',
      ],
      included: [
        {
          lead: 'Un diseño que es tuyo',
          text: 'pensado en torno a tu negocio, tu marca y los clientes a los que quieres llegar.',
        },
        {
          lead: 'Una buena primera impresión',
          text: 'un aspecto limpio y moderno que muestra quién eres en cuanto se abre tu página.',
        },
        {
          lead: 'Navegación clara',
          text: 'una estructura que lleva a los visitantes directamente a lo que les importa.',
        },
        {
          lead: 'Un diseño para cada pantalla',
          text: 'se ve y funciona de maravilla en el móvil, la tableta y el escritorio.',
        },
        {
          lead: 'Tu contenido en su mejor versión',
          text: 'tus textos e imágenes en una maquetación que los hace fáciles de leer y agradables de ver.',
        },
      ],
      ctaLabel: 'Hablemos de un proyecto de diseño',
    },
    development: {
      badge: 'Desarrollo',
      heading: 'Desarrollo web',
      paragraphs: [
        'El desarrollo web es la construcción de tu sitio: convertir el diseño en el código que se ejecuta en el navegador de tus visitantes.',
        'Trabajo con Astro, un framework moderno con el que se hacen algunos de los sitios web más rápidos. Así tu sitio carga rápido, es seguro y es fácil de mantener durante años. Y es tuyo desde el primer día, con el código, el dominio y el hosting a tu nombre.',
      ],
      included: [
        {
          lead: 'Un sitio web rapidísimo',
          text: 'hecho con Astro, el framework detrás de algunos de los sitios web más rápidos.',
        },
        {
          lead: 'Un sitio web seguro y fiable',
          text: 'que se mantiene seguro y sigue funcionando, año tras año.',
        },
        {
          lead: 'Propiedad total',
          text: 'el código, el dominio y el hosting a tu nombre desde el primer día.',
        },
        {
          lead: 'Mantenimiento tras el lanzamiento',
          text: 'tu sitio web actualizado y seguro con el plan de mantenimiento mensual, mientras tú te ocupas de tu negocio.',
        },
        {
          lead: 'Espacio para crecer',
          text: 'margen para añadir páginas y funciones nuevas cuando tu negocio las necesite.',
        },
      ],
      ctaLabel: 'Ver proyectos recientes',
    },
    performance: {
      badge: 'Optimización',
      heading: 'Optimización web',
      paragraphs: [
        'La optimización web es el trabajo que hace que tu sitio rinda: que cargue rápido, se posicione bien en los buscadores y funcione para todos.',
        'Integro la velocidad, el SEO y la accesibilidad desde la primera línea, no como un añadido posterior. Así tu sitio es fácil de encontrar y entender para Google, se abre rápido para cada visitante y lo puede usar cualquiera que llegue a él.',
      ],
      included: [
        {
          lead: 'Un sitio que Google y la IA pueden encontrar',
          text: 'hecho para que los buscadores y los asistentes de IA puedan leer, entender y recomendar tus páginas.',
        },
        {
          lead: 'Velocidad en cualquier dispositivo',
          text: 'páginas que siguen siendo rápidas, incluso en un móvil o con una conexión lenta.',
        },
        {
          lead: 'Un sitio web para todos',
          text: 'accesible para cualquier visitante, sea cual sea su dispositivo o capacidad.',
        },
        {
          lead: 'Puntuaciones altas de rendimiento',
          text: 'buenas notas en las propias pruebas de velocidad y calidad de Google (Lighthouse).',
        },
        {
          lead: 'Optimización desde el primer día',
          text: 'velocidad, SEO y accesibilidad integrados desde la primera línea.',
        },
      ],
      ctaLabel: 'Empezar un proyecto',
    },
    maintenance: {
      badge: "Mantenimiento",
      heading: "Mantenimiento web",
      paragraphs: [
        "El mantenimiento web es el cuidado que tu web necesita después del lanzamiento: mantenerla segura, al día y funcionando como debe.",
        "Mantengo lo que he construido y lo mantengo todo seguro y al día con cada nueva versión de Astro. Con el plan de mantenimiento mensual, tu web sigue funcionando mientras tú diriges tu negocio.",
      ],
      included: [
        {
          lead: "Al día con Astro",
          text: "cada nueva versión de Astro incorporada a tu web.",
        },
        {
          lead: "Una web segura",
          text: "todo seguro, año tras año.",
        },
        {
          lead: "Cuidada por quien la hizo",
          text: "quien construyó tu web es quien la mantiene.",
        },
        {
          lead: "El plan de mantenimiento mensual",
          text: "tus actualizaciones y cambios resueltos, para que no tengas que pensar en ellos.",
        },
        {
          lead: "Alguien a quien preguntar",
          text: "sigo disponible después del lanzamiento, para cualquier pregunta sobre tu web.",
        },
      ],
      ctaLabel: "Preguntar por el plan de mantenimiento",
    },
    process: {
      badge: 'Cómo funciona',
      heading: 'Cómo se desarrolla un proyecto',
      lead: 'Desde tu primer mensaje hasta un sitio web publicado.',
      steps: [
        {
          title: 'Primer contacto',
          description:
            'Me envías un mensaje con el formulario de contacto. Respondo en un día laborable y acordamos una charla informativa gratuita sobre lo que necesitas. Sin compromiso.',
        },
        {
          title: 'Propuesta',
          description:
            'Después de la charla recibes un único documento claro: qué voy a construir, cuándo estará listo y el precio cerrado. Decides con toda la información sobre la mesa.',
        },
        {
          title: 'Diseño y desarrollo',
          description:
            'Trabajo en ciclos cortos. Sigues el avance en un enlace de pruebas y ves cómo tu sitio web va tomando forma.',
        },
        {
          title: 'Lanzamiento y soporte',
          description:
            'Tu sitio web se publica en tu propio dominio y hosting, a tu nombre. Después sigo disponible, y hay un plan de mantenimiento mensual si quieres actualizaciones periódicas.',
        },
      ],
    },
    faq: {
      badge: 'Preguntas',
      heading: 'Preguntas y respuestas',
      lead: 'Lo que preguntan los clientes antes de empezar.',
      cards: [
        {
          icon: 'tag',
          title: 'Antes de empezar',
          items: [
            {
              question: '¿Cuánto cuesta un sitio web?',
              answer:
                'Cada proyecto tiene un precio cerrado, acordado antes de empezar. Sin facturar por horas y sin sorpresas después. La charla gratuita —y la revisión gratuita, si ya tienes un sitio web— me dice lo que necesita tu proyecto, y recibes el precio en una propuesta clara.',
            },
            {
              question: '¿Cuánto dura un proyecto?',
              answer:
                'Depende del tamaño del sitio web. La propuesta indica el plazo junto con el precio, así que conoces ambos antes de empezar.',
            },
            {
              question: '¿Qué pasa con mi sitio web actual?',
              answer:
                'Sigue en línea hasta que el nuevo esté listo. Tu contenido, tu dirección web y tu posicionamiento en Google se mantienen. Reviso tu sitio actual antes de nuestra primera charla, para que tengas respuestas claras desde el principio.',
            },
            {
              question: '¿Tengo que encargarme del hosting o del dominio?',
              answer:
                'No. Configuro el hosting y el dominio por ti, a tu nombre. Si ya tienes un dominio, lo conservamos.',
            },
            {
              question: '¿Tenemos que vernos en persona?',
              answer:
                'No hace falta. La mayoría de los proyectos se hacen por completo por teléfono, videollamada y email. Trabajo con clientes de todo el mundo, y las zonas horarias casi nunca son un problema.',
            },
          ],
        },
        {
          icon: 'user',
          title: 'Trabajar conmigo',
          items: [
            {
              question: '¿Eres una empresa o una agencia?',
              answer:
                'Trabajo por mi cuenta: soy freelance, no una agencia. Tratas directamente con la persona que hace el trabajo, desde la primera charla hasta el sitio terminado. Sin equipo comercial, sin gestores de cuenta, sin traspasos.',
            },
            {
              question: '¿Puedo modificar el sitio web yo mismo después del lanzamiento?',
              answer:
                'Puedes enviarme tus cambios, y para eso existe el plan de mantenimiento mensual. Si quieres editar el sitio tú mismo, dilo en la primera charla y lo preparo para ello.',
            },
            {
              question: '¿También haces tiendas online?',
              answer:
                'No. Las tiendas online grandes son lo único que no hago. Todo lo demás que necesite un sitio web de Astro a medida, lo construyo: cuéntame en la primera charla lo que tienes en mente y te diré con sinceridad si soy la persona adecuada para hacerlo.',
            },
            {
              question: '¿El sitio web es realmente mío?',
              answer:
                'Por completo. El dominio, el hosting y el código están a tu nombre desde el primer día. Si algún día quieres cambiar, te lo llevas todo: nunca quedas atado.',
            },
            {
              question: '¿Qué pasa si algo falla después del lanzamiento?',
              answer:
                'Hay muy poco que pueda fallar: el sitio no tiene plugins ni base de datos que puedan romperse. Y sigo disponible después del lanzamiento; para actualizaciones periódicas y monitorización está el plan de mantenimiento mensual.',
            },
          ],
        },
      ],
    },
    cta: {
      badge: 'Hablemos',
      heading: 'Hablemos de lo que necesitas',
      description:
        'La primera charla es gratuita e informativa, sin compromiso: por teléfono, videollamada o email. Recibes respuestas sinceras y, después de la charla, una propuesta clara con plazos y un precio cerrado.',
      primary: 'Enviar un mensaje',
      secondary: 'Más sobre mí',
    },
  },
  closingContact: {
    eyebrow: 'Hablemos',
    title: 'Hablemos de lo que necesitas',
    lead: 'La primera charla es gratuita e informativa, sin compromiso. Y desde la primera conversación hasta la entrega final, trabajas conmigo.',
    primary: 'Enviar un mensaje',
    secondary: 'Ver los proyectos',
    blog: 'Leer el blog',
  },
  portfolio: {
    hero: {
      shotAlt: 'La página de inicio de este sitio web en un portátil',
      badge: 'Disponible para nuevos proyectos',
      role: 'Diseñador y desarrollador web',
      lead: 'Diseño y construyo sitios web rápidos y bonitos con Astro, desde el primer boceto hasta el día en que el sitio sale en línea.',
      primary: 'Ver mi trabajo',
      secondary: 'Contáctame',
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
      eyebrow: 'Del diseño al mantenimiento',
      title: 'Lo que hago',
      lead: 'Cada proyecto incluye los cuatro servicios.',
      learnMore: 'Más información',
      items: [
        {
          icon: 'layout',
          title: 'Diseño web',
          body: 'Interfaces que se entienden solas. Diseños pensados para tu contenido, tu marca y la forma en que la gente lee en una pantalla.',
        },
        {
          icon: 'code',
          title: 'Desarrollo web',
          body: 'Sitios hechos para durar. Astro, Tailwind y una arquitectura limpia: rápidos el primer día, fáciles de mantener el día 500.',
        },
        {
          icon: 'trending-up',
          title: 'Optimización web',
          body: 'SEO, Core Web Vitals y accesibilidad, integrados desde el primer día para que tu sitio posicione, cargue bien y funcione para cada visitante.',
        },
        {
          icon: 'wrench',
          title: 'Mantenimiento web',
          body: 'Mantengo lo que he construido y lo mantengo todo seguro y al día con cada nueva versión de Astro.',
        },
      ],
    },
    workWithMe: {
      eyebrow: 'Trabaja conmigo',
      title: 'Construyamos tu sitio web',
      lead: 'Lo que obtienes cuando trabajamos juntos.',
      cta: 'Lee mi página de servicios',
      items: [
        {
          icon: 'palette',
          title: 'Diseño a medida',
          body: 'Diseñado en torno a tu negocio, tu contenido y tus clientes.',
        },
        {
          icon: 'zap',
          title: 'Un sitio web rapidísimo',
          body: 'Páginas que se abren al instante, en cualquier teléfono y con cualquier conexión.',
        },
        {
          icon: 'search',
          title: 'Encontrado por Google y la IA',
          body: 'Cada página está construida para que los buscadores y los asistentes de IA la lean bien y tus clientes te encuentren.',
        },
        {
          icon: 'shield-check',
          title: 'Cero mantenimiento',
          body: 'Actualizado y seguro con el plan de mantenimiento, para que te centres en tu negocio.',
        },
      ],
    },
    work: {
      eyebrow: 'Trabajos seleccionados',
      title: 'Proyectos que he hecho',
      all: 'Ver todos los proyectos',
    },
    quotes: {
      eyebrow: 'Testimonios',
      title: 'Lo que dicen los clientes',
      stars: '{n} de 5 estrellas',
      items: [
        {
          quote:
            'El nuevo sitio se lanzó a tiempo y cumplió todos los objetivos que nos habíamos marcado. El rendimiento mejoró enormemente: los tiempos de carga bajaron y la respuesta de nuestros clientes ha sido abrumadoramente positiva.',
          name: 'Alex Morgan',
          role: 'Fundador, Bright Studio',
          label: 'Bright Studio',
          stars: 5,
        },
        {
          quote:
            'Sencillo desde la primera conversación hasta la entrega final. Se hicieron las preguntas adecuadas, nos mantuvieron informados en todo momento y el resultado superó lo que imaginábamos. Lo recomendaría sin dudarlo.',
          name: 'Sarah Chen',
          role: 'CEO, Luma Agency',
          label: 'Luma Agency',
          stars: 5,
        },
      ],
    },
    about: {
      eyebrow: 'Sobre mí',
      title: 'Diseñador, desarrollador',
      titleHighlight: 'y bloguero.',
      body: 'Diez años de experiencia práctica, con base en Bristol y disponible para clientes de todo el mundo. Construyo con Astro porque encaja con mi forma de entender la web: ligera, con propósito y hecha para durar.',
      body2: 'En el blog comparto las ideas y decisiones que dan forma a mi trabajo.',
      more: 'Más sobre mí',
      statsIntro: 'Algunas cosas sobre mí.',
      years: '16',
      yearsLabel: 'años de experiencia',
      astro: 'Construyo con Astro',
      worldwide: 'Trabajo en todo el mundo',
      basedIn: 'Con base en Bristol',
    },
    posts: {
      eyebrow: 'Del blog',
      title: 'Destacados',
      all: 'Ver todas las entradas',
    },
  },
  projectsPage: {
    readMore: 'Ver el proyecto',
    /** The gallery in a project's split hero (site/ProjectCarousel.astro). */
    gallery: {
      roledescription: 'galería',
      slide: 'imagen',
      position: '{n} de {total}',
      previous: 'Imagen anterior',
      next: 'Imagen siguiente',
      choose: 'Elige una imagen',
      goTo: 'Ir a la imagen {n}',
      label: '{title}: imágenes',
      picture: 'Imagen {n} de {total}',
      show: 'Mostrar la imagen {n}',
      video: 'Vídeo {n} de {total}',
      showVideo: 'Mostrar el vídeo',
      pause: 'Pausar las imágenes',
      play: 'Reanudar las imágenes',
    },
    title: 'Proyectos',
    description:
      'Trabajo seleccionado: sitios web, herramientas y proyectos de código abierto hechos por Astro Rocket.',
    heroBadge: 'Trabajos seleccionados',
    heroDescription: 'Los trabajos de los que más orgulloso estoy.',
    tags: 'Proyectos por tema',
    pageTitle: 'Proyectos — Página {page}',
    pageDescription:
      'Página {page} de {total} — trabajo seleccionado, herramientas y proyectos de código abierto de Astro Rocket.',
    pageBadge: 'Página {page} de {total}',
    pagination: 'Más páginas de proyectos',
    tagTitle: '#{tag} — Proyectos',
    tagDescription: 'Proyectos con la etiqueta «{tag}».',
    tagBadge: 'Etiqueta',
    tagCountOne: '{count} proyecto con la etiqueta «{tag}».',
    tagCountOther: '{count} proyectos con la etiqueta «{tag}».',
    tagBackToAll: 'Volver a todos los proyectos',
    empty: 'No se encontraron proyectos.',
    back: 'Volver a Proyectos',
    more: 'Más proyectos',
    allProjects: 'Todos los proyectos',
    facts: 'Sobre el proyecto',
    client: 'Cliente',
    category: 'Categoría',
    year: 'Año',
    services: 'Servicios',
    visit: 'Visitar el sitio',
    code: 'Ver el código',
    cta: {
      badge: 'Hablemos',
      heading: 'Hablemos de lo que necesitas',
      lead: 'Cada sitio que construyo es un diseño a medida, hecho con el cuidado que ves aquí. Cuéntame lo que tienes en mente.',
      primary: 'Enviar un mensaje',
      secondary: 'Más sobre mí',
    },
    closing: {
      heading: '¿Tienes un proyecto en mente?',
      lead: 'Tanto si es un proyecto nuevo como algo que necesita una mirada fresca, me encantará escucharte.',
    },
    categories: {
      all: 'Todos',
      website: 'Sitio web',
      product: 'Producto',
      'open-source': 'Código abierto',
    },
  },
  /** La barra flotante bajo una entrada (components/blog/ShareBar.astro). */
  shareBar: {
    label: 'Compartir esta entrada',
    share: 'Compartir',
    copy: 'Copiar el enlace',
    copied: 'Se ha copiado el enlace.',
    shareOn: 'Compartir en {network}',
  },
  blogPage: {
    readMore: 'Leer el artículo',
    description:
      'El blog de Astro Rocket: guías prácticas para instalar, configurar y construir con el tema.',
    heroBadge: 'Todos los artículos',
    heroDescription:
      'Todo lo que necesitas saber sobre Astro Rocket, explicado en guías prácticas.',
    featured: 'Destacados',
    allPosts: 'Todos los artículos',
    newestPosts: 'Entradas más recientes',
    pageTitle: 'Blog — Página {page}',
    pageDescription:
      'Página {page} de {total} — guías prácticas para instalar, configurar y construir con Astro Rocket.',
    pageBadge: 'Página {page} de {total}',
    pagination: 'Más páginas de entradas',
    tags: 'Entradas por tema',
    tagTitle: '#{tag} — Blog',
    tagDescription: 'Entradas con la etiqueta «{tag}».',
    tagBadge: 'Etiqueta',
    tagCountOne: '{count} entrada con la etiqueta «{tag}».',
    tagCountOther: '{count} entradas con la etiqueta «{tag}».',
    tagBackToAll: 'Volver a todas las entradas',
    empty: 'No se encontraron entradas.',
    toc: 'En esta página',
    cta: {
      badge: 'Primeros pasos',
      heading: '¿Listo para construir?',
      lead: 'Clona Astro Rocket, elige un tema y lanza tu próximo proyecto en minutos.',
      button: 'Empezar',
    },
    categories: {
      all: 'Todos',
      product: 'Producto',
      engineering: 'Ingeniería',
      writing: 'Escritura',
    },
  },
  about: {
    title: 'Sobre mí',
    description: 'Quién soy, cómo trabajo y las herramientas que uso.',
    hero: {
      badge: 'Sobre mí',
      lead: 'Diseño y construyo sitios web para pequeñas empresas y profesionales independientes, desde Bristol, para clientes de cualquier lugar.',
    },
    who: {
      eyebrow: 'Quién soy',
      title: 'Diez años construyendo para la web',
      body: [
        'Llevo diez años diseñando y construyendo sitios web. Hoy los construyo con Astro, Tailwind CSS y TypeScript, las herramientas con las que está hecho este sitio.',
        'Trabajo por mi cuenta, así que hablas con la persona que hace el trabajo, desde la primera conversación hasta el día en que tu sitio sale en línea.',
        'Tengo mi base en Bristol y trabajo con clientes de todo el mundo, por email, teléfono y videollamada.',
      ],
    },
    how: {
      eyebrow: 'Cómo trabajo',
      title: 'Lo que tiene cada sitio que construyo',
      items: [
        {
          icon: 'zap',
          title: 'Páginas rápidas',
          body: 'Las páginas cargan rápido en cualquier teléfono y conexión. Dejo fuera los scripts salvo que una página los necesite, y reviso cada sitio con Lighthouse.',
        },
        {
          icon: 'users',
          title: 'Hecho para todos',
          body: 'Texto que se puede leer, botones que se pueden alcanzar y páginas que funcionan con teclado o con un lector de pantalla.',
        },
        {
          icon: 'wrench',
          title: 'Fácil de mantener',
          body: 'Código limpio sobre Astro 7 y Tailwind CSS 4, para que el sitio sea fácil de cambiar y de mantener al día.',
        },
      ],
    },
    tools: {
      eyebrow: 'Herramientas que uso',
      title: 'Las herramientas detrás de mi trabajo',
    },
  },
  contact: {
    hero: {
      badge: 'Empezar un proyecto',
      title: 'Cuéntame tu nuevo proyecto',
      description:
        'Me encantará saber de ti. Envía un mensaje con el formulario de abajo, o escríbeme por uno de los otros canales.',
    },
    form: {
      title: 'Detalles del proyecto',
      submit: 'Enviar mensaje',
      success: 'Gracias, tu mensaje está en camino. Te respondo en un día laborable.',
      nameLabel: 'Tu nombre',
      emailLabel: 'Dirección de email',
      namePlaceholder: 'Ana García',
      emailPlaceholder: 'ana@ejemplo.com',
      subjectPlaceholder: 'Un sitio web nuevo',
      messagePlaceholder: 'Cuéntame tu proyecto…',
    },
    map: {
      ariaLabel: 'Mapa con la ubicación de {name}',
      placeholderTitle: 'Dónde estamos',
    },
    other: {
      title: 'Otros canales',
      lead: '¿Prefieres un canal directo? Elige el que mejor te venga.',
      email: 'Email',
      emailNote: 'Escríbeme',
      socialNote: 'Sígueme',
      github: 'GitHub',
      linkedin: 'LinkedIn',
    },
  },
  // The search page's line and its field: the whole site, not only articles.
  search: {
    description: 'Busca en este sitio.',
    placeholder: 'Buscar en este sitio…',
    topicsBadge: 'Temas',
    topicsTitle: 'Explora por tema',
    topicsLead: 'De qué tratan los artículos y los proyectos.',
    filterLabel: 'Mostrar',
    filterAll: 'Todo',
    filterPosts: 'Artículos',
    filterProjects: 'Proyectos',
    filterPages: 'Páginas',
    typePost: 'Artículo',
    typeProject: 'Proyecto',
    typePage: 'Página',
  },
};

export default es;
