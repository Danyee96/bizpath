<script setup>
import { computed, nextTick, ref, useId } from 'vue';
import { useSite } from '../../i18n';
import { SERVICES } from '../../config';
import BpArrow from '../../components/BpArrow.vue';
import BpButton from '../../components/BpButton.vue';
import BpGlyph from '../../components/BpGlyph.vue';
import BpSectionHead from '../../components/BpSectionHead.vue';

const props = defineProps({
    market: { type: String, default: null },
    contactTarget: { type: Object, required: true }
});
const { c, isRtl, lp } = useSite();
const copy = computed(() => c.value.home.audiences);
const uid = useId();
const active = ref(0);
const tabs = ref([]);
const tab = computed(() => copy.value.tabs[active.value]);
const serviceBySlug = Object.fromEntries(SERVICES.map((service) => [service.slug, service]));
const pathIcons = { formation: 'formation', expansion: 'compass', operations: 'ledger' };
const serviceLink = (slug) => ({
    path: lp(`services/${slug}`),
    query: { jurisdiction: serviceBySlug[slug].regions.includes(props.market) ? props.market : undefined }
});
const pathContact = computed(() => ({
    ...props.contactTarget,
    query: { ...props.contactTarget.query, service: tab.value.services[0] }
}));

function select(i, focus = false) {
    active.value = i;
    if (focus) nextTick(() => tabs.value[i]?.focus());
}

// Support both the three-column layout and the stacked mobile layout.
function onKey(e, i) {
    const n = copy.value.tabs.length;
    const direction = isRtl.value ? -1 : 1;
    const next = { ArrowRight: direction, ArrowLeft: -direction, ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (next) {
        e.preventDefault();
        select((i + next + n) % n, true);
    } else if (e.key === 'Home' || e.key === 'End') {
        e.preventDefault();
        select(e.key === 'Home' ? 0 : n - 1, true);
    }
}
</script>

<template>
    <section id="business-paths" class="bp-section--tight bp-sand ha" aria-labelledby="home-audiences-title">
        <div class="bp-container">
            <BpSectionHead title-id="home-audiences-title" :title="copy.title" :lead="copy.lead" />

            <div class="ha-seg" role="tablist" aria-labelledby="home-audiences-title">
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
                    <span class="ha-seg__icon" aria-hidden="true"><BpGlyph :name="pathIcons[t.key]" :animate="false" /></span>
                    <span class="ha-seg__copy">
                        <span class="ha-seg__title">{{ t.label }}</span>
                        <span class="ha-seg__summary">{{ t.summary }}</span>
                    </span>
                    <svg class="ha-seg__chev" viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden="true">
                        <path d="m5 8 5 5 5-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                </button>
            </div>

            <div :id="`${uid}-panel`" role="tabpanel" :aria-labelledby="`${uid}-tab-${active}`" class="ha-tile" tabindex="0">
                <div class="ha-grid">
                    <div>
                        <h3 class="ha-title">{{ tab.title }}</h3>
                        <p class="ha-text">{{ tab.text }}</p>
                        <div class="ha-cta"><BpButton :to="pathContact" variant="primary">{{ copy.cta }}</BpButton></div>
                    </div>
                    <div>
                        <p class="ha-path__label">{{ copy.pathLabel }}</p>
                        <ul class="ha-rows" role="list">
                            <li v-for="slug in tab.services" :key="slug">
                                <RouterLink :to="serviceLink(slug)" class="ha-row">
                                    <span class="ha-row__art" aria-hidden="true"><BpGlyph :name="serviceBySlug[slug].glyph" :animate="false" /></span>
                                    <span class="ha-row__title">{{ c.services[slug].title }}</span>
                                    <svg class="ha-row__chev" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9.5 6.5 15 12l-5.5 5.5" /></svg>
                                </RouterLink>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <div class="ha-help">
                <p>{{ copy.helpText }}</p>
                <RouterLink :to="contactTarget" class="bp-link">{{ copy.helpCta }} <BpArrow :size="16" /></RouterLink>
            </div>
        </div>
    </section>
</template>

<style scoped>
.ha-seg {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(10px, 1.5vw, 20px);
    margin-top: clamp(24px, 3.5vw, 44px);
}

.ha-seg__btn {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-content: start;
    align-items: center;
    gap: 14px;
    min-width: 0;
    padding: clamp(16px, 2.1vw, 28px);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: #fff;
    text-align: start;
    transition: background-color 0.2s var(--ease-out), border-color 0.2s var(--ease-out), color 0.2s var(--ease-out);
}

.ha-seg__btn:hover {
    border-color: var(--em-600);
}

.ha-seg__btn.is-active {
    border-color: var(--em-900);
    background: var(--em-900);
    color: var(--on-dark);
}

.ha-seg__icon {
    display: grid;
    grid-column: 1 / -1;
    place-items: center;
    width: 50px;
    height: 50px;
    padding: 6px;
    border-radius: 13px;
    background: var(--paper-2);
    color: var(--em-700);
}

.is-active .ha-seg__icon {
    background: var(--line-dark);
    color: var(--gold-300);
}

.ha-seg__copy {
    display: grid;
    gap: 5px;
}

.ha-seg__title {
    font-size: clamp(1.04rem, 1.65vw, 1.4rem);
    font-weight: 600;
    line-height: 1.3;
}

.ha-seg__summary {
    color: var(--ink-3);
    font-size: 0.9rem;
    line-height: 1.45;
}

.is-active .ha-seg__summary {
    color: var(--on-dark-2);
}

.ha-seg__chev {
    color: var(--em-600);
}

.is-active .ha-seg__chev {
    color: var(--gold-300);
}

.ha-seg__btn:focus-visible {
    outline: 2px solid var(--em-600);
    outline-offset: 2px;
}

/* Tile -------------------------------------------------------------------- */
.ha-tile {
    margin-top: 14px;
    padding: clamp(24px, 3.65vw, 52px);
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
    max-width: 23ch;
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

:global(html[lang='ar']) .ha-title {
    letter-spacing: 0;
    line-height: 1.35;
    font-weight: 700;
}

:global(html[lang='ar']) .ha-text {
    line-height: 1.8;
}

.ha-cta {
    margin-top: 30px;
}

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

.ha-help {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 5px 18px;
    margin-top: 22px;
    color: var(--ink-2);
    font-size: 0.94rem;
}

.ha-help .bp-link {
    min-height: 44px;
}

@media (max-width: 639px) {
    .ha-seg {
        grid-template-columns: minmax(0, 1fr);
    }

    .ha-seg__btn {
        grid-template-columns: 40px minmax(0, 1fr) auto;
        gap: 11px;
        padding: 11px 14px;
        border-radius: 16px;
    }

    .ha-seg__icon {
        grid-column: auto;
        width: 40px;
        height: 40px;
        border-radius: 10px;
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
</style>
