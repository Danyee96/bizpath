// Business facts and structural data shared by both languages. Copy lives in ./content/*.js.
// Also imported by the Node build scripts (static pages), so keep it free of browser APIs.
import { JURISDICTION_SLUGS, SERVICE_SLUGS } from './slugs.js';
import { editorialResourceMarkets } from './content/editorial.js';
import { IMMIGRATION_SLUGS } from './content/immigration.js';

export const BRAND = 'BizPath';
export const LEGAL_ENTITY = 'RGV Technologies LLC';

export const CONTACT = {
    phoneDisplay: '+1 (229) 536-0928',
    phoneHref: 'tel:+12295360928',
    phoneSchema: '+1-229-536-0928',
    whatsappNumber: '12295360928',
    address: {
        street: '30 N Gould St, Ste N',
        locality: 'Sheridan',
        region: 'WY',
        postalCode: '82801',
        country: 'US'
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=30+N+Gould+St+Ste+N%2C+Sheridan%2C+WY+82801',

    // Optional details. Each one appears on the site (footer, contact page, mobile menu and
    // structured data) only once it is filled in.
    email: 'hello@bizpath.org',
    /** Office hours, e.g. { days: [0, 1, 2, 3, 4], opens: '09:00', closes: '18:00', timeZone: 'Asia/Riyadh' } (0 = Sunday). */
    hours: null,
    /** Full profile URLs, in display order. Each network needs an icon in components/BpSocial.vue
        and a label in footer.social in content/*.js. */
    social: {
        linkedin: 'https://www.linkedin.com/company/bizpath',
        x: 'https://x.com/bizpathorg',
        instagram: 'https://www.instagram.com/bizpath_org/',
        facebook: 'https://www.facebook.com/bizpath.org/',
        youtube: 'https://www.youtube.com/@biz-path',
        tiktok: 'https://www.tiktok.com/@bizpath.org'
    }
};

export const SOCIAL_LINKS = Object.entries(CONTACT.social)
    .filter(([, url]) => url)
    .map(([network, url]) => ({ network, url }));

/** @handle derived from the X profile URL, e.g. "@bizpathorg". Null when no X profile is configured. */
export const TWITTER_HANDLE = CONTACT.social.x
    ? '@' + CONTACT.social.x.replace(/\/+$/, '').split('/').pop()
    : null;

export { SITE_LOCALES as LOCALES } from './slugs.js';

/** Absolute production origin used for canonical/hreflang/OG URLs. */
export const SITE_URL = (import.meta.env?.VITE_SITE_URL || 'https://bizpath.org').replace(/\/+$/, '');
export const API_BASE = (import.meta.env?.VITE_API_BASE_URL || 'http://localhost:8000/api').replace(/\/+$/, '');

/**
 * Cal.com booking page for the free consultation, as "<user or team>/<event>" (cal.com/bizpath-consultation/meeting).
 * VITE_CAL_LINK overrides it at build time. Set it to an empty string to end the consultation form after
 * the details step (the team then arranges the time).
 */
export const CAL_LINK = (import.meta.env?.VITE_CAL_LINK ?? 'bizpath-consultation/meeting').replace(/^https?:\/\/[^/]+\//, '').replace(/^\/+|\/+$/g, '');
/** Where the embed loads from (Cal.com's embed code uses app.cal.com). */
export const CAL_ORIGIN = 'https://app.cal.com';
/** The public booking page, for the link shown if the embed cannot load. */
export const CAL_PAGE_ORIGIN = 'https://cal.com';

export const whatsappUrl = (text = '') => `https://wa.me/${CONTACT.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

const ALL = JURISDICTION_SLUGS;
const KSA = ['saudi-arabia'];

/** The four disciplines services are grouped into. SERVICE_SLUGS follows this order, so numbering is stable site-wide. */
export const SERVICE_GROUPS = ['establish', 'operate', 'people', 'finance'];

/** glyph: BpGlyph illustration · group: discipline · regions: jurisdictions where the service is offered · soon: launching soon. */
const SERVICE_META = {
    'company-formation': { glyph: 'formation', group: 'establish', regions: ALL },
    'licences-registrations': { glyph: 'licences', group: 'establish', regions: ALL },
    'banking-payments': { glyph: 'banking', group: 'establish', regions: ALL },
    'market-entry-consulting': { glyph: 'compass', group: 'establish', regions: ALL },
    'saudi-partners': { glyph: 'partners', group: 'establish', regions: KSA },
    'free-zones': { glyph: 'zones', group: 'establish', regions: KSA },
    'business-incubators': { glyph: 'incubator', group: 'establish', regions: KSA },
    'gro-pro-services': { glyph: 'government', group: 'operate', regions: KSA },
    'document-attestation': { glyph: 'stamp', group: 'operate', regions: ALL },
    'legal-translation': { glyph: 'translation', group: 'operate', regions: KSA },
    'vendor-registration': { glyph: 'vendor', group: 'operate', regions: KSA },
    'iso-certification': { glyph: 'iso', group: 'operate', regions: ALL },
    'real-estate': { glyph: 'property', group: 'operate', regions: KSA },
    'work-visas': { glyph: 'passport', group: 'people', regions: KSA },
    'visit-visas': { glyph: 'plane', group: 'people', regions: KSA },
    'premium-residency': { glyph: 'residency', group: 'people', regions: KSA },
    'payroll-hr': { glyph: 'payroll', group: 'people', regions: KSA },
    // Listed so visitors can register interest before launch.
    'job-applications': { glyph: 'career', group: 'people', regions: KSA, soon: true },
    accounting: { glyph: 'ledger', group: 'finance', regions: ALL },
    'zakat-tax': { glyph: 'tax', group: 'finance', regions: KSA },
    'corporate-structuring': { glyph: 'structuring', group: 'finance', regions: ALL },
    'legal-support': { glyph: 'legal', group: 'finance', regions: ALL },
    'process-ipo-readiness': { glyph: 'ipo', group: 'finance', regions: ALL }
};



function jurisdictionImage(city, cardPosition) {
    const path = `/media/jurisdiction-${city}`;
    return {
        src: `${path}-1280.webp`,
        // A jurisdiction page's hero covers a box much taller than 16:9, so a phone needs the
        // 1280px file there, though its sizes says 100vw. Home cards and the services photo are
        // drawn close to 16:9, so they also offer a 960px file, which is what most phones take.
        srcset: `${path}-640.webp 640w, ${path}-1280.webp 1280w`,
        tileSrcset: `${path}-640.webp 640w, ${path}-960.webp 960w, ${path}-1280.webp 1280w`,
        width: 1280,
        height: 720,
        cardPosition
    };
}

/**
 * accent: each jurisdiction's own colour, used sparingly beside the brand's emerald and gold — the
 * hero's country tabs and eyebrow rule, jurisdiction page heroes and card tags (as the CSS variable
 * --country). Tuned to read on the dark hero and card backgrounds; the brand palette is unchanged.
 */
const JURISDICTION_META = {
    'saudi-arabia': { code: 'KSA', iso: 'SA', accent: '#2FB386', timeZone: 'Asia/Riyadh', lat: 24.7136, lon: 46.6753, image: jurisdictionImage('riyadh-kingdom-centre') },
    'united-states': { code: 'USA', iso: 'US', accent: '#8FAED6', timeZone: 'America/Denver', lat: 44.7972, lon: -106.9562, image: jurisdictionImage('new-york-liberty') },
    'united-kingdom': { code: 'UK', iso: 'GB', accent: '#7E95F0', timeZone: 'Europe/London', lat: 51.5072, lon: -0.1276, image: jurisdictionImage('london', '36% center') },
    turkiye: { code: 'TUR', iso: 'TR', accent: '#E58A6E', timeZone: 'Europe/Istanbul', lat: 41.0082, lon: 28.9784, image: jurisdictionImage('istanbul') },
    pakistan: { code: 'PAK', iso: 'PK', accent: '#8FCB5C', timeZone: 'Asia/Karachi', lat: 33.6844, lon: 73.0479, image: jurisdictionImage('islamabad') },
    'british-virgin-islands': { code: 'BVI', iso: 'VG', accent: '#3EC0CE', timeZone: 'America/Tortola', lat: 18.4286, lon: -64.6185, image: jurisdictionImage('road-town') }
};

export const SERVICES = SERVICE_SLUGS.map((slug) => ({ slug, ...SERVICE_META[slug] }));
export const JURISDICTIONS = JURISDICTION_SLUGS.map((slug) => ({ slug, ...JURISDICTION_META[slug] }));

export const serviceIndex = (slug) => SERVICES.findIndex((s) => s.slug === slug);
export const serviceNumber = (slug) => String(serviceIndex(slug) + 1).padStart(2, '0');
export const servicesInGroup = (group) => SERVICES.filter((s) => s.group === group);
export const servicesIn = (jurisdiction) => SERVICES.filter((s) => s.regions.includes(jurisdiction));
export const jurisdictionBySlug = (slug) => JURISDICTIONS.find((j) => j.slug === slug);

/**
 * The jurisdictions a public page covers, for its structured data (the country targeting signal
 * on every page): a service's regions, the one jurisdiction for its own pages and guides, or the
 * resource's publication scope. Shared sections cover all supported markets.
 * News stories name their own jurisdiction and pass it instead.
 */
export function pageJurisdictions(path = '') {
    const [section, slug] = String(path).split('/').filter(Boolean);
    if (section === 'services' && SERVICE_META[slug]) return SERVICE_META[slug].regions;
    if (section === 'immigration') return slug ? [slug] : IMMIGRATION_SLUGS;
    if (section === 'jurisdictions' && JURISDICTION_SLUGS.includes(slug)) return [slug];
    if (section === 'resources' && slug) return editorialResourceMarkets(slug, JURISDICTION_SLUGS);
    return JURISDICTION_SLUGS;
}

// Home hero carousel, one scene per jurisdiction. Each is a free-licence photo graded toward the brand emerald
// (Pexels 39470846, Unsplash 1755547721816-61eec51b2ebf, Pexels 28056039, Pexels 18656142 (Istanbul, Galata Tower),
// 16693762, 32178196).
// Landscape screens get a wide crop; `ltr`/`rtl` are object-positions that put the landmark in the
// open side of the hero, clear of the copy. Portrait screens get a tall crop with the landmark
// centred and its crown high. Account for both dimensions because object-fit: cover can scale
// an image to fill the hero's height even when the viewport is narrower than the crop.
const heroSet = (name, widths) => widths.map((w) => `/media/${name}-${w}.webp ${w}w`).join(', ');

function heroScene(name, { aspect, wide, portrait, ltr, rtl }) {
    return {
        src: `/media/${name}-1920.webp`,
        srcset: heroSet(name, wide),
        sizes: `max(100vw, ${Math.round(100 * aspect)}svh)`,
        width: 1920,
        height: Math.round(1920 / aspect),
        ltr,
        rtl,
        portrait: { media: '(max-aspect-ratio: 1/1)', srcset: heroSet(`${name}-portrait`, portrait), sizes: 'max(100vw, 60svh)', width: 960, height: 1600 }
    };
}

const WIDE = [1280, 1920, 2560, 3600, 4800];
const TALL = [640, 960, 1280, 1800];

export const HERO_SCENES = {
    'saudi-arabia': heroScene('hero-kingdom', { aspect: 2.55, wide: WIDE, portrait: TALL, ltr: '0% 40%', rtl: '49% 40%' }),
    'united-states': heroScene('hero-new-york', { aspect: 2.55, wide: WIDE, portrait: TALL, ltr: '20% 40%', rtl: '72% 40%' }),
    'united-kingdom': heroScene('hero-london', { aspect: 2.55, wide: WIDE, portrait: TALL, ltr: '59% 40%', rtl: '100% 40%' }),
    turkiye: heroScene('hero-istanbul', { aspect: 2.4, wide: WIDE, portrait: TALL, ltr: '14% 40%', rtl: '86% 40%' }),
    pakistan: heroScene('hero-islamabad', { aspect: 2.4, wide: [1280, 1920, 2560, 3600, 4000], portrait: [640, 960, 1280, 1350], ltr: '0% 40%', rtl: '54% 40%' }),
    'british-virgin-islands': heroScene('hero-tortola', { aspect: 2, wide: [1280, 1920, 2560, 3600, 3944], portrait: [640, 960, 1280, 1775], ltr: '31% 40%', rtl: '0% 40%' })
};

export const OG_IMAGE = { path: '/media/og-bizpath.jpg', width: 1200, height: 630 };

/** A country home page's copy (/en/sa/ ...): content `c` is either language's; slug a jurisdiction. */
export function marketHomeCopy(c, slug) {
    const m = c.home.market;
    const country = m.countryNames?.[slug] || c.jurisdictions[slug].name;
    const fill = (text) => text.replaceAll('{country}', country).replaceAll('{intro}', c.nav.menuItems[slug].text);
    return { title: fill(m.metaTitle), description: fill(m.metaDescription), eyebrow: fill(m.eyebrow), heading: fill(m.title) };
}

/**
 * The questions answered on a home page, shown on the page and marked up as FAQPage: a country home
 * (/en/sa/ ...) answers that country's questions, the global home the first general ones.
 */
export function homeFaqs(c, slug) {
    if (slug) return c.jurisdictions[slug].faqs;
    return c.faqPage.groups.slice(0, 2).flatMap((group) => group.items).slice(0, 6);
}
