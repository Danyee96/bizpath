<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef } from 'vue';
import { JURISDICTIONS } from '../config';
import { useSite } from '../i18n';
import { primeVueReady } from '../primevue';

const market = defineModel({ type: String, default: '' });
const { c } = useSite();
// PrimeVue treats an empty value as unselected, but "All markets" is a real option.
const ALL_MARKETS = 'all';
const options = computed(() => [
    { label: c.value.servicesPage.allMarkets, value: ALL_MARKETS },
    ...JURISDICTIONS.map(({ slug }) => ({ label: c.value.jurisdictions[slug].name, value: slug }))
]);
const currentLabel = computed(() => options.value.find((o) => o.value === (market.value || ALL_MARKETS))?.label);

// The home page shows this filter well below the fold, so PrimeVue and its Select load only when
// the field comes near the screen or someone reaches for it, not while the page is loading. Until
// then a still copy of the closed field stands in: it reads and behaves as the same combobox, and
// opens the real one as soon as it arrives.
const Select = shallowRef(null);
const stand = ref(null);
const picker = ref(null);
let loading = null;
let observer = null;
let openOnArrival = false;

function load() {
    observer?.disconnect();
    loading ??= Promise.all([import('primevue/select'), primeVueReady()]).then(async ([module]) => {
        const focused = stand.value && stand.value === document.activeElement;
        Select.value = module.default;
        await nextTick();
        if (openOnArrival) picker.value?.show(true);
        else if (focused) picker.value?.$el.querySelector('[role="combobox"]')?.focus();
    });
    return loading;
}

function open() {
    openOnArrival = true;
    load();
}

function onKeydown(event) {
    if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(event.key)) {
        event.preventDefault();
        open();
    }
}

onMounted(() => {
    observer = new IntersectionObserver(([entry]) => entry.isIntersecting && load(), { rootMargin: '0px 0px 320px 0px' });
    observer.observe(stand.value);
});
onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
    <div class="bp-market-select">
        <span>{{ c.servicesPage.marketFilter }}</span>
        <span
            v-if="!Select"
            ref="stand"
            class="bp-market-select__field bp-market-select__placeholder"
            role="combobox"
            tabindex="0"
            :aria-label="c.servicesPage.marketFilter"
            aria-haspopup="listbox"
            aria-expanded="false"
            @pointerenter="load"
            @focus="load"
            @click="open"
            @keydown="onKeydown"
        >
            <span class="bp-market-select__value">{{ currentLabel }}</span>
            <span class="bp-market-select__button" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 14 14" fill="currentColor">
                    <path d="M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z" />
                </svg>
            </span>
        </span>
        <component
            :is="Select"
            v-else
            ref="picker"
            :model-value="market || ALL_MARKETS"
            :options="options"
            option-label="label"
            option-value="value"
            :aria-label="c.servicesPage.marketFilter"
            class="bp-market-select__field"
            @update:model-value="market = $event === ALL_MARKETS ? '' : $event"
        />
    </div>
</template>

<style scoped>
.bp-market-select {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 12px;
    color: var(--ink-2);
    font-size: 0.9375rem;
}

.bp-market-select__field {
    inline-size: min(100%, 15rem);
    min-block-size: 44px;
    border: 1px solid var(--line-strong);
    border-radius: 999px;
    background: #fff;
    color: var(--ink);
    font: inherit;
    font-weight: 600;
    cursor: pointer;
}

.bp-market-select__field:hover {
    border-color: var(--em-600);
}

.bp-market-select__field:focus-within,
.bp-market-select__placeholder:focus-visible {
    outline: 2px solid var(--em-600);
    outline-offset: 2px;
}

/* The closed Select as Aura draws it: label padding, slate label text, a 2.5rem button with a
   16px chevron. */
.bp-market-select__placeholder {
    display: flex;
    align-items: stretch;
    border-radius: 999px;
}

.bp-market-select__value {
    flex: 1 1 auto;
    overflow: hidden;
    padding: 0.5rem 0.75rem;
    color: #334155;
    line-height: 24px;
    white-space: nowrap;
    text-overflow: ellipsis;
}

.bp-market-select__button {
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    inline-size: 2.5rem;
    color: #94a3b8;
}
</style>
