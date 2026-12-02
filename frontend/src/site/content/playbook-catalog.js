// Topic tags, in reader order. Article copy remains in the separate language chunks.
const groups = [
    {
        category: 'setup',
        services: ['market-entry-consulting', 'company-formation'],
        slugs: [
            'market-entry-first-customer-interviews', 'market-entry-go-no-go-memo', 'compare-cities-for-a-new-office',
            'market-entry-budget-scenarios', 'market-entry-critical-path', 'pilot-project-exit-criteria',
            'localise-a-b2b-offer', 'verify-local-market-demand', 'select-first-customer-segment',
            'choose-first-local-supplier', 'compare-market-entry-channels', 'choose-local-warehouse-location'
        ]
    },
    {
        category: 'setup',
        services: ['corporate-structuring', 'company-formation'],
        slugs: [
            'screen-a-company-name', 'founder-decision-rights', 'corporate-signing-matrix',
            'board-decision-papers', 'map-intellectual-property-ownership', 'compare-business-address-options',
            'local-partner-due-diligence', 'plan-a-company-name-change', 'compare-formation-provider-quotes',
            'prepare-an-ownership-change-file', 'plan-a-company-exit', 'group-company-responsibility-map'
        ]
    },
    {
        category: 'tax',
        services: ['accounting', 'banking-payments'],
        slugs: [
            'build-a-thirteen-week-cash-forecast', 'quote-in-a-foreign-currency', 'resolve-overdue-b2b-invoices',
            'calculate-import-landed-cost', 'set-b2b-credit-limits', 'reconcile-supplier-statements',
            'track-intercompany-costs', 'document-founder-reimbursements', 'why-cash-and-profit-differ',
            'reconcile-inventory-at-month-end', 'first-month-end-close', 'track-sales-commission-obligations'
        ]
    },
    {
        category: 'compliance',
        services: ['legal-support', 'document-attestation'],
        slugs: [
            'route-official-business-notices', 'build-a-company-document-index', 'map-activities-before-applying-for-licences',
            'premises-permit-before-signing-a-lease', 'manage-contract-version-control', 'scope-a-company-power-of-attorney',
            'review-supplier-bank-details-safely', 'evidence-a-filing-submission', 'hand-over-a-regulatory-enquiry',
            'review-expiring-company-documents', 'prepare-a-business-records-retention-map', 'vendor-information-security-review'
        ]
    },
    {
        category: 'people',
        services: ['market-entry-consulting', 'legal-support'],
        slugs: [
            'choose-a-first-local-role', 'brief-a-local-recruitment-agency', 'budget-a-new-hire-total-cost',
            'hand-over-payroll-inputs', 'prepare-a-business-travel-brief', 'check-names-in-employment-documents',
            'offboard-employee-accounts', 'define-contractor-work-deliverables', 'onboard-remote-team-access',
            'assign-local-team-cover', 'record-role-and-pay-changes', 'keep-recruitment-data-organised'
        ]
    },
    {
        category: 'opportunities',
        services: ['market-entry-consulting', 'process-ipo-readiness'],
        slugs: [
            'decide-whether-to-bid-on-a-tender', 'assemble-a-vendor-profile-pack', 'manage-a-client-scope-change',
            'design-a-cross-border-returns-pilot', 'set-service-level-targets', 'check-a-first-foreign-invoice',
            'approve-customer-reference-use', 'plan-first-shipment-handover', 'run-a-b2b-product-demo',
            'measure-a-local-launch-campaign', 'prepare-a-product-label-brief', 'plan-customer-support-time-zones'
        ]
    }
];

const bySlug = new Map(groups.flatMap(({ slugs, ...meta }) => slugs.map((slug) => [slug, meta])));
export const PLAYBOOK_SLUGS = [...bySlug.keys()];

export function makePlaybookArticles(copy, faqs = {}) {
    if (Object.keys(copy).length !== PLAYBOOK_SLUGS.length) throw new Error('Every playbook topic must have localized copy');
    return Object.fromEntries(PLAYBOOK_SLUGS.map((slug) => {
        const fields = copy[slug];
        if (fields?.length !== 8 || fields.some((field) => typeof field !== 'string' || !field.trim())) throw new Error(`Incomplete playbook article: ${slug}`);
        const [title, description, firstHeading, first, secondHeading, second, finalHeading, final] = fields;
        return [slug, {
            title, description, ...bySlug.get(slug), type: 'brief', updated: '2026-12-03',
            sections: [
                { h: firstHeading, p: [first] },
                { h: secondHeading, p: [second] },
                { h: finalHeading, p: [final] }
            ],
            ...(faqs[slug]?.length && { faqs: faqs[slug] })
        }];
    }));
}
