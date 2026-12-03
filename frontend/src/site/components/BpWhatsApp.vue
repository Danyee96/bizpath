<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useSite } from '../i18n';
import { whatsappUrl } from '../config';
import { afterLayout } from '../motion';

const { c } = useSite();
const href = computed(() => whatsappUrl(c.value.ui.whatsappMessage));
const visible = ref(false);

let raf = 0;
let mounted = false;
const update = () => mounted && (visible.value = window.scrollY > 480);
function onScroll() {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(update);
}
onMounted(() => {
    mounted = true;
    window.addEventListener('scroll', onScroll, { passive: true });
    // The first reading waits for the page to be laid out: read while it mounts, the scroll
    // position would make the browser lay the whole page out early.
    afterLayout(update);
});
onBeforeUnmount(() => {
    mounted = false;
    cancelAnimationFrame(raf);
    window.removeEventListener('scroll', onScroll);
});
</script>

<template>
    <a :href="href" target="_blank" rel="noopener" class="bp-wa" :class="{ 'is-visible': visible }" :aria-label="c.ui.whatsappFab" :tabindex="visible ? 0 : -1">
        <svg class="bp-wa__icon" width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">
            <path
                fill="currentColor"
                d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.91-7.01Zm-7.01 15.24h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.22-8.24 8.22Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29Z"
            />
        </svg>
        <span class="bp-wa__label">{{ c.cta.whatsapp }}</span>
    </a>
</template>

<style scoped>
.bp-wa {
    position: fixed;
    z-index: 60;
    inset-inline-end: clamp(16px, 2.4vw, 32px);
    bottom: max(clamp(16px, 2.4vw, 32px), env(safe-area-inset-bottom));
    /* Closed: a 56px circle with the mark in its centre. No flex gap: the hidden label would
       still take it and push the button into an off-centre oval. */
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 56px;
    height: 56px;
    padding-inline: 14px;
    border-radius: 999px;
    background: var(--em-600);
    color: #fff;
    box-shadow:
        0 18px 40px -14px rgba(2, 26, 20, 0.55),
        0 0 0 1px rgba(255, 255, 255, 0.08) inset;
    opacity: 0;
    transform: translateY(24px) scale(0.9);
    pointer-events: none;
    transition:
        opacity 0.5s var(--ease-out),
        transform 0.6s var(--ease-out),
        padding 0.6s var(--ease-out),
        background-color 0.3s var(--ease-out);
}

.bp-wa__icon {
    flex: none;
    display: block;
}

.bp-wa.is-visible {
    opacity: 1;
    transform: none;
    pointer-events: auto;
}

.bp-wa:hover {
    background: var(--em-700);
}

.bp-wa__label {
    max-width: 0;
    overflow: hidden;
    white-space: nowrap;
    font-weight: 600;
    font-size: 0.94rem;
    transition:
        max-width 0.6s var(--ease-out),
        margin 0.6s var(--ease-out);
}

/* Open (hover or keyboard focus): the circle widens into a pill and the label slides out */
.bp-wa:focus-visible {
    padding-inline-end: 20px;
}

.bp-wa:focus-visible .bp-wa__label {
    max-width: 200px;
    margin-inline-start: 10px;
}

@media (hover: hover) and (pointer: fine) {
    .bp-wa:hover {
        padding-inline-end: 20px;
    }

    .bp-wa:hover .bp-wa__label {
        max-width: 200px;
        margin-inline-start: 10px;
    }
}

@media print {
    .bp-wa {
        display: none;
    }
}
</style>
