<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { locale } from '../i18n';
import { LOCALE_META } from '../slugs';

const props = defineProps({
    timeZone: { type: String, required: true },
    /** Blink the hour/minute separator, like a live clock. */
    blink: { type: Boolean, default: false }
});

const now = ref(new Date());
let timer;
onMounted(() => {
    // Align updates to the minute boundary, then tick every minute.
    const first = 60000 - (Date.now() % 60000);
    timer = setTimeout(function tick() {
        now.value = new Date();
        timer = setTimeout(tick, 60000);
    }, first);
});
onBeforeUnmount(() => clearTimeout(timer));

const parts = computed(() => {
    const fmt = new Intl.DateTimeFormat(LOCALE_META[locale.value].intl, {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone: props.timeZone
    });
    const p = fmt.formatToParts(now.value);
    return { hour: p.find((x) => x.type === 'hour')?.value, minute: p.find((x) => x.type === 'minute')?.value, text: fmt.format(now.value) };
});
</script>

<template>
    <time class="bp-num bp-ltr" :datetime="now.toISOString()" :aria-label="parts.text">
        <template v-if="blink">{{ parts.hour }}<span class="bp-clock__sep" aria-hidden="true">:</span>{{ parts.minute }}</template>
        <template v-else>{{ parts.text }}</template>
    </time>
</template>

<style scoped>
.bp-clock__sep {
    animation: bp-clock-blink 2s steps(1, end) infinite;
}

@keyframes bp-clock-blink {
    50% {
        opacity: 0.2;
    }
}

@media (prefers-reduced-motion: reduce) {
    .bp-clock__sep {
        animation: none;
    }
}
</style>
