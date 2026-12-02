import { access, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { MARKETS, SITE_LOCALES, SITE_PATHS, alternatesFor, marketHomePath, sitePath } from '../src/site/slugs.js';

const dist = resolve(import.meta.dirname, '..', 'dist');
const origin = 'https://bizpath.org';
const failures = [];
const titles = Object.fromEntries(SITE_LOCALES.map((l) => [l, new Map()]));
const descriptions = Object.fromEntries(SITE_LOCALES.map((l) => [l, new Map()]));

function match(source, pattern) {
    return source.match(pattern)?.[1]?.trim() || '';
}


// Every indexable page: shared pages per language, then the country homes (path '' = home cluster).
const pages = [
    ...SITE_LOCALES.flatMap((lang) => SITE_PATHS.map((path) => ({ lang, path, route: sitePath(lang, path) }))),
    ...MARKETS.flatMap((m) => SITE_LOCALES.map((lang) => ({ lang, path: '', route: marketHomePath(m.code, lang) })))
];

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
        if (canonical !== expected) failures.push(`${route}: canonical is ${canonical || 'missing'}`);
        if (!robots.startsWith('index, follow')) failures.push(`${route}: incorrect robots directive`);
        if (!h1) failures.push(`${route}: missing crawlable H1`);
        // Exactly one alternate per language plus x-default, each pointing at the 200 (slash) URL.
        const alternates = [...source.matchAll(/<link rel="alternate" hreflang="(.*?)" href="(.*?)"/g)].map(([, hreflang, href]) => `${hreflang} ${href}`);
        const expectedAlternates = alternatesFor(path).map(([hreflang, alt]) => `${hreflang} ${origin}${alt}`);
        if (alternates.join('|') !== expectedAlternates.join('|')) failures.push(`${route}: hreflang set is ${alternates.join(', ') || 'missing'}`);

        const json = match(source, /<script type="application\/ld\+json" data-bp-seo="jsonld">(.*?)<\/script>/s);
        try {
            const page = JSON.parse(json)['@graph'].find((node) => node['@id'] === `${expected}#webpage`);
            if (!page) failures.push(`${route}: JSON-LD page node missing`);
            else if (!page.spatialCoverage?.length || page.spatialCoverage.some((c) => c['@type'] !== 'Country' || !c.identifier)) failures.push(`${route}: JSON-LD countries missing`);
        } catch {
            failures.push(`${route}: invalid JSON-LD`);
        }

        if (titles[lang].has(title)) failures.push(`${route}: duplicate title also used by ${titles[lang].get(title)}`);
        else titles[lang].set(title, route);
        if (descriptions[lang].has(description)) failures.push(`${route}: duplicate description also used by ${descriptions[lang].get(description)}`);
        else descriptions[lang].set(description, route);
    }
}

const sitemap = await readFile(resolve(dist, 'sitemap.xml'), 'utf8');
for (const { route } of pages) {
    const url = `${origin}${route}`;
    if (!sitemap.includes(`<loc>${url}</loc>`)) failures.push(`${url}: absent from sitemap`);
}
// Every sitemap URL must be the slash form: the slashless one is a 301.
for (const [, href] of sitemap.matchAll(/(?:<loc>|href=")(https?:[^<"]+)/g)) {
    if (!href.endsWith('/')) failures.push(`sitemap: ${href} redirects (no trailing slash)`);
}

const robots = await readFile(resolve(dist, 'robots.txt'), 'utf8');
if (!robots.includes(`Sitemap: ${origin}/sitemap.xml`)) failures.push('robots.txt: sitemap directive missing');
if (!robots.includes('Disallow: /auth/')) failures.push('robots.txt: portal crawl rule missing');
await access(resolve(dist, '404.html')).catch(() => failures.push('404.html: missing'));

if (failures.length) {
    console.error(`SEO validation failed with ${failures.length} issue(s):\n- ${failures.join('\n- ')}`);
    process.exitCode = 1;
} else {
    console.log(`SEO validation passed: ${pages.length} pages (${MARKETS.length * SITE_LOCALES.length} country homes), sitemap, robots.txt, JSON-LD and 404 output.`);
}
