/* ==========================================================================
   DATA STORE & BILINGUAL DICTIONARY (ES / EN)
   ========================================================================== */
export const SiteData = {
  whatsappNumber: '584246370388',
  email: 'webcraftstudiomcboz@gmail.com',
  phoneDisplay: '+58 4246370388',

  translations: {
    es: {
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
      title: 'Páginas Web Corporativas',
      desc: 'Sitios web profesionales que presentan tu negocio con claridad y facilitan que los clientes te contraten.',
      targetCategory: 'desarrollo-web'
    },
    {
      id: 'landing',
      icon: 'layout-template',
      title: 'Landing Pages',
      desc: 'Páginas de aterrizaje rápidas y enfocadas en conversión para captar consultas directas por WhatsApp o formulario.',
      targetCategory: 'desarrollo-web'
    },
    {
      id: 'ecommerce',
      icon: 'shopping-bag',
      title: 'Catálogos & Ecommerce',
      desc: 'Catálogos digitales y tiendas online listos para mostrar tus productos y cerrar pedidos sin fricción.',
      targetCategory: 'desarrollo-web'
    },
    {
      id: 'portafolios',
      icon: 'briefcase',
      title: 'Portafolios Profesionales',
      desc: 'Webs personales y de servicios diseñadas para destacar tu experiencia y generar confianza inmediata.',
      targetCategory: 'desarrollo-web'
    },
    {
      id: 'rediseño',
      icon: 'sparkles',
      title: 'Rediseño & Optimización Web',
      desc: 'Modernizamos tu página actual para que cargue rápido, se vea bien en móviles y convierta más visitas.',
      targetCategory: 'desarrollo-web'
    }
  ],

  whyFeatures: [
    {
      icon: 'zap',
      title: 'Velocidad Extrema',
      desc: 'Sitios optimizados que cargan en segundos, mejorando la experiencia de usuario y tu posicionamiento en buscadores.'
    },
    {
      icon: 'sparkles',
      title: 'Diseño Exclusivo',
      desc: 'Nada de plantillas genéricas. Cada proyecto se diseña a medida para reflejar la identidad única de tu marca.'
    },
    {
      icon: 'layers',
      title: 'Código Limpio',
      desc: 'Desarrollamos con buenas prácticas y arquitectura escalable, pensando en el crecimiento futuro de tu negocio.'
    }
  ],

  projects: [
    {
      id: 'swiftlog',
      title: 'SwiftLog',
      subtitle: 'Landing Page · Logística y Envíos',
      headline: 'Soluciones de logística y entregas de última generación',
      summary: 'Sitio web para empresa de logística y transporte con rastreo de paquetes en vivo, reserva de recolecciones, planes de precios y soporte interactivo.',
      categories: ['Landing Pages'],
      tags: ['Logística', 'Tracking en Vivo', 'Landing Page'],
      image: './assets/logistics.jpeg',
      theme: 'project-mockup--navy',
      url: 'https://weblogistics.vercel.app/'
    },
    {
      id: 'distrinova',
      title: 'Distrinova',
      subtitle: 'Sitio Institucional B2B · Industria',
      headline: 'Insumos industriales para industrias que no se detienen',
      summary: 'Sitio institucional B2B para distribuidora de insumos industriales para Oil & Gas, con catálogo de productos y solicitud de cotización.',
      categories: ['Sitios Institucionales', 'Ecommerce'],
      tags: ['B2B', 'Catálogo', 'Cotizaciones'],
      theme: 'project-mockup--slate'
    },
    {
      id: 'cecilia-fernandez',
      title: 'Cecilia Fernández',
      subtitle: 'Sitio Institucional · Estudio Jurídico',
      headline: '¿Buscás asesoría legal confiable en Río Gallegos?',
      summary: 'Sitio institucional para estudio jurídico en Río Gallegos. Áreas de práctica, preguntas frecuentes y consulta directa por WhatsApp.',
      categories: ['Sitios Institucionales', 'Landing Pages'],
      tags: ['Sitio Institucional', 'SEO Local', 'WhatsApp'],
      theme: 'project-mockup--royal'
    },
    {
      id: 'turnos-medicos',
      title: 'AgendaMed Pro',
      subtitle: 'Plataforma Web · Salud',
      headline: 'Gestión de citas médicas 24/7 con recordatorios automáticos',
      summary: 'Plataforma web con reserva online, integración de pagos y panel administrativo multi-profesional.',
      categories: ['Sistemas & Apps'],
      tags: ['Salud', 'Reservas Online', 'Panel Admin'],
      theme: 'project-mockup--emerald'
    }
  ],

  faqs: [
    {
      q: '¿Cuánto tiempo demora el desarrollo de una página web?',
      a: 'Una landing page o sitio institucional demora entre 7 y 15 días hábiles según la complejidad y entrega de contenido. Tiendas online o catálogos más amplios toman entre 3 y 5 semanas.'
    },
    {
      q: '¿Cómo es la forma de pago?',
      a: 'Trabajamos con un anticipo del 50% para iniciar el diseño y desarrollo, y el 50% restante al finalizar y aprobar el proyecto antes de su publicación.'
    },
    {
      q: '¿Qué necesito para empezar?',
      a: 'Solo tu idea, el logo o identidad visual si ya contás con ella, y una breve reunión inicial donde definimos objetivos, estructura y secciones clave.'
    },
    {
      q: '¿Ofrecen soporte y mantenimiento después de lanzar el sitio?',
      a: 'Sí, todos nuestros desarrollos incluyen 30 días de soporte técnico sin cargo y planes opcionales de mantenimiento evolutivo, hosting y optimización SEO.'
    }
  ]
};