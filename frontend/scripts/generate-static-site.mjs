import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { loadEnv } from 'vite';
import en from '../src/site/content/en.js';
import ar from '../src/site/content/ar.js';
import resourcesEn from '../src/site/content/resources.en.js';
import resourcesAr from '../src/site/content/resources.ar.js';
import newsEn from '../src/site/content/news.en.js';
import newsAr from '../src/site/content/news.ar.js';
import saudiEn from '../src/site/content/saudi.en.js';
import saudiAr from '../src/site/content/saudi.ar.js';
import { BRAND, CONTACT, LEGAL_ENTITY, OG_IMAGE, SITE_URL, SOCIAL_LINKS } from '../src/site/config.js';
import { JURISDICTION_SLUGS, NEWS_SLUGS, RESOURCE_SLUGS, SERVICE_SLUGS, SITE_ALTERNATES, SITE_PATHS } from '../src/site/slugs.js';

const root = resolve(import.meta.dirname, '..');
const dist = resolve(root, 'dist');
const template = await readFile(resolve(dist, 'index.html'), 'utf8');
const origin = (loadEnv('production', root, 'VITE_').VITE_SITE_URL || SITE_URL).replace(/\/+$/, '');
const locales = { en, ar };
const libraries = {
    en: { resources: resourcesEn, news: newsEn, saudi: saudiEn },
    ar: { resources: resourcesAr, news: newsAr, saudi: saudiAr }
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
        source = { ...doc, hero: { title: doc.title, lead: doc.intro } };
    }

    if (!source) throw new Error(`No static SEO content for /${lang}/${path}`);
    const meta = source.meta || { title: source.title, description: source.description || source.short };
    return {
        title: meta.title || source.title,
        description: meta.description || source.description || source.short,
        heading: source.hero?.title || source.title || meta.title,
        lead: source.hero?.lead || source.intro || source.description || meta.description,
        overview: source.overview,
        sections: source.sections,
        published: source.date,
        updated: source.updated,
        faqs: source.faqs || (path === 'faq' ? source.groups.flatMap((g) => g.items) : []),
        article: parts[0] === 'resources' && parts[1] ? 'Article' : parts[0] === 'news' && parts[1] ? 'NewsArticle' : null
    };
}

function structuredData(lang, page, url) {
    const organizationId = `${origin}/#organization`;
    const websiteId = `${origin}/#website`;
    const graph = [
        {
            '@type': ['Organization', 'ProfessionalService'],
            '@id': organizationId,
            name: BRAND,
            legalName: LEGAL_ENTITY,
            url: origin,
            email: CONTACT.email,
            telephone: CONTACT.phoneSchema,
            logo: `${origin}/icon-512.png`,
            address: {
                '@type': 'PostalAddress',
                streetAddress: CONTACT.address.street,
                addressLocality: CONTACT.address.locality,
                addressRegion: CONTACT.address.region,
                postalCode: CONTACT.address.postalCode,
                addressCountry: CONTACT.address.country
            },
            sameAs: SOCIAL_LINKS.map(({ url }) => url)
        },
        { '@type': 'WebSite', '@id': websiteId, url: origin, name: BRAND, inLanguage: Object.keys(locales), publisher: { '@id': organizationId } },
        {
            '@type': 'WebPage',
            '@id': `${url}#webpage`,
            url,
            name: page.title,
            description: page.description,
            inLanguage: lang,
            isPartOf: { '@id': websiteId }
        }
    ];
    if (page.article) {
        graph.push({
            '@type': page.article,
            headline: page.title,
            description: page.description,
            datePublished: page.published,
            dateModified: page.updated || page.published,
            image: `${origin}${OG_IMAGE.path}`,
            inLanguage: lang,
            mainEntityOfPage: { '@id': `${url}#webpage` },
            author: { '@id': organizationId },
            publisher: { '@id': organizationId }
        });
    }
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

const paragraph = (value) => `<p>${html(value)}</p>`;

function staticContent(lang, path, page) {
    const c = locales[lang];
    const lib = libraries[lang];
    const links = [
        ['', c.ui.home],
        ['services', c.nav.services],
        ['jurisdictions', c.nav.jurisdictions],
        ['resources', c.nav.resources],
        ['news', c.nav.news],
        ['contact', c.nav.contact]
    ];
    const listings = {
        services: SERVICE_SLUGS.map((slug) => [`services/${slug}`, c.services[slug].title]),
        jurisdictions: JURISDICTION_SLUGS.map((slug) => [`jurisdictions/${slug}`, c.jurisdictions[slug].name]),
        resources: RESOURCE_SLUGS.map((slug) => [`resources/${slug}`, lib.resources.articles[slug].title]),
        news: NEWS_SLUGS.map((slug) => [`news/${slug}`, lib.news.articles[slug].title])
    };
    const link = ([target, label]) => `<a href="/${lang}${target ? `/${target}` : ''}">${html(label)}</a>`;
    const listing = Object.hasOwn(listings, path) ? `<ul>${listings[path].map((item) => `<li>${link(item)}</li>`).join('')}</ul>` : '';
    const sections = (page.sections || []).map((section) => `<section><h2>${html(section.h)}</h2>
${(section.p || []).map(paragraph).join('')}
${section.list?.length ? `<ul>${section.list.map((item) => `<li>${html(item)}</li>`).join('')}</ul>` : ''}
${section.note ? paragraph(section.note) : ''}</section>`).join('');
    const faqs = page.faqs.map(({ q, a }) => `<details><summary>${html(q)}</summary>${paragraph(a)}</details>`).join('');
    const alternate = lang === 'en' ? 'ar' : 'en';
    return `<main class="bp-prerender"><p>${BRAND}</p><h1>${html(page.heading)}</h1>${paragraph(page.lead)}
<nav aria-label="${html(c.ui.home)}">${links.map(link).join(' ')} <a href="/${alternate}${path ? `/${path}` : ''}" hreflang="${alternate}" lang="${alternate}">${alternate === 'ar' ? 'العربية' : 'English'}</a></nav>
${Array.isArray(page.overview) ? page.overview.map(paragraph).join('') : ''}${listing}${sections}${faqs}
<p><a href="mailto:${html(CONTACT.email)}">${html(CONTACT.email)}</a></p></main>`;
}

function render(lang, path, page) {
    const suffix = path ? `/${path}` : '';
    const url = `${origin}/${lang}${suffix}`;
    const title = `${page.title} | BizPath`;
    const imageAlt = html(locales[lang].meta.ogImageAlt);
    const tags = `
    <meta name="robots" content="index, follow, max-image-preview:large" data-bp-seo="name:robots" />
    <link rel="canonical" href="${html(url)}" data-bp-seo="canonical" />
${Object.entries(SITE_ALTERNATES).map(([hreflang, language]) => `    <link rel="alternate" hreflang="${hreflang}" href="${html(`${origin}/${language}${suffix}`)}" data-bp-seo="alt:${hreflang}" />`).join('\n')}
    <meta property="og:site_name" content="BizPath" data-bp-seo="property:og:site_name" />
    <meta property="og:type" content="${page.article ? 'article' : 'website'}" data-bp-seo="property:og:type" />
    <meta property="og:title" content="${html(title)}" data-bp-seo="property:og:title" />
    <meta property="og:description" content="${html(page.description)}" data-bp-seo="property:og:description" />
    <meta property="og:url" content="${html(url)}" data-bp-seo="property:og:url" />
    <meta property="og:image" content="${origin}/media/og-bizpath.jpg" data-bp-seo="property:og:image" />
    <meta property="og:image:secure_url" content="${origin}/media/og-bizpath.jpg" data-bp-seo="property:og:image:secure_url" />
    <meta property="og:image:width" content="1200" data-bp-seo="property:og:image:width" />
    <meta property="og:image:height" content="630" data-bp-seo="property:og:image:height" />
    <meta property="og:image:alt" content="${imageAlt}" data-bp-seo="property:og:image:alt" />
    <meta property="og:locale" content="${lang === 'ar' ? 'ar_SA' : 'en_US'}" data-bp-seo="property:og:locale" />
    <meta property="og:locale:alternate" content="${lang === 'ar' ? 'en_US' : 'ar_SA'}" data-bp-seo="property:og:locale:alternate" />
    <meta name="twitter:card" content="summary_large_image" data-bp-seo="name:twitter:card" />
    <meta name="twitter:title" content="${html(title)}" data-bp-seo="name:twitter:title" />
    <meta name="twitter:description" content="${html(page.description)}" data-bp-seo="name:twitter:description" />
    <meta name="twitter:image" content="${origin}/media/og-bizpath.jpg" data-bp-seo="name:twitter:image" />
    <meta name="twitter:image:alt" content="${imageAlt}" data-bp-seo="name:twitter:image:alt" />
    <script type="application/ld+json" data-bp-seo="jsonld">${structuredData(lang, page, url)}</script>`;

    return template
        .replace('<html lang="en">', `<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}" data-static-page>`)
        .replace(/<title>.*?<\/title>/s, () => `<title>${html(title)}</title>`)
        .replace(/<meta name="description"[^>]*>/, () => `<meta name="description" content="${html(page.description)}" data-bp-seo="name:description" />`)
        .replace('</head>', () => `${tags}\n</head>`)
        .replace('<div id="app">', () => `<div id="app">${staticContent(lang, path, page)}`)
        .replace(/\s*<noscript>[\s\S]*?<\/noscript>/, '');
}

for (const lang of Object.keys(locales)) {
    for (const path of SITE_PATHS) {
        const page = pageFor(lang, path);
        const target = resolve(dist, lang, path, 'index.html');
        await mkdir(dirname(target), { recursive: true });
        await writeFile(target, render(lang, path, page));
    }
}

const notFound = template
    .replace('<html lang="en">', '<html lang="en" data-static-page>')
    .replace(/<title>.*?<\/title>/s, '<title>Page not found | BizPath</title>')
    .replace(/<meta name="description"[^>]*>/, '<meta name="description" content="The requested page could not be found." data-bp-seo="name:description" />')
    .replace('</head>', '    <meta name="robots" content="noindex, follow" data-bp-seo="name:robots" />\n</head>')
    .replace('<div id="app">', '<div id="app"><main class="bp-prerender"><p>BizPath</p><h1>Page not found</h1><p>The requested page could not be found.</p><p><a href="/en">English homepage</a> · <a href="/ar" lang="ar">الصفحة الرئيسية</a></p></main>')
    .replace(/\s*<noscript>[\s\S]*?<\/noscript>/, '');
await writeFile(resolve(dist, '404.html'), notFound);

console.log(`Generated ${SITE_PATHS.length * 2} localized static route files plus 404.html.`);
