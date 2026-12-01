// Optional analytics and conversion tracking. Load vendors only after the visitor opts in.
function configuredId(raw) {
    const id = String(raw || '').trim();
    return id.toLowerCase() === 'off' ? '' : id;
}

const GTM_ID = configuredId(import.meta.env.VITE_GTM_CONTAINER_ID);
const GA_ID = configuredId(import.meta.env.VITE_GA_MEASUREMENT_ID);
const CLARITY_ID = configuredId(import.meta.env.VITE_CLARITY_PROJECT_ID);
const CONSENT_KEY = 'bp-analytics-consent';
const ADS_DENIED = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };

export const analyticsConfigured = Boolean(GTM_ID || GA_ID || CLARITY_ID);
let sessionConsent;

export function analyticsConsent() {
    if (sessionConsent) return sessionConsent;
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
    if (GTM_ID || GA_ID) {
        window.dataLayer = window.dataLayer || [];
        window.gtag = window.gtag || function gtag() {
            window.dataLayer.push(arguments);
        };
        window.gtag('consent', 'default', { ...ADS_DENIED, analytics_storage: 'denied' });
        window.gtag('consent', 'update', { ...ADS_DENIED, analytics_storage: 'granted' });
        if (GTM_ID) {
            window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
            loadScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`);
        } else {
            window.gtag('js', new Date());
            window.gtag('config', GA_ID, { send_page_view: false, allow_google_signals: false });
            loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`);
        }
    }

    if (CLARITY_ID) {
        window.clarity = window.clarity || function clarity() {
            (window.clarity.q ||= []).push(arguments);
        };
        window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
        loadScript(`https://www.clarity.ms/tag/${encodeURIComponent(CLARITY_ID)}`);
    }
}

export function setAnalyticsConsent(value) {
    const next = value === 'granted' ? 'granted' : 'denied';
    if (analyticsConsent() === next) return;
    sessionConsent = next;
    try {
        localStorage.setItem(CONSENT_KEY, next);
    } catch {
        // Storage can be unavailable in private or hardened browser contexts.
    }
    if (next === 'granted') {
        if (GA_ID) window[`ga-disable-${GA_ID}`] = false;
        initAnalytics();
        trackPageView(window.location.pathname);
    } else if (ready) {
        if (GA_ID) window[`ga-disable-${GA_ID}`] = true;
        window.gtag?.('consent', 'update', { ...ADS_DENIED, analytics_storage: 'denied' });
        window.clarity?.('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
        // The next document starts without vendor scripts after a saved opt-out.
        try {
            if (localStorage.getItem(CONSENT_KEY) === 'denied') window.location.reload();
        } catch {
            // The in-memory choice still stops events if storage is unavailable.
        }
    }
}

export function trackEvent(name, params = {}) {
    if (!ready || analyticsConsent() !== 'granted') return;
    if (GTM_ID) window.dataLayer.push({ event: name, ...params });
    else window.gtag?.('event', name, params);
}

function trackPageView(path) {
    trackEvent('page_view', {
        page_location: new URL(path, window.location.origin).href,
        page_path: path
    });
}

export function installAnalytics(router) {
    initAnalytics();

    const onClick = (event) => {
        const link = event.target.closest?.('a[href]');
        if (!link) return;
        const href = link.getAttribute('href') || '';
        if (href.startsWith('mailto:')) trackEvent('email_click');
        else if (href.startsWith('tel:')) trackEvent('phone_click');
        else if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(link.href)) trackEvent('whatsapp_click');
        else if (/^\/(en|ar)\/contact\/?$/.test(link.pathname) && link.origin === window.location.origin) {
            trackEvent('consultation_click');
        }
    };

    document.addEventListener('click', onClick);
    const removeAfter = router.afterEach((to, from, failure) => {
        if (!failure && to.path !== from.path) trackPageView(to.path);
    });
    if (analyticsConsent() === 'granted') trackPageView(router.currentRoute.value.path);

    return () => {
        document.removeEventListener('click', onClick);
        removeAfter();
    };
}
