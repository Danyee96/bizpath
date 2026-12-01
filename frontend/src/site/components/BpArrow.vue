<script setup>
defineProps({ size: { type: Number, default: 18 } });
</script>

<template>
    <svg class="bp-arrow" :width="size" :height="size" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path d="M2.5 9h12.2M10 4.2 14.8 9 10 13.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
</template>
