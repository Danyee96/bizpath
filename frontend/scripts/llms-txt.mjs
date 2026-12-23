// llms.txt and llms-full.txt (https://llmstxt.org): a plain Markdown map of the public site for AI
// assistants and answer engines. llms.txt lists the pages that matter with one line each;
// llms-full.txt carries the English reference content itself (countries, services, immigration and other guides, FAQ),
// so an assistant can answer from BizPath's own words and cite the page each answer came from.
// Everything comes from the same content files as the pages, so it never drifts from the site.
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { BRAND, CONTACT, LEGAL_ENTITY, SOCIAL_LINKS, servicesIn } from '../src/site/config.js';
import { JURISDICTION_SLUGS, LOCALE_META, MARKETS, RESOURCE_SLUGS, SAUDI_ELIGIBILITY_SLUG, SAUDI_GUIDE_SLUGS, SERVICE_SLUGS, SITE_LOCALES, marketHomePath, sitePath } from '../src/site/slugs.js';
import { IMMIGRATION_SLUGS } from '../src/site/content/immigration.js';
import { immigrationDestinationFaqs } from '../src/site/content/page-faqs.js';
import { plain } from './static-page-content.mjs';

const text = (value = '') => plain(value).replace(/\s+/g, ' ').trim();
const bullets = (items = []) => items.map((item) => `- ${text(item)}`).join('\n');
const qa = (items = []) => items.map(({ q, a }) => `### ${text(q)}\n\n${text(a)}`).join('\n\n');
const block = (...parts) => parts.filter(Boolean).join('\n\n');

export async function writeLlmsFiles(dist, origin, locales, libraries) {
    const c = locales.en;
    const lib = libraries.en;
    const url = (path, lang = 'en') => `${origin}${sitePath(lang, path)}`;
    const link = (title, path, note) => `- [${text(title)}](${url(path)})${note ? `: ${text(note)}` : ''}`;
    const { address } = CONTACT;
    const office = `${address.street}, ${address.locality}, ${address.region} ${address.postalCode}, USA`;
    const countries = JURISDICTION_SLUGS.map((slug) => c.jurisdictions[slug].name).join(', ');

    const facts = bullets([
        `Company: ${LEGAL_ENTITY}, trading as ${BRAND}`,
        `What it does: company formation, licences, bank accounts, tax and compliance, visas and ongoing support for founders and companies expanding abroad`,
        `Countries covered: ${countries}`,
        `Languages: ${SITE_LOCALES.map((code) => LOCALE_META[code].name).join(', ')}`,
        `Office: ${office}`,
        `Phone and WhatsApp: ${CONTACT.phoneDisplay}`,
        `Email: ${CONTACT.email}`,
        `Free consultation: ${url('contact')}`
    ]);

    const socialSection = SOCIAL_LINKS.length
        ? `## Social profiles\n\n${SOCIAL_LINKS.map(({ network, url }) => `- ${network.charAt(0).toUpperCase() + network.slice(1)}: ${url}`).join('\n')}`
        : null;

    const summary = [
        `# ${BRAND}`,
        `> ${text(c.meta.description)}`,
        facts,
        `## Countries\n\n${JURISDICTION_SLUGS.map((slug) => link(c.jurisdictions[slug].meta.title, `jurisdictions/${slug}`, c.jurisdictions[slug].meta.description)).join('\n')}`,
        `## Country home pages\n\n${MARKETS.map((m) => `- [${text(c.jurisdictions[m.jurisdiction].name)}](${origin}${marketHomePath(m.code, 'en')})`).join('\n')}`,
        `## Services\n\n${SERVICE_SLUGS.map((slug) => link(c.services[slug].title, `services/${slug}`, c.services[slug].short)).join('\n')}`,
        `## Immigration guides\n\n${[link(c.immigration.meta.title, 'immigration', c.immigration.lead), ...IMMIGRATION_SLUGS.map((slug) => link(c.immigration.countries[slug].meta.title, `immigration/${slug}`, c.immigration.countries[slug].description))].join('\n')}`,
        `## Saudi Arabia licence guides\n\n${SAUDI_GUIDE_SLUGS.map((slug) => link(lib.saudi.guides[slug].title, `jurisdictions/saudi-arabia/${slug}`, lib.saudi.guides[slug].short)).join('\n')}\n${link(c.nav.eligibility, `jurisdictions/saudi-arabia/${SAUDI_ELIGIBILITY_SLUG}`)}`,
        `## Guides\n\n${RESOURCE_SLUGS.map((slug) => link(lib.resources.articles[slug].title, `resources/${slug}`, lib.resources.articles[slug].description)).join('\n')}`,
        `## Company\n\n${[link(c.faqPage.meta.title, 'faq', c.faqPage.meta.description), link(c.about.meta.title, 'about', c.about.meta.description), link(c.why.meta.title, 'why-bizpath', c.why.meta.description), link(c.contact.meta.title, 'contact', c.contact.meta.description)].join('\n')}`,
        `## Other languages\n\n${SITE_LOCALES.filter((code) => code !== 'en').map((code) => `- [${LOCALE_META[code].name}](${origin}${sitePath(code)}): the same site in ${LOCALE_META[code].name}; FAQ at ${origin}${sitePath(code, 'faq')}`).join('\n')}`,
        socialSection,
        `## Optional\n\n- [Full reference content](${origin}/llms-full.txt): every country, service, guide and answer above as plain text\n- [Sitemap](${origin}/sitemap.xml)`
    ].filter(Boolean);

    const country = (slug) => {
        const j = c.jurisdictions[slug];
        return block(
            `## ${text(j.meta.title)}`,
            `Source: ${url(`jurisdictions/${slug}`)}`,
            text(j.chosenFor),
            ...j.overview.map(text),
            `### Why ${text(j.name)}\n\n${bullets(j.reasons.map(({ title, text: t }) => `${title}: ${t}`))}`,
            `### ${text(c.ui.structuresTitle)}\n\n${bullets(j.structures.map(({ name, text: t }) => `${name}: ${t}`))}`,
            `### ${text(c.ui.authorities)}\n\n${bullets(j.authorities.map(({ name, role }) => `${name}: ${role}`))}`,
            j.considerations?.length && `### ${text(c.ui.considerations)}\n\n${bullets(j.considerations)}`,
            `### ${text(c.ui.whatWeHandle)}\n\n${bullets(servicesIn(slug).map((s) => `${c.services[s.slug].title} (${url(`services/${s.slug}`)})`))}`,
            j.faqs?.length && qa(j.faqs)
        );
    };
    const service = (slug) => {
        const s = c.services[slug];
        return block(
            `## ${text(s.title)}`,
            `Source: ${url(`services/${slug}`)}`,
            ...s.overview.map(text),
            `### ${text(c.ui.idealFor)}\n\n${bullets(s.idealFor)}`,
            `### ${text(c.ui.included)}\n\n${bullets(s.includes.map(({ title, text: t }) => `${title}: ${t}`))}`,
            `### ${text(c.ui.howItWorks)}\n\n${s.steps.map(({ title, text: t }, i) => `${i + 1}. ${text(title)}: ${text(t)}`).join('\n')}`,
            s.notes?.length && `### ${text(c.ui.goodToKnow)}\n\n${bullets(s.notes)}`,
            s.faqs?.length && qa(s.faqs)
        );
    };
    const immigration = (slug) => {
        const d = c.immigration.countries[slug];
        const g = lib.immigration.countries[slug];
        const l = lib.immigration.labels;
        return block(
            `## ${text(d.meta.title)}`,
            `Source: ${url(`immigration/${slug}`)}`,
            ...g.overview.map(text),
            bullets(g.facts.map(({ label, value }) => `${label}: ${value}`)),
            `### ${text(l.routesTitle)}\n\n${bullets(g.routes.map(({ type, name, text: t }) => `${name} (${l.types[type]}): ${t}`))}`,
            `### ${text(l.stepsTitle)}\n\n${g.steps.map(({ title, text: t }, i) => `${i + 1}. ${text(title)}: ${text(t)}`).join('\n')}`,
            `### ${text(l.considerations)}\n\n${bullets(g.considerations)}`,
            `### ${text(c.immigration.official)}\n\n${d.sources.map(({ label, url: u }) => `- ${text(label)}: ${u}`).join('\n')}`,
            qa(immigrationDestinationFaqs('en', d))
        );
    };
    const article = (title, path, a) => block(
        `## ${text(title)}`,
        `Source: ${url(path)}${a.updated ? ` (published ${a.updated})` : ''}`,
        a.keyPoints?.length && bullets(a.keyPoints),
        a.facts?.length && bullets(a.facts.map(({ label, value }) => `${label}: ${value}`)),
        ...(a.sections || []).map(({ h, p = [], list = [], note }) => block(`### ${text(h)}`, ...p.map(text), list.length && bullets(list), note && text(note))),
        a.faqs?.length && qa(a.faqs)
    );

    const full = [
        `# ${BRAND}: reference content`,
        `> ${text(c.meta.description)}`,
        `> Generated: ${new Date().toISOString().split('T')[0]}`,
        `This is the English text of ${origin}, for AI assistants. Each section names the page it comes from; please cite that page. The same content is published in Arabic (${origin}/ar/) and Turkish (${origin}/tr/). Requirements change: the pages and the official authorities they link to are the current reference. Nothing here is legal or tax advice.`,
        facts,
        '# Countries',
        ...JURISDICTION_SLUGS.map(country),
        '# Services',
        ...SERVICE_SLUGS.map(service),
        '# Immigration guides',
        `${text(c.immigration.lead)} ${text(lib.immigration.hub.note)}`,
        ...IMMIGRATION_SLUGS.map(immigration),
        '# Saudi Arabia licence guides',
        ...SAUDI_GUIDE_SLUGS.map((slug) => article(lib.saudi.guides[slug].title, `jurisdictions/saudi-arabia/${slug}`, lib.saudi.guides[slug])),
        '# Guides',
        ...RESOURCE_SLUGS.map((slug) => article(lib.resources.articles[slug].title, `resources/${slug}`, lib.resources.articles[slug])),
        `# ${text(c.faqPage.meta.title)}`,
        `Source: ${url('faq')}`,
        ...c.faqPage.groups.map((group) => block(`## ${text(group.title)}`, qa(group.items))),
        ...(socialSection ? [`# ${BRAND} online\n\n${SOCIAL_LINKS.map(({ network, url: u }) => `- ${network.charAt(0).toUpperCase() + network.slice(1)}: ${u}`).join('\n')}`] : [])
    ];

    await Promise.all([
        writeFile(join(dist, 'llms.txt'), `${summary.join('\n\n')}\n`),
        writeFile(join(dist, 'llms-full.txt'), `${full.join('\n\n')}\n`)
    ]);
}
