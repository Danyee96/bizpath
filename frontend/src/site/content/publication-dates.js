import { EDITORIAL_NEWS_SLUGS, EDITORIAL_RESOURCE_SLUGS } from './editorial.js';
import { PLAYBOOK_SLUGS } from './playbook-catalog.js';

const DAY = 24 * 60 * 60 * 1000;

// These articles predate the generated editorial and playbook catalogs, so their slugs live in
// the localized resource files. Keep the order stable: it defines their relative publication date.
const RESOURCE_ARTICLE_SLUGS = [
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
    // English-only legacy articles. They are not public routes, but their metadata must still be
    // internally consistent while they remain in the English content bundle.
    'setup-company-saudi-arabia',
    'vision-2030-investment-sectors',
    'saudi-premium-residency',
    'saudi-arabia-vs-uae-business-setup',
    'saudi-hq-programme',
    'saudi-arabia-work-visa-iqama',
    'wage-protection-system-saudi-arabia',
    'neom-business-investment',
    'saudi-arabia-tax-treaties'
];

const ORIGINAL_NEWS_SLUGS = [
    'zatca-e-invoicing-wave-25',
    'us-beneficial-ownership-reporting-foreign-companies',
    'uk-companies-house-identity-verification',
    'saudi-foreign-investor-licences-regional-hq',
    'bvi-beneficial-ownership-filings',
    'pakistan-secp-company-registrations',
    'saudi-property-ownership-non-saudis'
];

function dailyDates(slugs, newest) {
    const start = Date.parse(`${newest}T00:00:00Z`);
    if (!Number.isFinite(start) || new Set(slugs).size !== slugs.length) throw new Error('Invalid publication-date catalog');
    return Object.fromEntries(slugs.map((slug, index) => [slug, new Date(start - index * DAY).toISOString().slice(0, 10)]));
}

const NEWS_DATE_ORDER = [...EDITORIAL_NEWS_SLUGS, ...ORIGINAL_NEWS_SLUGS];
const RESOURCE_DATE_ORDER = [...EDITORIAL_RESOURCE_SLUGS, ...RESOURCE_ARTICLE_SLUGS, ...PLAYBOOK_SLUGS];
const ALL_PUBLICATION_DATES = dailyDates([...NEWS_DATE_ORDER, ...RESOURCE_DATE_ORDER], '2026-12-03');

function selectDates(slugs) {
    return Object.fromEntries(slugs.map((slug) => [slug, ALL_PUBLICATION_DATES[slug]]));
}

// Dates are assigned by canonical slug rather than localized object position. A translated version
// therefore always carries the same date, even when a locale contains fewer legacy articles.
export const NEWS_PUBLICATION_DATES = selectDates(NEWS_DATE_ORDER);
export const RESOURCE_PUBLICATION_DATES = selectDates(RESOURCE_DATE_ORDER);

export function withPublicationDates(content, field, dates) {
    const articles = Object.fromEntries(
        Object.entries(content.articles).map(([slug, article]) => {
            const date = dates[slug];
            if (!date) throw new Error(`Missing publication date for ${slug}`);
            return [slug, { ...article, [field]: date }];
        })
    );

    const values = Object.values(articles).map((article) => article[field]);
    if (new Set(values).size !== values.length) throw new Error(`Duplicate ${field} in article catalog`);
    return { ...content, articles };
}
