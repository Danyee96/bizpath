<script setup>
import { useSite } from '../i18n';
import BpArrow from '../components/BpArrow.vue';
import BpButton from '../components/BpButton.vue';
import BpSectionHead from '../components/BpSectionHead.vue';

defineProps({ section: { type: Object, required: true } });
const { lp } = useSite();
</script>

<template>
    <section class="bp-section--tight bp-dark" aria-labelledby="saudi-market-entry-title">
        <div class="bp-container hsa-grid">
            <div class="hsa-intro">
                <BpSectionHead title-id="saudi-market-entry-title" :eyebrow="section.eyebrow" :title="section.title" :lead="section.lead" />
                <p v-reveal class="bp-body">{{ section.text }}</p>
                <div v-reveal class="hsa-actions">
                    <BpButton :to="{ path: lp('contact'), query: { jurisdiction: 'saudi-arabia', service: 'company-formation' } }" variant="gold">
                        {{ section.cta }}
                    </BpButton>
                    <RouterLink :to="{ path: lp('jurisdictions/saudi-arabia'), hash: '#company-structures' }" class="bp-link">
                        {{ section.guide }} <BpArrow :size="16" />
                    </RouterLink>
                </div>
            </div>

            <div v-reveal class="hsa-review">
                <h3 class="bp-h4">{{ section.reviewTitle }}</h3>
                <dl>
                    <div v-for="item in section.review" :key="item.title" class="hsa-item">
                        <dt>{{ item.title }}</dt>
                        <dd>{{ item.text }}</dd>
                    </div>
                </dl>
            </div>
        </div>
    </section>
</template>

<style scoped>
.hsa-grid,
.hsa-intro {
    display: grid;
    gap: 24px;
    align-content: center;
}

.hsa-grid {
    gap: clamp(32px, 6vw, 96px);
}

.hsa-intro > .bp-body {
    max-width: 40rem;
}

.hsa-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 18px 24px;
    margin-block-start: 8px;
}

.hsa-review {
    padding: clamp(22px, 4vw, 44px);
    border: 1px solid var(--line-dark);
    border-radius: 28px;
    background: linear-gradient(150deg, var(--em-900), var(--em-950));
}

.hsa-review h3 {
    margin-block-end: 12px;
}

.hsa-item {
    padding-block: 16px;
    border-block-start: 1px solid var(--line-dark);
}

.hsa-item:last-child {
    padding-block-end: 0;
}

.hsa-item dt {
    color: var(--gold-300);
    font-weight: 600;
}

.hsa-item dd {
    margin-block-start: 4px;
    color: var(--on-dark-2);
}

@media (min-width: 960px) {
    .hsa-grid {
        grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
        align-items: center;
    }
}
</style>
