import { access, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { TWITTER_HANDLE } from '../src/site/config.js';
import { LOCALE_META, MARKETS, SITE_LOCALES, SITE_PATHS, alternatesFor, marketHomePath, sitePath } from '../src/site/slugs.js';
import { AI_CRAWLERS, productionOrigin, sitemapFilename } from './site-discovery.mjs';
import { html } from './static-page-content.mjs';

const root = resolve(import.meta.dirname, '..');
const dist = resolve(root, process.argv[2] || 'dist');
const origin = productionOrigin(root);
const failures = [];
const titles = Object.fromEntries(SITE_LOCALES.map((l) => [l, new Map()]));
const descriptions = Object.fromEntries(SITE_LOCALES.map((l) => [l, new Map()]));
const dates = new Map();
const linksByRoute = new Map();

function match(source, pattern) {
    return source.match(pattern)?.[1]?.trim() || '';
}


// Every indexable page: shared pages per language, then the country homes (path '' = home cluster).
const pages = [
    ...SITE_LOCALES.flatMap((lang) => SITE_PATHS.map((path) => ({ lang, path, route: sitePath(lang, path) }))),
    ...MARKETS.flatMap((m) => SITE_LOCALES.map((lang) => ({ lang, path: '', route: marketHomePath(m.code, lang) })))
];
const routes = new Set(pages.map(({ route }) => route));

{
    for (const { lang, path, route } of pages) {
        const file = resolve(dist, `.${route}`, 'index.html');
        let source = '';
        try {
            source = await readFile(file, 'utf8');
        } catch {
            failures.push(`${route}: missing generated HTML`);
            continue;
        }

        const title = match(source, /<title>(.*?)<\/title>/s);
        const description = match(source, /<meta name="description" content="(.*?)"/s);
        const canonical = match(source, /<link rel="canonical" href="(.*?)"/s);
        const robots = match(source, /<meta name="robots" content="(.*?)"/s);
        const h1 = match(source, /<h1>(.*?)<\/h1>/s);
        const expected = `${origin}${route}`;

        if (!title) failures.push(`${route}: missing title`);
        if (!description) failures.push(`${route}: missing description`);
        if (!source.includes(`<html lang="${lang}" dir="${LOCALE_META[lang].dir}" data-surface="site">`)) failures.push(`${route}: incorrect HTML language or direction`);
        if (canonical !== expected) failures.push(`${route}: canonical is ${canonical || 'missing'}`);
        if (!robots.startsWith('index, follow')) failures.push(`${route}: incorrect robots directive`);
        if (!h1) failures.push(`${route}: missing crawlable H1`);
        if (TWITTER_HANDLE && !source.includes(`content="${TWITTER_HANDLE}"`)) failures.push(`${route}: twitter:site meta missing or incorrect`);
        // Exactly one alternate per language plus x-default, each pointing at the 200 (slash) URL.
        const alternates = [...source.matchAll(/<link rel="alternate" hreflang="(.*?)" href="(.*?)"/g)].map(([, hreflang, href]) => `${hreflang} ${href}`);
        const expectedAlternates = alternatesFor(path).map(([hreflang, alt]) => `${hreflang} ${origin}${alt}`);
        if (alternates.join('|') !== expectedAlternates.join('|')) failures.push(`${route}: hreflang set is ${alternates.join(', ') || 'missing'}`);

        const json = match(source, /<script type="application\/ld\+json" data-bp-seo="jsonld">(.*?)<\/script>/s);
        const body = match(source, /<main class="bp-prerender"[^>]*>(.*?)<\/main>/s);
        if (!body) failures.push(`${route}: visible static content missing`);
        const links = [...body.matchAll(/<a [^>]*href="(\/[^"]+)"/g)].map(([, link]) => link.split(/[?#]/, 1)[0]);
        linksByRoute.set(route, links);
        for (const link of links) {
            if (!routes.has(link)) failures.push(`${route}: invalid static link ${link}`);
        }
        try {
            const graph = JSON.parse(json)['@graph'];
            const page = graph.find((node) => node['@id'] === `${expected}#webpage`);
            if (!page) failures.push(`${route}: JSON-LD page node missing`);
            else if (!page.spatialCoverage?.length || page.spatialCoverage.some((c) => c['@type'] !== 'Country' || !c.identifier)) failures.push(`${route}: JSON-LD countries missing`);
            if (page?.inLanguage !== lang || page?.url !== expected) failures.push(`${route}: JSON-LD language or URL is incorrect`);
            // E-E-A-T: every page must declare its author and publisher.
            if (!page?.author?.['@id'] || !page?.publisher?.['@id']) failures.push(`${route}: JSON-LD WebPage missing author or publisher`);
            // ContactPage and AboutPage use the matching WebPage subtypes.
            if (path === 'contact' && page?.['@type'] !== 'ContactPage') failures.push(`${route}: JSON-LD WebPage should be ContactPage`);
            if ((path === 'about' || path === 'why-bizpath') && page?.['@type'] !== 'AboutPage') failures.push(`${route}: JSON-LD WebPage should be AboutPage`);
            for (const id of ['organization', 'website']) {
                if (!graph.some((node) => node['@id'] === `${origin}/#${id}`)) failures.push(`${route}: JSON-LD ${id} node missing`);
            }
            // Organization must expose its full service catalog.
            const org = graph.find((node) => node['@id'] === `${origin}/#organization`);
            if (!org?.hasOfferCatalog?.itemListElement?.length) failures.push(`${route}: JSON-LD Organization missing hasOfferCatalog`);
            const article = graph.find((node) => ['Article', 'NewsArticle'].includes(node['@type']));
            if (article) {
                if (!body.includes('<article>') || !body.includes('id="section-1"')) failures.push(`${route}: article body is not available in HTML`);
                if (article.dateModified) {
                    dates.set(expected, article.dateModified);
                    if (!body.includes(`datetime="${article.dateModified}"`)) failures.push(`${route}: authored date is missing from HTML`);
                }
                if (article['@type'] === 'NewsArticle' && (!article.citation?.length || !body.includes('id="source-1"'))) {
                    failures.push(`${route}: news sources are missing`);
                }
                for (const citation of article.citation || []) {
                    if (!body.includes(`href="${html(new URL(citation).href)}"`)) failures.push(`${route}: source link missing from article HTML`);
                }
                // Article OG tags: section is always required; published_time only when the article has a date.
                if (article.dateModified && !source.includes('property="article:published_time"')) failures.push(`${route}: article:published_time meta missing`);
                if (!source.includes('property="article:section"')) failures.push(`${route}: article:section meta missing`);
            }
            const faq = graph.find((node) => node['@type'] === 'FAQPage');
            if ((path === 'faq' || !path) && !faq?.mainEntity.length) failures.push(`${route}: localized FAQ schema is missing`);
            for (const answer of faq?.mainEntity || []) {
                if (!body.includes(`<h3>${html(answer.name)}</h3>`) || !body.includes(`<p>${html(answer.acceptedAnswer.text)}</p>`)) {
                    failures.push(`${route}: FAQ answer is missing from static HTML`);
                }
            }
            // HowTo schema: service pages with steps must expose a HowTo graph node and step anchors in the HTML.
            const howTo = graph.find((node) => node['@type'] === 'HowTo');
            if (path.startsWith('services/') && path !== 'services/job-applications') {
                if (!howTo?.step?.length) failures.push(`${route}: HowTo schema is missing`);
                else if (!body.includes('id="step-1"')) failures.push(`${route}: step anchors are missing from HTML`);
            }
            // Service nodes must carry an @id and a potentialAction for AI booking flows.
            const service = graph.find((node) => node['@type'] === 'Service');
            if ((path.startsWith('services/') || /^jurisdictions\/[^/]+$/.test(path)) && path !== 'services/job-applications') {
                if (!service?.['@id']) failures.push(`${route}: Service node missing @id`);
                if (!service?.potentialAction?.['@type']) failures.push(`${route}: Service node missing potentialAction`);
            }
        } catch {
            failures.push(`${route}: invalid JSON-LD`);
        }

        if (titles[lang].has(title)) failures.push(`${route}: duplicate title also used by ${titles[lang].get(title)}`);
        else titles[lang].set(title, route);
        if (descriptions[lang].has(description)) failures.push(`${route}: duplicate description also used by ${descriptions[lang].get(description)}`);
        else descriptions[lang].set(description, route);
    }
}

const reachable = new Set(SITE_LOCALES.map((lang) => sitePath(lang)));
for (const route of reachable) {
    for (const link of linksByRoute.get(route) || []) reachable.add(link);
}
for (const route of routes) {
    if (!reachable.has(route)) failures.push(`${route}: no crawlable path from a language homepage`);
}

const sitemapIndex = await readFile(resolve(dist, 'sitemap.xml'), 'utf8');
const filenames = SITE_LOCALES.map(sitemapFilename);
const indexed = [...sitemapIndex.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
if (!sitemapIndex.includes('<sitemapindex ') || indexed.join('|') !== filenames.map((file) => `${origin}/${file}`).join('|')) {
    failures.push('sitemap.xml: expected one index entry per language');
}
for (const lang of SITE_LOCALES) {
    const filename = sitemapFilename(lang);
    const sitemap = await readFile(resolve(dist, filename), 'utf8');
    const seen = new Set();
    if (!sitemap.includes('<urlset ') || !sitemap.includes('xmlns:xhtml="http://www.w3.org/1999/xhtml"')) failures.push(`${filename}: missing sitemap or hreflang namespace`);
    const expected = new Map(pages.filter((page) => page.lang === lang).map((page) => [`${origin}${page.route}`, page]));
    for (const [, entry] of sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
        const url = match(entry, /<loc>([^<]+)<\/loc>/);
        const page = expected.get(url);
        if (!page || seen.has(url)) {
            failures.push(`${filename}: unexpected or duplicate canonical URL ${url}`);
            continue;
        }
        seen.add(url);
        const alternates = [...entry.matchAll(/<xhtml:link rel="alternate" hreflang="([^"]+)" href="([^"]+)"\/>/g)].map(([, code, href]) => `${code} ${href}`);
        const targets = alternatesFor(page.path).map(([code, href]) => `${code} ${origin}${href}`);
        if (alternates.join('|') !== targets.join('|')) failures.push(`${filename}: incorrect alternate set for ${url}`);
        if (match(entry, /<lastmod>([^<]+)<\/lastmod>/) !== (dates.get(url) || '')) failures.push(`${filename}: incorrect lastmod for ${url}`);
    }
    for (const url of expected.keys()) {
        if (!seen.has(url)) failures.push(`${filename}: missing ${url}`);
    }
}

const robots = await readFile(resolve(dist, 'robots.txt'), 'utf8');
if (!robots.includes(`Sitemap: ${origin}/sitemap.xml`)) failures.push('robots.txt: sitemap directive missing');
// Public URLs, including pre-localization redirects, must remain crawlable so bots can
// reach the canonical content and see where old links now point.
const publicCrawlPaths = [...routes, '/about', '/services', '/contacts', ...filenames.map((file) => `/${file}`), '/sitemap.xml'];
for (const userAgent of ['*', ...AI_CRAWLERS]) {
    const group = robots.split('\n\n').find((block) => block.startsWith(`User-agent: ${userAgent}\n`))?.split('\n') || [];
    if (!group.includes('Allow: /') || !group.includes('Disallow: /auth/') || !group.includes('Disallow: /api/') || group.includes('Disallow: /')) {
        failures.push(`robots.txt: incorrect public or private crawl rules for ${userAgent}`);
    }
    for (const line of group.filter((rule) => rule.startsWith('Disallow: /'))) {
        const pattern = line.slice('Disallow: '.length);
        const anchored = pattern.endsWith('$');
        const parts = (anchored ? pattern.slice(0, -1) : pattern).split('*');
        const literal = parts.map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('.*');
        const regex = new RegExp(`^${literal}${anchored ? '$' : ''}`);
        const blocked = publicCrawlPaths.find((route) => regex.test(route));
        if (blocked) failures.push(`robots.txt: ${userAgent} has a disallow rule matching public path ${blocked}`);
    }
}
for (const file of ['llms.txt', 'llms-full.txt']) {
    const llms = await readFile(resolve(dist, file), 'utf8').catch(() => '');
    if (!llms.startsWith('# BizPath')) failures.push(`${file}: missing or malformed`);
    for (const [, link] of llms.matchAll(new RegExp(`${origin.replace(/[.]/g, '\\.')}(/[^\\s)]*)`, 'g'))) {
        if (link.endsWith('/') && !routes.has(link)) failures.push(`${file}: invalid link ${link}`);
    }
}
await access(resolve(dist, '404.html')).catch(() => failures.push('404.html: missing'));

if (failures.length) {
    console.error(`SEO validation failed with ${failures.length} issue(s):\n- ${failures.join('\n- ')}`);
    process.exitCode = 1;
} else {
    console.log(`SEO validation passed for ${pages.length} pages, ${SITE_LOCALES.length} language sitemaps, robots.txt (with AI crawlers), llms.txt, crawlable content, JSON-LD and 404 output.`);
}
