import { EDITORIAL_NEWS_SLUGS, EDITORIAL_RESOURCE_SLUGS } from './content/editorial.js';
import { PLAYBOOK_SLUGS } from './content/playbook-catalog.js';
import { IMMIGRATION_SLUGS } from './content/immigration.js';

// Page slugs for the public website. Plain data (no browser APIs) so the build can import it to
// generate sitemap.xml — keep in sync with ./router.js.

export const SITE_LOCALES = ['en', 'ar', 'tr'];

/**
 * Everything that differs by language besides the copy: its own name (for the language menu),
 * writing direction, Intl locale for dates and clocks, Open Graph locale and reading speed
 * (words per minute, for "x min read"). Adding a language: add it here and to SITE_LOCALES, add
 * its content files (content/<lang>.js and the lazy chunks in lazyContent.js) and allow it in the
 * backend inquiry request.
 */
export const LOCALE_META = {
    en: { name: 'English', dir: 'ltr', intl: 'en-GB', og: 'en_US', wpm: 210 },
    ar: { name: 'العربية', dir: 'rtl', intl: 'ar-u-ca-gregory-nu-latn', og: 'ar_SA', wpm: 160 },
    tr: { name: 'Türkçe', dir: 'ltr', intl: 'tr-TR', og: 'tr_TR', wpm: 180 }
};

/**
 * The one URL form for a public page: language prefix and trailing slash ('services/x' →
 * '/en/services/x/'). Every page is built as <path>/index.html and the host 301-redirects the
 * slashless URL, so this is the form that answers 200. Use it for links, canonicals, hreflang
 * and the sitemap alike.
 */
export function sitePath(lang, path = '') {
    const clean = String(path || '').replace(/^\/+|\/+$/g, '');
    return clean ? `/${lang}/${clean}/` : `/${lang}/`;
}

/**
 * Country home pages: /<lang>/<market>/ (e.g. /en/sa/, /ar/uk/) is the home page for visitors in
 * that market, opening on its jurisdiction. `region` is the ISO 3166 code used in hreflang.
 * Every other page is shared by all markets and lives at /<lang>/<path>/.
 */
export const MARKETS = [
    { code: 'sa', jurisdiction: 'saudi-arabia', region: 'SA' },
    { code: 'us', jurisdiction: 'united-states', region: 'US' },
    { code: 'uk', jurisdiction: 'united-kingdom', region: 'GB' },
    // 'tr' is also the Turkish language code: /tr/tr/ is the Turkish-language Türkiye home.
    { code: 'tr', jurisdiction: 'turkiye', region: 'TR' },
    { code: 'pk', jurisdiction: 'pakistan', region: 'PK' },
    { code: 'bvi', jurisdiction: 'british-virgin-islands', region: 'VG' }
];
export const MARKET_CODES = MARKETS.map((m) => m.code);
/** Other spellings people type; they 301 to the canonical market code. */
export const MARKET_ALIASES = { ksa: 'sa', gb: 'uk', vg: 'bvi' };

export const marketByCode = (code) => MARKETS.find((m) => m.code === code) || null;
export const marketHomePath = (code, lang) => `/${lang}/${code}/`;

/**
 * hreflang for the home page cluster, shared by /en/, /ar/ and every country home: the global
 * home per language, each country home per language-region, and /en/ as x-default.
 * Returns [hreflang, path] pairs.
 */
export function homeAlternates() {
    return [
        ...SITE_LOCALES.map((lang) => [lang, sitePath(lang)]),
        ...MARKETS.flatMap((m) => SITE_LOCALES.map((lang) => [`${lang}-${m.region}`, marketHomePath(m.code, lang)])),
        ['x-default', sitePath('en')]
    ];
}

/** hreflang for every page other than the home page: one URL per language plus x-default. */
export function pageAlternates(path) {
    return [...SITE_LOCALES.map((lang) => [lang, sitePath(lang, path)]), ['x-default', sitePath('en', path)]];
}

/** hreflang for a page path ('' is the home page). */
export const alternatesFor = (path) => (String(path || '').replace(/^\/+|\/+$/g, '') ? pageAlternates(path) : homeAlternates());

// Public service pages in their site-wide display order, grouped by discipline (SERVICE_GROUPS in
// ./config.js). Only add a slug after both locale files contain the complete service copy expected
// by ServiceDetailView. Keep in sync with Inquiry::SERVICES in the backend.
export const SERVICE_SLUGS = [
    // Establish
    'company-formation',
    'licences-registrations',
    'banking-payments',
    'market-entry-consulting',
    'saudi-partners',
    'free-zones',
    'business-incubators',
    // Operate
    'gro-pro-services',
    'document-attestation',
    'legal-translation',
    'vendor-registration',
    'iso-certification',
    'real-estate',
    // People and residency
    'work-visas',
    'visit-visas',
    'premium-residency',
    'payroll-hr',
    'job-applications',
    // Finance, legal and growth
    'accounting',
    'zakat-tax',
    'corporate-structuring',
    'legal-support',
    'process-ipo-readiness'
];

export const JURISDICTION_SLUGS = ['saudi-arabia', 'united-states', 'united-kingdom', 'turkiye', 'pakistan', 'british-virgin-islands'];

/** In-depth Saudi setup guides, served under /jurisdictions/saudi-arabia/<slug>. */
export const SAUDI_GUIDE_SLUGS = [
    'misa-licence',
    'services-licence',
    'trading-licence',
    'manufacturing-licence',
    'agricultural-licence',
    'branch-office',
    'simplified-joint-stock-company',
    'joint-stock-company',
    'professional-company',
    'regional-headquarters',
    'vision-2030'
];

/** Saudi licence guides (all in SAUDI_GUIDE_SLUGS), grouped by category for the Licences menu. */
export const SAUDI_LICENCE_GROUPS = [
    { key: 'commercial', guides: ['services-licence', 'trading-licence', 'misa-licence'] },
    { key: 'industrial', guides: ['manufacturing-licence'] },
    { key: 'specialised', guides: ['agricultural-licence'] }
];
export const SAUDI_LICENCE_SLUGS = SAUDI_LICENCE_GROUPS.flatMap((g) => g.guides);

export const SAUDI_ELIGIBILITY_SLUG = 'eligibility-check';

/** Resource library articles, served under /resources/<slug>. */
export const RESOURCE_SLUGS = [
    ...EDITORIAL_RESOURCE_SLUGS,
    'foreign-ownership-saudi-arabia',
    'misa-licence-costs',
    'commercial-registration-saudi-arabia',
    'corporate-bank-account-saudi-arabia',
    'gosi-registration-saudi-arabia',
    'saudization-nitaqat',
    'zakat-tax-saudi-arabia',
    'vendor-registration-saudi-arabia',
    'expo-2030-riyadh',
    'fifa-world-cup-2034',
    ...PLAYBOOK_SLUGS
];

/** News stories, served under /news/<slug>. Copy in ./content/news.*.js; pages sort them by date. */
export const NEWS_SLUGS = [
    'zatca-e-invoicing-wave-25',
    'us-beneficial-ownership-reporting-foreign-companies',
    'uk-companies-house-identity-verification',
    'saudi-foreign-investor-licences-regional-hq',
    'bvi-beneficial-ownership-filings',
    'pakistan-secp-company-registrations',
    'saudi-property-ownership-non-saudis',
    ...EDITORIAL_NEWS_SLUGS
];

export const LEGAL_DOCS = ['privacy', 'terms', 'disclaimer'];

/** Every indexable page path, without the language prefix. */
export const SITE_PATHS = [
    '',
    'services',
    ...SERVICE_SLUGS.map((s) => `services/${s}`),
    'immigration',
    ...IMMIGRATION_SLUGS.map((slug) => `immigration/${slug}`),
    'jurisdictions',
    ...JURISDICTION_SLUGS.map((s) => `jurisdictions/${s}`),
    ...SAUDI_GUIDE_SLUGS.map((s) => `jurisdictions/saudi-arabia/${s}`),
    `jurisdictions/saudi-arabia/${SAUDI_ELIGIBILITY_SLUG}`,
    'authorities',
    'resources',
    ...RESOURCE_SLUGS.map((s) => `resources/${s}`),
    'news',
    ...NEWS_SLUGS.map((s) => `news/${s}`),
    'why-bizpath',
    'about',
    'faq',
    'contact',
    ...LEGAL_DOCS.map((d) => `legal/${d}`)
];
