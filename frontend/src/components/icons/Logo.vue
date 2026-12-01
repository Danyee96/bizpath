<script setup>
import { computed } from 'vue';
import bizpathMark from '@/assets/images/logo/bizpath-mark.webp';
import bizpathLogo from '@/assets/images/logo/bizpath-logo.webp';
import bizpathLogoLight from '@/assets/images/logo/bizpath-logo-light.webp';

// `mark` = the two arcs only (for small/square slots), `full` = arcs + "BizPath" wordmark.
// Size with `height` (or `width`), or leave both unset and size the root via class (e.g. "w-8").
const props = defineProps({
    variant: {
        type: String,
        default: 'mark',
        validator: (value) => ['mark', 'full'].includes(value)
    },
    width: {
        type: [String, Number],
        default: null
    },
    height: {
        type: [String, Number],
        default: null
    }
});

const toCss = (value) => (value == null ? undefined : /^\d+(\.\d+)?$/.test(String(value)) ? `${value}px` : value);

const sizeStyle = computed(() => {
    const width = toCss(props.width);
    const height = toCss(props.height);
    if (!width && !height) return { width: '100%', height: 'auto' };
    return { width: width ?? 'auto', height: height ?? 'auto' };
});
</script>

<template>
    <div class="biz-logo">
        <img v-if="variant === 'mark'" :src="bizpathMark" alt="BizPath" class="biz-logo__img" :style="sizeStyle" />
        <template v-else>
            <img :src="bizpathLogo" alt="BizPath" class="biz-logo__img biz-logo__img--on-light" :style="sizeStyle" />
            <img :src="bizpathLogoLight" alt="BizPath" class="biz-logo__img biz-logo__img--on-dark" :style="sizeStyle" />
        </template>
    </div>
</template>

<style scoped>
.biz-logo__img {
    display: block;
    max-width: 100%;
    object-fit: contain;
}

.biz-logo__img--on-dark {
    display: none;
}

.app-dark .biz-logo__img--on-light {
    display: none;
}

.app-dark .biz-logo__img--on-dark {
    display: block;
}
</style>
