// Page slugs for the public website. Plain data (no browser APIs) so the build can import it to
// generate sitemap.xml — keep in sync with ./router.js.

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

export const JURISDICTION_SLUGS = ['saudi-arabia', 'united-states', 'united-kingdom', 'pakistan', 'british-virgin-islands'];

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
    'foreign-ownership-saudi-arabia',
    'misa-licence-costs',
    'commercial-registration-saudi-arabia',
    'corporate-bank-account-saudi-arabia',
    'gosi-registration-saudi-arabia',
    'saudization-nitaqat',
    'zakat-tax-saudi-arabia',
    'vendor-registration-saudi-arabia',
    'expo-2030-riyadh',
    'fifa-world-cup-2034'
];

/** News stories, served under /news/<slug>. Copy in ./content/news.*.js; pages sort them by date. */
export const NEWS_SLUGS = [
    'zatca-e-invoicing-wave-25',
    'us-beneficial-ownership-reporting-foreign-companies',
    'uk-companies-house-identity-verification',
    'saudi-foreign-investor-licences-regional-hq',
    'bvi-beneficial-ownership-filings',
    'pakistan-secp-company-registrations',
    'saudi-property-ownership-non-saudis'
];

export const LEGAL_DOCS = ['privacy', 'terms', 'disclaimer'];

export const SITE_ALTERNATES = {
    en: 'en',
    ar: 'ar',
    'en-SA': 'en',
    'ar-SA': 'ar',
    'en-GB': 'en',
    'en-US': 'en',
    'en-PK': 'en',
    'en-VG': 'en',
    'x-default': 'en'
};

/** Every indexable page path, without the language prefix. */
export const SITE_PATHS = [
    '',
    'services',
    ...SERVICE_SLUGS.map((s) => `services/${s}`),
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
