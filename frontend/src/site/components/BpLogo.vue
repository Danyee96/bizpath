<script setup>
import logoDark from '@/assets/images/logo/bizpath-logo.webp';
import logoLight from '@/assets/images/logo/bizpath-logo-light.webp';

defineProps({
    /** 'light' = light wordmark for dark backgrounds */
    tone: { type: String, default: 'dark' },
    height: { type: Number, default: 28 }
});
</script>

<template>
    <!-- Logo artwork is 720×132; width/height attributes reserve space and prevent layout shift. -->
    <img
        :src="tone === 'light' ? logoLight : logoDark"
        :width="Math.round(height * (720 / 132))"
        :height="height"
        alt="BizPath"
        class="bp-logo"
        :style="{ height: `${height}px` }"
        decoding="async"
    />
</template>

<style scoped>
.bp-logo {
    display: block;
    width: auto;
    max-width: none;
}
</style>
