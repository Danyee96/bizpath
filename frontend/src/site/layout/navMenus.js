// The top-level menus shared by SiteHeader (mega panels) and MobileMenu: Why Saudi, Company
// formation, Licences, Services and Immigration. Every menu is built from the same parts, so the panels share one
// layout: a lead list of primary destinations, up to two columns of supporting links, a feature tile
// and a footer line. Services is the exception only in that its lead list (the four disciplines)
// switches the columns beside it. Paths are relative to the language prefix; copy lives in c.nav.
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useSite } from '../i18n';
import { JURISDICTIONS, SERVICES, SERVICE_GROUPS, servicesInGroup } from '../config';
import { SAUDI_ELIGIBILITY_SLUG, SAUDI_LICENCE_SLUGS } from '../slugs';
import { IMMIGRATION_SLUGS } from '../content/immigration';

export const MENUS = ['why-saudi', 'formation', 'licences', 'services', 'immigration'];

const SAUDI = 'jurisdictions/saudi-arabia';
const ELIGIBILITY = `${SAUDI}/${SAUDI_ELIGIBILITY_SLUG}`;

/** Saudi company types, listed beside the jurisdictions. */
const FORMATION_TYPES = [
    { key: 'llc', path: SAUDI, hash: '#company-structures' },
    { key: 'branch-office', path: `${SAUDI}/branch-office` },
    { key: 'simplified-joint-stock-company', path: `${SAUDI}/simplified-joint-stock-company` },
    { key: 'joint-stock-company', path: `${SAUDI}/joint-stock-company` },
    { key: 'professional-company', path: `${SAUDI}/professional-company` },
    { key: 'regional-headquarters', path: `${SAUDI}/regional-headquarters` }
];

/** Licences: what to read before applying, and the services that carry an application through. */
const LICENCE_GUIDES = [
    { key: 'setup-costs', path: 'resources/misa-licence-costs' },
    { key: 'commercial-registration', path: 'resources/commercial-registration-saudi-arabia' },
    { key: 'foreign-ownership', path: 'resources/foreign-ownership-saudi-arabia' }
];
const LICENCE_SERVICES = ['licences-registrations', 'saudi-partners', 'document-attestation', 'gro-pro-services'];

/** Why Saudi: the case for the Kingdom, drawn from existing guides, articles and services. */
const WHY_SAUDI_LEAD = [
    { key: 'overview', path: SAUDI },
    { key: 'vision-2030', path: `${SAUDI}/vision-2030` },
    { key: 'expo-2030', path: 'resources/expo-2030-riyadh' },
    { key: 'world-cup-2034', path: 'resources/fifa-world-cup-2034' }
];
const WHY_SAUDI_COLUMNS = [
    {
        key: 'investing',
        links: [
            { key: 'foreign-ownership', path: 'resources/foreign-ownership-saudi-arabia' },
            { key: 'setup-costs', path: 'resources/misa-licence-costs' },
            { key: 'saudization', path: 'resources/saudization-nitaqat' },
            { key: 'tax', path: 'resources/zakat-tax-saudi-arabia' }
        ]
    },
    {
        key: 'programmes',
        links: [
            { key: 'free-zones', path: 'services/free-zones' },
            { key: 'incubators', path: 'services/business-incubators' },
            { key: 'premium-residency', path: 'services/premium-residency' }
        ]
    }
];

/** Immigration: the hub's sections, and the services that support a move. */
const IMMIGRATION_PLAN = [
    { key: 'audiences', hash: '#audiences' },
    { key: 'routes', hash: '#route-types' },
    { key: 'process', hash: '#process' },
    { key: 'advice', hash: '#advice' }
];
const IMMIGRATION_SERVICES = ['work-visas', 'premium-residency', 'visit-visas', 'document-attestation'];

export function useMenus() {
    const route = useRoute();
    const { c, lp } = useSite();

    const to = (link) => (link.hash || link.query ? { path: lp(link.path), hash: link.hash, query: link.query } : lp(link.path));

    /** Every menu as { lead, columns, tile, intro, more }; Services also has `rail` (lead items with their own columns). */
    const menus = computed(() => {
        const copy = c.value;
        const n = copy.nav;
        const labels = n.menuLabels;
        const im = copy.immigration;
        const item = (link) => ({ ...link, ...n.menuItems[link.key] });
        const service = (slug) => ({
            key: slug,
            path: `services/${slug}`,
            title: copy.services[slug].title,
            text: copy.services[slug].short,
            soon: SERVICES.find((s) => s.slug === slug)?.soon
        });
        const tiles = {
            consult: { path: 'contact', label: copy.cta.book, title: n.panelTitle, text: n.panelText, cta: n.consultCta },
            eligibility: { path: ELIGIBILITY, label: n.eligibility, title: copy.saudiHub.checkTitle, text: copy.saudiHub.checkText, cta: copy.saudiHub.checkCta },
            guides: { path: SAUDI, hash: '#guides', label: n.saudiGuides, title: copy.saudiHub.title, text: copy.saudiHub.lead, cta: n.guidesCta }
        };

        return {
            services: {
                lead: { label: labels.disciplines },
                rail: SERVICE_GROUPS.map((g) => ({
                    key: g,
                    path: 'services',
                    hash: `#${g}`,
                    title: copy.serviceGroups[g].title,
                    text: copy.serviceGroups[g].lead,
                    links: servicesInGroup(g).map((s) => service(s.slug))
                })),
                tile: tiles.consult,
                intro: n.servicesIntro,
                more: [{ path: 'services', label: n.allServices }]
            },
            formation: {
                lead: {
                    label: labels.jurisdictions,
                    links: JURISDICTIONS.map((j) => ({ key: j.slug, path: `jurisdictions/${j.slug}`, title: copy.jurisdictions[j.slug].name, text: n.menuItems[j.slug].text }))
                },
                columns: [
                    { label: labels.companyTypes, links: FORMATION_TYPES.map(item) },
                    {
                        label: labels.planSetup,
                        links: [
                            { key: 'formation-service', path: 'services/company-formation', title: n.formationService },
                            { key: 'eligibility', path: ELIGIBILITY, title: n.eligibility },
                            { key: 'authorities', path: 'authorities', title: copy.authoritiesPage.eyebrow }
                        ]
                    }
                ],
                tile: tiles.consult,
                intro: n.formationIntro,
                more: [{ path: 'jurisdictions', label: n.allJurisdictions }]
            },
            licences: {
                lead: { label: labels.licences, links: SAUDI_LICENCE_SLUGS.map((slug) => item({ key: slug, path: `${SAUDI}/${slug}` })) },
                columns: [
                    { label: labels.beforeApplying, links: LICENCE_GUIDES.map(item) },
                    { label: labels.relatedServices, links: LICENCE_SERVICES.map(service) }
                ],
                tile: tiles.eligibility,
                intro: n.licencesIntro,
                more: [{ path: 'services/licences-registrations', label: n.licencesService }]
            },
            'why-saudi': {
                lead: { label: labels.opportunity, links: WHY_SAUDI_LEAD.map(item) },
                columns: WHY_SAUDI_COLUMNS.map((col) => ({ label: labels[col.key], links: col.links.map(item) })),
                tile: tiles.guides,
                intro: n.whySaudiIntro,
                more: [{ path: ELIGIBILITY, label: n.eligibility }]
            },
            immigration: {
                lead: {
                    label: im.menuLabels.destinations,
                    links: IMMIGRATION_SLUGS.map((slug) => ({ key: slug, path: `immigration/${slug}`, title: im.countries[slug].name, text: im.countries[slug].menu }))
                },
                columns: [
                    { label: im.menuLabels.plan, links: IMMIGRATION_PLAN.map((link) => ({ ...link, path: 'immigration', title: im.menuPlan[link.key] })) },
                    { label: im.menuLabels.related, links: IMMIGRATION_SERVICES.map(service) }
                ],
                tile: { path: 'contact', query: { immigration: 'general' }, ...im.tile },
                intro: im.menuIntro,
                more: [{ path: 'immigration', label: im.allGuides }]
            }
        };
    });

    /** The discipline of the service page being viewed, so the Services panel opens on it. */
    const currentGroup = computed(() => SERVICES.find((s) => route.path === lp(`services/${s.slug}`))?.group || SERVICE_GROUPS[0]);

    /** The menu the current page belongs to, for the active underline. */
    const activeMenu = computed(() => {
        const p = route.path;
        const at = (path) => p === lp(path);
        if (SAUDI_LICENCE_SLUGS.some((s) => at(`${SAUDI}/${s}`))) return 'licences';
        // The Saudi overview stays under Company formation, where its jurisdiction is listed.
        const whySaudi = [...WHY_SAUDI_LEAD, ...WHY_SAUDI_COLUMNS.flatMap((col) => col.links)].filter((l) => l.path !== SAUDI && !l.path.startsWith('services/'));
        if (whySaudi.some((l) => at(l.path))) return 'why-saudi';
        if (p.startsWith(lp('services'))) return 'services';
        if (p.startsWith(lp('immigration'))) return 'immigration';
        if (p.startsWith(lp('jurisdictions')) || p.startsWith(lp('authorities'))) return 'formation';
        return null;
    });

    return { to, menus, currentGroup, activeMenu };
}
