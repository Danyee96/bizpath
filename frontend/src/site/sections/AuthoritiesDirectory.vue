<script setup>
// The government authorities and registries BizPath deals with on clients' behalf, laid out as a
// static directory: each authority's mark, name and what it handles, filterable by jurisdiction.
import { computed, nextTick, reactive, ref, useId } from 'vue';
import { useSite } from '../i18n';
import { JURISDICTIONS } from '../config';
import { gsap, reducedMotion, refreshTriggers } from '../motion';
import BpSectionHead from '../components/BpSectionHead.vue';

const { c, isRtl } = useSite();
const a = computed(() => c.value.authoritiesPage);

// A raster mark as a 76px file for standard screens and a 152px one for high-density screens.
const raster = (name) => ({ src: `/media/authorities/${name}-76.webp`, srcset: `/media/authorities/${name}-76.webp 1x, /media/authorities/${name}.webp 2x` });

// Keyed by the authority's English abbreviation. The English content stores it in `mark` and the
// Arabic content in `name`, so lookups try both. `wide` gives horizontal wordmarks a wider badge;
// `src: null` means no official artwork is on file yet and a monogram is shown instead.
const LOGOS = {
    MISA: raster('misa'),
    MC: { src: '/media/authorities/mc-emblem.svg' },
    SBC: { src: '/media/authorities/sbc-emblem.svg' },
    ZATCA: raster('zatca'),
    HRSD: raster('hrsd'),
    Qiwa: { src: '/media/authorities/qiwa.svg' },
    GOSI: { src: '/media/authorities/gosi.svg', wide: true },
    Muqeem: { src: '/media/authorities/muqeem.svg', wide: true },
    SPL: { src: '/media/authorities/spl.svg' },
    IRS: { src: '/media/authorities/irs.svg', wide: true },
    'Secretary of State': raster('wyoming-seal'),
    FinCEN: raster('fincen-seal'),
    'Companies House': { src: '/media/authorities/companies-house.svg' },
    HMRC: { src: '/media/authorities/hmrc.svg', wide: true },
    MERSİS: { src: '/media/authorities/mersis.svg' },
    GİB: { src: '/media/authorities/gib.svg', wide: true },
    SGK: { src: '/media/authorities/sgk.svg', wide: true },
    ÇSGB: { src: '/media/authorities/csgb.svg' },
    SECP: raster('secp'),
    FBR: { src: '/media/authorities/fbr-mark.webp', wide: true },
    BOI: raster('boi'),
    SBP: { src: '/media/authorities/sbp.svg' },
    FSC: raster('fsc'),
    ROCA: raster('roca')
};

// Logos that failed to load fall back to their monogram instead of a broken image.
const failed = reactive(new Set());

const items = computed(() =>
    a.value.items.map((item) => {
        const key = [item.mark, item.name].find((k) => Object.hasOwn(LOGOS, k)) ?? item.mark;
        const logo = LOGOS[key] ?? {};
        return {
            key,
            code: item.code,
            abbr: key,
            title: isRtl.value ? item.mark : item.name,
            role: item.role,
            logo: failed.has(key) ? null : logo.src,
            logoSrcset: logo.srcset,
            wide: Boolean(logo.wide)
        };
    })
);

// One filter per jurisdiction that has authorities listed, in the site's jurisdiction order.
const filters = computed(() => [
    { code: '', label: a.value.all, count: items.value.length },
    ...JURISDICTIONS.map((j) => ({
        code: j.code,
        label: c.value.jurisdictions[j.slug].name,
        count: items.value.filter((i) => i.code === j.code).length
    })).filter((f) => f.count)
]);

const uid = useId();
const grid = ref(null);
const active = ref('');

async function choose(code) {
    if (code === active.value) return;
    active.value = code;
    await nextTick();
    // The section changes height, so everything pinned or triggered below it must re-measure.
    refreshTriggers();
    if (reducedMotion() || !grid.value) return;
    const shown = Array.from(grid.value.children).filter((el) => el.style.display !== 'none');
    gsap.fromTo(shown, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.035, overwrite: true });
}
</script>

<template>
    <section class="ha" :aria-labelledby="`${uid}-title`">
        <div class="bp-container">
            <div class="ha-head">
                <BpSectionHead :eyebrow="a.eyebrow" :title="a.title" :title-id="`${uid}-title`" />
                <p v-reveal="0.15" class="bp-lead ha-lead">{{ a.lead }}</p>
            </div>

            <div v-reveal="{ y: 20, delay: 0.1 }" class="ha-filters" role="group" :aria-label="a.filterLabel">
                <button
                    v-for="f in filters"
                    :key="f.code || 'all'"
                    type="button"
                    class="ha-filter"
                    :aria-pressed="active === f.code"
                    :aria-controls="`${uid}-grid`"
                    @click="choose(f.code)"
                >
                    {{ f.label }}<span class="ha-filter__count bp-num">{{ f.count }}</span>
                </button>
            </div>

            <ul :id="`${uid}-grid`" ref="grid" v-reveal.children="{ y: 24, stagger: 0.04 }" class="ha-grid">
                <li v-for="item in items" v-show="!active || item.code === active" :key="item.key" class="ha-card">
                    <div class="ha-card__top">
                        <span class="ha-badge" :class="{ 'is-wide': item.wide }" aria-hidden="true">
                            <img v-if="item.logo" :src="item.logo" :srcset="item.logoSrcset" alt="" loading="lazy" decoding="async" draggable="false" @error="failed.add(item.key)" />
                            <span v-else class="ha-badge__monogram">{{ item.abbr }}</span>
                        </span>
                        <span class="ha-card__code">{{ item.code }}</span>
                    </div>
                    <div class="ha-card__body">
                        <span class="ha-card__abbr bp-ltr">{{ item.abbr }}</span>
                        <h3 class="ha-card__title">{{ item.title }}</h3>
                        <p class="ha-card__role">{{ item.role }}</p>
                    </div>
                </li>
            </ul>

            <p v-reveal class="ha-note">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <circle cx="8" cy="8" r="6.6" stroke="currentColor" stroke-width="1.2" />
                    <path d="M8 7.2v4M8 4.8v.1" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
                </svg>
                {{ a.note }}
            </p>
        </div>
    </section>
</template>

<style scoped>
.ha {
    position: relative;
    padding-block: clamp(88px, 10vw, 144px) clamp(72px, 8vw, 112px);
    background: var(--paper);
    border-bottom: 1px solid var(--line);
}

/* ---------- Head ---------- */
.ha-head {
    display: grid;
    gap: 24px;
}

@media (min-width: 1024px) {
    .ha-head {
        grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
        align-items: end;
        gap: clamp(40px, 6vw, 112px);
    }
}

.ha-lead {
    max-width: 34rem;
    font-size: clamp(1.05rem, 1.3vw, 1.2rem);
}

/* ---------- Filters ---------- */
.ha-filters {
    display: flex;
    gap: 8px;
    margin-top: clamp(40px, 5vw, 64px);
    margin-inline: calc(-1 * var(--gutter));
    padding-inline: var(--gutter);
    padding-block: 2px 6px;
    overflow-x: auto;
    scrollbar-width: none;
}

.ha-filters::-webkit-scrollbar {
    display: none;
}

@media (min-width: 768px) {
    .ha-filters {
        flex-wrap: wrap;
        margin-inline: 0;
        padding-inline: 0;
        overflow: visible;
    }
}

.ha-filter {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-height: 40px;
    padding: 8px 12px 8px 16px;
    border: 1px solid var(--line-strong);
    border-radius: 999px;
    background: #fff;
    color: var(--ink-2);
    font: inherit;
    font-size: 0.88rem;
    font-weight: 500;
    white-space: nowrap;
    cursor: pointer;
    transition:
        background-color 0.3s var(--ease-out),
        border-color 0.3s var(--ease-out),
        color 0.3s var(--ease-out);
}

html[dir='rtl'] .ha-filter {
    padding: 8px 16px 8px 12px;
}

/* Same selected state as the other filter chips (button.bp-chip in styles/site.css). */
.ha-filter:hover {
    border-color: var(--button-brand-outline);
    color: var(--button-brand-outline);
}

.ha-filter[aria-pressed='true'] {
    background: var(--button-brand-bg);
    border-color: var(--button-brand-bg);
    color: var(--button-brand-text);
}

.ha-filter:focus-visible {
    outline: 2px solid var(--button-brand-focus);
    outline-offset: 3px;
}

.ha-filter__count {
    display: inline-grid;
    place-items: center;
    min-width: 22px;
    height: 22px;
    padding-inline: 6px;
    border-radius: 999px;
    background: var(--paper-2);
    font-family: 'Inter', sans-serif;
    font-size: 0.72rem;
    font-weight: 600;
    color: var(--ink-3);
    transition:
        background-color 0.3s var(--ease-out),
        color 0.3s var(--ease-out);
}

.ha-filter[aria-pressed='true'] .ha-filter__count {
    background: color-mix(in srgb, var(--button-brand-text) 10%, transparent);
    color: var(--button-brand-text);
}

/* ---------- Directory ---------- */
.ha-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 228px), 1fr));
    gap: 12px;
    margin-top: 20px;
}

/* Phones: two swipeable rows instead of a very long column */
@media (max-width: 639px) {
    .ha-grid {
        grid-template-columns: none;
        grid-template-rows: repeat(2, auto);
        grid-auto-flow: column;
        grid-auto-columns: 78%;
        overflow-x: auto;
        scroll-snap-type: x mandatory;
        scroll-padding-inline: var(--gutter);
        scrollbar-width: none;
        margin-inline: calc(-1 * var(--gutter));
        padding-inline: var(--gutter);
    }
    .ha-grid::-webkit-scrollbar {
        display: none;
    }
    .ha-card {
        scroll-snap-align: start;
    }
}

.ha-card {
    display: grid;
    grid-template-rows: auto 1fr;
    gap: 16px;
    padding: 18px 18px 20px;
    border: 1px solid var(--line);
    border-radius: 18px;
    background: #fff;
    box-shadow: 0 1px 2px rgba(15, 21, 18, 0.03);
    transition:
        border-color 0.35s var(--ease-out),
        box-shadow 0.35s var(--ease-out);
}

.ha-card:hover {
    border-color: var(--line-strong);
    box-shadow: 0 14px 34px -18px rgba(15, 21, 18, 0.18);
}

.ha-card__top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
}

.ha-badge {
    flex: none;
    display: grid;
    place-items: center;
    width: 48px;
    height: 48px;
    padding: 6px;
    border: 1px solid var(--line);
    border-radius: 12px;
    background: #fff;
}

/* Horizontal wordmarks (IRS, Muqeem, FBR) need more width to stay legible */
.ha-badge.is-wide {
    width: 76px;
}

.ha-badge img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
    user-select: none;
}

.ha-badge__monogram {
    font-family: 'Inter', sans-serif;
    font-size: 0.8rem;
    font-weight: 800;
    letter-spacing: 0.04em;
    color: var(--em-700);
}

.ha-card__code {
    padding: 4px 9px;
    border-radius: 999px;
    background: var(--paper-2);
    font-family: 'Inter', sans-serif;
    font-size: 0.66rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    color: var(--ink-3);
}

.ha-card__body {
    display: grid;
    align-content: start;
    gap: 5px;
}

.ha-card__abbr {
    justify-self: start;
    font-family: 'Inter', sans-serif;
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--gold-700);
}

.ha-card__title {
    font-size: 1rem;
    font-weight: 600;
    line-height: 1.35;
    letter-spacing: -0.01em;
    color: var(--ink);
    text-wrap: balance;
}

.ha-card__role {
    font-size: 0.85rem;
    line-height: 1.5;
    color: var(--ink-3);
    text-wrap: pretty;
}

html[lang='ar'] .ha-card__title {
    letter-spacing: 0;
    line-height: 1.6;
}

html[lang='ar'] .ha-card__role {
    font-size: 0.9rem;
    line-height: 1.75;
}

/* ---------- Note ---------- */
.ha-note {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    margin-top: clamp(28px, 3.5vw, 40px);
    max-width: 48rem;
    font-size: 0.8rem;
    line-height: 1.55;
    color: var(--ink-3);
}

.ha-note svg {
    flex: none;
    margin-top: 0.2em;
}
</style>
