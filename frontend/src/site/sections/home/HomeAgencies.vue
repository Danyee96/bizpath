<script setup>
// A quiet band of trust right after the hero: the government agencies BizPath files with on
// clients' behalf, as a row of marks in their original colours on the same paper as the services below.
// The heading and marks follow the market selected in the hero.
// All the sets share one grid cell, so the band keeps the height
// of the tallest and the page below never shifts. The full list lives on the authorities page.
import { computed, reactive } from 'vue';
import { useSite } from '../../i18n';
import { JURISDICTIONS } from '../../config';
import BpArrow from '../../components/BpArrow.vue';

const props = defineProps({ market: { type: String, default: null } });
const { c, lp } = useSite();
const copy = computed(() => c.value.home.agencies);

// Artwork per agency. `h` is the mark's height in px at full size: it evens out the optical
// weight of wide bilingual lockups, seals and compact marks so each row reads as one line.
// `tonal` marks artwork drawn on a white ground, which is blended into the paper
// (see .hag-mark img.is-tonal). Raster marks come as a 76px and a 152px WebP (the tallest a mark
// is drawn is 76 units, under 66px); the Delaware seal is a raster of its 340 KB SVG.
const A = '/media/authorities/';
// A raster mark as a 76px file for standard screens and a 152px one for high-density screens.
const raster = (name) => ({ src: `${A}${name}-76.webp`, srcset: `${A}${name}-76.webp 1x, ${A}${name}.webp 2x` });
const LOGOS = {
    MISA: { src: A + 'misa-logo.svg', h: 74 },
    MC: { src: A + 'mc-emblem.svg', h: 54 },
    ZATCA: { src: A + 'zatca-logo.svg', h: 54 },
    SBC: { src: A + 'sbc-logo.svg', h: 46 },
    HRSD: { ...raster('hrsd'), h: 70 },
    Qiwa: { src: A + 'qiwa.svg', h: 58 },
    GOSI: { src: A + 'gosi.svg', h: 40 },
    Muqeem: { src: A + 'muqeem.svg', h: 46 },
    SPL: { src: A + 'spl.svg', h: 56 },
    IRS: { src: A + 'irs.svg', h: 52, tonal: true },
    WYSOS: { ...raster('wyoming-seal'), h: 76 },
    FinCEN: { ...raster('fincen-seal'), h: 76 },
    DEDOC: { ...raster('delaware-seal'), h: 76 },
    USCIS: { src: A + 'uscis.svg', h: 52 },
    CH: { src: A + 'companies-house.svg', h: 76 },
    HMRC: { src: A + 'hmrc.svg', h: 66 },
    ICO: { src: A + 'ico.svg', h: 54 },
    FCA: { src: A + 'fca.svg', h: 44 },
    MERSIS: { src: A + 'mersis.svg', h: 76 },
    GIB: { src: A + 'gib.svg', h: 46 },
    SGK: { src: A + 'sgk.svg', h: 60 },
    CSGB: { src: A + 'csgb.svg', h: 76 },
    YO: { src: A + 'invest-turkiye.svg', h: 50 },
    GOC: { ...raster('goc-idaresi'), h: 76 },
    SECP: { ...raster('secp'), h: 76 },
    FBR: { src: A + 'fbr-mark.webp', h: 60 },
    BOI: { ...raster('boi'), h: 72, tonal: true },
    SBP: { src: A + 'sbp.svg', h: 76 },
    TDAP: { ...raster('tdap'), h: 76 },
    FSC: { ...raster('fsc'), h: 76 },
    ROCA: { ...raster('roca'), h: 76, tonal: true },
    GVI: { src: A + 'bvi-government.svg', h: 76 }
};

// A mark whose file fails to load drops out of its row instead of showing a broken image.
const failed = reactive(new Set());
const SCROLL_MIN = 6;

const sets = computed(() =>
    JURISDICTIONS.map(({ slug }) => {
        const set = copy.value.sets[slug];
        if (!set) return null;
        // Agencies without a logo file appear as a wordmark: the acronym in the name, e.g. "(MERSİS)".
        const items = set.items
            .filter((i) => !failed.has(i.key))
            .map((i) => (LOGOS[i.key] ? { ...i, ...LOGOS[i.key] } : { ...i, wordmark: i.name.match(/\(([^)]+)\)/)?.[1] || i.key }));
        // Long lists drift as a ribbon (repeated to fill it); short ones sit still, centred, each mark
        // shown once, so a market with a few agencies never shows the same logo twice in a row.
        const scrolls = items.length >= SCROLL_MIN;
        const repeats = scrolls ? Math.max(1, Math.ceil(8 / items.length)) : 1;
        const marqueeItems = Array.from({ length: repeats }, (_, repeat) => items.map((item) => ({ ...item, repeat }))).flat();
        return { slug, title: set.title, items, marqueeItems, scrolls, captioned: items.some((i) => i.caption) };
    }).filter(Boolean)
);
const active = computed(() => (sets.value.some((s) => s.slug === props.market) ? props.market : sets.value[0]?.slug));
</script>

<template>
    <section class="hag" aria-labelledby="home-agencies-title">
        <div v-reveal class="bp-container">
            <!-- Heading (follows the hero's jurisdiction) with a constant note under it -->
            <header class="hag-head">
                <div class="hag-stage">
                    <component
                        :is="set.slug === active ? 'h2' : 'p'"
                        v-for="set in sets"
                        :id="set.slug === active ? 'home-agencies-title' : undefined"
                        :key="set.slug"
                        class="hag-set hag-title"
                        :class="{ 'is-active': set.slug === active }"
                        :aria-hidden="set.slug === active ? undefined : 'true'"
                    >
                        {{ set.title }}
                    </component>
                </div>
                <p class="hag-note">
                    {{ copy.note }}
                    <RouterLink :to="lp('authorities')" class="hag-more">{{ copy.more }}<BpArrow :size="12" /></RouterLink>
                </p>
            </header>

            <div class="hag-stage">
                <div
                    v-for="set in sets"
                    :key="set.slug"
                    class="hag-set"
                    :class="{ 'is-active': set.slug === active, 'is-few': set.items.length < 4, 'is-captioned': set.captioned }"
                    :aria-hidden="set.slug === active ? undefined : 'true'"
                >
                    <div class="hag-marquee" :class="{ 'is-static': !set.scrolls }">
                        <div class="hag-track" :style="{ '--duration': `${Math.max(34, set.marqueeItems.length * 4.5)}s` }">
                            <ul v-for="group in set.scrolls ? 2 : 1" :key="group" class="hag-list" role="list" :aria-hidden="group === 2 ? 'true' : undefined">
                                <li
                                    v-for="(item, i) in set.marqueeItems"
                                    :key="`${item.key}-${item.repeat}`"
                                    class="hag-item"
                                    :style="{ '--i': i }"
                                    :aria-hidden="group === 2 || item.repeat > 0 ? 'true' : undefined"
                                >
                                    <span class="hag-mark">
                                        <span v-if="item.wordmark" class="hag-wordmark" :title="item.name">{{ item.wordmark }}</span>
                                        <img
                                            v-else
                                            :src="item.src"
                                            :srcset="item.srcset"
                                            :alt="item.caption ? '' : item.name"
                                            :title="item.name"
                                            :class="{ 'is-tonal': item.tonal }"
                                            :style="{ '--h': item.h }"
                                            loading="lazy"
                                            decoding="async"
                                            @error="failed.add(item.key)"
                                        />
                                    </span>
                                    <span v-if="item.caption" class="hag-caption">{{ item.caption }}</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
.hag {
    /* Size of one unit of a mark's `h`: fixed on small screens, tied to the viewport on wide ones
       so a full row (nine Saudi marks) always fits on one line */
    --hag-unit: 0.66px;
    border-block-end: 1px solid var(--line);
    padding-block: clamp(36px, 4vw, 60px);
}

@media (min-width: 640px) {
    .hag {
        --hag-unit: 0.72px;
    }
}

@media (min-width: 1024px) {
    .hag {
        --hag-unit: min(0.86px, 0.062vw);
    }
}

/* All sets stack in one cell: the band is as tall as the tallest set, so it never jumps */
.hag-stage {
    display: grid;
}

.hag-set {
    grid-area: 1 / 1;
    visibility: hidden;
    opacity: 0;
    transition:
        opacity 0.45s var(--ease-out),
        visibility 0s linear 0.45s;
}

.hag-set.is-active {
    visibility: visible;
    opacity: 1;
    transition: opacity 0.7s var(--ease-out) 0.15s;
}

/* A set shorter than the tallest (no captions) sits in the middle of the band, not at its top */
.hag-stage > div.hag-set {
    align-self: center;
    min-width: 0;
}

.hag-title {
    text-align: center;
    font-size: clamp(0.8rem, 1.1vw, 1rem);
    font-weight: 500;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--ink-2);
    text-wrap: balance;
}

html[lang='ar'] .hag-title {
    letter-spacing: 0;
    text-transform: none;
    font-size: clamp(1rem, 1.4vw, 1.2rem);
}

/* A masked viewport and two identical groups make one unbroken, softly fading logo ribbon. */
.hag-marquee {
    --edge-fade: clamp(18px, 5vw, 72px);
    width: 100%;
    max-width: 100%;
    overflow: hidden;
    margin-top: clamp(24px, 2.6vw, 40px);
    -webkit-mask-image: linear-gradient(to right, transparent, #000 var(--edge-fade), #000 calc(100% - var(--edge-fade)), transparent);
    mask-image: linear-gradient(to right, transparent, #000 var(--edge-fade), #000 calc(100% - var(--edge-fade)), transparent);
}

.hag-track {
    display: flex;
    width: max-content;
    animation: hag-drift var(--duration) linear infinite;
    will-change: transform;
}

html[dir='rtl'] .hag-track {
    animation-direction: reverse;
}

.hag-marquee:hover .hag-track,
.hag-marquee:focus-within .hag-track {
    animation-play-state: paused;
}

.hag-list {
    display: flex;
    flex: none;
    align-items: start;
    gap: clamp(38px, 5vw, 80px);
    padding-inline-end: clamp(38px, 5vw, 80px);
}

/* Marks rise in one after another as their set arrives */
.hag-item {
    display: grid;
    justify-items: center;
    gap: 12px;
    flex: none;
    min-width: 0;
    max-width: 100%;
    transform: translateY(10px);
    transition: transform 0.8s var(--ease-out) calc(0.15s + var(--i) * 0.06s);
}

.hag-set.is-active .hag-item {
    transform: none;
}

/* Every mark sits in a box of the row's full height, so captions line up underneath */
.hag-mark {
    display: grid;
    place-items: center;
    max-width: 100%;
    height: calc(76 * var(--hag-unit));
}

.hag-mark img {
    display: block;
    width: auto;
    max-width: 100%;
    height: calc(var(--h) * var(--hag-unit));
    object-fit: contain;
}

/* Marks keep their original colours. Multiply lets the paper show through the white backdrops
   of seals and photographed marks so they don't sit in white boxes. */
.hag-mark img.is-tonal {
    mix-blend-mode: multiply;
}

.hag-wordmark {
    font-family: 'Inter', sans-serif;
    font-size: calc(40 * var(--hag-unit));
    font-weight: 700;
    letter-spacing: 0.04em;
    line-height: 1;
    color: var(--ink-2, var(--ink));
    opacity: 0.78;
}

.hag-caption {
    max-width: 14rem;
    text-align: center;
    font-size: 0.78rem;
    font-weight: 500;
    line-height: 1.4;
    color: var(--ink-3);
}

/* Under the heading: a constant note (it doesn't change with the jurisdiction) */
.hag-head {
    display: grid;
    justify-items: center;
    gap: 12px;
}

.hag-note {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 4px 10px;
    text-align: center;
    font-size: 0.82rem;
    line-height: 1.5;
    color: var(--ink-3);
}

.hag-more {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-weight: 600;
    color: var(--em-700);
    white-space: nowrap;
}

.hag-more :deep(svg) {
    transform: scaleX(var(--dir));
    transition: transform 0.4s var(--ease-out);
}

.hag-more:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
}

.hag-more:hover :deep(svg) {
    transform: translateX(calc(3px * var(--dir))) scaleX(var(--dir));
}

/* A short list: one still, centred row that wraps on narrow screens */
.hag-marquee.is-static {
    -webkit-mask-image: none;
    mask-image: none;
}

.hag-marquee.is-static .hag-track {
    width: 100%;
    animation: none;
    justify-content: center;
}

.hag-marquee.is-static .hag-list {
    flex: 1 1 auto;
    flex-wrap: wrap;
    justify-content: center;
    row-gap: 28px;
    padding-inline-end: 0;
}

@keyframes hag-drift {
    from {
        transform: translate3d(0, 0, 0);
    }
    to {
        transform: translate3d(-50%, 0, 0);
    }
}

@media (prefers-reduced-motion: reduce) {
    .hag-set,
    .hag-set.is-active,
    .hag-item {
        transition: none;
    }

    .hag-track {
        animation: none;
        transform: none;
    }
}
</style>
