<script setup>
import { useSite } from '../i18n';

const { c } = useSite();
</script>

<template>
    <section class="bp-section--tight bp-delivery-model" aria-labelledby="bp-delivery-model-title">
        <div class="bp-container">
            <div v-reveal.children="{ y: 20 }" class="bp-delivery-model__inner">
                <div>
                    <p class="bp-eyebrow">{{ c.delivery.model.eyebrow }}</p>
                    <h2 id="bp-delivery-model-title" class="bp-h2">{{ c.delivery.model.title }}</h2>
                </div>
                <p class="bp-delivery-model__text">{{ c.delivery.model.text }}</p>
            </div>
        </div>
    </section>
</template>

<style scoped>
.bp-delivery-model {
    background: var(--paper-2);
    border-block: 1px solid var(--line);
}

.bp-delivery-model__inner {
    display: grid;
    gap: clamp(28px, 4vw, 56px);
    align-items: start;
}

.bp-delivery-model .bp-h2 {
    max-width: 16ch;
    margin-top: 18px;
}

.bp-delivery-model__text {
    max-width: 48rem;
    color: var(--ink-2);
    font-size: clamp(1.05rem, 1.5vw, 1.24rem);
    line-height: 1.75;
}

@media (min-width: 900px) {
    .bp-delivery-model__inner {
        grid-template-columns: minmax(16rem, 0.8fr) minmax(0, 1.2fr);
    }
}
</style>
