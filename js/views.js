/* ==========================================================================
   PAGE VIEWS RENDERER (INICIO, SERVICIOS, PORTAFOLIO, NOSOTROS, CONTACTO)
   ========================================================================== */
import { SiteData } from './data.js';

function pickLang(value, lang = 'es') {
  if (value && typeof value === 'object') {
    return value[lang] ?? value.es ?? value.en ?? '';
  }
  return value ?? '';
}

export class PageViews {
  static renderHome(lang) {
    const t = SiteData.translations[lang] || SiteData.translations.es;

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
            <h3 class="playing-card__title">${pickLang(card.title, lang)}</h3>
            <p class="playing-card__desc">${pickLang(card.desc, lang)}</p>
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
        <h3 class="feature-card__title">${pickLang(f.title, lang)}</h3>
        <p class="feature-card__desc">${pickLang(f.desc, lang)}</p>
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
               href="https://api.whatsapp.com/send/?phone=${SiteData.whatsappNumber}&text=Hola%20Web%20Craft%20Studio!%20hablemos%20de%20mi%20proyecto"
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
    const t = SiteData.translations[lang] || SiteData.translations.es;
    const sp = t.servicesPage;
    const icons = ['globe', 'layout', 'shopping-bag', 'code-2'];

    const plansHTML = sp.plans.map((plan, i) => `
      <article class="service-plan-card ${plan.featured ? 'service-plan-card--featured' : ''}">
        <div class="service-plan-card__top">
          <div class="service-plan-card__header-row">
            <div class="service-plan-card__icon">
              <i data-lucide="${icons[i] || 'globe'}" width="20" height="20"></i>
            </div>
            ${plan.featured ? `<span class="badge-pill">${sp.badgePopular}</span>` : ''}
          </div>
          <h3 class="service-plan-card__title">${plan.title}</h3>
          <p class="service-plan-card__subtitle">${plan.subtitle}</p>
          <a class="btn ${plan.featured ? 'btn--primary' : 'btn--outline'} service-plan-card__cta"
             href="https://api.whatsapp.com/send/?phone=${SiteData.whatsappNumber}&text=${encodeURIComponent(plan.whatsappText)}"
             target="_blank" rel="noopener noreferrer">
            ${sp.ctaButton} <i data-lucide="arrow-right" width="15" height="15"></i>
          </a>
        </div>
        <ul class="service-plan-card__list">
          ${plan.items.map(item => `
            <li><i data-lucide="check" width="16" height="16"></i> ${item}</li>
          `).join('')}
        </ul>
      </article>
    `).join('');

    return `
      <section class="hero hero--subpage">
        <canvas class="particle-canvas" id="heroSphereCanvas"></canvas>
        <div class="container hero__content">
          <span class="eyebrow">${sp.eyebrow}</span>
          <h1 class="hero__title">${sp.title}</h1>
          <p class="hero__subtitle">${sp.subtitle}</p>
        </div>
      </section>

      <section class="container" style="padding: 20px 24px 80px;">
        <!-- CATEGORÍA 1 -->
        <div class="service-category-block reveal">
          <div class="service-category-header">
            <h2>${sp.categoryTitle}</h2>
            <p>${sp.categoryDesc}</p>
          </div>

          <div class="services-cards-grid">
            ${plansHTML}
          </div>
        </div>

        <!-- FAQ -->
        <div class="reveal" style="margin-top: 72px;">
          <div class="section-header">
            <span class="eyebrow">${sp.faqEyebrow}</span>
            <h2 class="section-header__title">${sp.faqTitle}</h2>
          </div>
          <div class="faq-list">
            ${SiteData.faqs.map(item => `
              <div class="faq-item">
                <button class="faq-question" type="button">
                  <span>${pickLang(item.q, lang)}</span>
                  <i data-lucide="chevron-down" width="18" height="18"></i>
                </button>
                <div class="faq-answer">${pickLang(item.a, lang)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      ${this.renderCtaBanner(lang)}
    `;
  }

  static renderPortafolio(lang, activeFilter = 'Todos') {
    const t = SiteData.translations[lang] || SiteData.translations.es;
    const pp = t.portfolioPage;
    const filters = pp.filters;
    const allLabel = filters[0];

    const filtered = activeFilter === 'Todos' || activeFilter === allLabel
      ? SiteData.projects
      : SiteData.projects.filter(p => p.categories.includes(activeFilter));

    return `
      <section class="hero hero--subpage">
        <canvas class="particle-canvas" id="heroSphereCanvas"></canvas>
        <div class="container hero__content">
          <span class="eyebrow">${pp.eyebrow}</span>
          <h1 class="hero__title">${pp.title}</h1>
          <p class="hero__subtitle">${pp.subtitle}</p>
        </div>
      </section>

      <section class="container" style="padding: 10px 24px 90px;">
        <div class="filter-pills">
          ${filters.map(f => `
            <button class="filter-pill ${f === activeFilter || (activeFilter === 'Todos' && f === allLabel) ? 'active' : ''}" data-portfolio-filter="${f}">${f}</button>
          `).join('')}
        </div>

        <div class="portfolio-grid">
          ${filtered.map(p => this.renderProjectCard(p, lang, true)).join('')}
        </div>
      </section>

      ${this.renderCtaBanner(lang)}
    `;
  }

  static renderNosotros(lang) {
    const t = SiteData.translations[lang] || SiteData.translations.es;
    const ap = t.aboutPage;

    return `
      <section class="hero hero--subpage">
        <canvas class="particle-canvas" id="heroSphereCanvas"></canvas>
        <div class="container hero__content">
          <span class="eyebrow">${ap.eyebrow}</span>
          <h1 class="hero__title">${ap.title}</h1>
          <p class="hero__subtitle">${ap.subtitle}</p>
        </div>
      </section>

      <section class="container" style="padding: 20px 24px 88px;">
        <div class="two-col-cards" style="margin-bottom: 84px; align-items: center;">
          <div class="reveal">
            <span class="eyebrow">${ap.whoEyebrow}</span>
            <h2 style="font-size: 2.1rem; font-weight: 800; letter-spacing: -0.03em; margin-bottom: 16px;">${ap.whoTitle}</h2>
            <p style="color: var(--text-secondary); margin-bottom: 14px;">${ap.whoP1}</p>
            <p style="color: var(--text-secondary);">${ap.whoP2}</p>
          </div>

          <div class="two-col-cards reveal">
            ${ap.pillars.map(p => `
              <div class="feature-card">
                <div class="feature-card__icon"><i data-lucide="${p.icon}" width="18" height="18"></i></div>
                <h3 class="feature-card__title">${p.title}</h3>
                <p class="feature-card__desc">${p.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="section-header reveal">
          <span class="eyebrow">${ap.processEyebrow}</span>
          <h2 class="section-header__title">${ap.processTitle}</h2>
        </div>

        <div class="process-grid reveal">
          ${ap.steps.map(s => `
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
    const t = SiteData.translations[lang] || SiteData.translations.es;
    const cp = t.contactPage;

    return `
      <section class="hero hero--subpage">
        <canvas class="particle-canvas" id="heroSphereCanvas"></canvas>
        <div class="container hero__content">
          <span class="eyebrow">${cp.eyebrow}</span>
          <h1 class="hero__title">${cp.title}</h1>
          <p class="hero__subtitle">${cp.subtitle}</p>
        </div>
      </section>

      <section class="container" style="padding: 10px 24px 96px;">
        <div class="contact-grid">
          <div class="reveal">
            <h2 style="font-size: 1.7rem; font-weight: 800; letter-spacing: -0.02em;">${cp.heading}</h2>
            <p style="color: var(--text-secondary); margin-top: 8px;">${cp.desc}</p>

            <div class="contact-info-list">
              <div class="contact-info-item">
                <div class="feature-card__icon" style="margin-bottom:0;"><i data-lucide="mail" width="18" height="18"></i></div>
                <div>
                  <div style="font-size: 0.78rem; color: var(--text-muted); font-weight: 600;">${cp.emailLabel}</div>
                  <div style="font-weight: 700;">${SiteData.email}</div>
                </div>
              </div>
              <div class="contact-info-item">
                <div class="feature-card__icon" style="margin-bottom:0;"><i data-lucide="phone" width="18" height="18"></i></div>
                <div>
                  <div style="font-size: 0.78rem; color: var(--text-muted); font-weight: 600;">${cp.phoneLabel}</div>
                  <div style="font-weight: 700;">${SiteData.phoneDisplay}</div>
                </div>
              </div>
              <div class="contact-info-item">
                <div class="feature-card__icon" style="margin-bottom:0;"><i data-lucide="map-pin" width="18" height="18"></i></div>
                <div>
                  <div style="font-size: 0.78rem; color: var(--text-muted); font-weight: 600;">${cp.locationLabel}</div>
                  <div style="font-weight: 700;">${cp.locationValue}</div>
                </div>
              </div>
            </div>

            <div style="margin-top: 24px;">
              <a class="btn btn--primary"
                 href="https://api.whatsapp.com/send/?phone=${SiteData.whatsappNumber}&text=Hola%20Web%20Craft%20Studio!%20quiero%20iniciar%20un%20proyecto"
                 target="_blank" rel="noopener noreferrer">
                ${cp.ctaWhatsapp} <i data-lucide="message-circle" width="16" height="16"></i>
              </a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  static renderProjectCard(project, lang = 'es', showSummary = false) {
    const subtitle = pickLang(project.subtitle, lang);
    const headline = pickLang(project.headline, lang);
    const summary = pickLang(project.summary, lang);

    const screenContent = project.image
      ? `<img src="${project.image}" alt="${project.title}" style="width: 100%; height: 100%; object-fit: cover; display: block;">`
      : `
        <span class="project-mockup__badge">${subtitle.split('·')[0].trim()}</span>
        <div class="project-mockup__headline">${headline}</div>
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
        <div class="project-card__meta">${subtitle}</div>
        ${showSummary ? `
          <p class="project-card__summary">${summary}</p>
          <div class="project-tags">
            ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
          </div>
        ` : ''}
      </article>
    `;
  }

  static renderCtaBanner(lang) {
    const t = SiteData.translations[lang] || SiteData.translations.es;
    return `
      <section class="cta-banner-section">
        <div class="container">
          <div class="cta-card reveal">
            <h2 class="cta-card__title">${t.ctaBanner.title}</h2>
            <p class="cta-card__desc">${t.ctaBanner.desc}</p>
            <a class="btn btn--accent"
               href="https://api.whatsapp.com/send/?phone=${SiteData.whatsappNumber}&text=Hola%20Web%20Craft%20Studio!%20quiero%20iniciar%20un%20proyecto"
               target="_blank" rel="noopener noreferrer">
              ${t.ctaBanner.btn} <i data-lucide="arrow-right" width="16" height="16"></i>
            </a>
          </div>
        </div>
      </section>
    `;
  }
}