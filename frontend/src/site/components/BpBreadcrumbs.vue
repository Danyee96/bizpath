<script setup>
import { useSite } from '../i18n';

/** items: [{ name, path }] — the last item is the current page. */
defineProps({ items: { type: Array, required: true } });
const { c, lp } = useSite();
</script>

<template>
    <nav class="bp-crumbs" :aria-label="c.ui.breadcrumb">
        <ol>
            <li v-for="(item, i) in items" :key="item.path">
                <RouterLink v-if="i < items.length - 1" :to="lp(item.path)">{{ item.name }}</RouterLink>
                <span v-else aria-current="page">{{ item.name }}</span>
            </li>
        </ol>
    </nav>
</template>

<style scoped>
.bp-crumbs ol {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    font-size: 0.84rem;
    color: var(--on-dark-3);
}

.bp-crumbs li {
    display: inline-flex;
    align-items: center;
    gap: 10px;
}

.bp-crumbs li + li::before {
    content: '/';
    opacity: 0.5;
}

.bp-crumbs a {
    transition: color 0.3s var(--ease-out);
}

.bp-crumbs a:hover {
    color: var(--gold);
}

.bp-crumbs [aria-current] {
    color: var(--on-dark-2);
}
</style>
