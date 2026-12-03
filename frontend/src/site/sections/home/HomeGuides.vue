<script setup>
import { computed } from 'vue';
import { SERVICES } from '../../config';
import { useSite } from '../../i18n';
import BpArrow from '../../components/BpArrow.vue';
import BpGlyph from '../../components/BpGlyph.vue';
import BpSectionHead from '../../components/BpSectionHead.vue';

const props = defineProps({ market: { type: String, default: null } });
const { c, lp } = useSite();
const section = computed(() => c.value.home.guides);
const topics = ['company-formation', 'banking-payments', 'legal-support'];
const guides = computed(() => SERVICES.filter(({ slug, regions }) => topics.includes(slug) && (!props.market || regions.includes(props.market))));
</script>

<template>
    <section class="bp-section--tight" aria-labelledby="home-guides-title">
        <div class="bp-container">
            <BpSectionHead title-id="home-guides-title" :eyebrow="section.eyebrow" :title="section.title" :lead="section.lead">
                <RouterLink v-reveal="0.2" :to="lp('resources')" class="bp-link hg-library">{{ section.library }} <BpArrow :size="16" /></RouterLink>
            </BpSectionHead>
            <div v-reveal.children class="hg-grid">
                <article v-for="{ slug, glyph } in guides" :key="slug" class="hg-card">
                    <div class="hg-glyph"><BpGlyph :name="glyph" :animate="false" /></div>
                    <h3 class="bp-h4">{{ section.items[slug].title }}</h3>
                    <p class="bp-body">{{ section.items[slug].text }}</p>
                    <RouterLink :to="{ path: lp(`services/${slug}`), query: { jurisdiction: market ?? undefined } }" class="bp-link hg-link">
                        {{ section.items[slug].cta }} <BpArrow :size="16" />
                    </RouterLink>
                </article>
            </div>
        </div>
    </section>
</template>

<style scoped>
.hg-library {
    margin-top: 20px;
}

.hg-grid {
    display: grid;
    gap: 18px;
    margin-block-start: clamp(28px, 5vw, 56px);
}

.hg-card {
    display: grid;
    grid-template-rows: auto auto 1fr auto;
    gap: 14px;
    justify-items: start;
    padding: clamp(22px, 3vw, 36px);
    border: 1px solid var(--line);
    border-radius: 24px;
    background: var(--paper);
}

.hg-glyph {
    inline-size: 76px;
    padding: 4px;
    border-radius: 20px;
    background: var(--paper-2);
    color: var(--em-800);
}

.hg-link {
    margin-block-start: 8px;
}

@media (min-width: 840px) {
    .hg-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
}
</style>
