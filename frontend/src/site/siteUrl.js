// Tiny, dependency-free helpers the client portal uses to hand visitors over to the public site.
// The site and the portal are separate bundles, so moving between them is a full page load.

const MARKET_TO_JURISDICTION = {
    ksa: 'saudi-arabia',
    sa: 'saudi-arabia',
    uk: 'united-kingdom',
    gb: 'united-kingdom',
    us: 'united-states',
    pk: 'pakistan',
    bvi: 'british-virgin-islands',
    vg: 'british-virgin-islands'
};

const JURISDICTION_TO_MARKET = {
    'saudi-arabia': 'ksa',
    'united-kingdom': 'uk',
    'united-states': 'us',
    pakistan: 'pk',
    'british-virgin-islands': 'bvi'
};

const TIMEZONE_TO_JURISDICTION = [
    [/^Asia\/Riyadh$/i, 'saudi-arabia'],
    [/^Europe\/London$/i, 'united-kingdom'],
    [/^Asia\/Karachi$/i, 'pakistan'],
    [/^America\/Tortola$/i, 'british-virgin-islands'],
    [/^America\//i, 'united-states']
];

export function jurisdictionFromMarket(market) {
    const key = String(market || '').trim().toLowerCase();
    return Object.hasOwn(MARKET_TO_JURISDICTION, key) ? MARKET_TO_JURISDICTION[key] : null;
}

function jurisdictionFromTimeZone() {
    let tz = '';
    try {
        tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    } catch {
        tz = '';
    }
    return TIMEZONE_TO_JURISDICTION.find(([rx]) => rx.test(tz))?.[1] || null;
}

function jurisdictionFromLanguage() {
    const lang = String(navigator.language || '').toLowerCase();
    const region = lang.split('-')[1] || '';
    return jurisdictionFromMarket(region) || null;
}

export function preferredJurisdictionSlug() {
    return jurisdictionFromTimeZone() || jurisdictionFromLanguage() || 'saudi-arabia';
}

export function marketFromPath(pathname = window.location.pathname) {
    return String(pathname || '').match(/^\/([a-z]{2,3})\/(en|ar)(?=\/|$)/i)?.[1]?.toLowerCase() || '';
}

export function jurisdictionFromPath(pathname = window.location.pathname, queryMarket = new URLSearchParams(window.location.search).get('market')) {
    const home = /^\/(?:en|ar)\/?$/.test(pathname);
    const market = marketFromPath(pathname) || (home && queryMarket);
    return jurisdictionFromMarket(market) || preferredJurisdictionSlug();
}

export function marketFromJurisdiction(slug) {
    return JURISDICTION_TO_MARKET[slug] || 'ksa';
}

export function syncRegionOnDocument(pathname, queryMarket) {
    const region = jurisdictionFromPath(pathname, queryMarket);
    const market = marketFromJurisdiction(region);
    const html = document.documentElement;
    html.setAttribute('data-region', region);
    html.setAttribute('data-market', market);
    return { region, market };
}

export function preferredSiteLocale() {
    try {
        const saved = localStorage.getItem('app-language');
        if (saved === 'en' || saved === 'ar') return saved;
    } catch {
        /* storage unavailable */
    }
    return /^ar\b/i.test(navigator.language || '') ? 'ar' : 'en';
}

export function siteHomePath(locale = preferredSiteLocale()) {
    return `/${locale}`;
}

export function goToSite(path = siteHomePath()) {
    window.location.assign(path);
}
