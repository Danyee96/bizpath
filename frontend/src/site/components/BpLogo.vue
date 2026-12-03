<script setup>
import { computed } from 'vue';
import logoDark from '@/assets/images/logo/bizpath-logo.webp';
import logoDark180 from '@/assets/images/logo/bizpath-logo-180w.webp';
import logoDark360 from '@/assets/images/logo/bizpath-logo-360w.webp';
import logoLight from '@/assets/images/logo/bizpath-logo-light.webp';
import logoLight180 from '@/assets/images/logo/bizpath-logo-light-180w.webp';
import logoLight360 from '@/assets/images/logo/bizpath-logo-light-360w.webp';

const props = defineProps({
    /** 'light' = light wordmark for dark backgrounds */
    tone: { type: String, default: 'dark' },
    height: { type: Number, default: 28 }
});

// The site draws the wordmark 26–34px tall (140–185px wide), so the 720px artwork is only for
// screens of 3x and over: each screen takes the smallest width that stays sharp.
const FILES = {
    dark: [logoDark180, logoDark360, logoDark],
    light: [logoLight180, logoLight360, logoLight]
};
const width = computed(() => Math.round(props.height * (720 / 132)));
const files = computed(() => FILES[props.tone === 'light' ? 'light' : 'dark']);
const srcset = computed(() => files.value.map((file, i) => `${file} ${[180, 360, 720][i]}w`).join(', '));
</script>

<template>
    <!-- Logo artwork is 720×132; width/height attributes reserve space and prevent layout shift. -->
    <img
        :src="files[1]"
        :srcset="srcset"
        :sizes="`${width}px`"
        :width="width"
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
