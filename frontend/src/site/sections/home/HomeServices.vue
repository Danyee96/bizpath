<script setup>
// Home services, as a bento grid on paper: company formation as the large
// "start here" card over a photograph of Riyadh, a curated set of services around it (each with
// its line-art icon, one line of copy and its discipline), and a last cell that leads to the
// full catalogue. Numbers and order follow the services page (SERVICES in config).
import { computed } from 'vue';
import { SERVICES, jurisdictionBySlug } from '../../config';
import { useSite } from '../../i18n';
import BpArrow from '../../components/BpArrow.vue';
import BpGlyph from '../../components/BpGlyph.vue';
import BpMarketSelect from '../../components/BpMarketSelect.vue';
import BpSectionHead from '../../components/BpSectionHead.vue';

const props = defineProps({ market: { type: String, default: null } });
const emit = defineEmits(['select-market']);
const { c, lp } = useSite();
const copy = computed(() => c.value.home.services);
const selectedMarket = computed({
    get: () => props.market ?? '',
    set: (value) => emit('select-market', value)
});

const FEATURED = 'company-formation';
// Beside the featured card (2 × 2), then along the bottom row before "All services".
const HIGHLIGHTS = ['premium-residency', 'vendor-registration', 'accounting', 'zakat-tax', 'payroll-hr', 'gro-pro-services', 'iso-certification'];

const bySlug = Object.fromEntries(SERVICES.map((s) => [s.slug, s]));
const catalogue = computed(() => (props.market ? SERVICES.filter((service) => service.regions.includes(props.market)) : SERVICES));
const highlights = computed(() => {
    if (!props.market) return HIGHLIGHTS;
    const offered = catalogue.value.filter((service) => service.slug !== FEATURED && !service.soon).map(({ slug }) => slug);
    return [...new Set([...HIGHLIGHTS.filter((slug) => offered.includes(slug)), ...offered])].slice(0, HIGHLIGHTS.length);
});
const featured = computed(() => {
    const s = bySlug[FEATURED];
    return { ...s, title: c.value.services[s.slug]?.title, group: c.value.serviceGroups?.[s.group]?.title };
});
const cells = computed(() =>
    highlights.value.filter((slug) => bySlug[slug] && c.value.services[slug]).map((slug) => {
        const s = bySlug[slug];
        return { ...s, title: c.value.services[slug].title, short: c.value.services[slug].short, group: c.value.serviceGroups?.[s.group]?.title };
    })
);
const remaining = computed(() => catalogue.value.length - 1 - cells.value.length);
const allText = computed(() => (props.market
    ? copy.value.marketText
    : copy.value.allText.replace('{n}', String(remaining.value))));
const catalogueTarget = computed(() => ({ path: lp('services'), query: { in: props.market ?? undefined } }));
const serviceTarget = (slug) => ({ path: lp('services/' + slug), query: { jurisdiction: props.market ?? undefined } });

const RIYADH = {
    src: '/media/services-feature-riyadh-1200.webp',
    srcset: '/media/services-feature-riyadh-800.webp 800w, /media/services-feature-riyadh-1200.webp 1200w, /media/services-feature-riyadh-1600.webp 1600w',
    sizes: '(min-width: 1024px) 50vw, 100vw',
    width: 1600,
    height: 1143
};
const photo = computed(() => {
    if (!props.market || props.market === 'saudi-arabia') return RIYADH;
    const { src, srcset, width, height } = jurisdictionBySlug(props.market).image;
    return { src, srcset, sizes: RIYADH.sizes, width, height };
});
</script>

<template>
    <section class="bp-section hsv" aria-labelledby="home-services-title">
        <div class="bp-container">
            <header class="hsv-header">
                <BpSectionHead title-id="home-services-title" :eyebrow="market ? c.jurisdictions[market].name : copy.eyebrow" :title="copy.title" :lead="copy.lead" />
                <BpMarketSelect v-model="selectedMarket" class="hsv-market" />
            </header>

            <ul v-reveal.children="{ y: 24, stagger: 0.06 }" class="hsv-grid" role="list">
                <!-- Start here: company formation -->
                <li class="hsv-cell hsv-cell--feature">
                    <RouterLink :to="serviceTarget(featured.slug)" class="hsv-feature" :aria-label="featured.title">
                        <img
                            class="hsv-feature__photo"
                            :src="photo.src"
                            :srcset="photo.srcset"
                            :sizes="photo.sizes"
                            :width="photo.width"
                            :height="photo.height"
                            alt=""
                            loading="lazy"
                            decoding="async"
                        />
                        <span class="hsv-top">
                            <span class="hsv-start">{{ copy.start }}</span>
                            <BpArrow class="hsv-arrow" :size="16" />
                        </span>
                        <span class="hsv-feature__copy">
                            <span class="hsv-feature__title">{{ featured.title }}</span>
                            <span class="hsv-feature__text">{{ copy.featuredLead }}</span>
                            <span class="hsv-feature__cta">{{ copy.featuredCta }}</span>
                        </span>
                    </RouterLink>
                </li>

                <!-- Highlights -->
                <li v-for="s in cells" :key="s.slug" class="hsv-cell">
                    <RouterLink :to="serviceTarget(s.slug)" class="hsv-card">
                        <span class="hsv-top">
                            <span class="hsv-icon" aria-hidden="true"><BpGlyph :name="s.glyph" :duration="1.15" :stagger="0.07" :delay="0.2" /></span>
                            <BpArrow class="hsv-arrow" :size="16" />
                        </span>
                        <span class="hsv-card__copy">
                            <span class="hsv-card__title">{{ s.title }}</span>
                            <span class="hsv-card__text">{{ s.short }}</span>
                        </span>
                        <span v-if="s.group" class="hsv-meta">{{ s.group }}</span>
                    </RouterLink>
                </li>

                <!-- The rest of the catalogue -->
                <li class="hsv-cell">
                    <RouterLink :to="catalogueTarget" class="hsv-card hsv-card--all">
                        <span class="hsv-card__copy">
                            <span class="hsv-card__title">{{ copy.allTitle }}</span>
                            <span class="hsv-card__text">{{ allText }}</span>
                        </span>
                        <span class="hsv-all">{{ copy.all }} <BpArrow :size="16" /></span>
                    </RouterLink>
                </li>
            </ul>
        </div>
    </section>
</template>

<style scoped>
.hsv {
    padding-block-start: clamp(56px, 7vw, 104px);
}

/* Header: title on the start side, lead on the end side ------------------- */
.hsv-header {
    margin-block-end: clamp(40px, 5vw, 72px);
}

.hsv-market {
    margin-block-start: 24px;
}

@media (min-width: 1024px) {
    .hsv-header :deep(.bp-head) {
        max-width: none;
        grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
        column-gap: 64px;
    }

    .hsv-header :deep(.bp-eyebrow),
    .hsv-header :deep(.bp-head__title) {
        grid-column: 1;
    }

    .hsv-header :deep(.bp-head__lead) {
        grid-area: 1 / 2 / 3;
        align-self: end;
        justify-self: end;
    }
}

.hsv-header :deep(.bp-head__lead) {
    max-width: 30rem;
}

/* Grid: 1px rules between cells, drawn by the gap over a line-coloured ground */
.hsv-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 1px;
    background: var(--line);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    overflow: hidden;
}

@media (min-width: 640px) {
    .hsv-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .hsv-cell--feature {
        grid-column: 1 / -1;
    }
}

@media (min-width: 1024px) {
    .hsv-grid {
        grid-template-columns: repeat(4, minmax(0, 1fr));
    }
    .hsv-cell--feature {
        grid-column: span 2;
        grid-row: span 2;
    }
}

.hsv-cell {
    display: flex;
    background: #fff;
}

.hsv-cell > a {
    flex: 1;
}

.hsv-cell > a:focus-visible {
    outline-color: var(--em-700);
    outline-offset: -4px;
}

.hsv-cell > .hsv-feature:focus-visible {
    outline-color: var(--gold-300);
}

/* Shared top row: icon or label on the start side, arrow on the end side */
.hsv-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
}

.hsv-arrow {
    flex: none;
    margin-top: 4px;
    color: var(--ink-3);
    transform: scaleX(var(--dir));
    transition:
        color 0.4s var(--ease-out),
        transform 0.5s var(--ease-out);
}

a:hover .hsv-arrow,
a:focus-visible .hsv-arrow {
    color: var(--em-700);
    transform: translateX(calc(4px * var(--dir))) scaleX(var(--dir));
}

/* Featured: company formation over the photograph ------------------------ */
.hsv-feature {
    position: relative;
    isolation: isolate;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 48px;
    min-height: clamp(420px, 52vw, 620px);
    padding: clamp(24px, 3vw, 40px);
    overflow: hidden;
    background: var(--em-950);
    color: var(--on-dark);
}

.hsv-feature .hsv-arrow {
    color: var(--on-dark);
}

.hsv-feature:hover .hsv-arrow,
.hsv-feature:focus-visible .hsv-arrow {
    color: var(--gold-300);
}

.hsv-feature__photo {
    position: absolute;
    inset: 0;
    z-index: -2;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 40%;
    transform: scale(1.02);
    transition: transform 1.4s var(--ease-out);
}

.hsv-feature:hover .hsv-feature__photo {
    transform: scale(1.06);
}

/* Shade: open sky at the top, dark under the copy */
.hsv-feature::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background: linear-gradient(180deg, rgba(2, 26, 20, 0.72) 0%, rgba(2, 26, 20, 0.1) 30%, rgba(2, 26, 20, 0.7) 66%, rgba(2, 26, 20, 0.94) 100%);
}

.hsv-start {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--on-dark);
}

.hsv-start::before {
    content: '';
    width: 7px;
    height: 7px;
    background: var(--gold);
}

html[lang='ar'] .hsv-start {
    letter-spacing: 0;
    text-transform: none;
    font-size: 0.9rem;
}

.hsv-feature__copy {
    display: grid;
    gap: 16px;
    max-width: 34rem;
}

.hsv-feature__title {
    font-size: clamp(2rem, 3.2vw, 2.9rem);
    font-weight: 600;
    line-height: 1.05;
    letter-spacing: -0.03em;
}

html[lang='ar'] .hsv-feature__title {
    letter-spacing: 0;
    line-height: 1.3;
}

.hsv-feature__text {
    font-size: 1.02rem;
    line-height: 1.6;
    color: var(--on-dark-2);
}

.hsv-feature__cta {
    margin-top: 8px;
    font-size: 0.95rem;
    font-weight: 600;
    color: var(--gold-300);
}

/* Service cells --------------------------------------------------------- */
.hsv-card {
    display: flex;
    flex-direction: column;
    gap: 20px;
    min-height: clamp(260px, 22vw, 310px);
    padding: clamp(24px, 2.4vw, 36px);
    color: var(--ink);
    transition: background-color 0.5s var(--ease-out);
}

/* One column on phones: cells size to their content */
@media (max-width: 639px) {
    .hsv-card {
        min-height: 0;
        gap: 28px;
    }
    .hsv-feature {
        min-height: 440px;
    }
}

.hsv-card:hover,
.hsv-card:focus-visible {
    background: var(--paper);
}

.hsv-icon {
    display: block;
    width: 44px;
    margin: -6px;
    color: var(--em-800);
    transform-origin: 50% 56%;
}

@media (prefers-reduced-motion: no-preference) {
    .hsv-icon {
        transition: transform 0.62s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .hsv-card:hover .hsv-icon,
    .hsv-card:focus-visible .hsv-icon {
        transform: translateY(-3px) scale(1.035);
    }
}

.hsv-card__copy {
    display: grid;
    gap: 10px;
    margin-top: auto;
}

.hsv-card__title {
    font-size: 1.22rem;
    font-weight: 600;
    line-height: 1.25;
    letter-spacing: -0.01em;
}

html[lang='ar'] .hsv-card__title {
    letter-spacing: 0;
}

.hsv-card__text {
    font-size: 0.95rem;
    line-height: 1.6;
    color: var(--ink-2);
}

.hsv-meta {
    font-size: 0.8rem;
    color: var(--ink-3);
}

/* A light emerald tint distinguishes the link to the full catalogue. */
.hsv-card--all {
    background: color-mix(in srgb, var(--em-600) 7%, var(--paper));
}

.hsv-card--all:hover,
.hsv-card--all:focus-visible {
    background: color-mix(in srgb, var(--em-600) 12%, var(--paper));
}

.hsv-card--all .hsv-card__copy {
    margin-top: 0;
}

.hsv-all {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    margin-top: auto;
    font-size: 0.95rem;
    font-weight: 600;
    color: var(--em-700);
}

.hsv-all :deep(svg) {
    transform: scaleX(var(--dir));
    transition: transform 0.5s var(--ease-out);
}

.hsv-card--all:hover .hsv-all :deep(svg),
.hsv-card--all:focus-visible .hsv-all :deep(svg) {
    transform: translateX(calc(4px * var(--dir))) scaleX(var(--dir));
}
</style>
