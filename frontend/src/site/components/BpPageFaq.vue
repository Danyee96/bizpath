<script setup>
import BpFaq from './BpFaq.vue';
import BpSectionHead from './BpSectionHead.vue';

defineProps({
    items: { type: Array, required: true },
    eyebrow: { type: String, required: true },
    title: { type: String, required: true },
    tone: { type: String, default: 'sand' }
});
</script>

<template>
    <section v-if="items?.length" class="bp-section bp-page-faq" :class="`bp-page-faq--${tone}`">
        <div class="bp-container bp-page-faq__inner">
            <BpSectionHead :eyebrow="eyebrow" :title="title" />
            <BpFaq v-reveal :items="items" :tone="tone === 'dark' ? 'dark' : 'light'" />
        </div>
    </section>
</template>

<style scoped>
.bp-page-faq--sand { background: var(--paper-2); }
.bp-page-faq--dark { background: var(--ink); color: var(--on-dark); }

.bp-page-faq__inner {
    display: grid;
    gap: 40px;
}

@media (min-width: 1024px) {
    .bp-page-faq__inner {
        grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
        gap: 80px;
    }
}
</style>
