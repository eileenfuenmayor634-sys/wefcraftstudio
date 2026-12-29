// js/cookies.js
const CONSENT_COOKIE = 'wcs_cookie_consent';

export const CookieManager = {
  set(name, value, days = 30) {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    const secure = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax${secure}`;
  },

  get(name) {
    const prefix = `${encodeURIComponent(name)}=`;
    const match = document.cookie
      .split('; ')
      .find(row => row.startsWith(prefix));
    return match ? decodeURIComponent(match.slice(prefix.length)) : null;
  },

  remove(name) {
    document.cookie = `${encodeURIComponent(name)}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax`;
  },

  getConsent() {
    const raw = this.get(CONSENT_COOKIE);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },

  saveConsent({ analytics = false, marketing = false }) {
    const payload = {
      necessary: true,
      analytics: Boolean(analytics),
      marketing: Boolean(marketing),
      updatedAt: new Date().toISOString()
    };
    this.set(CONSENT_COOKIE, JSON.stringify(payload), 180);
    this.applyConsent(payload);
    return payload;
  },

  applyConsent(consent) {
    if (!consent) return;
    if (consent.analytics) {
      window.dispatchEvent(new CustomEvent('wcs:cookies-analytics-granted'));
    }
    if (consent.marketing) {
      window.dispatchEvent(new CustomEvent('wcs:cookies-marketing-granted'));
    }
  }
};