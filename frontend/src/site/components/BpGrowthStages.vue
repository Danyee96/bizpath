<script setup>
import { useSite } from '../i18n';
import BpArrow from './BpArrow.vue';

const { c, lp } = useSite();
</script>

<template>
    <section class="growth" aria-labelledby="growth-title">
        <h2 id="growth-title" class="bp-h3">{{ c.growth.title }}</h2>
        <ul class="growth-grid" role="list">
            <li v-for="stage in c.growth.stages" :key="stage.path">
                <RouterLink :to="lp(stage.path)" class="growth-card">
                    <span class="bp-h4">{{ stage.title }}</span>
                    <span class="bp-body">{{ stage.text }}</span>
                    <BpArrow :size="17" />
                </RouterLink>
            </li>
        </ul>
    </section>
</template>

<style scoped>
.growth { margin-block-end: clamp(40px, 6vw, 72px); }
.growth-grid { display: grid; gap: 16px; margin-block-start: 20px; }
.growth-card {
    display: grid;
    align-content: start;
    gap: 10px;
    height: 100%;
    padding: clamp(16px, 2vw, 28px);
    border: 1px solid var(--line);
    border-radius: var(--radius);
}
.growth-card:hover { border-color: var(--em-600); }
@media (min-width: 680px) {
    .growth-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
</style>
