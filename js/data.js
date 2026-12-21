/* ==========================================================================
   DATA STORE & BILINGUAL DICTIONARY (ES / EN)
   ========================================================================== */
export const SiteData = {
  whatsappNumber: '584246370388',
  email: 'webcraftstudiomcboz.com',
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
        title: 'Transformamos ideas en<br>experiencias digitales',
        subtitle: 'En Web Craft Studio creamos páginas web, sistemas a medida y apps: rápidos, modernos y pensados para convertir.',
        ctaPrimary: 'Hablemos de tu Proyecto',
        ctaSecondary: 'Ver Portafolio'
      },
      showcase: {
        title: 'Hablemos de tu proyecto'
      },
      servicesSection: {
        eyebrow: 'SERVICIOS',
        title: 'Todo lo que tu marca<br>necesita para escalar',
        ctaAll: 'Ver todos los servicios',
        cardMore: 'Ver más'
      },
      whySection: {
        eyebrow: 'POR QUÉ ELEGIR WEB CRAFT STUDIO',
        title: 'Resultados que se notan<br>desde el primer día'
      },
      portfolioSection: {
        eyebrow: 'PORTAFOLIO',
        title: 'Proyectos que hablan por sí solos',
        ctaAll: 'Ver portafolio completo'
      },
      ctaBanner: {
        title: '¿Listo para llevar tu marca al siguiente nivel?',
        desc: 'Contanos tu idea y te ayudamos a convertirla en una experiencia digital de alto nivel.',
        btn: 'Hablemos de tu Proyecto'
      },
      footer: {
        tagline: 'Diseño de páginas web y landing pages, sistemas a medida y apps.',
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
        title: 'We transform ideas into<br>digital experiences',
        subtitle: 'At Web Craft Studio we build websites, custom systems and apps: fast, modern and designed to convert.',
        ctaPrimary: "Let's Talk About Your Project",
        ctaSecondary: 'View Portfolio'
      },
      showcase: {
        title: "Let's talk about your project"
      },
      servicesSection: {
        eyebrow: 'SERVICES',
        title: 'Everything your brand<br>needs to scale',
        ctaAll: 'View all services',
        cardMore: 'Learn more'
      },
      whySection: {
        eyebrow: 'WHY CHOOSE SOFTIVA STUDIO',
        title: 'Results you notice<br>from day one'
      },
      portfolioSection: {
        eyebrow: 'PORTFOLIO',
        title: 'Projects that speak for themselves',
        ctaAll: 'View full portfolio'
      },
      ctaBanner: {
        title: 'Ready to take your brand to the next level?',
        desc: 'Tell us your idea and we will help you turn it into a high-level digital experience.',
        btn: "Let's Talk About Your Project"
      },
      footer: {
        tagline: 'Web design and landing pages, custom systems and apps.',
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
      title: 'Webs & Landing Pages',
      desc: 'Páginas web institucionales y landing pages rápidas, optimizadas para Google y pensadas para generar consultas.',
      targetCategory: 'desarrollo-web'
    },
    {
      id: 'sistemas',
      icon: 'code-2',
      title: 'Sistemas a Medida y Apps',
      desc: 'Sistemas de gestión, aplicaciones web y apps hechas a medida para cómo trabaja tu negocio.',
      targetCategory: 'desarrollo-web'
    },
    {
      id: 'ecommerce',
      icon: 'shopping-bag',
      title: 'Tiendas Ecommerce',
      desc: 'Tiendas online con cobro por Mercado Pago y pedidos por WhatsApp, listas para vender.',
      targetCategory: 'desarrollo-web'
    },
    
    
   /* {
      id: 'turnos',
      icon: 'calendar-check',
      title: 'Sistemas de Turnos',
      desc: 'Agenda online 24/7 con cobro de señas, recordatorios automáticos y panel de gestión.',
      targetCategory: 'desarrollo-web'
    }*/
    {
      id: 'marketing',
      icon: 'megaphone',
      title: 'Marketing Digital',
      desc: 'Branding, campañas en Meta Ads y Google Ads y contenido para redes que convierten.',
      targetCategory: 'publicidad'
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
      image: assets('./assets/logistics.jpeg'),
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
      subtitle: 'Sistema de Turnos Online · Salud',
      headline: 'Gestión de turnos médicos 24/7 con recordatorios automáticos',
      summary: 'Plataforma web con reserva online, integración de cobro de señas por Mercado Pago y panel administrativo multi-profesional.',
      categories: [/*'Sistemas de Turnos'*/, 'Sistemas & Apps'],
      tags: [, 'Mercado Pago', 'Panel Admin'],
      theme: 'project-mockup--emerald'
    }
  ],

  faqs: [
    {
      q: '¿Cuánto tiempo demora el desarrollo de una página web?',
      a: 'Una landing page o sitio institucional demora entre 7 y 15 días hábiles según la complejidad y entrega de contenido. Sistemas a medida o tiendas ecommerce toman entre 3 y 5 semanas.'
    },
    {
      q: '¿Cómo es la forma de pago?',
      a: 'Trabajamos con un anticipo del 50% para iniciar el diseño y desarrollo, y el 50% restante al finalizar y aprobar el proyecto antes de su publicación.'
    },
    {
      q: '¿Qué necesito para empezar?',
      a: 'Solo tu idea, el logo o identidad visual si ya contás con ella, y una breve reunión inicial donde definimos objetivos, estructura y funcionalidades clave.'
    },
    {
      q: '¿Ofrecen soporte y mantenimiento después de lanzar el sitio?',
      a: 'Sí, todos nuestros desarrollos incluyen 30 días de soporte técnico sin cargo y planes opcionales de mantenimiento evolutivo, hosting y optimización SEO.'
    }
  ]
};
