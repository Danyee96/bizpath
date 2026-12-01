// Per-page <head> management: title, description, canonical, hreflang alternates, Open Graph,
// Twitter cards and JSON-LD. Pages call useSeo(() => ({ ... })) with reactive data.
import { watchEffect } from 'vue';
import { BRAND, CONTACT, JURISDICTIONS, LEGAL_ENTITY, LOCALES, OG_IMAGE, SITE_URL, SOCIAL_LINKS } from './config';
import { openingHoursSchema } from './contactDetails';
import { content, locale } from './i18n';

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
export const pageUrl = (path = '', lang = locale.value) => absoluteUrl(`/${lang}${path}`);

const COUNTRY_LANGUAGE_ALTERNATES = [
    { hreflang: 'en-SA', lang: 'en' },
    { hreflang: 'ar-SA', lang: 'ar' },
    { hreflang: 'en-GB', lang: 'en' },
    { hreflang: 'en-US', lang: 'en' },
    { hreflang: 'en-PK', lang: 'en' },
    { hreflang: 'en-VG', lang: 'en' }
];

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
        areaServed: JURISDICTIONS.map((j) => ({ '@type': 'Country', name: c.jurisdictions[j.slug].name })),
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
 * @param {() => {title?: string, description: string, path: string, type?: string, jsonLd?: object[], noindex?: boolean}} getter
 */
export function useSeo(getter) {
    watchEffect(() => {
        const c = content.value;
        const page = getter();
        if (!c || !page) return;
        const lang = locale.value;
        const title = page.title ? `${page.title} | ${BRAND}` : `${BRAND} — ${c.meta.tagline}`;
        const url = pageUrl(page.path, lang);
        const image = absoluteUrl(OG_IMAGE.path);

        document.title = title;
        meta('description', page.description);
        meta('robots', page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');
        el('link', 'canonical', { rel: 'canonical', href: url });
        for (const l of LOCALES) el('link', `alt:${l}`, { rel: 'alternate', hreflang: l, href: pageUrl(page.path, l) });
    for (const a of COUNTRY_LANGUAGE_ALTERNATES) el('link', `alt:${a.hreflang}`, { rel: 'alternate', hreflang: a.hreflang, href: pageUrl(page.path, a.lang) });
        el('link', 'alt:x-default', { rel: 'alternate', hreflang: 'x-default', href: pageUrl(page.path, 'en') });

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
        meta('og:locale', lang === 'ar' ? 'ar_SA' : 'en_US', 'property');
        meta('og:locale:alternate', lang === 'ar' ? 'en_US' : 'ar_SA', 'property');
        meta('twitter:card', 'summary_large_image');
        meta('twitter:title', title);
        meta('twitter:description', page.description);
        meta('twitter:image', image);
        meta('twitter:image:alt', c.meta.ogImageAlt);

        const graph = [
            organization(),
            { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: pageUrl('', lang), name: BRAND, inLanguage: lang, publisher: { '@id': `${SITE_URL}/#organization` } },
            { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description: page.description, inLanguage: lang, isPartOf: { '@id': `${SITE_URL}/#website` } },
            ...(page.jsonLd || [])
        ];
        const script = el('script', 'jsonld', { type: 'application/ld+json' });
        script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
    });
}
