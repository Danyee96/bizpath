import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { loadEnv } from 'vite';
import { SITE_URL } from '../src/site/config.js';
import { SITE_LOCALES, alternatesFor } from '../src/site/slugs.js';

const xmlHeader = '<?xml version="1.0" encoding="UTF-8"?>';
const sitemapNamespace = 'http://www.sitemaps.org/schemas/sitemap/0.9';
const privatePrefixes = ['/auth/', '/api/', '/dashboard', '/analytics', '/organization', '/kpi', '/bsc', '/apps/', '/uikit/', '/ecommerce/', '/profile/', '/roles', '/permissions'];

/**
 * Crawlers of AI search and answer engines (ChatGPT, Claude, Perplexity, Gemini, Copilot, Apple,
 * Meta, Amazon, DuckDuckGo, Mistral) and the bots that train the models behind them. Allowing them
 * is what lets the assistants read, cite and link to BizPath.
 */
export const AI_CRAWLERS = [
    // OpenAI / ChatGPT
    'OAI-SearchBot', 'ChatGPT-User', 'GPTBot',
    // Anthropic / Claude
    'Claude-SearchBot', 'Claude-User', 'ClaudeBot', 'anthropic-ai',
    // Perplexity
    'PerplexityBot', 'Perplexity-User',
    // Google (Gemini, Search Generative Experience)
    'Google-Extended', 'Googlebot',
    // Apple (Siri, Spotlight)
    'Applebot', 'Applebot-Extended',
    // Microsoft (Copilot, Bing AI)
    'bingbot',
    // Meta AI
    'meta-externalagent',
    // Amazon (Alexa, AWS)
    'Amazonbot',
    // DuckDuckGo AI
    'DuckAssistBot',
    // Mistral
    'MistralAI-User',
    // Common Crawl (trains many open models)
    'CCBot',
    // ByteDance / TikTok AI
    'Bytespider',
    // Allen Institute for AI
    'AI2Bot',
    // Diffbot (used by LLMs for real-time web data)
    'Diffbot',
    // You.com AI search
    'YouBot',
    // Cohere (enterprise AI)
    'cohere-ai'
];

export function productionOrigin(root) {
    return new URL(loadEnv('production', root, 'VITE_').VITE_SITE_URL || SITE_URL).origin;
}

export function sitemapFilename(lang) {
    return `sitemap-${lang}.xml`;
}

function sitemapEntry(origin, { path, href, lastmod }) {
    return [
        '  <url>',
        `    <loc>${origin}${href}</loc>`,
        ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
        ...alternatesFor(path).map(([lang, alternate]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${origin}${alternate}"/>`),
        '  </url>'
    ].join('\n');
}

export async function writeDiscoveryFiles(dist, origin, pages) {
    const index = [
        xmlHeader,
        `<sitemapindex xmlns="${sitemapNamespace}">`,
        ...SITE_LOCALES.map((lang) => `  <sitemap><loc>${origin}/${sitemapFilename(lang)}</loc></sitemap>`),
        '</sitemapindex>'
    ];
    const crawlRules = ['Allow: /', ...privatePrefixes.map((path) => `Disallow: ${path}`)];
    // Search engines and AI assistants are named and welcomed explicitly. A named group replaces
    // the * group for that bot, so each repeats the private paths.
    const robots = [
        'User-agent: *', ...crawlRules, '',
        ...AI_CRAWLERS.flatMap((agent) => [`User-agent: ${agent}`, ...crawlRules, '']),
        `Sitemap: ${origin}/sitemap.xml`
    ];
    await Promise.all([
        writeFile(join(dist, 'sitemap.xml'), `${index.join('\n')}\n`),
        writeFile(join(dist, 'robots.txt'), `${robots.join('\n')}\n`),
        ...SITE_LOCALES.map((lang) => {
            const content = [
                xmlHeader,
                `<urlset xmlns="${sitemapNamespace}" xmlns:xhtml="http://www.w3.org/1999/xhtml">`,
                ...pages.filter((page) => page.lang === lang).map((page) => sitemapEntry(origin, page)),
                '</urlset>'
            ];
            return writeFile(join(dist, sitemapFilename(lang)), `${content.join('\n')}\n`);
        })
    ]);
}
