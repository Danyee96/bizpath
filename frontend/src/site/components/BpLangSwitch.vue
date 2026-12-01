<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { alternatePath, useSite } from '../i18n';

const route = useRoute();
const { c } = useSite();
const target = computed(() => alternatePath(route.fullPath, c.value.ui.switchLangCode));
</script>

<template>
    <RouterLink :to="target" class="bp-lang" :hreflang="c.ui.switchLangCode" :lang="c.ui.switchLangCode" :aria-label="c.ui.switchLangLabel">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="8" cy="8" r="6.6" stroke="currentColor" stroke-width="1.2" />
            <path d="M1.6 8h12.8M8 1.4c1.9 1.8 2.9 4 2.9 6.6S9.9 12.8 8 14.6M8 1.4C6.1 3.2 5.1 5.4 5.1 8s1 4.8 2.9 6.6" stroke="currentColor" stroke-width="1.2" />
        </svg>
        <span>{{ c.ui.switchLang }}</span>
    </RouterLink>
</template>

<style scoped>
.bp-lang {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    height: 44px;
    padding-inline: 14px;
    border-radius: 999px;
    font-size: 0.92rem;
    font-weight: 500;
    transition: background-color 0.3s var(--ease-out);
}

.bp-lang:hover {
    background: color-mix(in srgb, currentColor 9%, transparent);
}

.bp-lang[lang='ar'] span {
    font-family: 'IBM Plex Sans Arabic', sans-serif;
    font-size: 1rem;
}

.bp-lang[lang='en'] span {
    font-family: 'Inter', sans-serif;
}
</style>
