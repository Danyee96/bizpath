<script setup>
// Decorative sweep of curves echoing the logo's two rising paths. Mirrored in RTL so the path
// always rises toward the end of the reading direction.
defineProps({
    now: { type: Boolean, default: false },
    tone: { type: String, default: 'dark' }
});
</script>

<template>
    <svg
        v-draw="{ duration: 2.6, stagger: 0.18, now, delay: now ? 0.5 : 0 }"
        class="bp-pathlines"
        :class="`bp-pathlines--${tone}`"
        viewBox="0 0 1440 800"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
    >
        <path class="bp-draw is-em" d="M-80 880C260 520 700 210 1520 120" />
        <path class="bp-draw is-gold" d="M40 900C380 560 820 270 1540 200" />
        <path class="bp-draw is-faint" d="M-120 760C300 430 760 150 1500 40" />
        <path class="bp-draw is-faint" d="M200 940C520 640 940 360 1560 300" />
    </svg>
</template>

<style scoped>
.bp-pathlines {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
}

html[dir='rtl'] .bp-pathlines {
    transform: scaleX(-1);
}

path {
    stroke-width: 1.2;
    vector-effect: non-scaling-stroke;
}

.is-em {
    stroke: #1f8a69;
    opacity: 0.75;
}

.is-gold {
    stroke: var(--gold);
    opacity: 0.85;
}

.is-faint {
    stroke: var(--on-dark);
    opacity: 0.1;
}

.bp-pathlines--light .is-em {
    stroke: var(--em-600);
    opacity: 0.4;
}

.bp-pathlines--light .is-gold {
    opacity: 0.6;
}

.bp-pathlines--light .is-faint {
    stroke: var(--ink);
    opacity: 0.07;
}
</style>
