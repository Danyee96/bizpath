<script setup>
// A quiet band of trust right after the hero: the government agencies BizPath files with on
// clients' behalf, as a row of monochrome marks on the same paper as the services below.
// It follows the hero:
// as the hero's photograph moves to another jurisdiction, the heading and marks crossfade to
// that jurisdiction's agencies. All the sets share one grid cell, so the band keeps the height
// of the tallest and the page below never shifts. The full list lives on the authorities page.
import { computed, reactive } from 'vue';
import { useSite } from '../../i18n';
import { JURISDICTIONS } from '../../config';
import { heroJurisdiction } from '../../heroScene';
import BpArrow from '../../components/BpArrow.vue';

const { c, lp } = useSite();
const copy = computed(() => c.value.home.agencies);

// Artwork per agency. `h` is the mark's height in px at full size: it evens out the optical
// weight of wide bilingual lockups, seals and compact marks so each row reads as one line.
// `tonal` marks seals and artwork drawn on a solid ground (a white page, a filled disc or shield):
// as a flat silhouette they would read as a blank shape, so they keep their inner detail as tones
// (see .hag-mark img.is-tonal).
const A = '/media/authorities/';
const LOGOS = {
    MISA: { src: A + 'misa-logo.svg', h: 74 },
    MC: { src: A + 'mc-emblem.svg', h: 54 },
    ZATCA: { src: A + 'zatca-logo.svg', h: 54 },
    SBC: { src: A + 'sbc-logo.svg', h: 46 },
    HRSD: { src: A + 'hrsd.png', h: 70 },
    Qiwa: { src: A + 'qiwa.svg', h: 58 },
    GOSI: { src: A + 'gosi.png', h: 44, tonal: true },
    Muqeem: { src: A + 'muqeem.svg', h: 46 },
    SPL: { src: A + 'spl.svg', h: 56 },
    IRS: { src: A + 'irs.svg', h: 52, tonal: true },
    WYSOS: { src: A + 'secretary-of-state-wy.jpg', h: 76, tonal: true },
    FinCEN: { src: A + 'fincen-official.png', h: 76, tonal: true },
    CH: { src: A + 'companies-house.svg', h: 76 },
    HMRC: { src: A + 'hmrc.png', h: 68 },
    SECP: { src: A + 'secp.png', h: 76, tonal: true },
    FBR: { src: A + 'fbr-mark.png', h: 60 },
    BOI: { src: A + 'boi.png', h: 72, tonal: true },
    FSC: { src: A + 'fsc.png', h: 76, tonal: true },
    ROCA: { src: A + 'roca.png', h: 76, tonal: true }
};

// A mark whose file fails to load drops out of its row instead of showing a broken image.
const failed = reactive(new Set());

const sets = computed(() =>
    JURISDICTIONS.map(({ slug }) => {
        const set = copy.value.sets[slug];
        if (!set) return null;
        // Agencies without a logo file appear as a wordmark: the acronym in the name, e.g. "(MERSİS)".
        const items = set.items
            .filter((i) => !failed.has(i.key))
            .map((i) => (LOGOS[i.key] ? { ...i, ...LOGOS[i.key] } : { ...i, wordmark: i.name.match(/\(([^)]+)\)/)?.[1] || i.key }));
        return { slug, title: set.title, items, captioned: items.some((i) => i.caption) };
    }).filter(Boolean)
);
const active = computed(() => (sets.value.some((s) => s.slug === heroJurisdiction.value) ? heroJurisdiction.value : sets.value[0]?.slug));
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
                    <ul class="hag-list" role="list">
                        <li v-for="(item, i) in set.items" :key="item.key" class="hag-item" :style="{ '--i': i }">
                            <span class="hag-mark">
                                <span v-if="item.wordmark" class="hag-wordmark" :title="item.name">{{ item.wordmark }}</span>
                                <img
                                    v-else
                                    :src="item.src"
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

/* Phones and tablets: logo-only sets wrap in centred rows, so wide lockups and compact emblems
   share lines; captioned sets keep two columns so captions line up. Wider screens: one row,
   spread edge to edge for a full set, gathered in the middle for a short one. */
.hag-list {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: start;
    gap: 28px 20px;
    margin-top: clamp(24px, 2.6vw, 40px);
}

.hag-set.is-captioned .hag-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    justify-items: center;
}

@media (min-width: 1024px) {
    .hag-list,
    .hag-set.is-captioned .hag-list {
        display: flex;
        flex-wrap: nowrap;
        justify-content: space-between;
        gap: clamp(16px, 1.8vw, 32px);
    }
    .hag-set.is-few .hag-list {
        justify-content: center;
        gap: clamp(56px, 8vw, 120px);
    }
}

/* Marks rise in one after another as their set arrives */
.hag-item {
    display: grid;
    justify-items: center;
    gap: 12px;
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
    filter: brightness(0);
    opacity: 0.58;
    transition: opacity 0.5s var(--ease-out);
}

/* Multiply lets the paper show through white backdrops while preserving the seals' details. */
.hag-mark img.is-tonal {
    filter: grayscale(1) contrast(1.2);
    mix-blend-mode: multiply;
}

.hag-mark img:hover {
    opacity: 1;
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

@media (prefers-reduced-motion: reduce) {
    .hag-set,
    .hag-set.is-active,
    .hag-item {
        transition: none;
    }
}
</style>
