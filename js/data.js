/* ==========================================================================
   DATA STORE & BILINGUAL DICTIONARY (ES / EN)
   ========================================================================== */
export const SiteData = {
  whatsappNumber: '584246370388',
  email: 'webcraftstudiomcboz@gmail.com',
  phoneDisplay: '+58 4246370388',

  translations: {
  es: {
      topbar: {
        tagline: 'Páginas web que conectan clientes con negocios'
        },
      nav: {
        inicio: 'Inicio',
        servicios: 'Servicios',
        portafolio: 'Portafolio',
        nosotros: 'Nosotros',
        contacto: 'Contacto',
        cotizar: 'Cotizar Proyecto',
        verTodosServicios: 'Ver todos los servicios'
      },
      hero: {
        title: 'Creamos páginas web que <span class="highlight-script">conectan y venden</span>',
        subtitle: 'En Web Craft Studio diseñamos sitios web y landing pages modernos para que los clientes encuentren y contraten directamente a tu negocio.',
        ctaPrimary: 'Hablemos de tu Proyecto',
        ctaSecondary: 'Ver Portafolio'
      },
      showcase: {
        title: 'Hablemos de tu proyecto'
      },
      servicesSection: {
        eyebrow: 'SERVICIOS',
        title: 'Todo lo que tu negocio <span class="highlight-script">necesita</span>',
        ctaAll: 'Ver todos los servicios',
        cardMore: 'Ver más'
      },
      servicesPage: {
        eyebrow: 'SERVICIOS',
        title: 'Todo lo que tu marca necesita para escalar',
        subtitle: 'Páginas web diseñadas para que los clientes conecten y contraten a tu negocio de forma directa.',
        categoryTitle: 'Páginas Web y Soluciones a Medida',
        categoryDesc: 'Landing pages, sitios institucionales, catálogos/ecommerce y desarrollos a medida.',
        badgePopular: 'MÁS ELEGIDO',
        ctaButton: 'Contactar',
        faqEyebrow: 'PREGUNTAS FRECUENTES',
        faqTitle: 'Resolvemos tus dudas',
        plans: [
          {
            title: 'Landing Pages & Webs',
            subtitle: 'Para negocios que quieren que sus clientes los contacten y contraten.',
            whatsappText: 'Hola Web Craft Studio! quiero consultar por Landing Pages y Webs',
            featured: true,
            items: [
              'Landing pages para campañas',
              'Enfoque en conversión directa',
              'Botón directo a WhatsApp',
              'Diseño responsive',
              'Hosting y dominio por 1 año'
            ]
          },
          {
            title: 'Sitios Institucionales',
            subtitle: 'Presencia sólida con secciones claras de servicios y confianza.',
            whatsappText: 'Hola Web Craft Studio! quiero consultar por Sitios Institucionales',
            featured: false,
            items: [
              'Arquitectura multipágina',
              'Portafolio de proyectos',
              'SEO base técnico',
              'Carga rápida'
            ]
          },
          {
            title: 'Tiendas & Catálogos',
            subtitle: 'Muestra tus productos y facilita pedidos por WhatsApp.',
            whatsappText: 'Hola Web Craft Studio! quiero consultar por Tiendas y Catalogos',
            featured: false,
            items: [
              'Catálogo organizado',
              'Flujo de pedido directo',
              'Filtros por categoría',
              'Estructura escalable'
            ]
          },
          {
            title: 'Sistemas a Medida y Apps',
            subtitle: 'Software pensado para tu negocio: gestión interna e integraciones.',
            whatsappText: 'Hola Web Craft Studio! quiero consultar por Sistemas a Medida y Apps',
            featured: false,
            items: [
              'Sistemas de gestión a medida',
              'Aplicaciones web y móviles',
              'Integración con APIs y WhatsApp',
              'Soporte y evolución continua'
            ]
          }
        ]
      },
      portfolioPage: {
        eyebrow: 'PORTAFOLIO',
        title: 'Proyectos que hablan por sí solos',
        subtitle: 'Cada proyecto está pensado para resolver una necesidad real de negocio y facilitar la contratación directa.',
        filters: ['Todos', 'Sitios Institucionales', 'Landing Pages', 'Ecommerce', 'Sistemas & Apps']
      },
      aboutPage: {
        eyebrow: 'SOBRE NOSOTROS',
        title: 'Diseño, código y estrategia bajo un mismo techo',
        subtitle: 'Somos un estudio digital enfocado en crear sitios web y soluciones tecnológicas que ayudan a negocios a conectar y cerrar clientes.',
        whoEyebrow: 'QUIÉNES SOMOS',
        whoTitle: 'Un estudio moderno para marcas ambiciosas',
        whoP1: 'Web Craft Studio nació con una convicción simple: las empresas merecen productos digitales de primer nivel, rápidos y orientados a conversión.',
        whoP2: 'Combinamos diseño limpio con arquitectura de software sólida para construir activos digitales que impulsan contrataciones reales.',
        processEyebrow: 'CÓMO TRABAJAMOS',
        processTitle: 'Un proceso claro, de principio a fin',
        pillars: [
          { icon: 'target', title: 'Enfoque en el negocio', desc: 'Cada decisión de diseño y desarrollo responde a un objetivo concreto de tu empresa.' },
          { icon: 'message-square', title: 'Comunicación directa', desc: 'Hablás directamente con quienes diseñan y construyen tu proyecto, sin intermediarios.' },
          { icon: 'trending-up', title: 'Resultados medibles', desc: 'Diseñamos y desarrollamos con objetivos de negocio claros: más visitas, más conversiones, más clientes.' },
          { icon: 'cpu', title: 'Innovación constante', desc: 'Adoptamos las mejores herramientas y tecnologías del momento para mantener a tu marca a la vanguardia.' }
        ],
        steps: [
          { num: '01', icon: 'search', title: 'Descubrimiento', desc: 'Escuchamos tus objetivos, tu marca y tu audiencia para definir el alcance ideal del proyecto.' },
          { num: '02', icon: 'pen-tool', title: 'Diseño', desc: 'Creamos la estructura visual, prototipos y estética del sitio hasta llegar a una propuesta clara y moderna que te represente.' },
          { num: '03', icon: 'code', title: 'Desarrollo', desc: 'Convertimos el diseño en un sitio real, rápido y robusto, con código limpio y buenas prácticas.' },
          { num: '04', icon: 'rocket', title: 'Lanzamiento & Soporte', desc: 'Publicamos el proyecto y seguimos acompañándote con mantenimiento, mejoras y soporte continuo.' }
        ]
      },
      contactPage: {
        eyebrow: 'CONTACTO',
        title: 'Hablemos de tu próximo proyecto',
        subtitle: 'Escribinos directo por WhatsApp o correo para coordinar tu página web.',
        heading: 'Nuestros datos de contacto',
        desc: 'Te respondemos directo por WhatsApp para avanzar con tu propuesta.',
        emailLabel: 'Email',
        phoneLabel: 'WhatsApp / Teléfono',
        locationLabel: 'Ubicación',
        locationValue: 'Maracaibo, Venezuela · Proyectos remotos en LATAM y el mundo',
        ctaWhatsapp: 'Escribir por WhatsApp'
      },
      whySection: {
        eyebrow: 'POR QUÉ ELEGIR WEB CRAFT STUDIO',
        title: 'Resultados que se notan <span class="highlight-script">desde el primer día</span>'
      },
      portfolioSection: {
        eyebrow: 'PORTAFOLIO',
        title: 'Proyectos que hablan por sí solos',
        ctaAll: 'Ver portafolio completo'
      },
      ctaBanner: {
        title: '¿Listo para que más clientes contraten tu negocio?',
        desc: 'Contanos tu idea y creamos una página web clara, rápida y lista para convertir visitas en clientes.',
        btn: 'Hablemos de tu Proyecto'
      },
      footer: {
        tagline: 'Diseño de páginas web y landing pages para que los clientes contraten a tu negocio.',
        colServices: 'SERVICIOS',
        colNav: 'NAVEGACIÓN',
        colContact: 'CONTACTO',
        rights: '© 2026 Web Craft Studio. Todos los derechos reservados.'
      }
    },

    en: {
      nav: {
        inicio: 'Home',
        servicios: 'Services',
        portafolio: 'Portfolio',
        nosotros: 'About Us',
        contacto: 'Contact',
        cotizar: 'Get a Quote',
        verTodosServicios: 'View all services'
      },
      hero: {
        title: 'We build websites that <span class="highlight-script">inspire and convert</span>',
        subtitle: 'At Web Craft Studio we craft fast, modern websites and landing pages designed so clients can easily hire your business.',
        ctaPrimary: "Let's Talk About Your Project",
        ctaSecondary: 'View Portfolio'
      },
      showcase: {
        title: "Let's talk about your project"
      },
      servicesSection: {
        eyebrow: 'SERVICES',
        title: 'Everything your business <span class="highlight-script">needs</span>',
        ctaAll: 'View all services',
        cardMore: 'Learn more'
      },
      servicesPage: {
        eyebrow: 'SERVICES',
        title: 'Everything your brand needs to scale',
        subtitle: 'Websites built so clients can connect with and hire your business directly.',
        categoryTitle: 'Websites & Custom Solutions',
        categoryDesc: 'Landing pages, corporate sites, catalogs/ecommerce, and custom software.',
        badgePopular: 'MOST POPULAR',
        ctaButton: 'Contact',
        faqEyebrow: 'FAQ',
        faqTitle: 'Answers to common questions',
        plans: [
          {
            title: 'Landing Pages & Websites',
            subtitle: 'For businesses that want clients to reach out and hire them directly.',
            whatsappText: 'Hi Web Craft Studio! I want to ask about Landing Pages and Websites',
            featured: true,
            items: [
              'Campaign landing pages',
              'Conversion-focused layout',
              'Direct WhatsApp CTA',
              'Responsive design',
              'Hosting & domain for 1 year'
            ]
          },
          {
            title: 'Corporate Websites',
            subtitle: 'A solid presence with clear service sections and social proof.',
            whatsappText: 'Hi Web Craft Studio! I want to ask about Corporate Websites',
            featured: false,
            items: [
              'Multi-page architecture',
              'Project portfolio',
              'Technical SEO basics',
              'Fast load times'
            ]
          },
          {
            title: 'Stores & Catalogs',
            subtitle: 'Showcase your products and streamline WhatsApp inquiries.',
            whatsappText: 'Hi Web Craft Studio! I want to ask about Stores and Catalogs',
            featured: false,
            items: [
              'Organized product catalog',
              'Direct order flow',
              'Category filtering',
              'Scalable structure'
            ]
          },
          {
            title: 'Custom Systems & Apps',
            subtitle: 'Software built for your operations: internal tools and integrations.',
            whatsappText: 'Hi Web Craft Studio! I want to ask about Custom Systems and Apps',
            featured: false,
            items: [
              'Custom management systems',
              'Web & mobile applications',
              'API & WhatsApp integrations',
              'Ongoing support & evolution'
            ]
          }
        ]
      },
      portfolioPage: {
        eyebrow: 'PORTFOLIO',
        title: 'Projects that speak for themselves',
        subtitle: 'Every project is designed to solve a real business need and make direct hiring effortless.',
        filters: ['All', 'Corporate Sites', 'Landing Pages', 'Ecommerce', 'Systems & Apps']
      },
      aboutPage: {
        eyebrow: 'ABOUT US',
        title: 'Design, code, and strategy under one roof',
        subtitle: 'We are a digital studio focused on building websites and software that help businesses connect with and close clients.',
        whoEyebrow: 'WHO WE ARE',
        whoTitle: 'A modern studio for ambitious brands',
        whoP1: 'Web Craft Studio started with a simple conviction: businesses deserve fast, conversion-ready digital products.',
        whoP2: 'We combine clean UI design with solid software architecture to build digital assets that drive real client inquiries.',
        processEyebrow: 'HOW WE WORK',
        processTitle: 'A clear process from start to finish',
        pillars: [
          { icon: 'target', title: 'Business focus', desc: 'Every design and engineering decision serves a concrete goal for your company.' },
          { icon: 'message-square', title: 'Direct communication', desc: 'Talk straight to the people designing and building your product—no middlemen.' },
          { icon: 'trending-up', title: 'Measurable outcomes', desc: 'Built around clear goals: more qualified visits, stronger conversions, more clients.' },
          { icon: 'cpu', title: 'Constant innovation', desc: 'We use modern tools and practices to keep your brand competitive.' }
        ],
        steps: [
          { num: '01', icon: 'search', title: 'Discovery', desc: 'We review your goals, brand, and audience to define the right project scope.' },
          { num: '02', icon: 'pen-tool', title: 'Design', desc: 'We craft the visual structure, prototypes, and UI until it matches your brand.' },
          { num: '03', icon: 'code', title: 'Development', desc: 'We turn the design into a fast, maintainable site with clean code.' },
          { num: '04', icon: 'rocket', title: 'Launch & Support', desc: 'We ship your project and help with maintenance, updates, and improvements.' }
        ]
      },
      contactPage: {
        eyebrow: 'CONTACT',
        title: "Let's talk about your next project",
        subtitle: 'Message us on WhatsApp or email to plan your website.',
        heading: 'Contact details',
        desc: 'We reply directly on WhatsApp to move your proposal forward.',
        emailLabel: 'Email',
        phoneLabel: 'WhatsApp / Phone',
        locationLabel: 'Location',
        locationValue: 'Maracaibo, Venezuela · Remote projects across LATAM & worldwide',
        ctaWhatsapp: 'Message on WhatsApp'
      },
      whySection: {
        eyebrow: 'WHY CHOOSE WEB CRAFT STUDIO',
        title: 'Results you notice <span class="highlight-script">from day one</span>'
      },
      portfolioSection: {
        eyebrow: 'PORTFOLIO',
        title: 'Projects that speak for themselves',
        ctaAll: 'View full portfolio'
      },
      ctaBanner: {
        title: 'Ready to connect your business with new clients?',
        desc: 'Tell us your idea and we will turn it into a fast, conversion-focused website.',
        btn: "Let's Talk About Your Project"
      },
      footer: {
        tagline: 'Web design and landing pages built to connect businesses with clients.',
        colServices: 'SERVICES',
        colNav: 'NAVIGATION',
        colContact: 'CONTACT',
        rights: '© 2026 Web Craft Studio. All rights reserved.'
      }
    }
  },

  servicesCards: [
    {
      id: 'webs',
      icon: 'globe',
      title: { es: 'Páginas Web Corporativas', en: 'Corporate Websites' },
      desc: {
        es: 'Sitios web profesionales que presentan tu negocio con claridad y facilitan que los clientes te contraten.',
        en: 'Professional websites that present your business clearly and make it easy for clients to hire you.'
      },
      targetCategory: 'desarrollo-web'
    },
    {
      id: 'landing',
      icon: 'layout-template',
      title: { es: 'Landing Pages', en: 'Landing Pages' },
      desc: {
        es: 'Páginas de aterrizaje rápidas y enfocadas en conversión para captar consultas directas por WhatsApp.',
        en: 'Fast, conversion-focused landing pages built to capture direct WhatsApp inquiries.'
      },
      targetCategory: 'desarrollo-web'
    },
    {
      id: 'ecommerce',
      icon: 'shopping-bag',
      title: { es: 'Catálogos & Ecommerce', en: 'Catalogs & Ecommerce' },
      desc: {
        es: 'Catálogos digitales y tiendas online listos para mostrar tus productos y cerrar pedidos sin fricción.',
        en: 'Digital catalogs and online stores ready to showcase products and streamline orders.'
      },
      targetCategory: 'desarrollo-web'
    },
    {
      id: 'portafolios',
      icon: 'briefcase',
      title: { es: 'Portafolios Profesionales', en: 'Professional Portfolios' },
      desc: {
        es: 'Webs personales y de servicios diseñadas para destacar tu experiencia y generar confianza inmediata.',
        en: 'Personal and service websites designed to highlight your work and build trust fast.'
      },
      targetCategory: 'desarrollo-web'
    },
    {
      id: 'rediseño',
      icon: 'sparkles',
      title: { es: 'Rediseño & Optimización Web', en: 'Web Redesign & Optimization' },
      desc: {
        es: 'Modernizamos tu página actual para que cargue rápido, se vea bien en móviles y convierta más visitas.',
        en: 'We modernize your current site so it loads faster, looks great on mobile, and converts better.'
      },
      targetCategory: 'desarrollo-web'
    }
  ],

  whyFeatures: [
    {
      icon: 'zap',
      title: { es: 'Velocidad Extrema', en: 'Blazing Speed' },
      desc: {
        es: 'Sitios optimizados que cargan en segundos, mejorando la experiencia de usuario y tu posicionamiento.',
        en: 'Optimized sites that load fast, improving user experience and search visibility.'
      }
    },
    {
      icon: 'sparkles',
      title: { es: 'Diseño Exclusivo', en: 'Tailored Design' },
      desc: {
        es: 'Nada de plantillas genéricas. Cada proyecto se diseña a medida para reflejar tu marca.',
        en: 'No cookie-cutter templates. Every project is crafted to fit your brand identity.'
      }
    },
    {
      icon: 'layers',
      title: { es: 'Código Limpio', en: 'Clean Code' },
      desc: {
        es: 'Desarrollamos con buenas prácticas y arquitectura escalable para acompañar el crecimiento de tu negocio.',
        en: 'Built with maintainable standards and scalable architecture as your business grows.'
      }
    }
  ],

  projects: [
    {
      id: 'swiftlog',
      title: 'SwiftLog',
      subtitle: { es: 'Landing Page · Logística y Envíos', en: 'Landing Page · Logistics & Shipping' },
      headline: { es: 'Soluciones de logística y entregas de última generación', en: 'Next-generation logistics and delivery solutions' },
      summary: {
        es: 'Sitio web para empresa de logística y transporte con rastreo de paquetes en vivo, reserva de recolecciones y soporte interactivo.',
        en: 'Website for a logistics company featuring live shipment tracking, pickup booking, pricing tiers, and support.'
      },
      categories: ['Landing Pages', 'Landing Pages'],
      tags: ['Logística', 'Tracking en Vivo', 'Landing Page'],
      image: './assets/logistics.jpeg',
      theme: 'project-mockup--navy',
      url: 'https://weblogistics.vercel.app/'
    },
    {
      id: 'distrinova',
      title: 'Distrinova',
      subtitle: { es: 'Sitio Institucional B2B · Industria', en: 'B2B Corporate Site · Industrial' },
      headline: { es: 'Insumos industriales para industrias que no se detienen', en: 'Industrial supplies for operations that never stop' },
      summary: {
        es: 'Sitio institucional B2B para distribuidora de insumos industriales, con catálogo de productos y solicitud de cotización.',
        en: 'B2B corporate website for an industrial supplier with product catalog and quote requests.'
      },
      categories: ['Sitios Institucionales', 'Corporate Sites', 'Ecommerce'],
      tags: ['B2B', 'Catálogo', 'Cotizaciones'],
      theme: 'project-mockup--slate'
    },
    {
      id: 'cecilia-fernandez',
      title: 'Cecilia Fernández',
      subtitle: { es: 'Sitio Institucional · Estudio Jurídico', en: 'Corporate Site · Law Firm' },
      headline: { es: '¿Buscás asesoría legal confiable en Río Gallegos?', en: 'Looking for reliable legal counsel in Río Gallegos?' },
      summary: {
        es: 'Sitio institucional para estudio jurídico. Áreas de práctica, preguntas frecuentes y consulta directa por WhatsApp.',
        en: 'Corporate site for a law firm with practice areas, FAQs, and direct WhatsApp consultation.'
      },
      categories: ['Sitios Institucionales', 'Corporate Sites', 'Landing Pages'],
      tags: ['Sitio Institucional', 'SEO Local', 'WhatsApp'],
      theme: 'project-mockup--royal'
    },
    {
      id: 'turnos-medicos',
      title: 'AgendaMed Pro',
      subtitle: { es: 'Plataforma Web · Salud', en: 'Web Platform · Healthcare' },
      headline: { es: 'Gestión de citas médicas 24/7 con recordatorios automáticos', en: '24/7 medical appointment management with reminders' },
      summary: {
        es: 'Plataforma web con reserva online, integración de pagos y panel administrativo multi-profesional.',
        en: 'Web platform with online booking, payment integration, and multi-provider admin panel.'
      },
      categories: ['Sistemas & Apps', 'Systems & Apps'],
      tags: ['Salud', 'Reservas Online', 'Panel Admin'],
      theme: 'project-mockup--emerald'
    }
  ],

  

  faqs: [
    {
      q: {
        es: '¿Cuánto tiempo demora el desarrollo de una página web?',
        en: 'How long does it take to build a website?'
      },
      a: {
        es: 'Una landing page o sitio institucional demora entre 7 y 15 días hábiles según la complejidad y entrega de contenido. Tiendas o catálogos más amplios toman entre 3 y 5 semanas.',
        en: 'A landing page or corporate site typically takes 7–15 business days depending on scope and content. Larger catalogs or stores take 3–5 weeks.'
      }
    },
    {
      q: {
        es: '¿Cómo es la forma de pago?',
        en: 'How do payments work?'
      },
      a: {
        es: 'Trabajamos con un anticipo del 50% para iniciar el diseño y desarrollo, y el 50% restante al finalizar y aprobar el proyecto antes de publicarlo.',
        en: 'We work with a 50% deposit to kick off design and development, and the remaining 50% upon approval prior to launch.'
      }
    },
    {
      q: {
        es: '¿Qué necesito para empezar?',
        en: 'What do I need to get started?'
      },
      a: {
        es: 'Solo tu logo (si ya lo tienes), una breve descripción de tus servicios, el enlace o número de WhatsApp donde quieres recibir consultas y ejemplos de estilo que te gusten.',
        en: 'Just your logo (if available), a short overview of your services, your WhatsApp contact for leads, and any visual references you like.'
      }
    },
    {
      q: {
        es: '¿Ofrecen soporte y mantenimiento después de lanzar el sitio?',
        en: 'Do you offer support and maintenance after launch?'
      },
      a: {
        es: 'Sí, acompañamos el post-lanzamiento con correcciones iniciales, actualizaciones de contenido y planes puntuales de soporte según lo que necesite tu negocio.',
        en: 'Yes, we support post-launch checks, content updates, and ongoing maintenance options tailored to your business.'
      }
    }
  ]
};