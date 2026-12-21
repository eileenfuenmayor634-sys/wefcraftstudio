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
          <h1 class="hero__title">${t.hero.title}</h1>
          <p class="hero__subtitle">${t.hero.subtitle}</p>
          <div class="hero__cta-group">
            <button class="btn btn--primary" data-open-quote>${t.hero.ctaPrimary} <i data-lucide="arrow-right" width="16" height="16"></i></button>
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
                stroke="#1e40af" stroke-width="26" stroke-linecap="round"/>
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
          <p class="hero__subtitle">Desde la identidad de marca hasta la publicidad y la formación de tu equipo: un catálogo pensado para acompañar cada etapa de tu negocio.</p>
        </div>
      </section>

      <section class="container" style="padding: 20px 24px 80px;">
        <!-- CATEGORÍA 1 -->
        <div class="service-category-block reveal">
          <div class="service-category-header">
            <h2>Desarrollo Web, Sistemas & Apps</h2>
            <p>Landing pages, sitios institucionales, tiendas online, turnos online, sistemas a medida y apps.</p>
          </div>

          <div class="featured-service-box">
            <div>
              <span class="badge-pill">MÁS ELEGIDO</span>
              <h3 style="font-size: 1.55rem; font-weight: 800; margin-bottom: 12px;">Landing Pages, Webs Institucionales y Ecommerce</h3>
              <p style="color: var(--text-secondary); margin-bottom: 24px;">Tu sitio a medida, rápido y listo para vender, con hosting incluido.</p>
              <button class="btn btn--primary" data-open-quote="Landing Pages & Webs">
                <i data-lucide="message-circle" width="16" height="16"></i> Consultar
              </button>
            </div>
            <ul class="checklist">
              <li><i data-lucide="check" width="17" height="17"></i> Landing pages para campañas</li>
              <li><i data-lucide="check" width="17" height="17"></i> Sitios web institucionales</li>
              <li><i data-lucide="check" width="17" height="17"></i> Tiendas online</li>
              <li><i data-lucide="check" width="17" height="17"></i> Hosting y dominio por 1 año</li>
            </ul>
          </div>

          <div class="two-col-cards">


        <!--
           <div class="detail-card">
              <div>
                <h3 style="font-size: 1.3rem; font-weight: 800; margin-bottom: 8px;">Sistema de Turnos Online</h3>
                <p style="color: var(--text-secondary); font-size: 0.92rem;">Tus clientes reservan solos, 24/7, y pagan la seña por Mercado Pago.</p>
                <ul class="detail-card__list">
                  <li><i data-lucide="check" width="16" height="16" style="color: var(--accent-blue)"></i> Agenda online 24/7</li>
                  <li><i data-lucide="check" width="16" height="16" style="color: var(--accent-blue)"></i> Cobro de señas con Mercado Pago</li>
                  <li><i data-lucide="check" width="16" height="16" style="color: var(--accent-blue)"></i> Recordatorios automáticos</li>
                  <li><i data-lucide="check" width="16" height="16" style="color: var(--accent-blue)"></i> Panel para gestionar tus turnos</li>
                </ul>
              </div>   
                 <button class="btn btn--outline" data-open-quote="Sistema de Turnos Online">Consultar</button>
            </div> 
           -->



            <div class="detail-card">
              <div>
                <h3 style="font-size: 1.3rem; font-weight: 800; margin-bottom: 8px;">Sistemas a Medida y Apps</h3>
                <p style="color: var(--text-secondary); font-size: 0.92rem;">Software pensado para tu negocio: gestión interna, integraciones y apps web o móviles.</p>
                <ul class="detail-card__list">
                  <li><i data-lucide="check" width="16" height="16" style="color: var(--accent-blue)"></i> Sistemas de gestión a medida</li>
                  <li><i data-lucide="check" width="16" height="16" style="color: var(--accent-blue)"></i> Aplicaciones web y móviles</li>
                  <li><i data-lucide="check" width="16" height="16" style="color: var(--accent-blue)"></i> Integración con APIs y WhatsApp</li>
                  <li><i data-lucide="check" width="16" height="16" style="color: var(--accent-blue)"></i> Soporte y evolución continua</li>
                </ul>
              </div>
              <button class="btn btn--outline" data-open-quote="Sistemas a Medida y Apps">Consultar</button>
            </div>
          </div>
        </div>

        <!-- CATEGORÍA 2 -->

        <!--
        <div class="service-category-block reveal">
          <div class="service-category-header">
            <h2>Gestión de Contenido & Redes Sociales</h2>
            <p>Planificamos, redactamos y diseñamos el contenido de tus redes sociales, con línea gráfica propia y temas adaptados a tu negocio.</p>
          </div>

          <div class="two-col-cards">
            <div class="detail-card">
              <div>
                <h3 style="font-size: 1.3rem; font-weight: 800; margin-bottom: 8px;">Plan Imágenes</h3>
                <p style="color: var(--text-secondary); font-size: 0.92rem;">12 imágenes mensuales con línea gráfica propia y copywriting incluido.</p>
                <ul class="detail-card__list">
                  <li><i data-lucide="check" width="16" height="16" style="color: var(--accent-blue)"></i> 12 imágenes mensuales con línea gráfica personalizada</li>
                  <li><i data-lucide="check" width="16" height="16" style="color: var(--accent-blue)"></i> Planificación de contenido</li>
                  <li><i data-lucide="check" width="16" height="16" style="color: var(--accent-blue)"></i> Copywriting por publicación</li>
                  <li><i data-lucide="check" width="16" height="16" style="color: var(--accent-blue)"></i> 12 temas adaptados al negocio</li>
                </ul>
              </div>
              <button class="btn btn--outline" data-open-quote="Plan Imágenes Redes">Consultar</button>
            </div>

            <div class="detail-card">
              <div>
                <span class="badge-pill">CONTENIDO DINÁMICO</span>
                <h3 style="font-size: 1.3rem; font-weight: 800; margin-bottom: 8px;">Plan Reels + Contenido Dinámico</h3>
                <p style="color: var(--text-secondary); font-size: 0.92rem;">6 Reels + 6 imágenes mensuales con planificación estratégica.</p>
                <ul class="detail-card__list">
                  <li><i data-lucide="check" width="16" height="16" style="color: var(--accent-blue)"></i> 6 Reels + 6 imágenes mensuales</li>
                  <li><i data-lucide="check" width="16" height="16" style="color: var(--accent-blue)"></i> Planificación estratégica de contenido</li>
                  <li><i data-lucide="check" width="16" height="16" style="color: var(--accent-blue)"></i> Redacción de textos (copywriting)</li>
                  <li><i data-lucide="check" width="16" height="16" style="color: var(--accent-blue)"></i> Temas adaptados a la marca</li>
                </ul>
              </div>
              <button class="btn btn--outline" data-open-quote="Plan Reels + Contenido">Consultar</button>
            </div>
          </div>
        </div>
        -->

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
    const filters = ['Todos', 'Sitios Institucionales', 'Landing Pages', 'Ecommerce',  'Sistemas & Apps'];
    const filtered = activeFilter === 'Todos'
      ? SiteData.projects
      : SiteData.projects.filter(p => p.categories.includes(activeFilter));

    return `
      <section class="hero hero--subpage">
        <canvas class="particle-canvas" id="heroSphereCanvas"></canvas>
        <div class="container hero__content">
          <span class="eyebrow">PORTAFOLIO</span>
          <h1 class="hero__title">Proyectos que hablan por sí solos</h1>
          <p class="hero__subtitle">Cada proyecto está pensado para resolver una necesidad real de negocio. Estos son algunos de los resultados con los que encaramos cada trabajo.</p>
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
          <p class="hero__subtitle">Somos un estudio digital enfocado en crear sitios web, sistemas y soluciones tecnológicas que ayudan a marcas y negocios a crecer en internet.</p>
        </div>
      </section>

      <section class="container" style="padding: 20px 24px 88px;">
        <div class="two-col-cards" style="margin-bottom: 84px; align-items: center;">
          <div class="reveal">
            <span class="eyebrow">QUIÉNES SOMOS</span>
            <h2 style="font-size: 2.1rem; font-weight: 800; letter-spacing: -0.03em; margin-bottom: 16px;">Un estudio moderno para marcas ambiciosas</h2>
            <p style="color: var(--text-secondary); margin-bottom: 14px;">Web Craft Studio nació con una convicción simple: las empresas de Latinoamérica merecen productos digitales de primer nivel, rápidos y orientados a conversión.</p>
            <p style="color: var(--text-secondary);">Combinamos diseño minimalista con arquitectura de software sólida para construir activos digitales que impulsan ventas reales.</p>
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
          <p class="hero__subtitle">Completá el formulario y te respondemos a la brevedad con una propuesta a medida para tu marca o negocio.</p>
        </div>
      </section>

      <section class="container" style="padding: 10px 24px 96px;">
        <div class="contact-grid">
          <div class="reveal">
            <h2 style="font-size: 1.7rem; font-weight: 800; letter-spacing: -0.02em;">Nuestros datos de contacto</h2>
            <p style="color: var(--text-secondary); margin-top: 8px;">También podés escribirnos directamente por email o WhatsApp si preferís una conversación más ágil.</p>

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
                  <div style="font-weight: 700;">Venezuela · Proyectos remotos en LATAM y el mundo</div>
                </div>
              </div>
            </div>
          </div>

          <div class="form-card reveal">
            <form id="contactPageForm">
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Nombre *</label>
                  <input type="text" class="form-control" name="name" placeholder="Tu nombre" required>
                </div>
                <div class="form-group">
                  <label class="form-label">Email *</label>
                  <input type="email" class="form-control" name="email" placeholder="tu@email.com" required>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Empresa / Marca</label>
                  <input type="text" class="form-control" name="company" placeholder="Nombre de tu marca">
                </div>
                <div class="form-group">
                  <label class="form-label">Servicio de interés *</label>
                  <select class="form-control" name="service" required>
                    <option value="">Seleccioná un servicio</option>
                    <option value="Webs & Landing Pages">Webs & Landing Pages</option>
                    <option value="Tiendas Ecommerce">Tiendas Ecommerce</option>
                  <!--  <option value="Sistemas de Turnos">Sistemas de Turnos</option>-->
                    <option value="Sistemas a Medida y Apps">Sistemas a Medida y Apps</option>
                    <!-- <option value="Marketing Digital">Marketing Digital</option>-->
                  </select>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label">Mensaje *</label>
                <textarea class="form-control" name="message" rows="4" placeholder="Contanos brevemente sobre tu proyecto, plazos o ideas..." required></textarea>
              </div>

              <button type="submit" class="btn btn--primary" style="width: 100%;">
                Enviar Mensaje <i data-lucide="send" width="16" height="16"></i>
              </button>
            </form>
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
            <button class="btn btn--primary" data-open-quote>
              ${t.ctaBanner.btn} <i data-lucide="arrow-right" width="16" height="16"></i>
            </button>
          </div>
        </div>
      </section>
    `;
  }
}
