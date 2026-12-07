<script setup>
// Home services, as a bento grid on paper: company formation as the large
// "start here" card with a photograph of the selected market, a curated set of services around it (each with
// its line-art icon, one line of copy and its discipline), and a last cell that leads to the
// full catalogue. Numbers and order follow the services page (SERVICES in config).
import { computed } from 'vue';
import { SERVICES, jurisdictionBySlug } from '../../config';
import { useSite } from '../../i18n';
import BpArrow from '../../components/BpArrow.vue';
import BpGlyph from '../../components/BpGlyph.vue';
import BpGrowthStages from '../../components/BpGrowthStages.vue';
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
    // The feature card spans two of four columns from 1024px (half the container, at most 660px)
    // and the whole row below that. `auto` lets browsers that support it use the laid-out width.
    sizes: 'auto, (min-width: 1448px) 660px, (min-width: 1024px) calc(50vw - 64px), 90vw',
    width: 1600,
    height: 1143
};
const photo = computed(() => {
    if (!props.market || props.market === 'saudi-arabia') return RIYADH;
    const { src, tileSrcset, width, height } = jurisdictionBySlug(props.market).image;
    return { src, srcset: tileSrcset, sizes: RIYADH.sizes, width, height };
});
</script>

<template>
    <section class="bp-section hsv" aria-labelledby="home-services-title">
        <div class="bp-container">
            <header class="hsv-header">
                <BpSectionHead title-id="home-services-title" :eyebrow="market ? c.jurisdictions[market].name : copy.eyebrow" :title="copy.title" :lead="copy.lead" />
                <BpMarketSelect v-model="selectedMarket" class="hsv-market" />
            </header>

            <BpGrowthStages />

            <ul v-reveal.children="{ y: 24, stagger: 0.06 }" class="hsv-grid" role="list">
                <!-- Start here: company formation -->
                <li class="hsv-cell hsv-cell--feature">
                    <RouterLink :to="serviceTarget(featured.slug)" class="hsv-feature" :aria-label="featured.title">
                        <span class="hsv-feature__media">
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
                        </span>
                        <span class="hsv-feature__copy">
                            <span class="hsv-start">{{ copy.start }}</span>
                            <span class="hsv-feature__title">{{ featured.title }}</span>
                            <span class="hsv-feature__text">{{ copy.featuredLead }}</span>
                            <span class="hsv-feature__cta">{{ copy.featuredCta }} <BpArrow class="hsv-arrow" :size="16" /></span>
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

/* Featured: company formation, with its own image and reading surfaces. */
.hsv-feature {
    display: flex;
    flex-direction: column;
    min-width: 0;
    color: var(--ink);
}

.hsv-feature__media {
    position: relative;
    flex: 1;
    min-height: clamp(190px, 27vw, 340px);
    overflow: hidden;
    background: var(--paper-2);
}

.hsv-feature__photo {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 40%;
}

@media (prefers-reduced-motion: no-preference) {
    .hsv-feature__photo {
        transition: transform 0.8s var(--ease-out);
    }

    .hsv-feature:hover .hsv-feature__photo {
        transform: scale(1.04);
    }
}

.hsv-start {
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--em-700);
}

.hsv-feature__copy {
    display: grid;
    gap: 12px;
    padding: clamp(24px, 3vw, 40px);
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
    color: var(--ink-2);
}

.hsv-feature__cta {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    margin-top: 4px;
    font-size: 0.95rem;
    font-weight: 600;
    color: var(--em-700);
}

.hsv-feature__cta .hsv-arrow {
    margin-top: 0;
    color: inherit;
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

.hsv-card--all {
    background: var(--paper);
}

.hsv-card--all:hover,
.hsv-card--all:focus-visible {
    background: var(--paper-2);
}

.hsv-card--all .hsv-card__copy {
    margin-top: 0;
}

@media (max-width: 639px) {
    .hsv-header {
        margin-block-end: 28px;
    }

    .hsv-market {
        margin-block-start: 18px;
    }

    .hsv-market :deep(.bp-market-select__field) {
        inline-size: 100%;
    }

    .hsv-card {
        display: grid;
        grid-template-columns: 36px minmax(0, 1fr) auto;
        min-height: 0;
        gap: 4px 12px;
        padding: 16px;
    }

    .hsv-card .hsv-top {
        display: contents;
    }

    .hsv-card .hsv-icon {
        grid-column: 1;
        grid-row: 1;
        width: 36px;
        margin: 0;
    }

    .hsv-card .hsv-arrow {
        grid-column: 3;
        grid-row: 1;
    }

    .hsv-card .hsv-card__copy {
        grid-column: 2;
        grid-row: 1;
        gap: 4px;
        margin: 0;
    }

    .hsv-card__title {
        font-size: 1.0625rem;
    }

    .hsv-meta {
        grid-column: 2;
    }

    .hsv-card--all {
        grid-template-columns: minmax(0, 1fr);
        gap: 10px;
    }

    .hsv-card--all .hsv-card__copy {
        grid-column: 1;
    }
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
