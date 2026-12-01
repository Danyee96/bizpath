// Tiny, dependency-free helpers the client portal uses to hand visitors over to the public site.
// The site and the portal are separate bundles, so moving between them is a full page load.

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
