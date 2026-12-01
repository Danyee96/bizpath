<script setup>
import { accent } from '../i18n';

defineProps({
    eyebrow: { type: String, default: '' },
    title: { type: String, required: true },
    titleId: { type: String, default: undefined },
    lead: { type: String, default: '' },
    tag: { type: String, default: 'h2' },
    size: { type: String, default: 'h2' },
    center: { type: Boolean, default: false }
});
</script>

<template>
    <div class="bp-head" :class="{ 'is-center': center }">
        <p v-if="eyebrow" v-reveal class="bp-eyebrow">{{ eyebrow }}</p>
        <component :is="tag" :id="titleId" v-lines :class="`bp-${size}`" class="bp-head__title" v-html="accent(title)" />
        <p v-if="lead" v-reveal="0.15" class="bp-lead bp-head__lead">{{ lead }}</p>
        <slot />
    </div>
</template>

<style scoped>
.bp-head {
    display: grid;
    gap: 22px;
    max-width: 52rem;
}

.bp-head.is-center {
    margin-inline: auto;
    text-align: center;
    justify-items: center;
}

.bp-head__lead {
    max-width: 40rem;
}
</style>
