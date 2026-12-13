import { DECEMBER_NEWS_PUBLICATION_DATES, EDITORIAL_NEWS_DATE_ORDER, EDITORIAL_RESOURCE_SLUGS } from './editorial.js';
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

function dailyDates(slugs, newest, excluded = new Set()) {
    const start = Date.parse(`${newest}T00:00:00Z`);
    if (!Number.isFinite(start) || new Set(slugs).size !== slugs.length) throw new Error('Invalid publication-date catalog');
    let cursor = start;
    return Object.fromEntries(slugs.map((slug) => {
        while (excluded.has(new Date(cursor).toISOString().slice(0, 10))) cursor -= DAY;
        const date = new Date(cursor).toISOString().slice(0, 10);
        cursor -= DAY;
        return [slug, date];
    }));
}

const NEWS_DATE_ORDER = [...EDITORIAL_NEWS_DATE_ORDER, ...ORIGINAL_NEWS_SLUGS];
const RESOURCE_DATE_ORDER = [...EDITORIAL_RESOURCE_SLUGS, ...RESOURCE_ARTICLE_SLUGS, ...PLAYBOOK_SLUGS];
const NEWS_DATES = [
    // The first twelve stories previously shared 3 December. Keep them recent while making each
    // date distinct, then retain the already-distinct historical dates that follow.
    '2026-12-03', '2026-12-02', '2026-12-01', '2026-11-30', '2026-11-29', '2026-11-28',
    '2026-11-27', '2026-11-26', '2026-11-25', '2026-11-23', '2026-11-22', '2026-11-21',
    '2026-02-02', '2026-02-01', '2026-01-26', '2026-01-23', '2026-01-08', '2026-01-06',
    '2026-11-24', '2026-11-20', '2026-11-18', '2026-11-13', '2026-11-10', '2026-11-06', '2026-11-04'
];

function datesBySlug(slugs, dates) {
    if (slugs.length !== dates.length || new Set(dates).size !== dates.length) throw new Error('Invalid publication dates');
    return Object.fromEntries(slugs.map((slug, index) => [slug, dates[index]]));
}

// Dates are assigned by canonical slug rather than localized object position. A translated version
// therefore always carries the same date, even when a locale contains fewer legacy articles.
export const NEWS_PUBLICATION_DATES = { ...datesBySlug(NEWS_DATE_ORDER, NEWS_DATES), ...DECEMBER_NEWS_PUBLICATION_DATES };
export const RESOURCE_PUBLICATION_DATES = dailyDates(RESOURCE_DATE_ORDER, '2026-11-19', new Set(NEWS_DATES));

export function withPublicationDates(content, field, dates) {
    const articles = Object.fromEntries(
        Object.entries(content.articles).map(([slug, article]) => {
            const date = dates[slug];
            if (!date) throw new Error(`Missing publication date for ${slug}`);
            return [slug, { ...article, [field]: date }];
        })
    );

    const values = Object.values(articles).map((article) => article[field]);
    if (field === 'updated' && new Set(values).size !== values.length) throw new Error(`Duplicate ${field} in article catalog`);
    return { ...content, articles };
}
