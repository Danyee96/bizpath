import { BRAND, CONTACT, JURISDICTIONS, LEGAL_ENTITY, OG_IMAGE, SERVICES, SOCIAL_LINKS, jurisdictionBySlug } from './config.js';
import { openingHoursSchema } from './contactDetails.js';
import { LOCALE_META, SITE_LOCALES } from './slugs.js';
import { IMMIGRATION_DESTINATIONS } from './content/immigration.js';

export function localizedCountryLd(slug, copy) {
    return { '@type': 'Country', name: copy.jurisdictions[slug]?.name ?? copy.immigration.countries[slug].name, identifier: jurisdictionBySlug(slug)?.iso ?? IMMIGRATION_DESTINATIONS[slug].iso };
}

export function organizationLd(origin, copy) {
    const { address } = CONTACT;
    return {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': `${origin}/#organization`,
        name: BRAND,
        legalName: LEGAL_ENTITY,
        url: `${origin}/`,
        logo: `${origin}/icon-512.png`,
        image: `${origin}${OG_IMAGE.path}`,
        description: copy.meta.description,
        slogan: copy.meta.tagline,
        telephone: CONTACT.phoneSchema,
        email: CONTACT.email || undefined,
        address: {
            '@type': 'PostalAddress',
            streetAddress: address.street,
            addressLocality: address.locality,
            addressRegion: address.region,
            postalCode: address.postalCode,
            addressCountry: address.country
        },
        areaServed: JURISDICTIONS.map((jurisdiction) => localizedCountryLd(jurisdiction.slug, copy)),
        // What the company is an authority on, so answer engines can match it to questions.
        knowsAbout: [
            ...SERVICES.filter((service) => !service.soon).map((service) => copy.services[service.slug].title),
            ...JURISDICTIONS.map((jurisdiction) => copy.jurisdictions[jurisdiction.slug].meta.title)
        ],
        knowsLanguage: SITE_LOCALES,
        contactPoint: {
            '@type': 'ContactPoint',
            telephone: CONTACT.phoneSchema,
            contactType: 'customer service',
            email: CONTACT.email || undefined,
            availableLanguage: SITE_LOCALES.map((code) => LOCALE_META[code].name)
        },
        sameAs: SOCIAL_LINKS.length ? SOCIAL_LINKS.map((profile) => profile.url) : undefined,
        openingHoursSpecification: openingHoursSchema(),
        // Full service catalog: lets AI answer engines enumerate BizPath's offering directly from structured data.
        hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: `${BRAND} Services`,
            itemListElement: SERVICES.filter((s) => !s.soon).map((s, i) => ({
                '@type': 'Offer',
                position: i + 1,
                itemOffered: {
                    '@type': 'Service',
                    '@id': `${origin}/en/services/${s.slug}/#service`,
                    name: copy.services[s.slug].title,
                    url: `${origin}/en/services/${s.slug}/`,
                    provider: { '@id': `${origin}/#organization` }
                }
            }))
        }
    };
}

export function websiteLd(origin) {
    return {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        url: `${origin}/`,
        name: BRAND,
        inLanguage: SITE_LOCALES,
        publisher: { '@id': `${origin}/#organization` }
    };
}

export function faqLd(items) {
    return {
        '@type': 'FAQPage',
        mainEntity: items.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
    };
}

/**
 * The parts of a page a voice assistant should read aloud: its main heading and the lead under it.
 * The selectors match both the pre-rendered page and the app.
 */
export const SPEAKABLE = { '@type': 'SpeakableSpecification', cssSelector: ['h1', 'h1 + p', '.bp-faq__a p', '[data-speakable]'] };
