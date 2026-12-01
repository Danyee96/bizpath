<script setup>
// Section heading in the manner of Apple's product pages: a short label, then the title and lead
// read as one statement at one size, the title in ink and the lead running on in grey. The
// `*accented*` word takes the brand gradient in the same sans as the rest of the line. Works on
// light grounds and, inside a .bp-dark section, on dark ones.
import { accent } from '../i18n';

defineProps({
    eyebrow: { type: String, default: '' },
    title: { type: String, required: true },
    lead: { type: String, default: '' },
    titleId: { type: String, default: undefined },
    tag: { type: String, default: 'h2' }
});
</script>

<template>
    <div class="bs-head">
        <p v-if="eyebrow" v-reveal class="bs-eyebrow">{{ eyebrow }}</p>
        <div v-reveal="0.08" class="bs-statement" :class="{ 'has-lead': lead }">
            <component :is="tag" :id="titleId" class="bs-title" v-html="accent(title)" />
            <p v-if="lead" class="bs-lead">{{ lead }}</p>
        </div>
    </div>
</template>

<style scoped>
.bs-eyebrow {
    margin-bottom: 14px;
    font-size: clamp(1rem, 1.3vw, 1.2rem);
    font-weight: 600;
    letter-spacing: -0.01em;
    color: var(--em-600);
}

.bs-statement {
    max-width: 58rem;
    font-size: clamp(1.9rem, 3.6vw, 3rem);
    font-weight: 600;
    line-height: 1.1;
    letter-spacing: -0.028em;
    text-wrap: pretty;
}

/* Title and lead share one line box: inline, inheriting the statement's type */
.bs-title,
.bs-lead {
    display: inline;
    font: inherit;
    letter-spacing: inherit;
}

.bs-title {
    color: var(--ink);
}

.has-lead .bs-title::after {
    content: ' ';
}

.bs-lead {
    color: #8a918d;
}

.bs-title :deep(.bp-accent) {
    font-family: inherit;
    font-style: normal;
    background: linear-gradient(90deg, var(--em-700), #1f8a69 55%, #2f9e79);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
}

html[lang='ar'] .bs-statement {
    letter-spacing: 0;
    line-height: 1.4;
    font-weight: 700;
}

html[lang='ar'] .bs-title :deep(.bp-accent) {
    background-image: linear-gradient(270deg, var(--em-700), #1f8a69 55%, #2f9e79);
}

/* On dark sections (scoped CSS only tags the last part of a selector, so the .bp-dark
   ancestor can live outside this component) */
.bp-dark .bs-eyebrow {
    color: var(--gold);
}

.bp-dark .bs-title {
    color: var(--on-dark);
}

.bp-dark .bs-lead {
    color: var(--on-dark-3);
}

.bp-dark .bs-title :deep(.bp-accent) {
    background-image: linear-gradient(90deg, #6fd3ab, var(--gold-300));
}

html[lang='ar'] .bp-dark .bs-title :deep(.bp-accent) {
    background-image: linear-gradient(270deg, #6fd3ab, var(--gold-300));
}
</style>
