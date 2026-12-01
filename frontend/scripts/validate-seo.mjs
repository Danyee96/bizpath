import { access, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { loadEnv } from 'vite';
import { CONTACT, SITE_URL } from '../src/site/config.js';
import { SITE_ALTERNATES, SITE_PATHS } from '../src/site/slugs.js';

const root = resolve(import.meta.dirname, '..');
const dist = resolve(root, 'dist');
const origin = (loadEnv('production', root, 'VITE_').VITE_SITE_URL || SITE_URL).replace(/\/+$/, '');
const failures = [];
const titles = { en: new Map(), ar: new Map() };
const descriptions = { en: new Map(), ar: new Map() };
const routes = new Set(['en', 'ar'].flatMap((lang) => SITE_PATHS.map((path) => `/${lang}${path ? `/${path}` : ''}`)));

function match(source, pattern) {
    return source.match(pattern)?.[1]?.trim() || '';
}

for (const lang of ['en', 'ar']) {
    for (const path of SITE_PATHS) {
        const route = `/${lang}${path ? `/${path}` : ''}`;
        const file = resolve(dist, lang, path, 'index.html');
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
        if (!source.includes(`<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"`)) failures.push(`${route}: wrong language or direction`);
        if (!source.includes(`href="mailto:${CONTACT.email}"`)) failures.push(`${route}: missing official contact link`);
        for (const [hreflang, language] of Object.entries(SITE_ALTERNATES)) {
            if (!source.includes(`hreflang="${hreflang}" href="${origin}/${language}${path ? `/${path}` : ''}"`)) {
                failures.push(`${route}: incorrect ${hreflang} alternate`);
            }
        }
        for (const [, href] of source.matchAll(/<a href="(\/(?:en|ar)(?:\/[^"]*)?)"/g)) {
            if (!routes.has(href)) failures.push(`${route}: broken public link to ${href}`);
        }

        const json = match(source, /<script type="application\/ld\+json" data-bp-seo="jsonld">(.*?)<\/script>/s);
        try {
            const graph = JSON.parse(json)['@graph'];
            if (!graph.some((node) => node.email === CONTACT.email)) failures.push(`${route}: official email absent from JSON-LD`);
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
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
if (sitemapUrls.length !== routes.size || new Set(sitemapUrls).size !== routes.size) failures.push('sitemap.xml: unexpected URL count or duplicate URLs');
for (const lang of ['en', 'ar']) {
    for (const path of SITE_PATHS) {
        const url = `${origin}/${lang}${path ? `/${path}` : ''}`;
        if (!sitemap.includes(`<loc>${url}</loc>`)) failures.push(`${url}: absent from sitemap`);
    }
}

const robots = await readFile(resolve(dist, 'robots.txt'), 'utf8');
if (!robots.includes(`Sitemap: ${origin}/sitemap.xml`)) failures.push('robots.txt: sitemap directive missing');
if (!robots.includes('Disallow: /auth/')) failures.push('robots.txt: portal crawl rule missing');
await access(resolve(dist, '404.html')).catch(() => failures.push('404.html: missing'));
const errorPage = await readFile(resolve(dist, '404.html'), 'utf8').catch(() => '');
if (!errorPage.includes('name="robots" content="noindex, follow"') || errorPage.includes('rel="canonical"')) failures.push('404.html: incorrect indexing metadata');

if (failures.length) {
    console.error(`SEO validation failed with ${failures.length} issue(s):\n- ${failures.join('\n- ')}`);
    process.exitCode = 1;
} else {
    console.log(`SEO validation passed: ${SITE_PATHS.length * 2} localized routes, sitemap, robots.txt, JSON-LD and 404 output.`);
}
