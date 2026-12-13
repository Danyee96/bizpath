import { PLAYBOOK_SLUGS } from './playbook-catalog.js';

const decemberNews = {
    'saudi-property-registration-december-2026': {
        jurisdiction: 'saudi-arabia', topic: 'property', services: ['legal-support', 'document-attestation'],
        urls: ['https://rega.gov.sa/media-center/الأخبار-والإعلانات/بدء-أعمال-السجل-العقاري-لـ-2-509-قطعة-عقارية/', 'https://rer.sa/en/']
    },
    'saudi-non-oil-growth-q3-2026': {
        jurisdiction: 'saudi-arabia', topic: 'investment', services: ['market-entry-consulting'],
        urls: ['https://www.spa.gov.sa/en/N2746141', 'https://edgeconsultancykw.com/saudi-gdp-national-accounts-q3-2026/', 'https://www.spa.gov.sa/en/N2746095']
    },
    'uk-companies-house-accounts-filing-2028': {
        jurisdiction: 'united-kingdom', topic: 'compliance', services: ['accounting', 'legal-support'],
        urls: ['https://www.gov.uk/government/publications/filing-your-companies-house-accounts', 'https://www.gov.uk/government/news/companies-house-update-to-accounts-filing-from-april-2028']
    },
    'turkiye-november-2026-trade-figures': {
        jurisdiction: 'turkiye', topic: 'investment', services: ['market-entry-consulting', 'banking-payments'],
        urls: ['https://koop.ticaret.gov.tr/haberler/2026-yili-kasim-ayi-dis-ticaret-verileri', 'https://koop.ticaret.gov.tr/haberler/2026-yili-kasim-ayi-faaliyet-illerine-gore-ihracat-verileri-09-12-2026']
    },
    'us-irs-2027-payroll-withholding-tables': {
        jurisdiction: 'united-states', topic: 'tax', services: ['payroll-hr', 'accounting'],
        urls: ['https://www.irs.gov/pub/irs-prior/p15t--2027.pdf', 'https://www.irs.gov/forms-instructions-and-publications?find=pub+&items_per_page=25&order=picklist_revision_date_iso&page=0&sort=desc']
    },
    'pakistan-november-2026-company-registrations': {
        jurisdiction: 'pakistan', topic: 'registration', services: ['company-formation', 'market-entry-consulting'],
        urls: ['https://www.secp.gov.pk/wp-content/uploads/2026/12/December-1st-.pdf', 'https://www.secp.gov.pk/wp-content/uploads/2026/12/December-3-.pdf']
    },
    'bvi-annual-financial-returns-2027': {
        jurisdiction: 'british-virgin-islands', topic: 'compliance', services: ['accounting', 'legal-support'],
        urls: ['https://www.bvifsc.vg/news/industry-updates/industry-circular-29-2026-amendments-bvi-business-companies-financial-return', 'https://www.bvifsc.vg/news/industry-updates/industry-circular-31-2026-guidance-completing-annual-financial-returns']
    }
};

// Shared facts and references for the editorial additions. Each locale supplies its own copy.
const news = {
    'saudi-tourism-chef-saudisation-2027': {
        jurisdiction: 'saudi-arabia', topic: 'compliance', date: '2026-12-03', services: ['payroll-hr', 'gro-pro-services'],
        urls: [
            'https://www.hrsd.gov.sa/sites/default/files/2026-06/tra00856_en-b-d-altrjmt.pdf#page=5',
            'https://www.hrsd.gov.sa/sites/default/files/2026-06/tra00856_en-b-d-altrjmt.pdf#page=6',
            'https://www.hrsd.gov.sa/sites/default/files/2026-06/tra00856_en-b-d-altrjmt.pdf#page=8'
        ]
    },
    'saudi-accounting-saudisation-2027': {
        jurisdiction: 'saudi-arabia', topic: 'compliance', date: '2026-12-03', services: ['payroll-hr', 'accounting'],
        urls: [
            'https://www.hrsd.gov.sa/sites/default/files/2026-03/aldlyl-alajry-y-lqrar-twtyn-mhn-almhasbyt_-almwjwd-balmwq-.pdf#page=7',
            'https://www.hrsd.gov.sa/sites/default/files/2026-03/aldlyl-alajry-y-lqrar-twtyn-mhn-almhasbyt_-almwjwd-balmwq-.pdf#page=4',
            'https://www.hrsd.gov.sa/sites/default/files/2026-03/aldlyl-alajry-y-lqrar-twtyn-mhn-almhasbyt_-almwjwd-balmwq-.pdf#page=5'
        ]
    },
    'saudi-budget-2027': {
        jurisdiction: 'saudi-arabia', topic: 'investment', date: '2026-12-03', services: ['market-entry-consulting', 'accounting'],
        urls: ['https://mof.gov.sa/en/w/saudi-ministry-of-finance-announces-final-budget-statement-for-fy2027-with-expenditures-estimated-at-sar-1-392-billion-and-revenues-at-sar-1-202-billion', 'https://spa.gov.sa/en/N2735111']
    },
    'saudi-domestic-minimum-top-up-tax-2027': {
        jurisdiction: 'saudi-arabia', topic: 'tax', date: '2026-12-03', reviewed: '2026-12-07', services: ['accounting', 'corporate-structuring'],
        urls: ['https://zatca.gov.sa/en/MediaCenter/News/Pages/Domestic-Minimum-Top-Up-Tax-on-MNEs.aspx', 'https://istitlaa.scbc.gov.sa/en/Finance/ZATCA/Domesticmtaxlaw/Pages/default.aspx']
    },
    'saudi-project-management-saudisation-2027': {
        jurisdiction: 'saudi-arabia', topic: 'compliance', date: '2026-12-03', services: ['payroll-hr', 'gro-pro-services'],
        urls: ['https://www.hrsd.gov.sa/knowledge-centre/decisions-and-regulations/regulation-and-procedures/%D8%A7%D9%84%D8%AF%D9%84%D9%8A%D9%84-%D8%A7%D9%84%D8%A5%D8%AC%D8%B1%D8%A7%D8%A6%D9%8A-%D9%84%D8%AA%D9%88%D8%B7%D9%8A%D9%86-%D9%85%D9%87%D9%86-%D8%A5%D8%AF%D8%A7%D8%B1%D8%A9-%D8%A7%D9%84%D9%85%D8%B4%D8%A7%D8%B1%D9%8A%D8%B9', 'https://www.hrsd.gov.sa/en/knowledge-centre/decisions-and-regulations/regulation-and-procedures/%D8%A7%D9%84%D8%AF%D9%84%D9%8A%D9%84-%D8%A7%D9%84%D8%A5%D8%AC%D8%B1%D8%A7%D8%A6%D9%8A-%D9%84%D8%AA%D9%88%D8%B7%D9%8A%D9%86-%D9%85%D9%87%D9%86-%D8%A5%D8%AF%D8%A7%D8%B1%D8%A9-%D8%A7%D9%84%D9%85%D8%B4%D8%A7%D8%B1%D9%8A%D8%B9']
    },
    'saudi-asian-cup-rescheduled-2027': {
        jurisdiction: 'saudi-arabia', topic: 'investment', date: '2026-12-03', services: ['market-entry-consulting', 'licences-registrations'],
        urls: ['https://www.the-afc.com/en/national/afc_asian_cup.html/news/important-update-afc-asian-cup-saudi-arabia-2027%E2%84%A2%EF%B8%8F', 'https://spa.gov.sa/N2730527']
    },
    'uk-cbam-launch-2027': {
        jurisdiction: 'united-kingdom', topic: 'tax', date: '2026-12-03', services: ['market-entry-consulting', 'accounting'],
        urls: ['https://www.gov.uk/government/collections/check-if-youll-need-to-register-for-carbon-border-adjustment-mechanism-cbam', 'https://www.gov.uk/government/publications/carbon-border-adjustment-mechanism-cbam-policy-summary/carbon-border-adjustment-mechanism-cbam-policy-summary']
    },
    'us-form-944-filing-deadline-2027': {
        jurisdiction: 'united-states', topic: 'tax', date: '2026-12-03', services: ['accounting'],
        urls: ['https://www.irs.gov/instructions/i944', 'https://www.irs.gov/businesses/small-businesses-self-employed/employment-tax-due-dates']
    },
    'uk-making-tax-digital-2027': {
        jurisdiction: 'united-kingdom', topic: 'tax', date: '2026-12-03', services: ['accounting'],
        urls: ['https://www.gov.uk/government/news/sole-traders-and-landlords-earning-more-than-30000-urged-to-act-now', 'https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/using-making-tax-digital-for-income-tax-for-the-first-time']
    },
    'saudi-nitaqat-wage-counting-2027': {
        jurisdiction: 'saudi-arabia', topic: 'compliance', date: '2026-12-03', services: ['payroll-hr', 'gro-pro-services'],
        urls: ['https://www.hrsd.gov.sa/sites/default/files/2026-11/qrar-wzary-a-tmad-tnzym-ahtsab-alajwr-fy-brnamj-thfyz-almnshat--ly-altwtyn-ntaqat.pdf']
    },
    'saudi-finance-professions-localisation-2027': {
        jurisdiction: 'saudi-arabia', topic: 'compliance', date: '2026-12-03', reviewed: '2026-12-07', services: ['payroll-hr', 'gro-pro-services'],
        urls: ['https://www.hrsd.gov.sa/media-center/news/%D8%AA%D9%88%D8%B7%D9%8A%D9%86-%D8%A7%D9%84%D9%85%D9%87%D9%86-%D8%A7%D9%84%D9%85%D8%A7%D9%84%D9%8A%D8%A9-%D9%81%D9%8A-%D8%A7%D9%84%D9%82%D8%B7%D8%A7%D8%B9-%D8%A7%D9%84%D8%AE%D8%A7%D8%B5', 'https://www.hrsd.gov.sa/sites/default/files/2026-11/aldlyl-alajrayy-ltwtyn-almhn-almalyt.pdf']
    },
    'eu-cbam-first-declaration-turkiye-2027': {
        jurisdiction: 'turkiye', topic: 'compliance', date: '2026-12-03', services: ['market-entry-consulting', 'accounting'],
        urls: ['https://taxation-customs.ec.europa.eu/carbon-border-adjustment-mechanism/cbam-communication-and-news_en', 'https://taxation-customs.ec.europa.eu/carbon-border-adjustment-mechanism_en']
    },
    'turkiye-january-2026-trade-figures': {
        jurisdiction: 'turkiye', topic: 'investment', date: '2026-02-02', services: ['market-entry-consulting', 'company-formation', 'banking-payments'],
        urls: ['https://ticaret.gov.tr/haberler/2026-yili-ocak-ayi-dis-ticaret-verileri']
    },
    'uk-companies-house-fees-february-2026': {
        jurisdiction: 'united-kingdom', topic: 'registration', date: '2026-02-01', services: ['company-formation', 'accounting'],
        urls: ['https://www.gov.uk/government/news/companies-house-fees-are-changing-from-1-february-2026', 'https://www.gov.uk/government/publications/companies-house-fees']
    },
    'us-irs-2026-individual-filing-season': {
        jurisdiction: 'united-states', topic: 'tax', date: '2026-01-26', services: ['accounting', 'corporate-structuring'],
        urls: ['https://www.irs.gov/newsroom/irs-opens-2026-filing-season']
    },
    'bvi-fsc-prudential-return-reminder': {
        jurisdiction: 'british-virgin-islands', topic: 'compliance', date: '2026-01-23', services: ['accounting', 'legal-support'],
        urls: ['https://www.bvifsc.vg/sites/default/files/industrycircular-1of2026-reminder-of-deadline-prudential-returns.pdf', 'https://www.bvifsc.vg/news/industry-updates/bvi-fsc-newsletter-may-2023']
    },
    'saudi-commercial-registrations-q4-2025': {
        jurisdiction: 'saudi-arabia', topic: 'registration', date: '2026-01-08', services: ['company-formation', 'licences-registrations', 'market-entry-consulting'],
        urls: ['https://mc.gov.sa/ar/mediacenter/Documents/MCQ4-2025.pdf#page=22']
    },
    'pakistan-secp-registrations-first-half-fy2026': {
        jurisdiction: 'pakistan', topic: 'registration', date: '2026-01-06', services: ['company-formation', 'market-entry-consulting'],
        urls: ['https://www.secp.gov.pk/wp-content/uploads/2026/01/Press-Release-Corporate-Growth-Accelerates-SECP-Registers-Over-21000-New-Companies-in-First-Half-of-FY-Marking-Strong-Economic-Confidence.pdf']
    }
};

const resources = {
    'saudi-arabia-special-economic-zones': {
        jurisdictions: ['saudi-arabia'], category: 'opportunities', type: 'guide', updated: '2026-12-03', featured: true, services: ['free-zones', 'market-entry-consulting', 'company-formation'],
        urls: [
            'https://ecza.gov.sa/en/special-economic-zones',
            'https://ecza.gov.sa/en/regulations/guide-controls-conditions-exemptions-incentives-sez',
            'https://gaca.gov.sa/-/media/Files/PDF/LawsAndRegulation/Economics/TheIntegratedLogisticsBondedZoneLawEnglish-1.pdf?as=0&hash=48D8CE7330F38A181CFE270C3DE8AC32#page=2',
            'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/SEZ-Tax%26Customs-Procedures.pdf#page=3'
        ]
    },
    'saudi-special-economic-zone-licence-checklist': {
        jurisdictions: ['saudi-arabia'], category: 'licensing', type: 'guide', updated: '2026-12-03', services: ['free-zones', 'licences-registrations', 'company-formation'],
        urls: [
            'https://ecza.gov.sa/en/page/investor-journey?type=zone',
            'https://ecza.gov.sa/en/regulations/guide-controls-conditions-exemptions-incentives-sez',
            'https://ecza.gov.sa/en/e-services'
        ]
    },
    'saudi-special-economic-zone-vat-customs': {
        jurisdictions: ['saudi-arabia'], category: 'tax', type: 'guide', updated: '2026-12-03', services: ['free-zones', 'accounting', 'corporate-structuring'],
        urls: [
            'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/SEZ-Tax%26Customs-Procedures.pdf#page=3',
            'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/SEZ-Tax%26Customs-Procedures.pdf#page=12',
            'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/SEZ-Tax%26Customs-Procedures.pdf#page=17',
            'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/SEZ-Tax%26Customs-Procedures.pdf#page=20'
        ]
    },
    'saudi-arabia-business-changes-2027': {
        jurisdictions: ['saudi-arabia'], category: 'compliance', type: 'guide', updated: '2026-12-03', reviewed: '2026-12-07', services: ['accounting', 'payroll-hr', 'gro-pro-services'],
        urls: [
            'https://zatca.gov.sa/en/MediaCenter/News/Pages/Domestic-Minimum-Top-Up-Tax-on-MNEs.aspx',
            'https://www.hrsd.gov.sa/sites/default/files/2026-06/tra00856_en-b-d-altrjmt.pdf#page=5',
            'https://www.zatca.gov.sa/en/MediaCenter/News/Pages/Wave25-E-invoicing.aspx',
            'https://www.hrsd.gov.sa/knowledge-centre/decisions-and-regulations/regulation-and-procedures/%D8%A7%D9%84%D8%AF%D9%84%D9%8A%D9%84-%D8%A7%D9%84%D8%A5%D8%AC%D8%B1%D8%A7%D8%A6%D9%8A-%D9%84%D8%AA%D9%88%D8%B7%D9%8A%D9%86-%D9%85%D9%87%D9%86-%D8%A5%D8%AF%D8%A7%D8%B1%D8%A9-%D8%A7%D9%84%D9%85%D8%B4%D8%A7%D8%B1%D9%8A%D8%B9',
            'https://www.hrsd.gov.sa/sites/default/files/2026-11/qrar-wzary-a-tmad-tnzym-ahtsab-alajwr-fy-brnamj-thfyz-almnshat--ly-altwtyn-ntaqat.pdf#page=2',
            'https://www.hrsd.gov.sa/media-center/news/%D8%AA%D9%88%D8%B7%D9%8A%D9%86-%D8%A7%D9%84%D9%85%D9%87%D9%86-%D8%A7%D9%84%D9%85%D8%A7%D9%84%D9%8A%D8%A9-%D9%81%D9%8A-%D8%A7%D9%84%D9%82%D8%B7%D8%A7%D8%B9-%D8%A7%D9%84%D8%AE%D8%A7%D8%B5',
            'https://www.hrsd.gov.sa/sites/default/files/2026-03/aldlyl-alajry-y-lqrar-twtyn-mhn-almhasbyt_-almwjwd-balmwq-.pdf#page=7',
            'https://istitlaa.scbc.gov.sa/en/Finance/ZATCA/Domesticmtaxlaw/Pages/default.aspx'
        ]
    },
    'saudi-etimad-first-tender-2027': {
        jurisdictions: ['saudi-arabia'], category: 'setup', type: 'guide', updated: '2026-12-03', services: ['market-entry-consulting', 'licences-registrations'],
        urls: ['https://monafasat.etimad.sa/tenders', 'https://portal.etimad.sa/getattachment/2c598719-22c4-4494-81e5-191958b7a74c/Service-Delivery-Levels-for-Electronic-Services.pdf?lang=en-US#page=6']
    },
    'saudi-fatoora-cutover-checklist-2027': {
        jurisdictions: ['saudi-arabia'], category: 'tax', type: 'guide', updated: '2026-12-03', services: ['accounting'],
        urls: ['https://www.zatca.gov.sa/en/MediaCenter/News/Pages/Wave25-E-invoicing.aspx', 'https://zatca.gov.sa/en/E-Invoicing/Introduction/Guidelines/Documents/E-Invoicing_Detailed__Guideline.pdf', 'https://zatca.gov.sa/en/E-Invoicing/Introduction/Guidelines/Pages/default.aspx']
    },
    'saudi-commercial-registration-confirmation-2027': {
        jurisdictions: ['saudi-arabia'], category: 'compliance', type: 'guide', updated: '2026-12-03', services: ['licences-registrations', 'gro-pro-services'],
        urls: ['https://mc.gov.sa/en/FAQ/pages/default.aspx?sid=400', 'https://mc.gov.sa/en/mediacenter/News/Pages/06-07-25-03.aspx']
    },
    'saudi-qiwa-mudad-payroll-reconciliation-2027': {
        jurisdictions: ['saudi-arabia'], category: 'people', type: 'guide', updated: '2026-12-03', services: ['payroll-hr', 'accounting'],
        urls: ['https://www.hrsd.gov.sa/en/ministry-services/services/%D8%A5%D8%AF%D8%A7%D8%B1%D8%A9-%D8%A7%D9%84%D8%B9%D9%82%D9%88%D8%AF', 'https://www.hrsd.gov.sa/en/ministry-services/services/%D8%B1%D9%81%D8%B9-%D9%85%D9%84%D9%81-%D8%AD%D9%85%D8%A7%D9%8A%D8%A9-%D8%A7%D9%84%D8%A3%D8%AC%D9%88%D8%B1']
    },
    'branch-vs-subsidiary-market-entry': {
        category: 'setup', type: 'explainer', services: ['market-entry-consulting', 'corporate-structuring', 'company-formation'],
        urls: ['https://www.gov.uk/register-as-an-overseas-company']
    },
    'cross-border-business-bank-account-checklist': {
        category: 'setup', type: 'guide', services: ['banking-payments', 'corporate-structuring', 'accounting']
    },
    'apostille-or-consular-legalisation': {
        category: 'compliance', type: 'guide', services: ['document-attestation', 'company-formation'],
        urls: ['https://www.hcch.net/en/instruments/specialised-sections/apostille', 'https://www.hcch.net/en/instruments/status-table?cid=41']
    },
    'us-ein-for-founders-outside-the-us': {
        jurisdictions: ['united-states'], category: 'tax', type: 'guide', services: ['company-formation', 'accounting', 'banking-payments'],
        urls: ['https://www.irs.gov/businesses/employer-identification-number', 'https://www.irs.gov/instructions/iss4']
    },
    'turkiye-company-formation-mersis-checklist': {
        jurisdictions: ['turkiye'], category: 'setup', type: 'guide', services: ['company-formation', 'market-entry-consulting', 'document-attestation'],
        urls: ['https://www.invest.gov.tr/en/InvestmentGuide/Pages/establishing-a-business.aspx', 'https://mersis.ticaret.gov.tr/']
    },
    'first-90-days-international-company-checklist': {
        category: 'compliance', type: 'guide', services: ['company-formation', 'accounting', 'licences-registrations']
    },
    'uk-confirmation-statement-checklist': {
        jurisdictions: ['united-kingdom'], category: 'compliance', type: 'guide', reviewed: '2026-12-13', services: ['accounting', 'legal-support', 'company-formation'],
        urls: ['https://www.gov.uk/running-a-limited-company/confirmation-statement', 'https://www.gov.uk/guidance/verifying-your-identity-for-companies-house', 'https://www.gov.uk/government/news/companies-house-update-to-accounts-filing-from-april-2028']
    },
    'pakistan-ezfile-company-formation-checklist': {
        jurisdictions: ['pakistan'], category: 'setup', type: 'guide', services: ['company-formation', 'market-entry-consulting', 'accounting'],
        urls: ['https://www.secp.gov.pk/company-formation/registration-of-company/']
    },
    'bvi-company-registry-records-checklist': {
        jurisdictions: ['british-virgin-islands'], category: 'compliance', type: 'guide', reviewed: '2026-12-13', services: ['document-attestation', 'corporate-structuring', 'legal-support'],
        urls: ['https://www.bvifsc.vg/searches-bvi-registered-entities', 'https://www.bvifsc.vg/news/industry-updates/industry-circular-29-2026-amendments-bvi-business-companies-financial-return', 'https://www.bvifsc.vg/news/industry-updates/industry-circular-31-2026-guidance-completing-annual-financial-returns']
    }
};

const retiredNews = new Set([
    'saudi-asian-cup-rescheduled-2027',
    'us-irs-2026-individual-filing-season',
    'bvi-fsc-prudential-return-reminder',
    'turkiye-january-2026-trade-figures'
]);
const publishedNews = { ...decemberNews, ...Object.fromEntries(Object.entries(news).filter(([slug]) => !retiredNews.has(slug))) };
export const DECEMBER_NEWS_PUBLICATION_DATES = Object.fromEntries(Object.keys(decemberNews).map((slug) => [slug, '2026-12-13']));
export const EDITORIAL_NEWS_DATE_ORDER = Object.keys(news);
export const EDITORIAL_NEWS_SLUGS = Object.keys(publishedNews);
export const EDITORIAL_RESOURCE_SLUGS = Object.keys(resources);
export const editorialResourceMarkets = (slug, all) => {
    if (Object.hasOwn(resources, slug)) return resources[slug].jurisdictions || all;
    return PLAYBOOK_SLUGS.includes(slug) ? all : ['saudi-arabia'];
};

function localize(catalog, entries, defaults = {}) {
    return Object.fromEntries(Object.entries(catalog).map(([slug, { urls, ...metadata }]) => {
        if (!Object.hasOwn(entries, slug)) throw new Error(`Missing editorial copy for ${slug}`);
        const { sourceLabels = [], ...copy } = entries[slug];
        if (sourceLabels.length !== (urls?.length || 0) || sourceLabels.some((label) => !label.trim())) {
            throw new Error(`Incomplete editorial references for ${slug}`);
        }
        if (copy.sections.some((section) => section.cite?.some((citation) => !Number.isInteger(citation) || citation < 1 || citation > sourceLabels.length))) {
            throw new Error(`Invalid editorial citation for ${slug}`);
        }
        const sources = urls?.map((url, i) => ({ url, label: sourceLabels[i] }));
        return [slug, { ...defaults, ...metadata, ...copy, ...(sources && { sources }) }];
    }));
}

export const localNews = (entries) => localize(publishedNews, entries);
export const localResources = (entries) => localize(resources, entries, { updated: '2026-02-09' });
