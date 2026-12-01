import { access, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { SITE_PATHS } from '../src/site/slugs.js';

const dist = resolve(import.meta.dirname, '..', 'dist');
const origin = 'https://bizpath.org';
const failures = [];
const titles = { en: new Map(), ar: new Map() };
const descriptions = { en: new Map(), ar: new Map() };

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
        if (!source.includes(`hreflang="en" href="${origin}/en${path ? `/${path}` : ''}"`)) failures.push(`${route}: missing English hreflang`);
        if (!source.includes(`hreflang="ar" href="${origin}/ar${path ? `/${path}` : ''}"`)) failures.push(`${route}: missing Arabic hreflang`);

        const json = match(source, /<script type="application\/ld\+json" data-bp-seo="jsonld">(.*?)<\/script>/s);
        try {
            JSON.parse(json);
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

if (failures.length) {
    console.error(`SEO validation failed with ${failures.length} issue(s):\n- ${failures.join('\n- ')}`);
    process.exitCode = 1;
} else {
    console.log(`SEO validation passed: ${SITE_PATHS.length * 2} localized routes, sitemap, robots.txt, JSON-LD and 404 output.`);
}
