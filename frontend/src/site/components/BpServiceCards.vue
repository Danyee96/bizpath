<script setup>
// Linked cards for a list of service slugs, used by the Saudi guides and resource articles.
import { computed } from 'vue';
import { SERVICES, serviceNumber } from '../config';
import { useSite } from '../i18n';
import BpArrow from './BpArrow.vue';
import BpGlyph from './BpGlyph.vue';

const props = defineProps({
    slugs: { type: Array, required: true }
});

const { c, lp } = useSite();
const items = computed(() => props.slugs.map((slug) => SERVICES.find((s) => s.slug === slug)).filter(Boolean));
</script>

<template>
    <ul v-reveal.children class="bsc">
        <li v-for="s in items" :key="s.slug">
            <RouterLink :to="lp(`services/${s.slug}`)" class="bsc-card">
                <span class="bsc-glyph" aria-hidden="true"><BpGlyph :name="s.glyph" :animate="false" /></span>
                <span class="bsc-num bp-num">{{ serviceNumber(s.slug) }}</span>
                <span class="bp-h4">{{ c.services[s.slug].title }}<span v-if="s.soon" class="bp-soon">{{ c.ui.soon }}</span></span>
                <span class="bsc-short">{{ c.services[s.slug].short }}</span>
                <span class="bp-link">{{ c.ui.explore }} <BpArrow :size="16" /></span>
            </RouterLink>
        </li>
    </ul>
</template>

<style scoped>
.bsc {
    display: grid;
    gap: 16px;
    margin-top: 24px;
}

@media (min-width: 768px) {
    .bsc {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
}

.bsc-card {
    display: grid;
    align-content: start;
    gap: 10px;
    height: 100%;
    padding: 28px;
    border-radius: 22px;
    border: 1px solid var(--line);
    background: var(--paper);
    transition:
        border-color 0.4s var(--ease-out),
        transform 0.5s var(--ease-out);
}

.bsc-card:hover {
    border-color: var(--em-600);
    transform: translateY(-3px);
}

.bsc-glyph {
    width: 72px;
    margin-bottom: 8px;
    color: var(--ink);
}

.bsc-num {
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--gold-700);
}

.bsc-short {
    color: var(--ink-2);
    font-size: 0.95rem;
    margin-bottom: 8px;
}
</style>
