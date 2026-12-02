// Tiny, dependency-free helpers the client portal uses to hand visitors over to the public site.
// The site and the portal are separate bundles, so moving between them is a full page load.

// Site languages; keep in step with SITE_LOCALES in ./slugs.js (this file stays dependency-free for the portal).
const SITE_LANGS = ['en', 'ar', 'tr'];

const MARKET_TO_JURISDICTION = {
    ksa: 'saudi-arabia',
    sa: 'saudi-arabia',
    uk: 'united-kingdom',
    gb: 'united-kingdom',
    tr: 'turkiye',
    us: 'united-states',
    pk: 'pakistan',
    bvi: 'british-virgin-islands',
    vg: 'british-virgin-islands'
};

const JURISDICTION_TO_MARKET = {
    'saudi-arabia': 'sa',
    'united-kingdom': 'uk',
    turkiye: 'tr',
    'united-states': 'us',
    pakistan: 'pk',
    'british-virgin-islands': 'bvi'
};

const TIMEZONE_TO_JURISDICTION = [
    [/^Asia\/Riyadh$/i, 'saudi-arabia'],
    [/^Europe\/London$/i, 'united-kingdom'],
    [/^Europe\/Istanbul$/i, 'turkiye'],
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

/** The jurisdiction the visitor appears to be in (time zone, then browser language), or null. */
export function detectedJurisdiction() {
    return jurisdictionFromTimeZone() || jurisdictionFromLanguage() || null;
}

export function preferredJurisdictionSlug() {
    return detectedJurisdiction() || 'saudi-arabia';
}

/** The market in a country home URL (/en/sa/) or a legacy country-first URL (/sa/en/), or ''. */
export function marketFromPath(pathname = window.location.pathname) {
    const p = String(pathname || '');
    const code = p.match(/^\/(?:en|ar|tr)\/([a-z]{2,3})(?=\/|$)/i)?.[1] || p.match(/^\/([a-z]{2,3})\/(?:en|ar|tr)(?=\/|$)/i)?.[1] || '';
    return jurisdictionFromMarket(code) ? code.toLowerCase() : '';
}

const MARKET_KEY = 'bp-market';

/**
 * Remember the visitor's market (canonical code: sa, us, uk, pk, bvi) once they open a country
 * URL (/en/uk/, /ar/sa/...), so bizpath.org and the logo take them back to it.
 */
export function rememberMarket(market) {
    const slug = jurisdictionFromMarket(market);
    if (!slug) return;
    try {
        localStorage.setItem(MARKET_KEY, JURISDICTION_TO_MARKET[slug]);
    } catch {
        /* storage unavailable */
    }
}

/** The remembered market as its canonical code (an older 'ksa' reads as 'sa'), or ''. */
export function rememberedMarket() {
    try {
        const slug = jurisdictionFromMarket(localStorage.getItem(MARKET_KEY));
        return slug ? JURISDICTION_TO_MARKET[slug] : '';
    } catch {
        return '';
    }
}

/** The visitor's market code: their remembered choice, else where they appear to be; '' if neither. */
export function preferredMarket() {
    const slug = jurisdictionFromMarket(rememberedMarket()) || detectedJurisdiction();
    return slug ? JURISDICTION_TO_MARKET[slug] : '';
}

/** The visitor's jurisdiction: market in the URL, then this visit's entry market, then time zone and browser language. */
export function jurisdictionFromPath(pathname = window.location.pathname) {
    return jurisdictionFromMarket(marketFromPath(pathname)) || jurisdictionFromMarket(rememberedMarket()) || preferredJurisdictionSlug();
}

export function marketFromJurisdiction(slug) {
    return JURISDICTION_TO_MARKET[slug] || 'sa';
}

export function syncRegionOnDocument(pathname = window.location.pathname) {
    const region = jurisdictionFromPath(pathname);
    const market = marketFromJurisdiction(region);
    const html = document.documentElement;
    html.setAttribute('data-region', region);
    html.setAttribute('data-market', market);
    return { region, market };
}

export function preferredSiteLocale() {
    try {
        const saved = localStorage.getItem('app-language');
        if (SITE_LANGS.includes(saved)) return saved;
    } catch {
        /* storage unavailable */
    }
    return SITE_LANGS.find((l) => new RegExp(`^${l}\\b`, 'i').test(navigator.language || '')) || 'en';
}

/** Where bizpath.org sends a visitor: their country home (/ar/sa/, /en/uk/...) or, outside our markets, the language home. */
export function siteHomePath(locale = preferredSiteLocale()) {
    const market = preferredMarket();
    return market ? `/${locale}/${market}/` : `/${locale}/`;
}

export function goToSite(path = siteHomePath()) {
    window.location.assign(path);
}
