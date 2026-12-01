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

const TIMEZONE_TO_JURISDICTION = [
    [/^Asia\/Riyadh$/i, 'saudi-arabia'],
    [/^Europe\/London$/i, 'united-kingdom'],
    [/^Asia\/Karachi$/i, 'pakistan'],
    [/^America\/Tortola$/i, 'british-virgin-islands'],
    [/^America\//i, 'united-states']
];

export function jurisdictionFromMarket(market) {
    const key = String(market || '').trim().toLowerCase();
    return MARKET_TO_JURISDICTION[key] || null;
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
    return `/${locale}/jurisdictions/${preferredJurisdictionSlug()}`;
}

export function goToSite(path = siteHomePath()) {
    window.location.assign(path);
}
