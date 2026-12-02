// Per-page <head> management: title, description, canonical, hreflang alternates, Open Graph,
// Twitter cards and JSON-LD. Pages call useSeo(() => ({ ... })) with reactive data.
import { watchEffect } from 'vue';
import { BRAND, CONTACT, JURISDICTIONS, LEGAL_ENTITY, OG_IMAGE, SITE_URL, SOCIAL_LINKS, jurisdictionBySlug, pageJurisdictions } from './config';
import { openingHoursSchema } from './contactDetails';
import { content, locale } from './i18n';
import { LOCALE_META, SITE_LOCALES, alternatesFor, sitePath } from './slugs';

const MANAGED = 'data-bp-seo';

function el(tag, match, attrs) {
    const selector = `${tag}[${MANAGED}="${match}"]`;
    let node = document.head.querySelector(selector);
    if (!node) {
        node = document.createElement(tag);
        node.setAttribute(MANAGED, match);
        document.head.appendChild(node);
    }
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    return node;
}

function meta(key, value, attr = 'name') {
    el('meta', `${attr}:${key}`, { [attr]: key, content: value });
}

export const absoluteUrl = (path = '') => `${SITE_URL}${path}`;
export const pageUrl = (path = '', lang = locale.value) => absoluteUrl(sitePath(lang, path));

/**
 * A jurisdiction as a schema.org Country, named in the page's language with its ISO 3166 code.
 * This is how shared pages signal the countries they cover. Region-coded hreflang (en-GB, ar-SA...)
 * is only used for the country home pages, the one place each region has its own URL.
 */
export function countryLd(slug, c = content.value) {
    return { '@type': 'Country', name: c.jurisdictions[slug].name, identifier: jurisdictionBySlug(slug).iso };
}

function organization() {
    const c = content.value;
    return {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': `${SITE_URL}/#organization`,
        name: BRAND,
        legalName: LEGAL_ENTITY,
        url: SITE_URL,
        logo: absoluteUrl('/icon-512.png'),
        image: absoluteUrl(OG_IMAGE.path),
        description: c.meta.description,
        slogan: c.meta.tagline,
        telephone: CONTACT.phoneSchema,
        address: {
            '@type': 'PostalAddress',
            streetAddress: CONTACT.address.street,
            addressLocality: CONTACT.address.locality,
            addressRegion: CONTACT.address.region,
            postalCode: CONTACT.address.postalCode,
            addressCountry: CONTACT.address.country
        },
        areaServed: JURISDICTIONS.map((j) => countryLd(j.slug, c)),
        contactPoint: { '@type': 'ContactPoint', telephone: CONTACT.phoneSchema, contactType: 'customer service', ...(CONTACT.email && { email: CONTACT.email }) },
        ...(CONTACT.email && { email: CONTACT.email }),
        ...(SOCIAL_LINKS.length && { sameAs: SOCIAL_LINKS.map((s) => s.url) }),
        ...(CONTACT.hours && { openingHoursSpecification: openingHoursSchema() })
    };
}

export function breadcrumbLd(items) {
    return {
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: item.name,
            item: pageUrl(item.path)
        }))
    };
}

export function faqLd(items) {
    return {
        '@type': 'FAQPage',
        mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
    };
}

/**
 * `jurisdictions` overrides the countries the page covers (default: pageJurisdictions(path)).
 * `href` overrides the page's own URL (a country home: '/en/sa/'); hreflang follows alternatesFor(path).
 * @param {() => {title?: string, description: string, path: string, href?: string, type?: string, jsonLd?: object[], jurisdictions?: string[], noindex?: boolean}} getter
 */
export function useSeo(getter) {
    watchEffect(() => {
        const c = content.value;
        const page = getter();
        if (!c || !page) return;
        const lang = locale.value;
        const title = page.title ? `${page.title} | ${BRAND}` : `${BRAND} — ${c.meta.tagline}`;
        const url = page.href ? absoluteUrl(page.href) : pageUrl(page.path, lang);
        const image = absoluteUrl(OG_IMAGE.path);

        document.title = title;
        meta('description', page.description);
        meta('robots', page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');
        // A noindex page (404) must not claim a canonical or alternates: that would point at another page.
        const alternates = page.noindex ? [] : alternatesFor(page.path);
        const keep = new Set(alternates.map(([hreflang]) => `alt:${hreflang}`));
        document.head.querySelectorAll(`link[${MANAGED}^="alt:"]`).forEach((link) => keep.has(link.getAttribute(MANAGED)) || link.remove());
        if (page.noindex) {
            document.head.querySelector(`link[${MANAGED}="canonical"]`)?.remove();
        } else {
            // The home cluster (/en/, /ar/ and every country home) lists all of them; other pages list en, ar and x-default.
            el('link', 'canonical', { rel: 'canonical', href: url });
            for (const [hreflang, path] of alternates) el('link', `alt:${hreflang}`, { rel: 'alternate', hreflang, href: absoluteUrl(path) });
        }

        meta('og:site_name', BRAND, 'property');
        meta('og:type', page.type || 'website', 'property');
        meta('og:title', title, 'property');
        meta('og:description', page.description, 'property');
        meta('og:url', url, 'property');
        meta('og:image', image, 'property');
        meta('og:image:secure_url', image, 'property');
        meta('og:image:width', String(OG_IMAGE.width), 'property');
        meta('og:image:height', String(OG_IMAGE.height), 'property');
        meta('og:image:alt', c.meta.ogImageAlt, 'property');
        meta('og:locale', LOCALE_META[lang].og, 'property');
        SITE_LOCALES.filter((l) => l !== lang).forEach((l, i) => el('meta', `property:og:locale:alternate:${i}`, { property: 'og:locale:alternate', content: LOCALE_META[l].og }));
        meta('twitter:card', 'summary_large_image');
        meta('twitter:title', title);
        meta('twitter:description', page.description);
        meta('twitter:image', image);
        meta('twitter:image:alt', c.meta.ogImageAlt);

        const graph = [
            organization(),
            { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: pageUrl('', lang), name: BRAND, inLanguage: lang, publisher: { '@id': `${SITE_URL}/#organization` } },
            {
                '@type': 'WebPage',
                '@id': `${url}#webpage`,
                url,
                name: title,
                description: page.description,
                inLanguage: lang,
                isPartOf: { '@id': `${SITE_URL}/#website` },
                spatialCoverage: (page.jurisdictions || pageJurisdictions(page.path)).map((slug) => countryLd(slug, c))
            },
            ...(page.jsonLd || [])
        ];
        const script = el('script', 'jsonld', { type: 'application/ld+json' });
        script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
    });
}
