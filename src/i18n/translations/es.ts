/**
 * Site copy — Spanish. A translation of en.ts: same keys, in the same order.
 * Missing keys fall back to English.
 */
import type { SiteStrings } from './en';

const es: SiteStrings = {
  site: {
    tagline: 'Un tema gratuito de Astro para la web de un diseñador o de un estudio.',
  },

  meta: {
    newsletter: {
      title: 'Confirma tu suscripción',
      description: 'Confirma que quieres recibir los nuevos artículos por email.',
    },
    blog: { title: 'Blog', description: 'Cómo configurar Astro Rocket y hacerlo tuyo.' },
    services: {
      title: 'Servicios — Diseño, desarrollo y optimización web',
      description:
        'Diseño, desarrollo y optimización web freelance: webs de Astro a medida, elegantes y ultrarrápidas. Una primera charla gratuita, una propuesta clara y un precio cerrado.',
    },
    projects: {
      title: 'Proyectos',
      description: 'Trabajos seleccionados: sitios web, herramientas y proyectos de código abierto.',
    },
    home: {
      title: 'Tema gratuito de Astro 7 para diseñadores y estudios',
      description:
        'Astro Rocket: un tema gratuito de Astro 7 para la web de un diseñador o de un estudio, con servicios, proyectos, un blog, 8 temas de color y modo oscuro.',
    },
    about: {
      title: 'Acerca de Astro Rocket',
      description:
        'Qué es Astro Rocket y cómo está hecho: un tema gratuito de Astro 7 sobre Velocity 2, con 8 temas de color, 4 combinaciones de fuentes y modo oscuro.',
    },
    contact: {
      title: 'Contacto',
      description: '¿Empiezas algo nuevo? Cuéntame tu proyecto y te responderé.',
    },
  },

  form: {
    tooMany: 'Demasiados intentos desde tu conexión. Inténtalo de nuevo en un minuto.',
    confirmSent: 'Ya casi está: revisa tu bandeja de entrada y haz clic en el enlace del email para confirmar.',
  },

  a11y: {
    pauseMotion: 'Pausar la fila en movimiento',
    playMotion: 'Reanudar la fila en movimiento',
  },

  video: {
    watchOn: 'Ver en YouTube',
  },

  comments: {
    title: 'Comentarios',
    requiresJs: 'Los comentarios necesitan JavaScript para cargarse.',
    loadError: 'No se pudieron cargar los comentarios. Inténtalo de nuevo más tarde.',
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
    expired: 'Este enlace ha caducado o no es válido. Vuelve a suscribirte en el blog para recibir un enlace nuevo.',
    failed: 'Algo ha salido mal. Inténtalo de nuevo más tarde.',
    busy: 'Demasiados intentos desde tu conexión. Inténtalo de nuevo en un minuto.',
    back: 'Ir al blog',
  },

  announcement: {
    label: 'Anuncio',
    first: {
      tag: 'Nuevo',
      title: 'Astro Rocket 3.0',
      text: 'Un diseño nuevo sobre Velocity 2, con 8 temas de color y 4 combinaciones de fuentes.',
    },
  },

  footer: {
    pages: 'Páginas',
    theme: 'El tema',
    components: 'Componentes',
    license: 'Licencia',
    /** "Hecho con Astro Rocket de Hans Martens". */
    creditWith: 'Hecho con',
    creditBy: 'de',
    backToTop: 'Volver arriba',
  },

  blog: {
    toc: 'En esta página',
  },

  nav: {
    home: 'Inicio',
    navigate: 'Navegar',
    services: 'Servicios',
    projects: 'Proyectos',
    letsTalk: 'Hablemos',
    github: 'Astro Rocket en GitHub',
  },

  colors: {
    label: 'Tema de color',
    blue: 'Azul',
    sky: 'Celeste',
    cyan: 'Cian',
    teal: 'Verde azulado',
    emerald: 'Esmeralda',
    indigo: 'Índigo',
    violet: 'Violeta',
    purple: 'Morado',
  },

  home: {
    hero: {
      badge: 'Disponible para nuevos proyectos',
      /** "Diseñador y desarrollador web"; with typing: "Desarrollador web", "Estudio web", "Diseñador web". */
      title: 'Astro Rocket —',
      titleAccent: 'Diseñador y desarrollador web',
      titleEnd: '',
      typing: ['Desarrollador web', 'Diseñador web', 'Diseñador y desarrollador web'],
      typingEnd: '',
      lead: 'Un tema de Astro 7 gratuito y rápido para la web de un diseñador o de un estudio: servicios, proyectos, un blog y 8 temas de color que tus visitantes pueden cambiar.',
      primary: 'Consíguelo en GitHub',
      secondary: 'Ver los proyectos',
    },
    stack: {
      label: 'Hecho con',
      items: [
        'Astro 7',
        'Velocity 2.7',
        'Tailwind CSS 4',
        'TypeScript',
        'MDX',
        'islas React 19',
        'iconos Lucide',
        'búsqueda Pagefind',
        'tests con Playwright y axe',
      ],
    },
    services: {
      eyebrow: 'Lo que hago',
      title: 'Diseñar, construir,',
      titleAccent: 'optimizar.',
      lead: 'Cada proyecto incluye los tres servicios.',
      design: {
        title: 'Diseño web',
        text: 'Interfaces que se entienden solas. Diseños pensados para tu contenido, tu marca y la forma en que la gente lee en pantalla.',
      },
      development: {
        title: 'Desarrollo web',
        text: 'Sitios hechos para durar. Astro, Tailwind y una arquitectura limpia: rápidos el primer día, fáciles de mantener el día 500.',
      },
      optimisation: {
        title: 'Optimización web',
        text: 'SEO, Core Web Vitals y accesibilidad, integrados desde el primer día para que tu sitio se posicione, cargue bien y funcione para todos.',
      },
      colors: {
        label: 'Temas de color',
        value: '8',
        text: 'Elige uno con las muestras de color del encabezado.',
      },
    },
    work: {
      eyebrow: 'Trabajos seleccionados',
      title: 'Proyectos que he',
      titleAccent: 'construido',
    },
    quote: {
      text: 'El nuevo sitio se lanzó a tiempo y cumplió todos los objetivos que nos habíamos marcado. El rendimiento mejoró enormemente: los tiempos de carga bajaron y la respuesta de nuestros clientes ha sido abrumadoramente positiva.',
      name: 'Alex Morgan',
      role: 'Fundador, Bright Studio',
    },
    cta: {
      title: 'Hablemos de',
      titleAccent: 'lo que necesitas',
      lead: 'La primera charla es gratuita e informativa, sin compromiso. Y desde la primera conversación hasta la entrega final, trabajas conmigo.',
      primary: 'Enviar un mensaje',
    },
  },

  services: {
    eyebrow: 'Servicios',
    title: 'Diseño, desarrollo',
    titleAccent: 'y optimización web',
    lead: 'Tres servicios, un solo producto: una web de Astro a medida, elegante y ultrarrápida, que puedes firmar con orgullo.',
    included: 'Lo que obtienes',
    design: {
      eyebrow: 'Diseño',
      title: 'Diseño web',
      p1: 'El diseño web es cómo se ve y se siente tu sitio: la estructura, los colores, las imágenes y la forma en que los visitantes se orientan en él.',
      p2: 'Diseño cada sitio web en torno a tu negocio —tu marca, tu contenido y los clientes a los que quieres llegar— para que cause una buena primera impresión y lleve a la gente directamente a lo importante. Limpio, moderno y pensado para funcionar en cualquier pantalla, desde un monitor de escritorio hasta un móvil.',
      items: [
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
      cta: 'Hablemos de un proyecto de diseño',
    },
    development: {
      eyebrow: 'Desarrollo',
      title: 'Desarrollo web',
      p1: 'El desarrollo web es la construcción de tu sitio: convertir el diseño en el código que se ejecuta en el navegador de tus visitantes.',
      p2: 'Trabajo con Astro, un framework moderno con el que se hacen algunos de los sitios web más rápidos. Así tu sitio carga rápido, es seguro y es fácil de mantener durante años. Y es tuyo desde el primer día, con el código, el dominio y el hosting a tu nombre.',
      items: [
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
      cta: 'Ver proyectos recientes',
    },
    optimisation: {
      eyebrow: 'Optimización',
      title: 'Optimización web',
      p1: 'La optimización web es el trabajo que hace que tu sitio rinda: que cargue rápido, se posicione bien en los buscadores y funcione para todos.',
      p2: 'Integro la velocidad, el SEO y la accesibilidad desde la primera línea, no como un añadido posterior. Así tu sitio es fácil de encontrar y entender para Google, se abre rápido para cada visitante y lo puede usar cualquiera que llegue a él.',
      items: [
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
      cta: 'Empezar un proyecto',
    },
    process: {
      eyebrow: 'Cómo funciona',
      title: 'Cómo se desarrolla un proyecto',
      lead: 'Desde tu primer mensaje hasta un sitio web publicado.',
      steps: [
        {
          title: 'Primer contacto',
          body: 'Me envías un mensaje con el formulario de contacto. Respondo en un día laborable y acordamos una charla informativa gratuita sobre lo que necesitas. Sin compromiso.',
        },
        {
          title: 'Propuesta',
          body: 'Después de la charla recibes un único documento claro: qué voy a construir, cuándo estará listo y el precio cerrado. Decides con toda la información sobre la mesa.',
        },
        {
          title: 'Diseño y desarrollo',
          body: 'Trabajo en ciclos cortos. Sigues el avance en un enlace de pruebas y ves cómo tu sitio web va tomando forma.',
        },
        {
          title: 'Lanzamiento y soporte',
          body: 'Tu sitio web se publica en tu propio dominio y hosting, a tu nombre. Después sigo disponible, y hay un plan de mantenimiento mensual si quieres actualizaciones periódicas.',
        },
      ],
    },
    faq: {
      eyebrow: 'Preguntas',
      title: 'Preguntas y respuestas',
      lead: 'Lo que preguntan los clientes antes de empezar.',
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
  },

  projects: {
    eyebrow: 'Trabajos seleccionados',
    title: 'Proyectos que he',
    titleAccent: 'construido',
    lead: 'Los trabajos de los que más orgulloso estoy.',
    view: 'Ver proyecto',
    source: 'Ver el código',
    live: 'Visitar el sitio',
    back: 'Volver a Proyectos',
    more: 'Más proyectos',
    all: 'Todos los proyectos',
    year: 'Año',
    role: 'Rol',
    client: 'Cliente',
    services: 'Servicios',
    empty: 'No se encontraron proyectos.',
  },

  closing: {
    title: 'Hablemos de',
    titleAccent: 'lo que necesitas',
    lead: 'La primera charla es gratuita e informativa, sin compromiso. Y desde la primera conversación hasta la entrega final, trabajas conmigo.',
    primary: 'Enviar un mensaje',
  },

  blogPage: {
    eyebrow: 'Blog',
    title: 'Notas y',
    titleAccent: 'guías',
    lead: 'Cómo configurar Astro Rocket y hacerlo tuyo.',
    tags: 'Etiquetas',
    all: 'Todos los artículos',
    tagTitle: 'Artículos con la etiqueta',
    keepReading: 'Sigue leyendo',
  },

  about: {
    eyebrow: 'Acerca de',
    title: 'Astro Rocket,',
    titleAccent: 'construido sobre Velocity',
    lead: 'Un tema de Astro 7 gratuito y de código abierto para la web de un diseñador o de un estudio.',
    get: {
      eyebrow: 'Lo que obtienes',
      title: 'Todo lo que necesita un sitio web',
      lead: 'Las páginas, los componentes y los ajustes ya están ahí. Tú pones los textos y las imágenes.',
      items: [
        {
          icon: 'component',
          title: '70 componentes y secciones',
          text: 'Los componentes del sistema de diseño y las secciones de página de Velocity, cada uno en vivo con su código en la página de componentes.',
        },
        {
          icon: 'layout-template',
          title: 'Páginas de partida',
          text: 'Inicio, servicios, proyectos, blog, acerca de, contacto, búsqueda y 404, ya diseñadas y adaptadas a cualquier pantalla.',
        },
        {
          icon: 'palette',
          title: '8 temas de color',
          text: 'Los visitantes cambian el color desde el encabezado y todo el sitio lo sigue. Incluye modo claro y oscuro.',
        },
        {
          icon: 'type',
          title: '4 combinaciones de fuentes',
          text: 'Elige una en un solo ajuste. Solo las fuentes elegidas se incluyen en el sitio, servidas desde el propio sitio.',
        },
        {
          icon: 'book-open',
          title: 'Un blog',
          text: 'Artículos en Markdown o MDX, un feed RSS y artículos relacionados al pie de cada uno.',
        },
        {
          icon: 'image',
          title: 'Proyectos con galerías',
          text: 'Una tarjeta por proyecto y una página con sus imágenes o una galería, los datos y su historia.',
        },
        {
          icon: 'search',
          title: 'Búsqueda en el sitio',
          text: 'Un índice de búsqueda estático que se genera al compilar el sitio, sin servidor de búsqueda.',
        },
        {
          icon: 'shield-check',
          title: 'Seguro y accesible',
          text: 'Una política de seguridad de contenido (CSP) estricta y tests de accesibilidad en cada página, en modo claro y oscuro.',
        },
        {
          icon: 'server',
          title: 'Formularios y despliegues',
          text: 'Formularios de contacto y de newsletter con Astro Actions, y despliegue en Vercel, Netlify, Cloudflare o un servidor Node.',
        },
      ],
    },
    principles: {
      eyebrow: 'Principios de diseño',
      title: 'Hecho con intención',
      lead: 'Cada decisión en Astro Rocket parte de los mismos tres principios.',
      items: [
        {
          icon: 'zap',
          title: 'Rendimiento primero',
          text: 'Las páginas son HTML estático. JavaScript solo se carga donde un componente lo necesita.',
        },
        {
          icon: 'award',
          title: 'Experiencia de desarrollo',
          text: 'TypeScript en todo el código, los ajustes en un solo archivo y componentes que puedes colocar en cualquier página.',
        },
        {
          icon: 'rocket',
          title: 'Moderno desde la base',
          text: 'Astro 7, Tailwind CSS 4 y Velocity 2, con una estructura limpia y fácil de ampliar.',
        },
      ],
    },
    faq: {
      eyebrow: 'Bueno saberlo',
      title: 'Preguntas y respuestas',
      lead: 'Lo que pregunta la gente antes de empezar.',
      items: [
        {
          question: '¿Es gratis?',
          answer: 'Sí. Astro Rocket tiene licencia MIT: úsalo en proyectos personales y comerciales.',
        },
        {
          question: '¿Qué puedo construir con Astro Rocket?',
          answer:
            'La web de un diseñador o de un estudio: servicios, proyectos y un blog. Los componentes y las secciones también sirven para muchos otros sitios basados en contenido.',
        },
        {
          question: '¿Cómo cambio el color?',
          answer:
            'Da a color, en src/config/rocket.config.mjs, el nombre de uno de los ocho temas. Con colorSwitch activado, los visitantes pueden elegir otro en el encabezado.',
        },
        {
          question: '¿Cómo cambio las fuentes?',
          answer:
            'Da a font, en src/config/rocket.config.mjs, el valor studio, editorial, grotesk o geometric.',
        },
        {
          question: '¿Qué es Velocity?',
          answer:
            'El starter de Astro de Southwell Media sobre el que está construido Astro Rocket. Aporta los componentes, la política de seguridad de contenido, los formularios y los tests.',
        },
        {
          question: '¿Dónde informo de errores o sugiero funciones?',
          answer: 'En los issues de GitHub.',
        },
      ],
    },
    open: {
      eyebrow: 'Código abierto',
      title: 'Hecho en abierto',
      lead: 'Astro Rocket es gratuito, de código abierto y con licencia MIT. Explora el código, abre un issue, o clónalo y empieza a construir.',
      button: 'Ver en GitHub',
      cards: [
        {
          title: 'Hecho por Hans Martens',
          text: 'Diseñado y desarrollado por Hans Martens, sobre Velocity de Southwell Media.',
        },
        {
          title: 'Licencia MIT',
          text: 'Libre para usar en proyectos personales y comerciales.',
        },
        {
          title: 'Mantenido',
          text: 'Al día con las nuevas versiones de Astro.',
        },
      ],
    },
    closing: {
      title: '¿Listo para',
      titleAccent: 'construir?',
      lead: 'Clona Astro Rocket, elige un color y una combinación de fuentes, y hazlo tuyo.',
      button: 'Consíguelo en GitHub',
    },
  },

  contact: {
    eyebrow: 'Empieza un proyecto',
    title: 'Cuéntame tu',
    titleAccent: 'nuevo proyecto',
    lead: 'Me encantará saber de ti. Envía un mensaje con el formulario o usa uno de los otros canales.',
    form: {
      title: 'Detalles del proyecto',
      submit: 'Enviar mensaje',
      success: '¡Gracias por tu mensaje! Te responderé pronto.',
      nameLabel: 'Tu nombre',
      emailLabel: 'Dirección de email',
      namePlaceholder: 'Tu nombre',
      emailPlaceholder: 'you@example.com',
      subjectPlaceholder: '¿De qué se trata?',
      messagePlaceholder: 'Cuéntame tu proyecto…',
    },
    channels: {
      title: 'Otros canales',
      lead: '¿Prefieres un canal directo? Elige el que mejor te venga.',
      email: 'Email',
      github: 'GitHub',
      linkedin: 'LinkedIn',
    },
  },
};

export default es;
