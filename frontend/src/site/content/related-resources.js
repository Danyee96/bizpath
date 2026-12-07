import { RESOURCE_SLUGS } from '../slugs.js';

const pairs = [
    ['commercial-registration-saudi-arabia', 'saudi-commercial-registration-confirmation-2027'],
    ['corporate-bank-account-saudi-arabia', 'cross-border-business-bank-account-checklist'],
    ['saudi-arabia-special-economic-zones', 'saudi-special-economic-zone-licence-checklist'],
    ['saudi-arabia-special-economic-zones', 'saudi-special-economic-zone-vat-customs'],
    ['market-entry-budget-scenarios', 'market-entry-go-no-go-memo'],
    ['market-entry-budget-scenarios', 'market-entry-critical-path'],
    ['group-company-responsibility-map', 'founder-decision-rights'],
    ['group-company-responsibility-map', 'corporate-signing-matrix'],
    ['founder-decision-rights', 'board-decision-papers'],
    ['keep-recruitment-data-organised', 'brief-a-local-recruitment-agency'],
    ['record-role-and-pay-changes', 'hand-over-payroll-inputs'],
    ['prepare-a-business-travel-brief', 'assign-local-team-cover'],
    ['assign-local-team-cover', 'choose-a-first-local-role'],
    ['review-supplier-bank-details-safely', 'reconcile-supplier-statements'],
    ['review-supplier-bank-details-safely', 'vendor-information-security-review']
];

export function relatedResources(slug, articles) {
    const current = articles[slug];
    if (!current) return [];
    const linked = pairs.filter((pair) => pair.includes(slug)).map((pair) => pair.find((item) => item !== slug));
    const sameTopic = RESOURCE_SLUGS.filter((item) => articles[item].category === current.category);
    return [...new Set([...linked, ...sameTopic, ...RESOURCE_SLUGS])]
        .filter((item) => item !== slug)
        .slice(0, 3)
        .map((item) => ({ ...articles[item], slug: item }));
}
