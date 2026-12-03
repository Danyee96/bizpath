<script setup>
// Language menu: a button with the current language that opens a list of every site language,
// each linking to this same page in that language (a country home stays in its country).
// Opens downward in the header and upward where it sits low on the screen (footer, mobile menu).
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { alternatePath, useSite } from '../i18n';
import { LOCALE_META, SITE_LOCALES } from '../slugs';

const props = defineProps({
    /** 'down' (header) or 'up' (footer, mobile menu). */
    placement: { type: String, default: 'down' }
});

const route = useRoute();
const { c, locale } = useSite();
const languages = computed(() =>
    SITE_LOCALES.map((code) => ({ code, name: LOCALE_META[code].name, to: alternatePath(route.fullPath, code), current: code === locale.value }))
);
const current = computed(() => languages.value.find((l) => l.current));

const open = ref(false);
const root = ref(null);
const button = ref(null);
const menuId = `bp-lang-menu-${Math.random().toString(36).slice(2, 8)}`;

const items = () => [...(root.value?.querySelectorAll('.bp-lang__opt') || [])];

async function toggle(focusFirst = false) {
    open.value = !open.value;
    if (open.value && focusFirst) {
        await nextTick();
        (items().find((el) => el.getAttribute('aria-current')) || items()[0])?.focus();
    }
}

function close(returnFocus = false) {
    if (!open.value) return;
    open.value = false;
    if (returnFocus) button.value?.focus();
}

function onMenuKey(event) {
    const list = items();
    const i = list.indexOf(document.activeElement);
    if (event.key === 'ArrowDown') list[(i + 1) % list.length]?.focus();
    else if (event.key === 'ArrowUp') list[(i - 1 + list.length) % list.length]?.focus();
    else if (event.key === 'Home') list[0]?.focus();
    else if (event.key === 'End') list.at(-1)?.focus();
    else if (event.key === 'Escape') {
        event.stopPropagation();
        close(true);
    }
    else return;
    event.preventDefault();
}

function onButtonKey(event) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        if (!open.value) toggle(true);
    } else if (event.key === 'Escape' && open.value) {
        event.preventDefault();
        event.stopPropagation();
        close(true);
    }
}

function onFocusOut(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) close();
}

const onOutside = (event) => root.value && !root.value.contains(event.target) && close();
onMounted(() => document.addEventListener('pointerdown', onOutside));
onBeforeUnmount(() => document.removeEventListener('pointerdown', onOutside));
watch(() => route.fullPath, () => close());
</script>

<template>
    <div ref="root" class="bp-lang" :class="[`is-${props.placement}`, { 'is-open': open }]" @focusout="onFocusOut">
        <button
            ref="button"
            type="button"
            class="bp-lang__btn"
            aria-haspopup="true"
            :aria-expanded="open"
            :aria-controls="menuId"
            :aria-label="`${c.ui.language}: ${current.name}`"
            @click="toggle()"
            @keydown="onButtonKey"
        >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="8" cy="8" r="6.6" stroke="currentColor" stroke-width="1.2" />
                <path d="M1.6 8h12.8M8 1.4c1.9 1.8 2.9 4 2.9 6.6S9.9 12.8 8 14.6M8 1.4C6.1 3.2 5.1 5.4 5.1 8s1 4.8 2.9 6.6" stroke="currentColor" stroke-width="1.2" />
            </svg>
            <bdi class="bp-lang__current" :lang="current.code">{{ current.name }}</bdi>
            <svg class="bp-lang__chev" width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                <path d="M2 3.75 5 6.75l3-3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
        </button>
        <Transition name="bp-lang-pop">
            <ul v-show="open" :id="menuId" class="bp-lang__menu" role="list" :aria-label="c.ui.language" @keydown="onMenuKey">
                <li v-for="l in languages" :key="l.code">
                    <RouterLink
                        :to="l.to"
                        class="bp-lang__opt"
                        :lang="l.code"
                        :hreflang="l.code"
                        :aria-current="l.current ? 'true' : undefined"
                        @click="close()"
                    >
                        <bdi class="bp-lang__name">{{ l.name }}</bdi>
                        <span class="bp-lang__code" aria-hidden="true">{{ l.code }}</span>
                        <svg v-if="l.current" class="bp-lang__check" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                            <path d="m3 7.4 2.6 2.6L11 4.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </RouterLink>
                </li>
            </ul>
        </Transition>
    </div>
</template>

<style scoped>
.bp-lang {
    position: relative;
    display: inline-flex;
}

.bp-lang__btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    height: 44px;
    padding-inline: 14px 12px;
    border: 0;
    border-radius: 999px;
    background: transparent;
    color: inherit;
    font: inherit;
    font-size: 0.92rem;
    font-weight: 500;
    cursor: pointer;
    transition: background-color 0.3s var(--ease-out);
}

.bp-lang__btn:hover,
.bp-lang.is-open .bp-lang__btn {
    background: color-mix(in srgb, currentColor 9%, transparent);
}

.bp-lang__btn:focus-visible {
    outline: 2px solid var(--gold);
    outline-offset: 2px;
}

.bp-lang__chev {
    opacity: 0.7;
    transition: transform 0.3s var(--ease-out);
}

.bp-lang.is-open .bp-lang__chev {
    transform: rotate(180deg);
}

.bp-lang__menu {
    position: absolute;
    z-index: 60;
    inset-inline-end: 0;
    min-width: 200px;
    margin: 0;
    padding: 6px;
    list-style: none;
    border: 1px solid var(--line);
    border-radius: 16px;
    background: var(--paper);
    color: var(--ink);
    box-shadow:
        0 18px 40px -12px rgba(2, 26, 20, 0.35),
        0 2px 6px rgba(2, 26, 20, 0.08);
}

.bp-lang.is-down .bp-lang__menu {
    top: calc(100% + 8px);
    transform-origin: top;
}

/* Low on the screen the switch starts its row, so the menu opens upward from its start edge. */
.bp-lang.is-up .bp-lang__menu {
    inset-inline: 0 auto;
    bottom: calc(100% + 8px);
    transform-origin: bottom;
}

.bp-lang__opt {
    display: grid;
    grid-template-columns: 1fr auto 14px;
    align-items: center;
    gap: 10px;
    min-height: 44px;
    padding-inline: 12px;
    border-radius: 10px;
    color: inherit;
    font-family: 'Inter', sans-serif;
    font-size: 0.95rem;
    text-align: start;
    transition: background-color 0.2s var(--ease-out);
}

.bp-lang__opt:hover,
.bp-lang__opt:focus-visible {
    background: color-mix(in srgb, var(--ink) 6%, transparent);
    outline: none;
}

.bp-lang__opt[aria-current] {
    font-weight: 600;
}

.bp-lang__name {
    justify-self: start;
}

.bp-lang__code {
    font-family: 'Inter', sans-serif;
    font-size: 0.72rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    opacity: 0.5;
}

.bp-lang__check {
    grid-column: 3;
    color: var(--em-600, #006b4f);
}

.bp-lang__opt[lang='ar'],
.bp-lang__current[lang='ar'] {
    font-family: 'IBM Plex Sans Arabic', sans-serif;
}

.bp-lang__current:not([lang='ar']) {
    font-family: 'Inter', sans-serif;
}

.bp-lang-pop-enter-active,
.bp-lang-pop-leave-active {
    transition:
        opacity 0.18s var(--ease-out),
        transform 0.18s var(--ease-out);
}

.bp-lang-pop-enter-from,
.bp-lang-pop-leave-to {
    opacity: 0;
    transform: scale(0.96);
}

@media (prefers-reduced-motion: reduce) {
    .bp-lang-pop-enter-active,
    .bp-lang-pop-leave-active,
    .bp-lang__chev {
        transition: none;
    }
}
</style>
