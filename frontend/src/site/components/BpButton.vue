<script setup>
import { computed } from 'vue';
import { RouterLink } from 'vue-router';

const props = defineProps({
    to: { type: [String, Object], default: null },
    href: { type: String, default: null },
    variant: { type: String, default: 'primary' },
    size: { type: String, default: 'md' },
    arrow: { type: Boolean, default: true },
    external: { type: Boolean, default: false },
    type: { type: String, default: 'button' }
});

const tag = computed(() => (props.to ? RouterLink : props.href ? 'a' : 'button'));
const attrs = computed(() => {
    if (props.to) return { to: props.to };
    if (props.href) return { href: props.href, ...(props.external ? { target: '_blank', rel: 'noopener' } : {}) };
    return { type: props.type };
});
</script>

<template>
    <component :is="tag" v-bind="attrs" class="bp-btn" :class="[`bp-btn--${variant}`, size === 'sm' && 'bp-btn--sm']">
        <slot name="icon" />
        <span><slot /></span>
        <span v-if="arrow" class="bp-btn__icon" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M2.5 9h12.2M10 4.2 14.8 9 10 13.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
        </span>
    </component>
</template>
