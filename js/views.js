/* ==========================================================================
   PAGE VIEWS RENDERER (INICIO, SERVICIOS, PORTAFOLIO, NOSOTROS, CONTACTO)
   ========================================================================== */
import { SiteData } from './data.js';

export class PageViews {
  static renderHome(lang) {
    const t = SiteData.translations[lang];

    const cardsHTML = SiteData.servicesCards.map((card, index) => `
      <article class="playing-card" data-card-index="${index}" data-service-id="${card.id}">
        <div class="playing-card__face playing-card__back">
          <div class="playing-card__back-frame">
            <div class="playing-card__seal">
              <span class="playing-card__seal-letter">W</span>
              <span class="playing-card__seal-text">WEB CRAFT<br>STUDIO</span>
            </div>
          </div>
        </div>
        <div class="playing-card__face playing-card__front">
          <div>
            <div class="playing-card__icon">
              <i data-lucide="${card.icon}" width="20" height="20"></i>
            </div>
            <h3 class="playing-card__title">${card.title}</h3>
            <p class="playing-card__desc">${card.desc}</p>
          </div>
          <a href="#/servicios" class="playing-card__link">
            ${t.servicesSection.cardMore} <i data-lucide="arrow-right" width="15" height="15"></i>
          </a>
        </div>
      </article>
    `).join('');

    const whyHTML = SiteData.whyFeatures.map(f => `
      <div class="feature-card reveal">
        <div class="feature-card__icon">
          <i data-lucide="${f.icon}" width="20" height="20"></i>
        </div>
        <h3 class="feature-card__title">${f.title}</h3>
        <p class="feature-card__desc">${f.desc}</p>
      </div>
    `).join('');

    return `
      <!-- HERO SECTION -->
      <section class="hero">
        <canvas class="particle-canvas" id="heroSphereCanvas"></canvas>
        <div class="container hero__content">
          <span class="eyebrow">WEB CRAFT STUDIO</span>
          <h1 class="hero__title">${t.hero.title}</h1>
          <p class="hero__subtitle">${t.hero.subtitle}</p>
          <div class="hero__cta-group">
            <a class="btn btn--primary"
               href="https://api.whatsapp.com/send/?phone=584246370388&text=Hola%20Web%20Craft%20Studio!%20hablemos%20de%20mi%20proyecto"
               target="_blank" rel="noopener noreferrer">
              ${t.hero.ctaPrimary} <i data-lucide="arrow-right" width="16" height="16"></i>
            </a>
            <a href="#/portafolio" class="btn btn--outline">${t.hero.ctaSecondary}</a>
          </div>
        </div>
      </section>

      <!-- INTERACTIVE 3D SHOWCASE -->
      <section class="showcase-section">
        <div class="container">
          <div class="showcase-box reveal">
            <span class="showcase-box__watermark">Web Craft Studio</span>
            <canvas class="showcase-box__canvas" id="showcaseCanvas"></canvas>
            <div class="showcase-overlay">
              <h2 class="showcase-overlay__title">${t.showcase.title}</h2>
            </div>
            <div class="showcase-box__controls">
              <button class="showcase-ctrl-btn" id="toggleShowcaseBtn" title="Pausar/Reproducir">
                <i data-lucide="pause" width="15" height="15"></i>
              </button>
              <button class="showcase-ctrl-btn" id="resetShowcaseBtn" title="Reiniciar">
                <i data-lucide="rotate-ccw" width="15" height="15"></i>
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- SERVICES DECK + BLUE S-RIBBON + WHY CHOOSE US -->
      <section class="services-deck-section" id="servicesDeckSection">
        <svg class="blue-ribbon-bg" viewBox="0 0 1440 760" fill="none" preserveAspectRatio="none">
          <path d="M-80 120 C 380 20, 1120 40, 1280 260 C 1420 450, 180 420, 80 610 C 20 720, 980 730, 1520 690"
                stroke="#1863dc" stroke-width="26" stroke-linecap="round"/>
        </svg>

        <div class="container" style="position: relative; z-index: 2;">
          <div class="section-header reveal">
            <span class="eyebrow">${t.servicesSection.eyebrow}</span>
            <h2 class="section-header__title">${t.servicesSection.title}</h2>
          </div>

          <div class="deck-wrapper" id="playingCardsDeck">
            ${cardsHTML}
          </div>

          <div style="text-align: center; margin-bottom: 84px;">
            <a href="#/servicios" class="btn btn--outline">${t.servicesSection.ctaAll}</a>
          </div>

          <!-- WHY CHOOSE US -->
          <div class="why-section">
            <div class="section-header reveal">
              <span class="eyebrow">${t.whySection.eyebrow}</span>
              <h2 class="section-header__title">${t.whySection.title}</h2>
            </div>
            <div class="why-grid">
              ${whyHTML}
            </div>
          </div>
        </div>
      </section>

      ${this.renderCtaBanner(lang)}
    `;
  }

  static renderServicios(lang) {
    return `
      <section class="hero hero--subpage">
        <canvas class="particle-canvas" id="heroSphereCanvas"></canvas>
        <div class="container hero__content">
          <span class="eyebrow">SERVICIOS</span>
          <h1 class="hero__title">Todo lo que tu marca necesita para escalar</h1>
          <p class="hero__subtitle">Páginas web diseñadas para que los clientes conecten y contraten a tu negocio de forma directa.</p>
        </div>
      </section>

      <section class="container" style="padding: 20px 24px 80px;">
        <!-- CATEGORÍA 1 -->
        <div class="service-category-block reveal">
          <div class="service-category-header">
            <h2>Páginas Web y Soluciones a Medida</h2>
            <p>Landing pages, sitios institucionales, catálogos/ecommerce y desarrollos a medida.</p>
          </div>

          <div class="services-cards-grid">
            <article class="service-plan-card service-plan-card--featured">
              <div class="service-plan-card__top">
                <div class="service-plan-card__header-row">
                  <div class="service-plan-card__icon">
                    <i data-lucide="globe" width="20" height="20"></i>
                  </div>
                  <span class="badge-pill">MÁS ELEGIDO</span>
                </div>
                <h3 class="service-plan-card__title">Landing Pages &amp; Webs</h3>
                <p class="service-plan-card__subtitle">Para negocios que quieren que sus clientes los contacten y contraten.</p>
                <a class="btn btn--primary service-plan-card__cta"
                   href="https://api.whatsapp.com/send/?phone=584246370388&text=Hola%20Web%20Craft%20Studio!%20quiero%20consultar%20por%20Landing%20Pages%20y%20Webs"
                   target="_blank" rel="noopener noreferrer">
                  Contactar <i data-lucide="arrow-right" width="15" height="15"></i>
                </a>
              </div>
              <ul class="service-plan-card__list">
                <li><i data-lucide="check" width="16" height="16"></i> Landing pages para campañas</li>
                <li><i data-lucide="check" width="16" height="16"></i> Enfoque en conversión directa</li>
                <li><i data-lucide="check" width="16" height="16"></i> Botón directo a WhatsApp</li>
                <li><i data-lucide="check" width="16" height="16"></i> Diseño responsive</li>
                <li><i data-lucide="check" width="16" height="16"></i> Hosting y dominio por 1 año</li>
              </ul>
            </article>

            <article class="service-plan-card">
              <div class="service-plan-card__top">
                <div class="service-plan-card__header-row">
                  <div class="service-plan-card__icon">
                    <i data-lucide="layout" width="20" height="20"></i>
                  </div>
                </div>
                <h3 class="service-plan-card__title">Sitios Institucionales</h3>
                <p class="service-plan-card__subtitle">Presencia sólida con secciones claras de servicios y confianza.</p>
                <a class="btn btn--outline service-plan-card__cta"
                   href="https://api.whatsapp.com/send/?phone=584246370388&text=Hola%20Web%20Craft%20Studio!%20quiero%20consultar%20por%20Sitios%20Institucionales"
                   target="_blank" rel="noopener noreferrer">
                  Contactar <i data-lucide="arrow-right" width="15" height="15"></i>
                </a>
              </div>
              <ul class="service-plan-card__list">
                <li><i data-lucide="check" width="16" height="16"></i> Arquitectura multipágina</li>
                <li><i data-lucide="check" width="16" height="16"></i> Portafolio de proyectos</li>
                <li><i data-lucide="check" width="16" height="16"></i> SEO base técnico</li>
                <li><i data-lucide="check" width="16" height="16"></i> Carga rápida</li>
              </ul>
            </article>

            <article class="service-plan-card">
              <div class="service-plan-card__top">
                <div class="service-plan-card__header-row">
                  <div class="service-plan-card__icon">
                    <i data-lucide="shopping-bag" width="20" height="20"></i>
                  </div>
                </div>
                <h3 class="service-plan-card__title">Tiendas &amp; Catálogos</h3>
                <p class="service-plan-card__subtitle">Muestra tus productos y facilita pedidos por WhatsApp.</p>
                <a class="btn btn--outline service-plan-card__cta"
                   href="https://api.whatsapp.com/send/?phone=584246370388&text=Hola%20Web%20Craft%20Studio!%20quiero%20consultar%20por%20Tiendas%20y%20Catalogos"
                   target="_blank" rel="noopener noreferrer">
                  Contactar <i data-lucide="arrow-right" width="15" height="15"></i>
                </a>
              </div>
              <ul class="service-plan-card__list">
                <li><i data-lucide="check" width="16" height="16"></i> Catálogo organizado</li>
                <li><i data-lucide="check" width="16" height="16"></i> Flujo de pedido directo</li>
                <li><i data-lucide="check" width="16" height="16"></i> Filtros por categoría</li>
                <li><i data-lucide="check" width="16" height="16"></i> Estructura escalable</li>
              </ul>
            </article>

            <article class="service-plan-card">
              <div class="service-plan-card__top">
                <div class="service-plan-card__header-row">
                  <div class="service-plan-card__icon">
                    <i data-lucide="code-2" width="20" height="20"></i>
                  </div>
                </div>
                <h3 class="service-plan-card__title">Sistemas a Medida y Apps</h3>
                <p class="service-plan-card__subtitle">Software pensado para tu negocio: gestión interna e integraciones.</p>
                <a class="btn btn--outline service-plan-card__cta"
                   href="https://api.whatsapp.com/send/?phone=584246370388&text=Hola%20Web%20Craft%20Studio!%20quiero%20consultar%20por%20Sistemas%20a%20Medida%20y%20Apps"
                   target="_blank" rel="noopener noreferrer">
                  Contactar <i data-lucide="arrow-right" width="15" height="15"></i>
                </a>
              </div>
              <ul class="service-plan-card__list">
                <li><i data-lucide="check" width="16" height="16"></i> Sistemas de gestión a medida</li>
                <li><i data-lucide="check" width="16" height="16"></i> Aplicaciones web y móviles</li>
                <li><i data-lucide="check" width="16" height="16"></i> Integración con APIs y WhatsApp</li>
                <li><i data-lucide="check" width="16" height="16"></i> Soporte y evolución continua</li>
              </ul>
            </article>
          </div>
        </div>

        <!-- FAQ -->
        <div class="reveal" style="margin-top: 72px;">
          <div class="section-header">
            <span class="eyebrow">PREGUNTAS FRECUENTES</span>
            <h2 class="section-header__title">Resolvemos tus dudas</h2>
          </div>
          <div class="faq-list">
            ${SiteData.faqs.map(item => `
              <div class="faq-item">
                <button class="faq-question">
                  <span>${item.q}</span>
                  <i data-lucide="chevron-down" width="18" height="18"></i>
                </button>
                <div class="faq-answer">${item.a}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      ${this.renderCtaBanner(lang)}
    `;
  }

  static renderPortafolio(lang, activeFilter = 'Todos') {
    const filters = ['Todos', 'Sitios Institucionales', 'Landing Pages', 'Ecommerce', 'Sistemas & Apps'];
    const filtered = activeFilter === 'Todos'
      ? SiteData.projects
      : SiteData.projects.filter(p => p.categories.includes(activeFilter));

    return `
      <section class="hero hero--subpage">
        <canvas class="particle-canvas" id="heroSphereCanvas"></canvas>
        <div class="container hero__content">
          <span class="eyebrow">PORTAFOLIO</span>
          <h1 class="hero__title">Proyectos que hablan por sí solos</h1>
          <p class="hero__subtitle">Cada proyecto está pensado para resolver una necesidad real de negocio y facilitar la contratación directa.</p>
        </div>
      </section>

      <section class="container" style="padding: 10px 24px 90px;">
        <div class="filter-pills">
          ${filters.map(f => `
            <button class="filter-pill ${f === activeFilter ? 'active' : ''}" data-portfolio-filter="${f}">${f}</button>
          `).join('')}
        </div>

        <div class="portfolio-grid">
          ${filtered.map(p => this.renderProjectCard(p, true)).join('')}
        </div>
      </section>

      ${this.renderCtaBanner(lang)}
    `;
  }

  static renderNosotros(lang) {
    const pillars = [
      { icon: 'target', title: 'Enfoque en el negocio', desc: 'Cada decisión de diseño y desarrollo responde a un objetivo concreto de tu empresa.' },
      { icon: 'message-square', title: 'Comunicación directa', desc: 'Hablás directamente con quienes diseñan y construyen tu proyecto, sin intermediarios.' },
      { icon: 'trending-up', title: 'Resultados medibles', desc: 'Diseñamos y desarrollamos con objetivos de negocio claros: más visitas, más conversiones, más clientes.' },
      { icon: 'cpu', title: 'Innovación constante', desc: 'Adoptamos las mejores herramientas y tecnologías del momento para mantener a tu marca a la vanguardia.' }
    ];

    const steps = [
      { num: '01', icon: 'search', title: 'Descubrimiento', desc: 'Escuchamos tus objetivos, tu marca y tu audiencia para definir el alcance ideal del proyecto.' },
      { num: '02', icon: 'pen-tool', title: 'Diseño', desc: 'Creamos la estructura visual, prototipos y estética del sitio hasta llegar a una propuesta clara y moderna que te represente.' },
      { num: '03', icon: 'code', title: 'Desarrollo', desc: 'Convertimos el diseño en un sitio real, rápido y robusto, con código limpio y buenas prácticas.' },
      { num: '04', icon: 'rocket', title: 'Lanzamiento & Soporte', desc: 'Publicamos el proyecto y seguimos acompañándote con mantenimiento, mejoras y soporte continuo.' }
    ];

    return `
      <section class="hero hero--subpage">
        <canvas class="particle-canvas" id="heroSphereCanvas"></canvas>
        <div class="container hero__content">
          <span class="eyebrow">SOBRE NOSOTROS</span>
          <h1 class="hero__title">Diseño, código y estrategia bajo un mismo techo</h1>
          <p class="hero__subtitle">Somos un estudio digital enfocado en crear sitios web y soluciones tecnológicas que ayudan a negocios a conectar y cerrar clientes.</p>
        </div>
      </section>

      <section class="container" style="padding: 20px 24px 88px;">
        <div class="two-col-cards" style="margin-bottom: 84px; align-items: center;">
          <div class="reveal">
            <span class="eyebrow">QUIÉNES SOMOS</span>
            <h2 style="font-size: 2.1rem; font-weight: 800; letter-spacing: -0.03em; margin-bottom: 16px;">Un estudio moderno para marcas ambiciosas</h2>
            <p style="color: var(--text-secondary); margin-bottom: 14px;">Web Craft Studio nació con una convicción simple: las empresas merecen productos digitales de primer nivel, rápidos y orientados a conversión.</p>
            <p style="color: var(--text-secondary);">Combinamos diseño limpio con arquitectura de software sólida para construir activos digitales que impulsan contrataciones reales.</p>
          </div>

          <div class="two-col-cards reveal">
            ${pillars.map(p => `
              <div class="feature-card">
                <div class="feature-card__icon"><i data-lucide="${p.icon}" width="18" height="18"></i></div>
                <h3 class="feature-card__title">${p.title}</h3>
                <p class="feature-card__desc">${p.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="section-header reveal">
          <span class="eyebrow">CÓMO TRABAJAMOS</span>
          <h2 class="section-header__title">Un proceso claro, de principio a fin</h2>
        </div>

        <div class="process-grid reveal">
          ${steps.map(s => `
            <div class="process-card">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 18px;">
                <div class="feature-card__icon" style="margin-bottom:0;"><i data-lucide="${s.icon}" width="18" height="18"></i></div>
                <span style="font-weight: 800; color: #d4d4d8; font-size: 1.1rem;">${s.num}</span>
              </div>
              <h3 class="feature-card__title">${s.title}</h3>
              <p class="feature-card__desc">${s.desc}</p>
            </div>
          `).join('')}
        </div>
      </section>

      ${this.renderCtaBanner(lang)}
    `;
  }

  static renderContacto(lang) {
    return `
      <section class="hero hero--subpage">
        <canvas class="particle-canvas" id="heroSphereCanvas"></canvas>
        <div class="container hero__content">
          <span class="eyebrow">CONTACTO</span>
          <h1 class="hero__title">Hablemos de tu próximo proyecto</h1>
          <p class="hero__subtitle">Escribinos directo por WhatsApp o correo para coordinar tu página web.</p>
        </div>
      </section>

      <section class="container" style="padding: 10px 24px 96px;">
        <div class="contact-grid">
          <div class="reveal">
            <h2 style="font-size: 1.7rem; font-weight: 800; letter-spacing: -0.02em;">Nuestros datos de contacto</h2>
            <p style="color: var(--text-secondary); margin-top: 8px;">Te respondemos directo por WhatsApp para avanzar con tu propuesta.</p>

            <div class="contact-info-list">
              <div class="contact-info-item">
                <div class="feature-card__icon" style="margin-bottom:0;"><i data-lucide="mail" width="18" height="18"></i></div>
                <div>
                  <div style="font-size: 0.78rem; color: var(--text-muted); font-weight: 600;">Email</div>
                  <div style="font-weight: 700;">${SiteData.email}</div>
                </div>
              </div>
              <div class="contact-info-item">
                <div class="feature-card__icon" style="margin-bottom:0;"><i data-lucide="phone" width="18" height="18"></i></div>
                <div>
                  <div style="font-size: 0.78rem; color: var(--text-muted); font-weight: 600;">WhatsApp / Teléfono</div>
                  <div style="font-weight: 700;">${SiteData.phoneDisplay}</div>
                </div>
              </div>
              <div class="contact-info-item">
                <div class="feature-card__icon" style="margin-bottom:0;"><i data-lucide="map-pin" width="18" height="18"></i></div>
                <div>
                  <div style="font-size: 0.78rem; color: var(--text-muted); font-weight: 600;">Ubicación</div>
                  <div style="font-weight: 700;">Maracaibo, Venezuela · Proyectos remotos en LATAM y el mundo</div>
                </div>
              </div>
            </div>

            <div style="margin-top: 24px;">
              <a class="btn btn--primary"
                 href="https://api.whatsapp.com/send/?phone=584246370388&text=Hola%20Web%20Craft%20Studio!%20quiero%20iniciar%20un%20proyecto"
                 target="_blank" rel="noopener noreferrer">
                Escribir por WhatsApp <i data-lucide="message-circle" width="16" height="16"></i>
              </a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  static renderProjectCard(project, showSummary = false) {
    const screenContent = project.image
      ? `<img src="${project.image}" alt="${project.title}" style="width: 100%; height: 100%; object-fit: cover; display: block;">`
      : `
        <span class="project-mockup__badge">${project.subtitle.split('·')[0].trim()}</span>
        <div class="project-mockup__headline">${project.headline}</div>
      `;

    const mockupHTML = `
      <div class="project-mockup">
        <div class="project-mockup__chrome">
          <span class="chrome-dot"></span>
          <span class="chrome-dot"></span>
          <span class="chrome-dot"></span>
        </div>
        <div class="project-mockup__screen ${project.theme}" style="${project.image ? 'padding: 0; overflow: hidden;' : ''}">
          ${screenContent}
        </div>
      </div>
    `;

    return `
      <article class="project-card reveal">
        ${project.url
          ? `<a href="${project.url}" target="_blank" rel="noopener noreferrer" style="text-decoration: none; color: inherit; display: block;">${mockupHTML}</a>`
          : mockupHTML
        }
        <h3 class="project-card__title">
          ${project.url
            ? `<a href="${project.url}" target="_blank" rel="noopener noreferrer" style="text-decoration: none; color: inherit;">${project.title} ↗</a>`
            : project.title
          }
        </h3>
        <div class="project-card__meta">${project.subtitle}</div>
        ${showSummary ? `
          <p class="project-card__summary">${project.summary}</p>
          <div class="project-tags">
            ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
          </div>
        ` : ''}
      </article>
    `;
  }

  static renderCtaBanner(lang) {
    const t = SiteData.translations[lang];
    return `
      <section class="cta-banner-section">
        <div class="container">
          <div class="cta-card reveal">
            <h2 class="cta-card__title">${t.ctaBanner.title}</h2>
            <p class="cta-card__desc">${t.ctaBanner.desc}</p>
            <a class="btn btn--accent"
               href="https://api.whatsapp.com/send/?phone=584246370388&text=Hola%20Web%20Craft%20Studio!%20quiero%20iniciar%20un%20proyecto"
               target="_blank" rel="noopener noreferrer">
              ${t.ctaBanner.btn} <i data-lucide="arrow-right" width="16" height="16"></i>
            </a>
          </div>
        </div>
      </section>
    `;
  }
}