// Optional analytics and conversion tracking gated by the public site's stored preference.
const GTM_ID = String(import.meta.env.VITE_GTM_CONTAINER_ID || '').trim();
const GA_ID = String(import.meta.env.VITE_GA_MEASUREMENT_ID || '').trim();
const CLARITY_ID = String(import.meta.env.VITE_CLARITY_PROJECT_ID || '').trim();
const CONSENT_KEY = 'bp-analytics-consent';

export const analyticsConfigured = Boolean(GTM_ID || GA_ID || CLARITY_ID);

let choice;
let ready = false;
let scheduled = false;
let scriptsStarted = false;

export function analyticsConsent() {
    if (choice) return choice;
    try {
        const value = localStorage.getItem(CONSENT_KEY);
        return value === 'granted' || value === 'denied' ? value : null;
    } catch {
        return null;
    }
}

function loadScript(src) {
    if (document.querySelector(`script[src="${src}"]`)) return;
    const script = document.createElement('script');
    script.async = true;
    script.src = src;
    document.head.appendChild(script);
}

function scheduleScripts() {
    if (scheduled || scriptsStarted) return;
    scheduled = true;
    // Let the page or the consent dismissal paint before third-party code competes for the thread.
    const start = () => {
        scheduled = false;
        if (analyticsConsent() !== 'granted') return;
        scriptsStarted = true;
        if (GTM_ID) loadScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`);
        else if (GA_ID) loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`);
        if (CLARITY_ID) loadScript(`https://www.clarity.ms/tag/${encodeURIComponent(CLARITY_ID)}`);
    };
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            if (window.requestIdleCallback) window.requestIdleCallback(start, { timeout: 2500 });
            else setTimeout(start, 0);
        });
    });
}

function updateVendorConsent(value) {
    if (GA_ID) window[`ga-disable-${GA_ID}`] = value !== 'granted';
    window.gtag?.('consent', 'update', { analytics_storage: value });
    window.clarity?.('consentv2', { ad_Storage: 'denied', analytics_Storage: value });
}

function initAnalytics() {
    if (!analyticsConfigured || analyticsConsent() !== 'granted') return;
    if (!ready) {
        ready = true;
        if (GTM_ID || GA_ID) {
            window.dataLayer = window.dataLayer || [];
            window.gtag = window.gtag || function gtag() {
                window.dataLayer.push(arguments);
            };
            window.gtag('consent', 'default', {
                analytics_storage: 'denied',
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied'
            });
        }
        if (CLARITY_ID && !window.clarity) {
            window.clarity = function clarity() {
                (window.clarity.q ||= []).push(arguments);
            };
        }
        updateVendorConsent('granted');
        if (GTM_ID) window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
        else if (GA_ID) {
            window.gtag('js', new Date());
            window.gtag('config', GA_ID, { send_page_view: false, anonymize_ip: true });
        }
    } else {
        updateVendorConsent('granted');
    }
    scheduleScripts();
}

export function setAnalyticsConsent(value) {
    const next = value === 'granted' ? 'granted' : 'denied';
    const previous = analyticsConsent();
    if (next === previous) return;
    choice = next;
    try {
        localStorage.setItem(CONSENT_KEY, next);
    } catch {
        // Storage can be unavailable in private or hardened browser contexts.
    }
    if (next === 'granted') {
        if (scriptsStarted) window.clarity?.('start');
        initAnalytics();
    } else if (ready) {
        updateVendorConsent(next);
        if (scriptsStarted) window.clarity?.('stop');
    }
    if (ready) window.dataLayer?.push({ event: 'analytics_consent_update', analytics_consent: next });
    window.dispatchEvent(new CustomEvent('bp:analytics-consent', { detail: next }));
}

export function trackEvent(name, params = {}) {
    if (!ready || analyticsConsent() !== 'granted') return;
    if (GTM_ID) window.dataLayer.push({ event: name, ...params });
    else if (GA_ID) window.gtag?.('event', name, params);
}

export function trackPageView(path, title = document.title) {
    trackEvent('page_view', {
        page_title: title,
        page_location: window.location.href,
        page_path: path
    });
}

export function installAnalytics(router) {
    if (!analyticsConfigured) return;
    initAnalytics();

    const onClick = (event) => {
        const link = event.target.closest?.('a[href]');
        if (!link) return;
        const href = link.getAttribute('href') || '';
        if (href.startsWith('mailto:')) trackEvent('email_click', { link_url: href });
        else if (href.startsWith('tel:')) trackEvent('phone_click', { link_url: href });
        else if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(link.href)) trackEvent('whatsapp_click', { link_url: link.href });
    };

    const reportCurrentPage = () => trackPageView(router.currentRoute.value.fullPath);
    const onConsent = (event) => {
        if (event.detail === 'granted') queueMicrotask(reportCurrentPage);
    };
    document.addEventListener('click', onClick);
    window.addEventListener('bp:analytics-consent', onConsent);
    const removeAfter = router.afterEach((to, from, failure) => {
        if (!failure && to.fullPath !== from.fullPath) queueMicrotask(() => trackPageView(to.fullPath));
    });
    if (analyticsConsent() === 'granted') queueMicrotask(reportCurrentPage);

    return () => {
        document.removeEventListener('click', onClick);
        window.removeEventListener('bp:analytics-consent', onConsent);
        removeAfter();
    };
}
