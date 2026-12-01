// Optional, consent-gated analytics and conversion tracking. No Google script or request is
// created unless a production ID is configured and the visitor explicitly opts in.
const GTM_ID = String(import.meta.env.VITE_GTM_CONTAINER_ID || '').trim();
const GA_ID = String(import.meta.env.VITE_GA_MEASUREMENT_ID || '').trim();
const CONSENT_KEY = 'bp-analytics-consent';

export const analyticsConfigured = Boolean(GTM_ID || GA_ID);

export function analyticsConsent() {
    try {
        const value = localStorage.getItem(CONSENT_KEY);
        return value === 'granted' || value === 'denied' ? value : null;
    } catch {
        return null;
    }
}

let ready = false;

function loadScript(src) {
    if (document.querySelector(`script[src="${src}"]`)) return;
    const script = document.createElement('script');
    script.async = true;
    script.src = src;
    document.head.appendChild(script);
}

export function initAnalytics() {
    if (!analyticsConfigured || analyticsConsent() !== 'granted' || ready) return;
    ready = true;
    window.dataLayer = window.dataLayer || [];

    if (GTM_ID) {
        window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
        loadScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`);
        return;
    }

    window.gtag = window.gtag || function gtag() {
        window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { send_page_view: false, anonymize_ip: true });
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`);
}

export function setAnalyticsConsent(value) {
    const next = value === 'granted' ? 'granted' : 'denied';
    try {
        localStorage.setItem(CONSENT_KEY, next);
    } catch {
        // Storage can be unavailable in private or hardened browser contexts.
    }
    if (GA_ID) window[`ga-disable-${GA_ID}`] = next !== 'granted';
    if (next === 'granted') initAnalytics();
    if (ready) {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: 'analytics_consent_update', analytics_consent: next });
        window.gtag?.('consent', 'update', { analytics_storage: next });
    }
    window.dispatchEvent(new CustomEvent('bp:analytics-consent', { detail: next }));
}

export function trackEvent(name, params = {}) {
    if (!ready || analyticsConsent() !== 'granted') return;
    if (GTM_ID) window.dataLayer.push({ event: name, ...params });
    else window.gtag?.('event', name, params);
}

export function trackPageView(path, title = document.title) {
    trackEvent('page_view', {
        page_title: title,
        page_location: window.location.href,
        page_path: path
    });
}

export function installAnalytics(router) {
    initAnalytics();

    const onClick = (event) => {
        const link = event.target.closest?.('a[href]');
        if (!link) return;
        const href = link.getAttribute('href') || '';
        if (href.startsWith('mailto:')) trackEvent('email_click', { link_url: href });
        else if (href.startsWith('tel:')) trackEvent('phone_click', { link_url: href });
        else if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(link.href)) trackEvent('whatsapp_click', { link_url: link.href });
    };

    document.addEventListener('click', onClick);
    const removeAfter = router.afterEach((to, from, failure) => {
        if (!failure && to.fullPath !== from.fullPath) queueMicrotask(() => trackPageView(to.fullPath));
    });
    if (analyticsConsent() === 'granted') queueMicrotask(() => trackPageView(router.currentRoute.value.fullPath));

    return () => {
        document.removeEventListener('click', onClick);
        removeAfter();
    };
}
