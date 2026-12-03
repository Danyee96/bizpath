<script setup>
// Who we help, in the manner of Apple's product pages: a two-tone headline, a segmented control
// whose white thumb slides to the chosen audience, and one large white tile below it. The tile
// holds the audience's story on one side and a typical path through our services on the other,
// as a list of rows with a chevron (each row opens that service).
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, useId, watch } from 'vue';
import { useSite } from '../../i18n';
import { SERVICES } from '../../config';
import { gsap, reducedMotion } from '../../motion';
import BpButton from '../../components/BpButton.vue';
import BpGlyph from '../../components/BpGlyph.vue';
import BpStatementHead from '../../components/BpStatementHead.vue';

defineProps({ contactTarget: { type: Object, required: true } });
const { c, lp } = useSite();
const copy = computed(() => c.value.home.audiences);
const uid = useId();
const active = ref(0);
const tabs = ref([]);
const track = ref(null);
const tab = computed(() => copy.value.tabs[active.value]);
const glyphOf = (slug) => SERVICES.find((s) => s.slug === slug)?.glyph;

// The desktop thumb follows the natural width of the active segment.
const thumb = reactive({ x: 0, w: 0, ready: false });
function measure() {
    const el = tabs.value[active.value];
    if (!el) return;
    thumb.x = el.offsetLeft;
    thumb.w = el.offsetWidth;
    thumb.ready = true;
}
watch(active, () => nextTick(measure));

let ro;
onMounted(() => {
    // The observer reports once as soon as it observes, after layout, and again whenever a tab
    // changes width (web fonts arriving, resizes), so nothing is measured while the page mounts.
    ro = new ResizeObserver(measure);
    [track.value, ...tabs.value].forEach((el) => el && ro.observe(el));
});
onBeforeUnmount(() => ro?.disconnect());

function select(i, focus = false) {
    active.value = i;
    if (focus) nextTick(() => tabs.value[i]?.focus());
}

// Arrow keys move between segments (mirrored in RTL), Home/End jump to the ends.
function onKey(e, i) {
    const n = copy.value.tabs.length;
    const rtl = document.documentElement.dir === 'rtl';
    const next = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[e.key];
    if (next) {
        e.preventDefault();
        select((i + next + n) % n, true);
    } else if (e.key === 'Home' || e.key === 'End') {
        e.preventDefault();
        select(e.key === 'Home' ? 0 : n - 1, true);
    }
}

function enter(el, done) {
    if (reducedMotion()) return done();
    gsap.fromTo(el.querySelectorAll('[data-a]'), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.05, ease: 'expo.out', onComplete: done });
}
function leave(el, done) {
    if (reducedMotion()) return queueMicrotask(done);
    gsap.to(el, { opacity: 0, duration: 0.2, ease: 'power2.out', onComplete: done });
}
</script>

<template>
    <section class="bp-section--tight ha" aria-labelledby="home-audiences-title">
        <div class="bp-container">
            <BpStatementHead title-id="home-audiences-title" :eyebrow="copy.eyebrow" :title="copy.title" />

            <div v-reveal="0.12" class="ha-seg-wrap">
                <div ref="track" class="ha-seg" role="tablist" :aria-label="copy.eyebrow">
                    <span class="ha-seg__thumb" :class="{ 'is-ready': thumb.ready }" :style="{ '--x': `${thumb.x}px`, '--w': `${thumb.w}px` }" aria-hidden="true"></span>
                    <button
                        v-for="(t, i) in copy.tabs"
                        :id="`${uid}-tab-${i}`"
                        :key="t.key"
                        :ref="(el) => (tabs[i] = el)"
                        type="button"
                        role="tab"
                        class="ha-seg__btn"
                        :class="{ 'is-active': i === active }"
                        :aria-selected="i === active"
                        :aria-controls="`${uid}-panel`"
                        :tabindex="i === active ? 0 : -1"
                        @click="select(i)"
                        @keydown="onKey($event, i)"
                    >
                        {{ t.label }}
                    </button>
                </div>
            </div>

            <div :id="`${uid}-panel`" v-reveal="0.18" role="tabpanel" :aria-labelledby="`${uid}-tab-${active}`" class="ha-tile" tabindex="0">
                <Transition mode="out-in" :css="false" @enter="enter" @leave="leave">
                    <div :key="tab.key" class="ha-grid">
                        <div class="ha-copy">
                            <h3 data-a class="ha-title">{{ tab.title }}</h3>
                            <p data-a class="ha-text">{{ tab.text }}</p>
                            <div data-a class="ha-cta"><BpButton :to="contactTarget" variant="primary">{{ copy.cta }}</BpButton></div>
                        </div>
                        <div class="ha-path">
                            <p data-a class="ha-path__label">{{ copy.pathLabel }}</p>
                            <ul class="ha-rows">
                                <li v-for="slug in tab.services" :key="slug" data-a>
                                    <RouterLink :to="lp(`services/${slug}`)" class="ha-row">
                                        <span class="ha-row__art" aria-hidden="true"><BpGlyph :name="glyphOf(slug)" :animate="false" /></span>
                                        <span class="ha-row__title">{{ c.services[slug].title }}</span>
                                        <svg class="ha-row__chev" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9.5 6.5 15 12l-5.5 5.5" /></svg>
                                    </RouterLink>
                                </li>
                            </ul>
                        </div>
                    </div>
                </Transition>
            </div>
        </div>
    </section>
</template>

<style scoped>
/* Segmented control ------------------------------------------------------- */
.ha-seg-wrap {
    margin-top: clamp(32px, 4vw, 48px);
    max-width: 100%;
    overflow-x: auto;
    scrollbar-width: none;
}

.ha-seg-wrap::-webkit-scrollbar {
    display: none;
}

.ha-seg {
    position: relative;
    display: inline-flex;
    padding: 4px;
    border-radius: 999px;
    background: rgba(15, 21, 18, 0.07);
}

.ha-seg__thumb {
    position: absolute;
    top: 4px;
    bottom: 4px;
    left: 0;
    width: var(--w);
    border-radius: 999px;
    background: #fff;
    box-shadow:
        0 1px 2px rgba(15, 21, 18, 0.08),
        0 4px 12px -2px rgba(15, 21, 18, 0.1);
    transform: translateX(var(--x));
    opacity: 0;
}

.ha-seg__thumb.is-ready {
    opacity: 1;
    transition:
        transform 0.45s var(--ease-out),
        width 0.45s var(--ease-out);
}

.ha-seg__btn {
    position: relative;
    z-index: 1;
    min-height: 44px;
    padding-inline: clamp(12px, 2.2vw, 22px);
    border-radius: 999px;
    font-size: clamp(0.8125rem, 1.1vw, 0.94rem);
    font-weight: 600;
    white-space: nowrap;
    color: var(--ink-3);
    transition: color 0.3s var(--ease-out);
}

.ha-seg__btn:hover,
.ha-seg__btn.is-active {
    color: var(--ink);
}

.ha-seg__btn:focus-visible {
    outline: 2px solid var(--em-600);
    outline-offset: 2px;
}

/* Tile -------------------------------------------------------------------- */
.ha-tile {
    margin-top: clamp(24px, 3vw, 36px);
    padding: clamp(28px, 4.4vw, 64px);
    border: 1px solid var(--line);
    border-radius: 28px;
    background: #fff;
}

.ha-tile:focus-visible {
    outline: 2px solid var(--em-600);
    outline-offset: 4px;
}

.ha-grid {
    display: grid;
    gap: 40px;
}

@media (min-width: 1024px) {
    .ha-grid {
        grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
        gap: clamp(48px, 6vw, 96px);
        align-items: center;
    }
}

.ha-title {
    max-width: 18ch;
    font-size: clamp(1.75rem, 2.9vw, 2.6rem);
    font-weight: 600;
    line-height: 1.08;
    letter-spacing: -0.028em;
    text-wrap: balance;
}

.ha-text {
    max-width: 34rem;
    margin-top: 18px;
    font-size: clamp(1.0625rem, 1.3vw, 1.1875rem);
    line-height: 1.5;
    color: var(--ink-2);
    text-wrap: pretty;
}

html[lang='ar'] .ha-title {
    letter-spacing: 0;
    line-height: 1.35;
    font-weight: 700;
}

html[lang='ar'] .ha-text {
    line-height: 1.8;
}

.ha-cta {
    margin-top: 30px;
}

/* Typical path: rows with hairlines between them, as in an Apple list */
.ha-path__label {
    margin-bottom: 6px;
    font-size: 0.94rem;
    font-weight: 600;
    color: var(--ink-3);
}

.ha-rows li + li {
    border-top: 1px solid var(--line);
}

.ha-row {
    display: grid;
    grid-template-columns: 56px minmax(0, 1fr) auto;
    align-items: center;
    gap: 18px;
    padding-block: 16px;
}

.ha-row__art {
    width: 56px;
    height: 56px;
    padding: 7px;
    border-radius: 14px;
    background: var(--paper-2);
    color: var(--ink);
}

.ha-row__title {
    font-size: 1.0625rem;
    font-weight: 600;
    line-height: 1.3;
    transition: color 0.3s var(--ease-out);
}

.ha-row__chev {
    fill: none;
    stroke: var(--ink-3);
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
    transform: scaleX(var(--dir));
    transition:
        transform 0.4s var(--ease-out),
        stroke 0.3s var(--ease-out);
}

.ha-row:hover .ha-row__title,
.ha-row:focus-visible .ha-row__title {
    color: var(--em-600);
}

.ha-row:hover .ha-row__chev,
.ha-row:focus-visible .ha-row__chev {
    stroke: var(--em-600);
    transform: translateX(calc(3px * var(--dir))) scaleX(var(--dir));
}

@media (max-width: 639px) {
    .ha-seg-wrap {
        margin-top: 24px;
        overflow: visible;
    }

    .ha-seg {
        display: grid;
        grid-template-columns: minmax(0, 1.2fr) minmax(0, 1.12fr) minmax(0, 1fr);
        gap: 2px;
        border-radius: 18px;
    }

    .ha-seg__thumb {
        display: none;
    }

    .ha-seg__btn {
        padding: 8px 4px;
        border-radius: 14px;
        line-height: 1.2;
        white-space: normal;
        overflow-wrap: anywhere;
    }

    .ha-seg__btn.is-active {
        background: #fff;
        box-shadow: 0 1px 3px rgba(15, 21, 18, 0.12);
    }

    .ha-tile {
        padding: 18px;
        border-radius: 22px;
    }

    .ha-grid {
        grid-template-columns: minmax(0, 1fr);
        gap: 24px;
    }

    .ha-cta {
        margin-top: 20px;
    }

    .ha-cta :deep(.bp-btn) {
        white-space: normal;
        height: auto;
        min-height: 48px;
        padding-block: 8px;
    }

    .ha-row {
        grid-template-columns: 40px minmax(0, 1fr) auto;
        gap: 10px;
        padding-block: 10px;
    }

    .ha-row__art {
        width: 40px;
        height: 40px;
        border-radius: 10px;
        padding: 4px;
    }
}

@media (prefers-reduced-motion: reduce) {
    .ha-seg__thumb.is-ready {
        transition: none;
    }
}
</style>
