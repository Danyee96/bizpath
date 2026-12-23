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
import immigrationEn from '../src/site/content/immigration.en.js';
import immigrationAr from '../src/site/content/immigration.ar.js';
import immigrationTr from '../src/site/content/immigration.tr.js';
import { articleFaqs } from '../src/site/articles.js';
import { immigrationDestinationFaqs } from '../src/site/content/page-faqs.js';
import { BRAND, OG_IMAGE, TWITTER_HANDLE, homeFaqs, marketHomeCopy, pageJurisdictions } from '../src/site/config.js';
import { SPEAKABLE, faqLd, localizedCountryLd, organizationLd, websiteLd } from '../src/site/schema.js';
import { LOCALE_META, MARKETS, SAUDI_ELIGIBILITY_SLUG, SITE_LOCALES, SITE_PATHS, alternatesFor, marketHomePath, sitePath } from '../src/site/slugs.js';
import { writeLlmsFiles } from './llms-txt.mjs';
import { productionOrigin, writeDiscoveryFiles } from './site-discovery.mjs';
import { STATIC_HERO_CSS, renderStaticHero } from './static-home-hero.mjs';
import { html, plain, renderStaticBody } from './static-page-content.mjs';

const root = resolve(import.meta.dirname, '..');
const dist = resolve(root, process.argv[2] || 'dist');
const template = await readFile(resolve(dist, 'index.html'), 'utf8');
const manifest = JSON.parse(await readFile(resolve(dist, '.vite/manifest.json'), 'utf8'));
const origin = productionOrigin(root);
const locales = { en, ar, tr };
const libraries = {
    en: { resources: resourcesEn, news: newsEn, saudi: saudiEn, immigration: immigrationEn },
    ar: { resources: resourcesAr, news: newsAr, saudi: saudiAr, immigration: immigrationAr },
    tr: { resources: resourcesTr, news: newsTr, saudi: saudiTr, immigration: immigrationTr }
};

/**
 * Trim a page title to ≤60 chars for the <title> tag while keeping the full text in H1/JSON-LD.
 * News headlines are often 80-100 chars — the browser tab and SERP snippet should be concise.
 */
function seoTitle(title) {
    if (title.length <= 60) return title;
    const cut = title.lastIndexOf(' ', 57);
    return (cut > 30 ? title.slice(0, cut) : title.slice(0, 57)) + '…';
}

/**
 * Adjust a meta description to the 120-158 char sweet spot:
 * - Trim long descriptions to 155 chars at the last word boundary.
 * - Expand short playbook/checklist descriptions by appending the first section paragraph.
 */
function seoDesc(desc, source) {
    const raw = plain(desc);
    if (raw.length > 158) {
        const cut = raw.lastIndexOf(' ', 155);
        return (cut > 100 ? raw.slice(0, cut) : raw.slice(0, 155)) + '…';
    }
    if (raw.length < 100 && source?.sections?.[0]?.p?.[0]) {
        const extra = plain(source.sections[0].p[0]);
        const full = raw + ' ' + extra;
        if (full.length > 158) {
            const cut = full.lastIndexOf(' ', 155);
            return (cut > 100 ? full.slice(0, cut) : full.slice(0, 155)) + '…';
        }
        return full;
    }
    return raw;
}

/** The light wordmark files the site header picks from over the hero (BpLogo.vue), as Vite emitted them. */
const emittedAssets = Object.values(manifest).flatMap((chunk) => chunk.assets || []);
const heroLogo = Object.fromEntries(
    Object.entries({ 180: /\/bizpath-logo-light-180w-[^/]+\.webp$/, 360: /\/bizpath-logo-light-360w-[^/]+\.webp$/, 720: /\/bizpath-logo-light-[\w-]{8}\.webp$/ }).map(([width, pattern]) => {
        const file = emittedAssets.find((asset) => pattern.test(asset));
        if (!file) throw new Error(`Missing the ${width}w light BizPath logo in the Vite manifest`);
        return [width, `/${file}`];
    })
);
/** index.html's loader, which covers a page until the app mounts. Home pages paint their hero instead. */
const LOADER = /\s*<div class="loader-container"[\s\S]*?<\/svg>\s*<\/div>\s*<\/div>/;
if (!LOADER.test(template)) throw new Error('index.html loader markup changed: update LOADER in generate-static-site.mjs');

/** Start the public app, home route and its language download together from the HTML. */
function homePreloads(lang) {
    const seen = new Set();
    const files = new Set();
    const styles = new Set();
    function visit(key) {
        if (seen.has(key)) return;
        seen.add(key);
        const chunk = manifest[key];
        if (!chunk) throw new Error(`Missing home asset in Vite manifest: ${key}`);
        if (!chunk.isEntry) files.add(chunk.file);
        for (const file of chunk.css || []) styles.add(file);
        for (const dependency of chunk.imports || []) visit(dependency);
    }
    // The route currently imports the public shell's shared chunk. Visit an independently
    // emitted shell entry too if Rollup changes how it groups the public modules.
    if (manifest['src/site/main.js']) visit('src/site/main.js');
    visit('src/site/views/HomeView.vue');
    visit(`src/site/content/${lang}.js`);
    return [
        ...[...files].map((file) => `<link rel="modulepreload" crossorigin href="/${file}" />`),
        ...[...styles].map((file) => `<link rel="preload" as="style" href="/${file}" />`)
    ].join('\n    ');
}

function pageFor(lang, path) {
    const c = locales[lang];
    const lib = libraries[lang];
    const parts = path.split('/').filter(Boolean);
    let source;

    if (!path) source = c.home;
    else if (path === 'services') source = c.servicesPage;
    else if (parts[0] === 'services' && parts[1]) source = c.services[parts[1]];
    else if (parts[0] === 'immigration') source = parts[1] ? c.immigration.countries[parts[1]] : { title: c.immigration.title, description: c.immigration.lead, meta: c.immigration.meta };
    else if (path === 'jurisdictions') source = c.jurisdictionsPage;
    else if (parts[0] === 'jurisdictions' && parts[1] && parts.length === 2) source = c.jurisdictions[parts[1]];
    else if (parts[0] === 'jurisdictions' && parts[2] === SAUDI_ELIGIBILITY_SLUG) source = lib.saudi.eligibility;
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
        source = { ...doc, hero: { title: doc.title, lead: doc.intro } };
    }

    if (!source) throw new Error(`No static SEO content for /${lang}/${path}`);
    const meta = source.meta || { title: source.title, description: source.description || source.short };
    const article = parts[0] === 'news' && parts[1] ? 'NewsArticle'
        : (parts[0] === 'resources' && parts[1]) || (parts[0] === 'jurisdictions' && lib.saudi.guides[parts[2]]) ? 'Article'
        : null;
    const lastmod = article ? source.reviewed || source.date || source.updated : undefined;
    if (lastmod && (!/^\d{4}-\d{2}-\d{2}$/.test(lastmod) || !Number.isFinite(Date.parse(lastmod)) || new Date(lastmod).toISOString().slice(0, 10) !== lastmod)) {
        throw new Error(`Invalid content date for /${lang}/${path}: ${lastmod}`);
    }
    const sharedFaqKey = {
        services: 'services',
        jurisdictions: 'jurisdictions',
        authorities: 'authorities',
        resources: 'resources',
        news: 'news',
        'why-bizpath': 'why',
        about: 'about',
        contact: 'contact'
    }[path];
    const faqs = path === 'faq' ? source.groups.flatMap((group) => group.items)
        : !path ? homeFaqs(c)
        : article ? articleFaqs(source, lang, article === 'NewsArticle' ? 'news' : 'resource')
        : parts[0] === 'immigration' && parts[1] ? immigrationDestinationFaqs(lang, source)
        : path === 'immigration' ? c.pageFaqs.immigration
        : parts[2] === SAUDI_ELIGIBILITY_SLUG ? c.pageFaqs.eligibility
        : parts[0] === 'legal' ? c.pageFaqs.legal[parts[1]]
        : sharedFaqKey ? c.pageFaqs[sharedFaqKey]
        : source.faqs || [];
    return {
        lang, path, href: sitePath(lang, path), source,
        title: meta.title || source.title,
        description: meta.description || source.description || source.short,
        heading: source.hero?.title || source.title || meta.title,
        lead: source.hero?.lead || source.intro || source.description || meta.description,
        article,
        lastmod,
        faqs,
        jurisdictions: article === 'NewsArticle' ? [source.jurisdiction] : pageJurisdictions(path)
    };
}

function breadcrumb(lang, path, page) {
    const c = locales[lang];
    const parts = path.split('/');
    const entries = [[c.ui.home, sitePath(lang)]];
    if (parts.length > 1 && c.nav[parts[0]]) entries.push([c.nav[parts[0]], sitePath(lang, parts[0])]);
    if (parts[0] === 'immigration' && parts[1]) entries.push([c.immigration.title, sitePath(lang, 'immigration')]);
    if (parts.length === 3 && parts[0] === 'jurisdictions') {
        entries.push([c.jurisdictions[parts[1]].name, sitePath(lang, parts.slice(0, 2).join('/'))]);
    }
    entries.push([page.source.name || page.source.title || c.nav[path] || page.title, page.href]);
    return {
        '@type': 'BreadcrumbList',
        itemListElement: entries.map(([name, href], i) => ({ '@type': 'ListItem', position: i + 1, name: plain(name), item: `${origin}${href}` }))
    };
}

function structuredData({ lang, path, ...page }, url) {
    const copy = locales[lang];
    const publisher = { '@id': `${origin}/#organization` };
    const jurisdictions = page.jurisdictions.map((slug) => localizedCountryLd(slug, copy));
    const webPageId = `${url}#webpage`;
    const webPageType = path === 'contact' ? 'ContactPage'
        : (path === 'about' || path === 'why-bizpath') ? 'AboutPage'
        : 'WebPage';
    const webPageNode = {
        '@type': webPageType,
        '@id': webPageId,
        url,
        name: plain(page.title),
        description: page.description,
        inLanguage: lang,
        author: publisher,
        publisher,
        isPartOf: { '@id': `${origin}/#website` },
        speakable: SPEAKABLE,
        spatialCoverage: jurisdictions,
        ...(page.lastmod && { dateModified: page.lastmod }),
        ...(page.lastmod && { datePublished: page.source.date || page.source.updated || page.lastmod })
    };
    if (path === 'faq' || (!path && page.faqs?.length)) webPageNode.mainEntity = { '@type': 'FAQPage' };
    const graph = [organizationLd(origin, copy), websiteLd(origin), webPageNode];
    if (path) graph.push(breadcrumb(lang, path, page));
    if (page.article) {
        graph.push({
            '@type': page.article,
            headline: plain(page.title),
            description: page.description,
            image: `${origin}${OG_IMAGE.path}`,
            url,
            mainEntityOfPage: { '@id': webPageId },
            inLanguage: lang,
            datePublished: page.source.date || page.source.updated || page.lastmod,
            dateModified: page.lastmod,
            author: publisher,
            publisher,
            citation: page.source.sources?.map((source) => source.url)
        });
    }
    if ((path.startsWith('services/') || /^jurisdictions\/[^/]+$/.test(path)) && path !== 'services/job-applications') {
        graph.push({
            '@type': 'Service',
            '@id': `${url}#service`,
            name: page.source.title || page.title,
            description: page.description,
            url,
            mainEntityOfPage: { '@id': webPageId },
            provider: publisher,
            areaServed: jurisdictions,
            potentialAction: {
                '@type': 'ReserveAction',
                target: {
                    '@type': 'EntryPoint',
                    urlTemplate: `${origin}${sitePath(lang, 'contact')}`,
                    inLanguage: lang,
                    actionPlatform: ['https://schema.org/DesktopWebPlatform', 'https://schema.org/MobileWebPlatform']
                },
                result: { '@type': 'Reservation', name: `Free ${BRAND} consultation` }
            }
        });
    }
    // HowTo for service pages with process steps.
    if (path.startsWith('services/') && page.source?.steps?.length && path !== 'services/job-applications') {
        graph.push({
            '@type': 'HowTo',
            '@id': `${url}#howto`,
            name: plain(page.source.hero?.title || page.title),
            description: page.description,
            url,
            step: page.source.steps.map((step, i) => ({
                '@type': 'HowToStep',
                position: i + 1,
                name: plain(step.title),
                text: plain(step.text),
                url: `${url}#step-${i + 1}`
            }))
        });
    }
    if (page.faqs.length) graph.push(faqLd(page.faqs));
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

function render(page) {
    const { lang, path, href } = page;
    const url = `${origin}${href}`;
    // metaTitle: ≤60 chars for <title> tag and social cards; JSON-LD keeps the full page.title.
    const metaTitle = `${seoTitle(page.title)} | ${BRAND}`;
    // metaDesc: 120–158 chars for meta/OG/Twitter; enriched from first section if too short.
    const metaDesc = seoDesc(page.description, page.source);
    const image = `${origin}${OG_IMAGE.path}`;
    const imageAlt = locales[lang].meta.ogImageAlt;
    // hreflang identical to the app's (src/site/seo.js) and the sitemap's.
    const alternates = alternatesFor(path)
        .map(([hreflang, alt]) => `\n    <link rel="alternate" hreflang="${hreflang}" href="${html(`${origin}${alt}`)}" data-bp-seo="alt:${hreflang}" />`)
        .join('');
    const tags = `
    <meta name="robots" content="index, follow, max-image-preview:large" data-bp-seo="name:robots" />
    <link rel="canonical" href="${html(url)}" data-bp-seo="canonical" />${alternates}
    <meta property="og:site_name" content="${BRAND}" data-bp-seo="property:og:site_name" />
    <meta property="og:type" content="${page.article ? 'article' : 'website'}" data-bp-seo="property:og:type" />
    <meta property="og:title" content="${html(metaTitle)}" data-bp-seo="property:og:title" />
    <meta property="og:description" content="${html(metaDesc)}" data-bp-seo="property:og:description" />
    <meta property="og:url" content="${html(url)}" data-bp-seo="property:og:url" />
    <meta property="og:image" content="${image}" data-bp-seo="property:og:image" />
    <meta property="og:image:secure_url" content="${image}" data-bp-seo="property:og:image:secure_url" />
    <meta property="og:image:width" content="${OG_IMAGE.width}" data-bp-seo="property:og:image:width" />
    <meta property="og:image:height" content="${OG_IMAGE.height}" data-bp-seo="property:og:image:height" />
    <meta property="og:image:alt" content="${html(imageAlt)}" data-bp-seo="property:og:image:alt" />
    <meta property="og:locale" content="${LOCALE_META[lang].og}" data-bp-seo="property:og:locale" />${SITE_LOCALES.filter((l) => l !== lang)
        .map((l, i) => `\n    <meta property="og:locale:alternate" content="${LOCALE_META[l].og}" data-bp-seo="property:og:locale:alternate:${i}" />`)
        .join('')}
    <meta name="twitter:card" content="summary_large_image" data-bp-seo="name:twitter:card" />${TWITTER_HANDLE ? `\n    <meta name="twitter:site" content="${TWITTER_HANDLE}" data-bp-seo="name:twitter:site" />` : ''}
    <meta name="twitter:title" content="${html(metaTitle)}" data-bp-seo="name:twitter:title" />
    <meta name="twitter:description" content="${html(metaDesc)}" data-bp-seo="name:twitter:description" />
    <meta name="twitter:image" content="${image}" data-bp-seo="name:twitter:image" />
    <meta name="twitter:image:alt" content="${html(imageAlt)}" data-bp-seo="name:twitter:image:alt" />${page.article ? `${page.lastmod ? `
    <meta property="article:published_time" content="${page.source.date || page.source.updated || page.lastmod}" data-bp-seo="property:article:published_time" />
    <meta property="article:modified_time" content="${page.lastmod}" data-bp-seo="property:article:modified_time" />` : ''}
    <meta property="article:author" content="${html(`${origin}/#organization`)}" data-bp-seo="property:article:author" />
    <meta property="article:section" content="${page.article === 'NewsArticle' ? 'News' : 'Resources'}" data-bp-seo="property:article:section" />` : ''}
    <script type="application/ld+json" data-bp-seo="jsonld">${structuredData(page, url)}</script>`;

    // Home pages open on the hero, painted from this HTML rather than behind the loader.
    const isHome = !path;
    const hero = isHome ? renderStaticHero({ lang, c: locales[lang], market: page.market, logo: heroLogo }) : '';
    const staticBody = renderStaticBody(lang, path, page, locales[lang], libraries[lang], { intro: !isHome });
    const head = isHome ? `\n    ${homePreloads(lang)}\n    <style>${STATIC_HERO_CSS}</style>` : '';
    return template
        .replace('<html lang="en">', `<html lang="${lang}" dir="${LOCALE_META[lang].dir}" data-surface="site">`)
        .replace(/<title>.*?<\/title>/s, () => `<title>${html(metaTitle)}</title>`)
        .replace(/<meta name="description"[^>]*>/, () => `<meta name="description" content="${html(metaDesc)}" data-bp-seo="name:description" />`)
        .replace('</head>', () => `${tags}${head}\n</head>`)
        .replace(/\s*<noscript>[\s\S]*?<\/noscript>/, '')
        .replace(LOADER, isHome ? '' : '$&')
        .replace('<div id="app">', () => `<div id="app">${hero}${staticBody}`);
}

const pages = [];
for (const lang of SITE_LOCALES) {
    for (const path of SITE_PATHS) pages.push(pageFor(lang, path));
    for (const market of MARKETS) {
        const copy = marketHomeCopy(locales[lang], market.jurisdiction);
        pages.push({
            lang, path: '', href: marketHomePath(market.code, lang), market: market.jurisdiction,
            title: copy.title, description: copy.description, heading: copy.heading,
            lead: locales[lang].home.hero.lead, faqs: homeFaqs(locales[lang], market.jurisdiction), jurisdictions: [market.jurisdiction]
        });
    }
}

for (const page of pages) {
    const target = resolve(dist, `.${page.href}`, 'index.html');
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, render(page));
}
await writeDiscoveryFiles(dist, origin, pages);
await writeLlmsFiles(dist, origin, locales, libraries);

const notFound = template
    .replace('<html lang="en">', '<html lang="en" data-surface="site">')
    .replace(/<title>.*?<\/title>/s, '<title>Page not found | BizPath</title>')
    .replace(/<meta name="description"[^>]*>/, '<meta name="description" content="The requested page could not be found." data-bp-seo="name:description" />')
    .replace('</head>', '    <meta name="robots" content="noindex, follow" data-bp-seo="name:robots" />\n</head>')
    .replace('<div id="app">', '<div id="app"><main class="bp-prerender"><p>BizPath</p><h1>Page not found</h1><p>The requested page could not be found.</p></main>');
await writeFile(resolve(dist, '404.html'), notFound);

console.log(`Generated ${pages.length} localized pages, 404.html and ${SITE_LOCALES.length} language sitemaps.`);
