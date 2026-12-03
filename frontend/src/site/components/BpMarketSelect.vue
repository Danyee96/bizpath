<script setup>
import { computed } from 'vue';
import { JURISDICTIONS } from '../config';
import { useSite } from '../i18n';

const market = defineModel({ type: String, default: '' });
const { c } = useSite();
// PrimeVue treats an empty value as unselected, but "All markets" is a real option.
const ALL_MARKETS = 'all';
const options = computed(() => [
    { label: c.value.servicesPage.allMarkets, value: ALL_MARKETS },
    ...JURISDICTIONS.map(({ slug }) => ({ label: c.value.jurisdictions[slug].name, value: slug }))
]);
</script>

<template>
    <div class="bp-market-select">
        <span>{{ c.servicesPage.marketFilter }}</span>
        <Select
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

.bp-market-select__field:focus-within {
    outline: 2px solid var(--em-600);
    outline-offset: 2px;
}
</style>
