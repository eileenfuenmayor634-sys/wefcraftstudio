/* ==========================================================================
   MAIN APPLICATION CONTROLLER (SPA ROUTER, SCROLL ANIMATIONS, I18N & MODAL)
   ========================================================================== */
import { SiteData } from './data.js';
import { ParticleSphereEngine, ShowcaseSceneEngine } from './visuals.js';
import { PageViews } from './views.js';
import { CookieManager } from './cookies.js';

class WebCraftApp {
  constructor() {
    const savedLang = CookieManager.get('wcs_lang') || localStorage.getItem('wcs_lang');

    this.state = {
      lang: savedLang === 'en' || savedLang === 'es' ? savedLang : 'es',
      route: this.parseRoute(),
      portfolioFilter: 'Todos'
    };

    this.sphereEngine = null;
    this.showcaseEngine = null;
    this._deckScrollHandler = null;

    this.init();
  }

  init() {
    this.syncLanguageUI(this.state.lang);
    this.bindGlobalEvents();
    this.bindCookieBanner();
    this.render();
  }

  parseRoute() {
    return window.location.hash.replace('#', '') || '/';
  }

  navigate(route) {
    window.location.hash = route;
  }

  setLanguage(nextLang) {
    if (nextLang !== 'es' && nextLang !== 'en') return;

    this.state.lang = nextLang;
    this.state.portfolioFilter = 'Todos';

    CookieManager.set('wcs_lang', nextLang, 180);
    localStorage.setItem('wcs_lang', nextLang);

    this.syncLanguageUI(nextLang);
    this.updateChromeTranslations();
    this.render();
  }

  syncLanguageUI(lang) {
    document.documentElement.lang = lang;
    const label = document.getElementById('currentLangLabel');
    if (label) label.textContent = lang.toUpperCase();
  }

  bindCookieBanner() {
    const banner = document.getElementById('cookieBanner');
    if (!banner) return;

    const existingConsent = CookieManager.getConsent();
    if (existingConsent) {
      CookieManager.applyConsent(existingConsent);
      banner.hidden = true;
    } else {
      banner.hidden = false;
    }

    document.getElementById('acceptCookiesBtn')?.addEventListener('click', () => {
      CookieManager.saveConsent({ analytics: true, marketing: true });
      banner.hidden = true;
    });

    document.getElementById('rejectCookiesBtn')?.addEventListener('click', () => {
      CookieManager.saveConsent({ analytics: false, marketing: false });
      banner.hidden = true;
    });
  }

  bindGlobalEvents() {
    window.addEventListener('hashchange', () => {
      this.state.route = this.parseRoute();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      this.closeMobileMenu();
      this.render();
    });

    // Mobile Menu Toggle
    document.getElementById('mobileMenuBtn')?.addEventListener('click', () => {
      document.getElementById('mainNavLinks')?.classList.toggle('mobile-open');
    });

    // Language Dropdown Toggle & Delegation
    const langBtn = document.getElementById('langBtn');
    const langMenu = document.getElementById('langMenu');

    langBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      langMenu?.classList.toggle('open');
    });

    document.addEventListener('click', (e) => {
      const langOption = e.target.closest('[data-set-lang]');
      if (langOption) {
        this.setLanguage(langOption.dataset.setLang);
        langMenu?.classList.remove('open');
        return;
      }

      if (!e.target.closest('.lang-switcher')) {
        langMenu?.classList.remove('open');
      }
    });

    // Quote Modal Controls
    document.getElementById('closeQuoteModal')?.addEventListener('click', () => this.closeQuoteModal());
    document.getElementById('quoteModalBackdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'quoteModalBackdrop') this.closeQuoteModal();
    });

    document.getElementById('quoteModalForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      const name = formData.get('name');
      const service = formData.get('service');
      const details = formData.get('details');
      const text = encodeURIComponent(
        `Hola Web Craft Studio! Soy ${name}, quiero cotizar un proyecto de: ${service}. ${details}`
      );
      window.open(
        `https://api.whatsapp.com/send/?phone=${SiteData.whatsappNumber}&text=${text}`,
        '_blank',
        'noopener,noreferrer'
      );
      this.closeQuoteModal();
    });
  }

  closeMobileMenu() {
    document.getElementById('mainNavLinks')?.classList.remove('mobile-open');
  }

  openQuoteModal(preselectedService = '') {
    const modal = document.getElementById('quoteModalBackdrop');
    const select = document.getElementById('modalServiceSelect');
    if (preselectedService && select) {
      select.value = preselectedService;
    }
    modal?.classList.add('open');
  }

  closeQuoteModal() {
    document.getElementById('quoteModalBackdrop')?.classList.remove('open');
  }

  updateActiveNav() {
    document.querySelectorAll('.nav-link[data-route]').forEach(link => {
      link.classList.toggle('active', link.dataset.route === this.state.route);
    });
  }

  updateChromeTranslations() {
    const t = SiteData.translations?.[this.state.lang];
    if (!t) return;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const val = el.dataset.i18n.split('.').reduce((acc, k) => acc?.[k], t);
      if (typeof val !== 'string') return;

      const icon = el.querySelector('[data-lucide], svg');
      if (icon) {
        const textNode = Array.from(el.childNodes).find(
          n => n.nodeType === Node.TEXT_NODE && n.textContent.trim() !== ''
        );
        if (textNode) {
          textNode.textContent = ` ${val} `;
        } else {
          el.insertBefore(document.createTextNode(`${val} `), icon);
        }
      } else {
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const val = el.dataset.i18nPlaceholder.split('.').reduce((acc, k) => acc?.[k], t);
      if (typeof val === 'string') el.placeholder = val;
    });

    document.querySelectorAll('[data-set-lang]').forEach(opt => {
      opt.classList.toggle('selected', opt.dataset.setLang === this.state.lang);
    });
  }

  render() {
    if (this.sphereEngine) {
      this.sphereEngine.destroy();
      this.sphereEngine = null;
    }

    const appRoot = document.getElementById('appRoot');
    const { route, lang, portfolioFilter } = this.state;

    switch (route) {
      case '/servicios':
        appRoot.innerHTML = PageViews.renderServicios(lang);
        break;
      case '/portafolio':
        appRoot.innerHTML = PageViews.renderPortafolio(lang, portfolioFilter);
        break;
      case '/nosotros':
        appRoot.innerHTML = PageViews.renderNosotros(lang);
        break;
      case '/contacto':
        appRoot.innerHTML = PageViews.renderContacto(lang);
        break;
      default:
        appRoot.innerHTML = PageViews.renderHome(lang);
        break;
    }

    this.updateActiveNav();
    this.updateChromeTranslations();

    if (window.lucide) {
      window.lucide.createIcons();
    }

    this.mountInteractiveEngines();
    this.bindDynamicViewEvents();
  }

  mountInteractiveEngines() {
    const sphereCanvas = document.getElementById('heroSphereCanvas');
    if (sphereCanvas) {
      this.sphereEngine = new ParticleSphereEngine(sphereCanvas);
    }

    const showcaseCanvas = document.getElementById('showcaseCanvas');
    if (showcaseCanvas) {
      this.showcaseEngine = new ShowcaseSceneEngine(showcaseCanvas);
      document.getElementById('toggleShowcaseBtn')?.addEventListener('click', (e) => {
        const playing = this.showcaseEngine.togglePlay();
        e.currentTarget.innerHTML = `<i data-lucide="${playing ? 'pause' : 'play'}" width="15" height="15"></i>`;
        window.lucide?.createIcons();
      });
      document.getElementById('resetShowcaseBtn')?.addEventListener('click', () => {
        this.showcaseEngine.reset();
      });
    }

    this.mountPlayingCardsDeck();
    this.mountScrollReveal();
  }

  mountPlayingCardsDeck() {
    const deck = document.getElementById('playingCardsDeck');
    if (!deck) return;

    const cards = Array.from(deck.querySelectorAll('.playing-card'));
    cards.forEach(card => {
      card.addEventListener('click', () => card.classList.toggle('is-flipped'));
    });

    let lastScrollY = window.scrollY;
    let scrollDirection = 'down';
    let downQueue = [];
    let upQueue = [];
    let downTimer = null;
    let upTimer = null;
    const stepDelay = 140;

    const processDownQueue = () => {
      if (downTimer || !downQueue.length) return;
      const card = downQueue.shift();
      card.classList.add('is-flipped');
      downTimer = setTimeout(() => {
        downTimer = null;
        processDownQueue();
      }, stepDelay);
    };

    const processUpQueue = () => {
      if (upTimer || !upQueue.length) return;
      const card = upQueue.shift();
      card.classList.remove('is-flipped');
      upTimer = setTimeout(() => {
        upTimer = null;
        processUpQueue();
      }, stepDelay);
    };

    if (this._deckScrollHandler) {
      window.removeEventListener('scroll', this._deckScrollHandler);
    }
    this._deckScrollHandler = () => {
      const currentY = window.scrollY;
      scrollDirection = currentY >= lastScrollY ? 'down' : 'up';
      lastScrollY = currentY;
    };
    window.addEventListener('scroll', this._deckScrollHandler, { passive: true });

    const cardObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const card = entry.target;

        if (entry.isIntersecting && scrollDirection === 'down') {
          upQueue = upQueue.filter(item => item !== card);
          if (!downQueue.includes(card) && !card.classList.contains('is-flipped')) {
            downQueue.push(card);
            processDownQueue();
          }
        } else if (!entry.isIntersecting && scrollDirection === 'up') {
          if (entry.boundingClientRect.top > window.innerHeight * 0.45) {
            downQueue = downQueue.filter(item => item !== card);
            if (!upQueue.includes(card) && card.classList.contains('is-flipped')) {
              upQueue.push(card);
              processUpQueue();
            }
          }
        }
      });
    }, {
      threshold: 0.32,
      rootMargin: '0px 0px -30px 0px'
    });

    cards.forEach(card => cardObserver.observe(card));
  }

  mountScrollReveal() {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  }

  bindDynamicViewEvents() {
    document.querySelectorAll('[data-open-quote]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.openQuoteModal(btn.dataset.openQuote || '');
      });
    });

    document.querySelectorAll('[data-portfolio-filter]').forEach(pill => {
      pill.addEventListener('click', () => {
        this.state.portfolioFilter = pill.dataset.portfolioFilter;
        this.render();
      });
    });

    document.querySelectorAll('.faq-question').forEach(q => {
      q.addEventListener('click', () => {
        q.parentElement.classList.toggle('open');
      });
    });

    document.getElementById('contactPageForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const msg = encodeURIComponent(
        `Hola Web Craft Studio! Soy ${fd.get('name')} (${fd.get('email')}). ` +
        `Servicio: ${fd.get('service')}. Consulta: ${fd.get('message')}`
      );
      window.open(
        `https://api.whatsapp.com/send/?phone=${SiteData.whatsappNumber}&text=${msg}`,
        '_blank',
        'noopener,noreferrer'
      );
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new WebCraftApp();
});