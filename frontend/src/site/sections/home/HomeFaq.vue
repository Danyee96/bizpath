<script setup>
// Home FAQ: short, direct answers to the questions people ask first. Search engines and AI
// assistants quote these answers, so they are shown in full here and marked up as FAQPage
// (HomeView). A country home answers that country's questions.
import { computed } from 'vue';
import { homeFaqs } from '../../config';
import { useSite } from '../../i18n';
import BpArrow from '../../components/BpArrow.vue';
import BpFaq from '../../components/BpFaq.vue';
import BpSectionHead from '../../components/BpSectionHead.vue';

const props = defineProps({ market: { type: String, default: null } });
const { c, lp } = useSite();
const section = computed(() => c.value.home.faq);
const items = computed(() => homeFaqs(c.value, props.market));
</script>

<template>
    <section class="bp-section--tight" aria-labelledby="home-faq-title">
        <div class="bp-container hf">
            <BpSectionHead title-id="home-faq-title" :eyebrow="section.eyebrow" :title="section.title" :lead="section.lead">
                <RouterLink v-reveal="0.2" :to="lp('faq')" class="bp-link hf-all">{{ section.all }} <BpArrow :size="16" /></RouterLink>
            </BpSectionHead>
            <BpFaq :key="market" v-reveal :items="items" />
        </div>
    </section>
</template>

<style scoped>
.hf {
    display: grid;
    gap: clamp(28px, 5vw, 56px);
}

.hf-all {
    margin-top: 20px;
}

@media (max-width: 639px) {
    .hf :deep(.bp-faq__q) {
        gap: 12px;
        padding-block: 18px;
    }

    .hf :deep(.bp-faq__icon) {
        width: 30px;
        height: 30px;
    }

    .hf :deep(.bp-faq__a p) {
        padding-inline-end: 18px;
        padding-block-end: 20px;
    }
}

@media (min-width: 1024px) {
    .hf {
        grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
        gap: clamp(48px, 6vw, 96px);
        align-items: start;
    }
}
</style>
