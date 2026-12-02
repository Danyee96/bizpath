import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import en from '../src/site/content/en.js';
import ar from '../src/site/content/ar.js';
import resourcesEn from '../src/site/content/resources.en.js';
import resourcesAr from '../src/site/content/resources.ar.js';
import newsEn from '../src/site/content/news.en.js';
import newsAr from '../src/site/content/news.ar.js';
import saudiEn from '../src/site/content/saudi.en.js';
import saudiAr from '../src/site/content/saudi.ar.js';
import tr from '../src/site/content/tr.js';
import resourcesTr from '../src/site/content/resources.tr.js';
import newsTr from '../src/site/content/news.tr.js';
import saudiTr from '../src/site/content/saudi.tr.js';
import { JURISDICTIONS, marketHomeCopy, pageJurisdictions } from '../src/site/config.js';
import { LOCALE_META, MARKETS, SITE_LOCALES, SITE_PATHS, alternatesFor, marketHomePath, sitePath } from '../src/site/slugs.js';

const root = resolve(import.meta.dirname, '..');
const dist = resolve(root, 'dist');
const template = await readFile(resolve(dist, 'index.html'), 'utf8');
const origin = String(process.env.VITE_SITE_URL || 'https://bizpath.org').replace(/\/+$/, '');
const locales = { en, ar, tr };
const libraries = {
    en: { resources: resourcesEn, news: newsEn, saudi: saudiEn },
    ar: { resources: resourcesAr, news: newsAr, saudi: saudiAr },
    tr: { resources: resourcesTr, news: newsTr, saudi: saudiTr }
};

const strip = (value = '') => String(value).replace(/\*(.+?)\*/g, '$1');
const html = (value = '') =>
    strip(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

function pageFor(lang, path) {
    const c = locales[lang];
    const lib = libraries[lang];
    const parts = path.split('/').filter(Boolean);
    let source;

    if (!path) source = c.home;
    else if (path === 'services') source = c.servicesPage;
    else if (parts[0] === 'services' && parts[1]) source = c.services[parts[1]];
    else if (path === 'jurisdictions') source = c.jurisdictionsPage;
    else if (parts[0] === 'jurisdictions' && parts[1] && parts.length === 2) source = c.jurisdictions[parts[1]];
    else if (path === 'jurisdictions/saudi-arabia/eligibility-check') source = lib.saudi.eligibility;
    else if (parts[0] === 'jurisdictions' && parts[1] === 'saudi-arabia' && parts[2]) source = lib.saudi.guides[parts[2]];
    else if (path === 'authorities') {
        source = { meta: { title: c.authoritiesPage.eyebrow, description: c.authoritiesPage.lead }, hero: { title: c.authoritiesPage.eyebrow, lead: c.authoritiesPage.lead } };
    } else if (path === 'resources') source = { meta: lib.resources.page.meta, hero: lib.resources.page.hero };
    else if (parts[0] === 'resources' && parts[1]) source = lib.resources.articles[parts[1]];
    else if (path === 'news') source = { meta: lib.news.page.meta, hero: lib.news.page.hero };
    else if (parts[0] === 'news' && parts[1]) source = lib.news.articles[parts[1]];
    else if (path === 'why-bizpath') source = c.why;
    else if (path === 'about') source = c.about;
    else if (path === 'contact') source = c.contact;
    else if (path === 'faq') source = c.faqPage;
    else if (parts[0] === 'legal' && parts[1]) {
        const doc = c.legal.docs[parts[1]];
        source = { meta: { title: doc.title, description: doc.description }, hero: { title: doc.title, lead: doc.intro } };
    }

    if (!source) throw new Error(`No static SEO content for /${lang}/${path}`);
    const meta = source.meta || { title: source.title, description: source.description || source.short };
    return {
        title: meta.title || source.title,
        description: meta.description || source.description || source.short,
        heading: source.hero?.title || source.title || meta.title,
        lead: source.hero?.lead || source.intro || source.description || meta.description,
        article: parts[0] === 'resources' && parts[1] ? 'Article' : parts[0] === 'news' && parts[1] ? 'NewsArticle' : null,
        // The countries the page covers, as the app reports them (useSeo in src/site/seo.js).
        jurisdictions: parts[0] === 'news' && parts[1] ? [source.jurisdiction] : pageJurisdictions(path)
    };
}

function country(lang, slug) {
    return { '@type': 'Country', name: locales[lang].jurisdictions[slug].name, identifier: JURISDICTIONS.find((j) => j.slug === slug).iso };
}

function structuredData(lang, path, page, url) {
    const organizationId = `${origin}/#organization`;
    const graph = [
        {
            '@type': ['Organization', 'ProfessionalService'],
            '@id': organizationId,
            name: 'BizPath',
            legalName: 'RGV Technologies LLC',
            url: origin,
            email: 'hello@bizpath.org',
            telephone: '+1-229-536-0928',
            logo: `${origin}/icon-512.png`,
            address: { '@type': 'PostalAddress', streetAddress: '30 N Gould St, Ste N', addressLocality: 'Sheridan', addressRegion: 'WY', postalCode: '82801', addressCountry: 'US' },
            areaServed: JURISDICTIONS.map((j) => country(lang, j.slug))
        },
        {
            '@type': page.article || 'WebPage',
            '@id': `${url}#webpage`,
            url,
            name: page.title,
            headline: page.article ? page.title : undefined,
            description: page.description,
            inLanguage: lang,
            publisher: { '@id': organizationId },
            spatialCoverage: page.jurisdictions.map((slug) => country(lang, slug))
        }
    ];
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

/** `href` is the page's own path when it is not /<lang>/<path>/ (a country home: /ksa/en/). */
function render(lang, path, page, href = sitePath(lang, path)) {
    const url = `${origin}${href}`;
    const title = `${page.title} | BizPath`;
    // hreflang identical to the app's (src/site/seo.js) and the sitemap's.
    const alternates = alternatesFor(path)
        .map(([hreflang, alt]) => `\n    <link rel="alternate" hreflang="${hreflang}" href="${html(`${origin}${alt}`)}" data-bp-seo="alt:${hreflang}" />`)
        .join('');
    const tags = `
    <meta name="robots" content="index, follow, max-image-preview:large" data-bp-seo="name:robots" />
    <link rel="canonical" href="${html(url)}" data-bp-seo="canonical" />${alternates}
    <meta property="og:site_name" content="BizPath" data-bp-seo="property:og:site_name" />
    <meta property="og:type" content="${page.article ? 'article' : 'website'}" data-bp-seo="property:og:type" />
    <meta property="og:title" content="${html(title)}" data-bp-seo="property:og:title" />
    <meta property="og:description" content="${html(page.description)}" data-bp-seo="property:og:description" />
    <meta property="og:url" content="${html(url)}" data-bp-seo="property:og:url" />
    <meta property="og:image" content="${origin}/media/og-bizpath.jpg" data-bp-seo="property:og:image" />
    <meta property="og:image:secure_url" content="${origin}/media/og-bizpath.jpg" data-bp-seo="property:og:image:secure_url" />
    <meta property="og:image:width" content="1200" data-bp-seo="property:og:image:width" />
    <meta property="og:image:height" content="630" data-bp-seo="property:og:image:height" />
    <meta property="og:image:alt" content="BizPath international business consultancy" data-bp-seo="property:og:image:alt" />
    <meta property="og:locale" content="${LOCALE_META[lang].og}" data-bp-seo="property:og:locale" />${SITE_LOCALES.filter((l) => l !== lang)
        .map((l, i) => `\n    <meta property="og:locale:alternate" content="${LOCALE_META[l].og}" data-bp-seo="property:og:locale:alternate:${i}" />`)
        .join('')}
    <meta name="twitter:card" content="summary_large_image" data-bp-seo="name:twitter:card" />
    <meta name="twitter:title" content="${html(title)}" data-bp-seo="name:twitter:title" />
    <meta name="twitter:description" content="${html(page.description)}" data-bp-seo="name:twitter:description" />
    <meta name="twitter:image" content="${origin}/media/og-bizpath.jpg" data-bp-seo="name:twitter:image" />
    <meta name="twitter:image:alt" content="BizPath international business consultancy" data-bp-seo="name:twitter:image:alt" />
    <script type="application/ld+json" data-bp-seo="jsonld">${structuredData(lang, path, page, url)}</script>`;

    const staticBody = `<main class="bp-prerender" lang="${lang}" dir="${LOCALE_META[lang].dir}"><p>BizPath</p><h1>${html(page.heading)}</h1><p>${html(page.lead)}</p><p><a href="mailto:hello@bizpath.org">hello@bizpath.org</a></p></main>`;
    return template
        .replace('<html lang="en">', `<html lang="${lang}" dir="${LOCALE_META[lang].dir}">`)
        .replace(/<title>.*?<\/title>/s, `<title>${html(title)}</title>`)
        .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${html(page.description)}" data-bp-seo="name:description" />`)
        .replace('</head>', `${tags}\n</head>`)
        .replace('<div id="app">', `<div id="app">${staticBody}`);
}

for (const lang of SITE_LOCALES) {
    for (const path of SITE_PATHS) {
        const page = pageFor(lang, path);
        const target = resolve(dist, lang, path, 'index.html');
        await mkdir(dirname(target), { recursive: true });
        await writeFile(target, render(lang, path, page));
    }
}

// Country home pages: /<lang>/<market>/, the home page led by that country.
for (const market of MARKETS) {
    for (const lang of SITE_LOCALES) {
        const copy = marketHomeCopy(locales[lang], market.jurisdiction);
        const page = { title: copy.title, description: copy.description, heading: copy.heading, lead: locales[lang].home.hero.lead, article: null, jurisdictions: [market.jurisdiction] };
        const href = marketHomePath(market.code, lang);
        const target = resolve(dist, `.${href}`, 'index.html');
        await mkdir(dirname(target), { recursive: true });
        await writeFile(target, render(lang, '', page, href));
    }
}

const notFound = template
    .replace(/<title>.*?<\/title>/s, '<title>Page not found | BizPath</title>')
    .replace(/<meta name="description"[^>]*>/, '<meta name="description" content="The requested page could not be found." data-bp-seo="name:description" />')
    .replace('</head>', '    <meta name="robots" content="noindex, follow" data-bp-seo="name:robots" />\n</head>')
    .replace('<div id="app">', '<div id="app"><main class="bp-prerender"><p>BizPath</p><h1>Page not found</h1><p>The requested page could not be found.</p></main>');
await writeFile(resolve(dist, '404.html'), notFound);

console.log(`Generated ${SITE_PATHS.length * SITE_LOCALES.length} localized static route files, ${MARKETS.length * SITE_LOCALES.length} country home pages and 404.html.`);
