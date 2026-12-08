/* ==========================================================================
   MAIN APPLICATION CONTROLLER (SPA ROUTER, SCROLL ANIMATIONS, I18N & MODAL)
   ========================================================================== */
import { SiteData } from './data.js';
import { ParticleSphereEngine, ShowcaseSceneEngine } from './visuals.js';
import { PageViews } from './views.js';

class SoftivaApp {
  constructor() {
    this.state = {
      lang: 'es',
      route: this.parseRoute(),
      portfolioFilter: 'Todos'
    };

    this.sphereEngine = null;
    this.showcaseEngine = null;

    this.init();
  }

  init() {
    this.bindGlobalEvents();
    this.render();
  }

  parseRoute() {
    const hash = window.location.hash.replace('#', '') || '/';
    return hash;
  }

  navigate(route) {
    window.location.hash = route;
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

    // Language Dropdown Toggle
    const langBtn = document.getElementById('langBtn');
    const langMenu = document.getElementById('langMenu');
    langBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      langMenu.classList.toggle('open');
    });

    document.querySelectorAll('[data-set-lang]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.state.lang = btn.dataset.setLang;
        document.getElementById('currentLangLabel').textContent = this.state.lang.toUpperCase();
        langMenu.classList.remove('open');
        this.updateChromeTranslations();
        this.render();
      });
    });

    document.addEventListener('click', () => langMenu?.classList.remove('open'));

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
      const text = encodeURIComponent(`Hola Web Craft Studio! Soy ${name}, quiero cotizar un proyecto de: ${service}. ${details}`);
      window.open(`https://api.whatsapp.com/send/?phone=${SiteData.whatsappNumber}&text=${text}`, '_blank');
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
    const t = SiteData.translations[this.state.lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const keys = el.dataset.i18n.split('.');
      let val = t;
      keys.forEach(k => { val = val?.[k]; });
      if (val) el.textContent = val;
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

  // Playing Cards Deck Sequential Bidirectional Scroll Flip
    const deck = document.getElementById('playingCardsDeck');
    if (deck) {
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

      // Evita duplicar listeners si el usuario navega entre vistas de la SPA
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



    // Scroll Reveal for sections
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
    // Open Quote Modal triggers
    document.querySelectorAll('[data-open-quote]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.openQuoteModal(btn.dataset.openQuote || '');
      });
    });

    // Portfolio Filter Pills
    document.querySelectorAll('[data-portfolio-filter]').forEach(pill => {
      pill.addEventListener('click', () => {
        this.state.portfolioFilter = pill.dataset.portfolioFilter;
        this.render();
      });
    });

    // FAQ Accordion
    document.querySelectorAll('.faq-question').forEach(q => {
      q.addEventListener('click', () => {
        q.parentElement.classList.toggle('open');
      });
    });

    // Contact Page Form -> WhatsApp redirect with prefilled message
    document.getElementById('contactPageForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const msg = encodeURIComponent(
        `Hola Web Craft Studio! Soy ${fd.get('name')} (${fd.get('email')}). ` +
        `Servicio: ${fd.get('service')}. Consulta: ${fd.get('message')}`
      );
      window.open(`https://api.whatsapp.com/send/?phone=${SiteData.whatsappNumber}&text=${msg}`, '_blank');
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new SoftivaApp();
});
