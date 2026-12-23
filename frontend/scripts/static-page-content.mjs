import { BRAND, CONTACT, LEGAL_ENTITY, servicesIn } from '../src/site/config.js';
import { IMMIGRATION_SLUGS } from '../src/site/content/immigration.js';
import { PLAYBOOK_SLUGS } from '../src/site/content/playbook-catalog.js';
import { relatedResources } from '../src/site/content/related-resources.js';
import { JURISDICTION_SLUGS, LOCALE_META, MARKETS, NEWS_SLUGS, RESOURCE_SLUGS, SAUDI_ELIGIBILITY_SLUG, SAUDI_GUIDE_SLUGS, SERVICE_SLUGS, alternatesFor, marketHomePath, sitePath } from '../src/site/slugs.js';

export const plain = (value = '') => String(value).replace(/\*(.+?)\*/g, '$1');
export const html = (value = '') => plain(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const paragraph = (value) => (value ? `<p>${html(value)}</p>` : '');
const paragraphs = (values = []) => values.map(paragraph).join('');
const list = (items, tag = 'ul') => (items?.length ? `<${tag}>${items.map((item) => `<li>${item}</li>`).join('')}</${tag}>` : '');
const indexedList = (items, idPrefix, tag = 'ol') => (items?.length ? `<${tag}>${items.map((item, i) => `<li id="${idPrefix}-${i + 1}">${item}</li>`).join('')}</${tag}>` : '');
const section = (title, body, attrs = '') => (body ? `<section${attrs}><h2>${html(title)}</h2>${body}</section>` : '');
const anchor = (href, label) => `<a href="${html(href)}">${html(label)}</a>`;
const answers = (items) => items.map(({ q, a }) => `<h3>${html(q)}</h3>${paragraph(a)}`).join('');
const facts = (items) => `<dl>${items.map(({ label, value }) => `<dt>${html(label)}</dt><dd>${html(value)}</dd>`).join('')}</dl>`;
const entries = (items, tag) => list(items.map(({ title, text }) => `<h3>${html(title)}</h3>${paragraph(text)}`), tag);
const saudiPath = 'jurisdictions/saudi-arabia';

function articleBody(sections) {
    return sections.map(({ h, p, list: items, note, cite }, i) => {
        const references = cite?.map((n) => anchor(`#source-${n}`, `[${n}]`)).join(' ');
        return section(h, paragraphs(p) + list(items?.map(html)) + paragraph(note) + (references ? `<p><sup>${references}</sup></p>` : ''), ` id="section-${i + 1}"`);
    }).join('\n');
}

function sourceList(sources) {
    return `<ol>${sources.map(({ url, label }, i) => {
        const href = new URL(url);
        if (!['https:', 'http:'].includes(href.protocol)) throw new Error(`Unsupported source URL: ${url}`);
        return `<li id="source-${i + 1}">${anchor(href.href, label)}</li>`;
    }).join('')}</ol>`;
}

function bodyFor(lang, path, page, c, lib) {
    const [group, slug, guide] = path.split('/');
    const p = page.source;
    const link = (target, label) => anchor(sitePath(lang, target), label);
    const services = (slugs) => list(slugs.map((key) => link(`services/${key}`, c.services[key].title)));
    const regions = (slugs) => list(slugs.map((key) => link(`jurisdictions/${key}`, c.jurisdictions[key].name)));
    const guides = () => list(SAUDI_GUIDE_SLUGS.map((key) => link(`${saudiPath}/${key}`, lib.saudi.guides[key].title)));
    const faq = () => section(c.ui.commonQuestions, answers(page.faqs));
    const homeFaq = () => section(plain(c.home.faq.title), answers(page.faqs) + `<p>${link('faq', c.home.faq.all)}</p>`);
    const disclaimer = () => `${paragraph(c.ui.disclaimerShort)}<p>${link('legal/disclaimer', c.ui.readDisclaimer)}</p>`;
    const deliveryModel = () => section(c.delivery.model.eyebrow,
        `<h3>${html(c.delivery.model.title)}</h3>` + paragraph(c.delivery.model.text));
    const growth = () => section(c.growth.title, list(c.growth.stages.map(({ title, text, path }) => link(path, title) + paragraph(text))));
    const immigrationHome = () => section(plain(c.immigration.home.title), paragraph(c.immigration.home.lead)
        + list(IMMIGRATION_SLUGS.map((key) => link(`immigration/${key}`, c.immigration.countries[key].meta.title)))
        + `<p>${link('immigration', c.immigration.home.cta)}</p>`);
    const newestNews = () => NEWS_SLUGS.map((key) => [key, lib.news.articles[key]])
        .sort(([, a], [, b]) => b.date.localeCompare(a.date));

    if (!path) {
        const paths = c.home.audiences;
        const marketServices = page.market ? new Set(servicesIn(page.market).map(({ slug }) => slug)) : null;
        const pathService = (key) => anchor(
            sitePath(lang, `services/${key}`) + (marketServices?.has(key) ? `?jurisdiction=${page.market}` : ''),
            c.services[key].title
        );
        const contact = sitePath(lang, 'contact') + (page.market ? `?jurisdiction=${page.market}` : '');
        const businessPaths = section(paths.title,
            paragraph(paths.lead)
            + list(paths.tabs.map(({ label, summary, text, services: relevant }) =>
                `<h3>${html(label)}</h3>${paragraph(summary)}${paragraph(text)}${list(relevant.map(pathService))}`))
            + paragraph(paths.helpText) + `<p>${anchor(contact, paths.helpCta)}</p>`, ' id="business-paths"');
        const stories = newestNews();
        const marketFirst = page.market
            ? [...stories.filter(([, story]) => story.jurisdiction === page.market), ...stories.filter(([, story]) => story.jurisdiction !== page.market)]
            : stories;
        const news = section(lib.news.page.home.title,
            list(marketFirst.slice(0, 4).map(([key, story]) => link(`news/${key}`, story.title)))
            + `<p>${link('news', lib.news.page.home.all)}</p>`);
        if (page.market) {
            const market = c.jurisdictions[page.market];
            return businessPaths + section(`${c.ui.why} ${market.name}`, paragraph(market.chosenFor) + `<p>${link(`jurisdictions/${page.market}`, market.meta.title)}</p>`)
                + section(c.ui.structuresTitle, list(market.structures.map(({ name }) => html(name))))
                + section(c.ui.whatWeHandle, services(servicesIn(page.market).filter((service) => !service.soon).slice(0, 5).map((service) => service.slug)))
                + immigrationHome() + growth() + news + homeFaq();
        }
        return businessPaths + section(c.home.jurisdictions.title, list(MARKETS.map((market) => anchor(marketHomePath(market.code, lang), c.jurisdictions[market.jurisdiction].name))))
            + immigrationHome()
            + section(c.home.guides.title, paragraph(c.home.guides.lead) + entries(Object.values(c.home.guides.items)))
            + growth() + news + homeFaq();
    }
    if (path === 'services') return deliveryModel() + growth() + section(c.nav.allServices, services(SERVICE_SLUGS)) + faq();
    if (path === 'why-bizpath') return section(c.growth.reasonsTitle, entries(c.growth.reasons)) + faq();
    if (group === 'immigration') {
        const copy = c.immigration;
        const { labels, hub, countries } = lib.immigration;
        const role = section(copy.roleTitle, paragraph(copy.role) + `<p>${anchor(`${sitePath(lang, 'contact')}?immigration=${slug || 'general'}`, copy.contact)}</p>`, ' id="advice"');
        const destinations = (keys, title, attrs) => section(title, list(keys.map((key) => link(`immigration/${key}`, copy.countries[key].name) + paragraph(copy.countries[key].description))), attrs);
        if (!slug) {
            return destinations(IMMIGRATION_SLUGS, copy.destinations, ' id="destinations"')
                + section(plain(hub.audiencesTitle), entries(hub.audiences), ' id="audiences"')
                + section(plain(hub.routesTitle), paragraph(hub.routesLead) + entries(hub.routes.map(({ type, text }) => ({ title: labels.types[type], text }))), ' id="route-types"')
                + section(plain(hub.stepsTitle), entries(hub.steps, 'ol'), ' id="process"')
                + section(hub.noteTitle, paragraph(hub.note))
                + role + faq();
        }
        const guide = countries[slug];
        const related = (target) => {
            const [kind, key] = target.split('/');
            return link(target, kind === 'services' ? c.services[key].title : c.jurisdictions[key].meta?.title || c.jurisdictions[key].name);
        };
        return section(labels.overview, paragraphs(guide.overview) + `<h3>${html(labels.facts)}</h3>` + facts(guide.facts))
            + section(copy.guidance, paragraph(p.details))
            + section(labels.routesTitle, paragraph(labels.routesLead) + list(guide.routes.map((route) => `<h3>${html(route.name)}</h3>`
                + paragraph(labels.types[route.type]) + paragraph(route.text) + list(route.points.map(html)))), ' id="routes"')
            + section(labels.stepsTitle, entries(guide.steps, 'ol'), ' id="process"')
            + section(labels.documents, list(guide.documents.map(html)) + paragraph(labels.documentsNote))
            + section(labels.considerations, list(guide.considerations.map(html)))
            + section(plain(guide.business.title), paragraph(guide.business.text) + list(guide.business.links.map(related)))
            + section(copy.official, paragraph(labels.sourcesNote) + sourceList(p.sources), ' id="sources"')
            + role + faq()
            + destinations(IMMIGRATION_SLUGS.filter((key) => key !== slug), labels.others);
    }
    if (path === 'jurisdictions') return section(c.nav.allJurisdictions, regions(JURISDICTION_SLUGS)) + faq();
    if (path === 'authorities') return section(c.authoritiesPage.eyebrow,
        list(c.authoritiesPage.items.map(({ name, role }) => `<strong>${html(name)}</strong> — ${html(role)}`))) + faq();
    if (path === 'resources') {
        return section(c.nav.allResources, list(RESOURCE_SLUGS.map((key) => link(`resources/${key}`, lib.resources.articles[key].title))))
            + section(c.nav.news, list(NEWS_SLUGS.map((key) => link(`news/${key}`, lib.news.articles[key].title))))
            + faq();
    }
    if (path === 'news') {
        const count = new Intl.NumberFormat(lang).format(RESOURCE_SLUGS.length + NEWS_SLUGS.length);
        const formatDate = new Intl.DateTimeFormat(LOCALE_META[lang].intl, { dateStyle: 'medium', timeZone: 'UTC' });
        return `<p>${link('resources', c.nav.browseArticles.replace('{count}', count))}</p>`
            + section(lib.news.page.allNews, list(newestNews().map(([key, story]) =>
                `<time datetime="${story.date}">${html(formatDate.format(new Date(story.date)))}</time> · ${html(c.jurisdictions[story.jurisdiction].name)}
                <h3>${link(`news/${key}`, story.title)}</h3>${paragraph(story.description)}`
            ))) + faq();
    }
    if (path === 'faq') return p.groups.map((item) => section(item.title, answers(item.items))).join('\n');

    if (group === 'services' && slug) {
        const delivery = c.delivery.services[slug];
        return section(c.ui.overview, paragraphs(p.overview)
            + (delivery ? `<h3>${html(c.delivery.label)}</h3>${paragraph(delivery)}` : ''))
            + section(c.ui.idealFor, list(p.idealFor.map(html)))
            + section(c.ui.included, entries(p.includes))
            + section(c.ui.howItWorks, indexedList(p.steps.map(({ title, text }) => `<h3>${html(title)}</h3>${paragraph(text)}`), 'step'))
            + section(c.ui.availableIn, regions(page.jurisdictions))
            + section(c.ui.goodToKnow, list(p.notes?.map(html)))
            + faq();
    }
    if (group === 'jurisdictions' && slug && !guide) {
        const compliance = c.compliance.markets[slug];
        return deliveryModel()
            + section(`${c.ui.why} ${p.name}`, paragraph(p.chosenFor) + paragraphs(p.overview) + entries(p.reasons))
            + section(c.ui.structuresTitle, entries(p.structures.map(({ name, text }) => ({ title: name, text }))), ' id="company-structures"')
            + section(c.ui.authorities, list(p.authorities.map(({ name, role }) => `<strong>${html(name)}</strong> — ${html(role)}`)))
            + section(c.ui.considerations, list(p.considerations?.map(html)))
            + section(c.compliance.title, paragraph(compliance.text) + list(compliance.links.map(({ href, label }) =>
                href.startsWith('https://') ? anchor(href, label) : link(href, label)
            )))
            + section(c.ui.whatWeHandle, services(servicesIn(slug).map((service) => service.slug)))
            + (path === saudiPath ? section(c.nav.saudiGuides, guides() + `<p>${link(`${saudiPath}/${SAUDI_ELIGIBILITY_SLUG}`, c.nav.eligibility)}</p>`) : '')
            + faq();
    }
    if (guide === SAUDI_ELIGIBILITY_SLUG) {
        return section(c.nav.eligibility, list(p.questions.map(({ q, help }) => `<strong>${html(q)}</strong>${paragraph(help)}`), 'ol'))
            + paragraph(p.disclaimer)
            + `<p>${link(saudiPath, c.jurisdictions['saudi-arabia'].name)}</p>`
            + faq();
    }
    if (page.article) {
        const summary = p.keyPoints?.length ? section(lib.resources.page.keyPoints, list(p.keyPoints.map(html))) : '';
        const glance = p.facts ? section(lib.saudi.ui.atAGlance, facts(p.facts)) : '';
        const sourceHeading = group === 'resources' ? lib.resources.page.sources : lib.news.page.sourcesTitle;
        const sources = p.sources ? section(sourceHeading, sourceList(p.sources), ' id="sources"') : '';
        const dateLabel = p.reviewed ? `${html(c.growth.reviewed)} ` : group === 'resources' ? `${html(lib.resources.page.updated)} ` : '';
        const date = page.lastmod ? `<p>${dateLabel}<time datetime="${page.lastmod}">${html(new Intl.DateTimeFormat(LOCALE_META[lang].intl, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(page.lastmod)))}</time></p>` : '';
        const primary = group === 'resources' && PLAYBOOK_SLUGS.includes(slug) ? p.services[0] : null;
        const related = group === 'resources' ? relatedResources(slug, lib.resources.articles) : [];
        return `<article>${date}${summary}${glance}${articleBody(p.sections)}${sources}${faq()}${disclaimer()}
            ${primary ? `<p>${html(lib.resources.page.related)} · ${link(`services/${primary}`, c.services[primary].title)}</p>` : ''}</article>`
            + (primary ? '' : section(c.ui.relatedServices, services(p.services)))
            + section(lib.resources.page.more, list(related.map((item) => link(`resources/${item.slug}`, item.title))));
    }
    if (path === 'about') {
        const { address } = CONTACT;
        return section(p.story.title, paragraphs(p.story.paragraphs))
            + section(p.company.title, paragraph(LEGAL_ENTITY) + paragraph(p.company.text)
                + `<address>${html(`${address.street}, ${address.locality}, ${address.region} ${address.postalCode}, ${address.country}`)}</address>`)
            + faq();
    }
    if (path === 'contact') return section(p.side.title, paragraph(p.side.text) + list(p.side.next.map(html), 'ol')) + faq();
    if (group === 'legal') return articleBody(p.sections) + faq();
    return '';
}

/**
 * Visible fallback for users and crawlers. Copy comes from the same locale data as Vue. Home pages
 * pass `intro: false`: their heading and lead are in the static hero above (static-home-hero.mjs).
 */
export function renderStaticBody(lang, path, page, c, lib, { intro = true } = {}) {
    const siteNav = list([
        ...['services', 'jurisdictions', 'resources', 'news', 'why-bizpath', 'about', 'faq', 'contact'].map((target) => anchor(sitePath(lang, target), c.nav[target])),
        anchor(sitePath(lang, 'immigration'), c.immigration.label),
        anchor(sitePath(lang, 'authorities'), c.authoritiesPage.eyebrow)
    ]);
    const legalLinks = list(['privacy', 'terms', 'disclaimer'].map((target) => anchor(sitePath(lang, `legal/${target}`), c.footer[target])));
    const languageLinks = list(alternatesFor(path).filter(([code, href]) => code !== 'x-default' && href !== page.href
        && (path || href.split('/')[2] === page.href.split('/')[2])).map(([code, href]) => {
        const locale = code.split('-')[0];
        return `<a lang="${locale}" hreflang="${code}" href="${href}">${html(LOCALE_META[locale].name)}</a>`;
    }));
    return `<main class="bp-prerender" lang="${lang}" dir="${LOCALE_META[lang].dir}">
        ${intro ? `<p>${BRAND}</p><h1>${html(page.heading)}</h1>${paragraph(page.lead)}` : ''}
        ${bodyFor(lang, path, page, c, lib)}
        <p>${anchor(CONTACT.phoneHref, CONTACT.phoneDisplay)} · ${anchor(`mailto:${CONTACT.email}`, CONTACT.email)}</p>
        <nav aria-label="${html(c.ui.mainNav)}">${siteNav}</nav>
        <nav aria-label="${html(c.ui.language)}">${languageLinks}</nav>
        <nav aria-label="${html(c.ui.footerNav)}">${legalLinks}</nav>
        ${paragraph(c.footer.regulatory)}
    </main>`;
}
