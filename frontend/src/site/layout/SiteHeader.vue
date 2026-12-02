<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { accent, useSite } from '../i18n';
import { gsap, reducedMotion } from '../motion';
import BpArrow from '../components/BpArrow.vue';
import BpButton from '../components/BpButton.vue';
import BpLangSwitch from '../components/BpLangSwitch.vue';
import BpLogo from '../components/BpLogo.vue';
import MobileMenu from './MobileMenu.vue';
import { MENUS, useMenus } from './navMenus';

const route = useRoute();
const { c, lp, home } = useSite();
const { to, menus, currentGroup, activeMenu } = useMenus();

const overHero = ref(true);
const hidden = ref(false);
const panel = ref(null); // one of MENUS, or null
const menuOpen = ref(false);
const header = ref(null);
const sheet = ref(null);
const burger = ref(null);
const triggers = Object.fromEntries(MENUS.map((m) => [m, ref(null)]));

const dark = computed(() => overHero.value && !panel.value);
const menu = computed(() => (panel.value ? menus.value[panel.value] : null));

let lastY = 0;
let raf = 0;
let closeTimer = 0;
let openTimer = 0;

function measure() {
    const y = window.scrollY;
    const hero = document.querySelector('[data-hero]');
    overHero.value = hero ? hero.getBoundingClientRect().bottom > 72 : false;
    if (panel.value || menuOpen.value || y < 160) hidden.value = false;
    else if (y > lastY + 6) hidden.value = true;
    else if (y < lastY - 6) hidden.value = false;
    lastY = y;
}
function onScroll() {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(measure);
}

function open(name) {
    clearTimeout(closeTimer);
    panel.value = name;
}
function hoverOpen(name) {
    if (!window.matchMedia('(hover: hover)').matches) return;
    clearTimeout(closeTimer);
    clearTimeout(openTimer);
    openTimer = setTimeout(() => open(name), panel.value ? 0 : 90);
}
function scheduleClose() {
    clearTimeout(openTimer);
    closeTimer = setTimeout(() => (panel.value = null), 220);
}
function toggle(name) {
    clearTimeout(openTimer);
    panel.value = panel.value === name ? null : name;
}
function closePanel(returnFocus = false) {
    const was = panel.value;
    panel.value = null;
    if (returnFocus && was) triggers[was].value?.focus();
}
function onKeydown(e) {
    if (e.key === 'Escape' && panel.value) closePanel(true);
}
function onFocusOut(e) {
    if (panel.value && header.value && !header.value.contains(e.relatedTarget)) panel.value = null;
}

// Keyboard: Tab (or ↓) from an open menu's trigger moves into its panel; Tab past the panel's last link
// moves on to the next trigger, and Shift+Tab from its first link returns to the trigger.
function panelLinks() {
    const root = sheet.value?.querySelector(`#bp-panel-${panel.value}`);
    if (!root) return [];
    return [...root.querySelectorAll('a[href], button:not([disabled])')].filter((el) => getComputedStyle(el).visibility !== 'hidden');
}
function onTriggerKeydown(e, name) {
    if (!(e.key === 'ArrowDown' || (e.key === 'Tab' && !e.shiftKey && panel.value === name))) return;
    e.preventDefault();
    open(name);
    nextTick(() => panelLinks()[0]?.focus({ preventScroll: true }));
}
function onSheetKeydown(e) {
    if (e.key !== 'Tab' || !panel.value) return;
    const links = panelLinks();
    const i = links.indexOf(document.activeElement);
    if (e.shiftKey && i === 0) {
        e.preventDefault();
        triggers[panel.value].value?.focus();
    } else if (!e.shiftKey && i === links.length - 1) {
        e.preventDefault();
        const next = MENUS[MENUS.indexOf(panel.value) + 1];
        const target = next ? triggers[next].value : header.value.querySelector('.bp-header__actions a, .bp-header__actions button');
        panel.value = null;
        target?.focus();
    }
}

// Services: the discipline list switches the services shown beside it. Hover waits a beat so a diagonal
// move towards a service does not flick through the disciplines it crosses; focus and click are immediate.
const group = ref(currentGroup.value);
let groupTimer = 0;
function railHover(key) {
    clearTimeout(groupTimer);
    groupTimer = setTimeout(() => (group.value = key), 110);
}
function railCancel() {
    clearTimeout(groupTimer);
}
function railSelect(key) {
    clearTimeout(groupTimer);
    group.value = key;
}
watch(panel, (name, prev) => {
    if (name === 'services' && prev !== 'services') group.value = currentGroup.value;
});

// Motion: the sheet grows to fit the open menu and morphs between menus; items fade in just behind it.
const staggered = (el) => el.querySelectorAll('[data-stagger]');
function tweenHeight(el, from, toPx, vars) {
    gsap.killTweensOf(el, 'height');
    gsap.fromTo(el, { height: from }, { height: toPx, ...vars, onComplete: () => gsap.set(el, { clearProps: 'height' }) });
}
function reveal(el, delay, done) {
    gsap.fromTo(
        staggered(el),
        { opacity: 0, y: -8 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.016, ease: 'power3.out', delay, clearProps: 'opacity,transform', onComplete: done }
    );
}
function sheetEnter(el, done) {
    if (reducedMotion()) return done();
    tweenHeight(el, 0, el.offsetHeight, { duration: 0.55, ease: 'expo.out' });
    reveal(el, 0.07, done);
}
function sheetLeave(el, done) {
    if (reducedMotion()) return done();
    gsap.killTweensOf(el, 'height');
    gsap.to(el.children, { opacity: 0, duration: 0.14, ease: 'power1.out' });
    gsap.fromTo(el, { height: el.offsetHeight }, { height: 0, duration: 0.34, delay: 0.04, ease: 'power3.inOut', onComplete: done });
}
function paneLeave(el, done) {
    const s = sheet.value;
    if (reducedMotion() || !s) return done();
    // Hold the sheet at its current height and lift the old menu out of the flow; paneEnter takes it from here.
    const h = s.offsetHeight;
    gsap.killTweensOf(s, 'height');
    s.style.height = `${h}px`;
    Object.assign(el.style, { position: 'absolute', top: '0', left: '0', width: '100%', pointerEvents: 'none' });
    gsap.to(el, { opacity: 0, duration: 0.14, ease: 'power1.out', onComplete: done });
}
function paneEnter(el, done) {
    const s = sheet.value;
    if (reducedMotion() || !s) return done();
    tweenHeight(s, s.offsetHeight, el.offsetHeight, { duration: 0.5, ease: 'expo.out' });
    reveal(el, 0.05, done);
}

watch(
    () => route.fullPath,
    () => {
        panel.value = null;
        menuOpen.value = false;
    }
);
watch(menuOpen, (isOpen) => {
    if (!isOpen) nextTick(() => burger.value?.focus());
});

function onPageEnter() {
    lastY = window.scrollY;
    hidden.value = false;
    measure();
}

onMounted(() => {
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('bp:page-enter', onPageEnter);
    document.addEventListener('keydown', onKeydown);
    measure();
    // First load: the header settles in just after the page begins to reveal.
    if (!reducedMotion()) {
        gsap.from(header.value.querySelector('.bp-header__bar'), { opacity: 0, y: -14, duration: 1.1, ease: 'expo.out', delay: 0.45, clearProps: 'opacity,transform' });
    }
});
onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('bp:page-enter', onPageEnter);
    document.removeEventListener('keydown', onKeydown);
    clearTimeout(closeTimer);
    clearTimeout(openTimer);
    clearTimeout(groupTimer);
});
</script>

<template>
    <header
        ref="header"
        class="bp-header"
        :class="{ 'is-dark': dark, 'is-solid': !dark, 'is-hidden': hidden, 'has-panel': panel }"
        @mouseleave="scheduleClose"
        @mouseenter="panel && open(panel)"
        @focusout="onFocusOut"
    >
        <div class="bp-container bp-header__bar">
            <RouterLink :to="home" class="bp-header__logo" :aria-label="c.ui.homeLabel">
                <BpLogo :tone="dark ? 'light' : 'dark'" :height="28" />
            </RouterLink>

            <nav class="bp-nav" :aria-label="c.ui.mainNav">
                <ul>
                    <li v-for="name in MENUS" :key="name">
                        <button
                            :ref="(el) => (triggers[name].value = el)"
                            type="button"
                            class="bp-nav__link"
                            :class="{ 'is-active': activeMenu === name, 'is-open': panel === name, 'is-dimmed': panel && panel !== name }"
                            :aria-expanded="panel === name"
                            :aria-controls="`bp-panel-${name}`"
                            @click="toggle(name)"
                            @mouseenter="hoverOpen(name)"
                            @keydown="onTriggerKeydown($event, name)"
                        >
                            {{ c.nav[name] }}
                            <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                                <path d="m2 3.5 3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.4" />
                            </svg>
                        </button>
                    </li>
                </ul>
            </nav>

            <div class="bp-header__actions">
                <BpLangSwitch class="bp-header__lang" />
                <a href="/auth/login" class="bp-header__login">{{ c.nav.login }}</a>
                <BpButton :to="lp('contact')" variant="gold" size="sm" class="bp-header__cta">{{ c.cta.book }}</BpButton>
                <button
                    ref="burger"
                    type="button"
                    class="bp-burger"
                    :aria-label="c.ui.openMenu"
                    :aria-expanded="menuOpen"
                    aria-controls="bp-mobile-menu"
                    @click="menuOpen = true"
                >
                    <span></span><span></span>
                </button>
            </div>
        </div>

        <Transition :css="false" @enter="sheetEnter" @leave="sheetLeave">
            <div v-if="panel" ref="sheet" class="bp-mega" @mouseenter="open(panel)" @keydown="onSheetKeydown">
                <Transition :css="false" @enter="paneEnter" @leave="paneLeave">
                    <div :id="`bp-panel-${panel}`" :key="panel" class="bp-mega__panel">
                        <div class="bp-container">
                            <div class="bp-mega__grid" :class="{ 'is-rail': menu.rail }">
                                <p class="bp-mega__label" data-stagger>{{ menu.lead.label }}</p>

                                <!-- Services: each discipline is followed by its services, so Tab reaches them in order. -->
                                <template v-if="menu.rail">
                                    <template v-for="(g, i) in menu.rail" :key="g.key">
                                        <RouterLink
                                            :to="to(g)"
                                            class="bp-mega__lead bp-mega__tab"
                                            :class="{ 'is-active': group === g.key }"
                                            :style="{ gridRow: i + 2 }"
                                            data-stagger
                                            @mouseenter="railHover(g.key)"
                                            @mouseleave="railCancel"
                                            @focus="railSelect(g.key)"
                                        >
                                            <span class="bp-mega__lead-title">
                                                {{ g.title }}<span class="bp-mega__count">{{ g.links.length }}</span>
                                            </span>
                                            <svg class="bp-mega__chev" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                                                <path d="m5 2.5 4.5 4.5L5 11.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                                            </svg>
                                        </RouterLink>
                                        <div class="bp-mega__pane" :class="{ 'is-active': group === g.key }" @mouseenter="railCancel" @focusin="railSelect(g.key)">
                                            <p class="bp-mega__caption" data-stagger>{{ g.text }}</p>
                                            <ul>
                                                <li v-for="l in g.links" :key="l.key" data-stagger>
                                                    <RouterLink :to="to(l)" class="bp-mega__item">
                                                        <span class="bp-mega__item-title">
                                                            {{ l.title }}<span v-if="l.soon" class="bp-soon">{{ c.ui.soon }}</span>
                                                        </span>
                                                        <span class="bp-mega__item-text">{{ l.text }}</span>
                                                    </RouterLink>
                                                </li>
                                            </ul>
                                        </div>
                                    </template>
                                </template>

                                <template v-else>
                                    <ul class="bp-mega__leads">
                                        <li v-for="l in menu.lead.links" :key="l.key" data-stagger>
                                            <RouterLink :to="to(l)" class="bp-mega__lead">
                                                <span class="bp-mega__lead-title">{{ l.title }}</span>
                                                <span v-if="l.text" class="bp-mega__lead-text">{{ l.text }}</span>
                                                <svg class="bp-mega__chev" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                                                    <path d="m5 2.5 4.5 4.5L5 11.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                                                </svg>
                                            </RouterLink>
                                        </li>
                                    </ul>
                                    <div class="bp-mega__columns">
                                        <div v-for="col in menu.columns" :key="col.label" class="bp-mega__col">
                                            <p class="bp-mega__caption" data-stagger>{{ col.label }}</p>
                                            <ul>
                                                <li v-for="l in col.links" :key="l.key" data-stagger>
                                                    <RouterLink :to="to(l)" class="bp-mega__item">
                                                        <span class="bp-mega__item-title">
                                                            {{ l.title }}<span v-if="l.soon" class="bp-soon">{{ c.ui.soon }}</span>
                                                        </span>
                                                        <span v-if="l.text" class="bp-mega__item-text">{{ l.text }}</span>
                                                    </RouterLink>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </template>

                                <RouterLink :to="to(menu.tile)" class="bp-mega__tile" data-stagger>
                                    <span class="bp-mega__tile-label">{{ menu.tile.label }}</span>
                                    <span class="bp-mega__tile-title" v-html="accent(menu.tile.title)" />
                                    <span class="bp-mega__tile-text">{{ menu.tile.text }}</span>
                                    <span class="bp-mega__tile-cta">{{ menu.tile.cta }} <BpArrow :size="16" /></span>
                                </RouterLink>
                            </div>

                            <div class="bp-mega__foot" data-stagger>
                                <p>{{ menu.intro }}</p>
                                <RouterLink v-for="l in menu.more" :key="l.label" :to="to(l)" class="bp-mega__more">
                                    {{ l.label }} <BpArrow :size="14" />
                                </RouterLink>
                            </div>
                        </div>
                    </div>
                </Transition>
            </div>
        </Transition>
    </header>
    <div class="bp-mega-scrim" :class="{ 'is-on': panel }" aria-hidden="true" @click="closePanel()"></div>

    <MobileMenu v-model:open="menuOpen" />
</template>

<style scoped>
.bp-header {
    position: fixed;
    inset: 0 0 auto;
    z-index: 50;
    color: var(--ink);
    transition:
        transform 0.6s var(--ease-out),
        color 0.4s var(--ease-out);
}

.bp-header::before {
    content: '';
    position: absolute;
    inset: 0;
    height: var(--header-h);
    z-index: -1;
    background: rgba(250, 248, 243, 0.84);
    backdrop-filter: saturate(1.6) blur(18px);
    -webkit-backdrop-filter: saturate(1.6) blur(18px);
    border-bottom: 1px solid var(--line);
    opacity: 0;
    transition:
        opacity 0.45s var(--ease-out),
        border-color 0.3s var(--ease-out);
}

.bp-header.is-solid::before {
    opacity: 1;
}

/* With a menu open, the bar and the sheet below it read as one surface. */
.bp-header.has-panel::before {
    background: var(--paper);
    border-bottom-color: transparent;
}

.bp-header.is-dark {
    color: var(--on-dark);
}

.bp-header.is-dark::after {
    content: '';
    position: absolute;
    inset: 0;
    height: calc(var(--header-h) + 40px);
    z-index: -2;
    background: linear-gradient(180deg, rgba(2, 26, 20, 0.55), transparent);
    pointer-events: none;
}

.bp-header.is-hidden {
    transform: translateY(-100%);
}

.bp-header__bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    height: var(--header-h);
}

.bp-header__logo {
    flex: none;
    display: inline-flex;
    padding: 6px 0;
}

.bp-nav {
    display: none;
}

.bp-nav ul {
    display: flex;
    align-items: center;
    gap: 4px;
}

.bp-nav__link {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 7px;
    height: 44px;
    white-space: nowrap;
    padding-inline: 14px;
    border-radius: 999px;
    font-size: 0.95rem;
    font-weight: 500;
    letter-spacing: -0.005em;
    transition:
        background-color 0.3s var(--ease-out),
        opacity 0.3s var(--ease-out);
}

.bp-nav__link svg {
    flex: none;
    opacity: 0.7;
    transition: transform 0.4s var(--ease-out);
}

.bp-nav__link.is-open svg {
    transform: rotate(180deg);
}

.bp-nav__link:hover,
.bp-nav__link.is-open {
    background: color-mix(in srgb, currentColor 7%, transparent);
}

/* While one menu is open the others step back, so the open one is obvious. */
.bp-nav__link.is-dimmed:not(:hover) {
    opacity: 0.6;
}

.bp-nav__link.is-active::after {
    content: '';
    position: absolute;
    inset-inline: 14px;
    bottom: 8px;
    height: 1px;
    background: var(--gold);
}

.bp-header__actions {
    display: flex;
    align-items: center;
    gap: 6px;
}

.bp-header__lang {
    display: none;
}

.bp-header__login {
    display: none;
    height: 44px;
    align-items: center;
    padding-inline: 12px;
    font-size: 0.92rem;
    font-weight: 500;
    white-space: nowrap;
    opacity: 0.85;
    transition: opacity 0.3s;
}

.bp-header__login:hover {
    opacity: 1;
}

.bp-header__cta {
    display: none;
    margin-inline-start: 6px;
}

.bp-burger {
    position: relative;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    display: grid;
    place-content: center;
    gap: 7px;
    transition: background-color 0.3s;
}

.bp-burger:hover {
    background: color-mix(in srgb, currentColor 8%, transparent);
}

.bp-burger span {
    display: block;
    width: 22px;
    height: 1.6px;
    background: currentColor;
    border-radius: 2px;
}

.bp-burger span:last-child {
    width: 14px;
    margin-inline-start: 8px;
}

@media (min-width: 768px) {
    .bp-header__lang {
        display: inline-flex;
    }
}

@media (min-width: 640px) {
    .bp-header__cta {
        display: inline-flex;
    }
}

/* Four menus plus the actions need about 1150px; below that the burger menu carries them. */
@media (min-width: 1200px) {
    .bp-nav {
        display: block;
    }
    .bp-burger {
        display: none;
    }
}

@media (min-width: 1280px) {
    .bp-header__login {
        display: inline-flex;
    }
}

/* ==========================================================================
   Mega menu: one sheet under the bar. Every menu shares the same anatomy —
   lead list · two columns · feature tile — over a footer line, so the eye
   finds things in the same place whichever menu is open.
   ========================================================================== */
.bp-mega {
    position: absolute;
    inset: var(--header-h) 0 auto;
    overflow: hidden;
    background: var(--paper);
    color: var(--ink);
    box-shadow:
        0 1px 0 var(--line),
        0 36px 70px -36px rgba(2, 26, 20, 0.32);
}

.bp-mega__panel {
    padding-top: 30px;
}

.bp-mega__grid {
    --lead-w: 17.5rem;
    display: grid;
    grid-template-columns: var(--lead-w) minmax(0, 1fr);
    grid-template-rows: auto 1fr;
    column-gap: clamp(40px, 4vw, 64px);
}

.bp-mega__grid.is-rail {
    grid-template-rows: auto repeat(4, auto) 1fr;
}

/* Labels: quiet, sentence case. */
.bp-mega__label,
.bp-mega__caption {
    margin-bottom: 10px;
    font-size: 0.8125rem;
    font-weight: 500;
    line-height: 1.45;
    color: var(--ink-3);
}

.bp-mega__grid > .bp-mega__label {
    grid-column: 1;
    grid-row: 1;
}

/* Lead list: the menu's primary destinations, set larger. */
.bp-mega__leads {
    grid-column: 1;
    grid-row: 2;
    display: grid;
    align-content: start;
    gap: 2px;
}

.bp-mega__lead {
    position: relative;
    display: grid;
    gap: 3px;
    padding: 10px 40px 11px 14px;
    margin-inline: -14px;
    border-radius: 14px;
    transition: background-color 0.3s var(--ease-out);
}

html[dir='rtl'] .bp-mega__lead {
    padding: 10px 14px 11px 40px;
}

.bp-mega__lead-title {
    font-size: 1.1875rem;
    font-weight: 600;
    letter-spacing: -0.018em;
    line-height: 1.25;
    color: var(--ink);
    transition: color 0.3s var(--ease-out);
}

.bp-mega__lead-text {
    font-size: 0.8125rem;
    line-height: 1.45;
    color: var(--ink-3);
}

.bp-mega__count {
    margin-inline-start: 8px;
    font-size: 0.8125rem;
    font-weight: 500;
    letter-spacing: 0;
    color: var(--ink-3);
    font-variant-numeric: tabular-nums;
    vertical-align: 0.1em;
}

.bp-mega__chev {
    position: absolute;
    inset-inline-end: 14px;
    top: 50%;
    margin-top: -7px;
    color: var(--em-600);
    opacity: 0;
    transform: translateX(calc(-4px * var(--dir))) scaleX(var(--dir));
    transition:
        opacity 0.3s var(--ease-out),
        transform 0.4s var(--ease-out);
}

.bp-mega__lead:hover,
.bp-mega__lead:focus-visible,
.bp-mega__tab.is-active {
    background: var(--paper-2);
}

.bp-mega__lead:hover .bp-mega__chev,
.bp-mega__lead:focus-visible .bp-mega__chev,
.bp-mega__tab.is-active .bp-mega__chev {
    opacity: 1;
    transform: translateX(0) scaleX(var(--dir));
}

/* Services: the disciplines act as a switch; the one not selected recede slightly. */
.bp-mega__tab {
    grid-column: 1;
    align-self: start;
    padding-block: 11px;
}

.bp-mega__tab:not(.is-active) .bp-mega__lead-title {
    color: var(--ink-2);
}

.bp-mega__pane {
    grid-column: 2;
    grid-row: 1 / -1;
    visibility: hidden;
    opacity: 0;
    transition:
        opacity 0.18s ease,
        visibility 0s linear 0.18s;
}

.bp-mega__pane.is-active {
    visibility: visible;
    opacity: 1;
    transition:
        opacity 0.35s ease 0.04s,
        visibility 0s;
}

.bp-mega__pane ul,
.bp-mega__columns {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: clamp(24px, 2.6vw, 44px);
    align-content: start;
}

.bp-mega__pane ul {
    row-gap: 2px;
}

.bp-mega__columns {
    grid-column: 2;
    grid-row: 1 / -1;
}

.bp-mega__col ul {
    display: grid;
    gap: 2px;
}

/* Column items: title, with a one-line description where there is one. */
.bp-mega__item {
    display: grid;
    gap: 2px;
    padding: 8px 12px 9px;
    margin-inline: -12px;
    border-radius: 12px;
    transition: background-color 0.3s var(--ease-out);
}

.bp-mega__item-title {
    font-size: 0.9375rem;
    font-weight: 500;
    letter-spacing: -0.006em;
    line-height: 1.35;
    color: var(--ink);
    transition: color 0.3s var(--ease-out);
}

.bp-mega__item-text {
    font-size: 0.8125rem;
    line-height: 1.45;
    color: var(--ink-3);
}

.bp-mega__item:hover,
.bp-mega__item:focus-visible {
    background: var(--paper-2);
}

.bp-mega__item:hover .bp-mega__item-title {
    color: var(--em-600);
}

/* The page you are on (hash links point into a page, so they never count as "current"). */
.bp-mega__lead.router-link-exact-active:not([href*='#']) .bp-mega__lead-title,
.bp-mega__item.router-link-exact-active:not([href*='#']) .bp-mega__item-title {
    color: var(--em-600);
}

.bp-mega__lead:focus-visible,
.bp-mega__item:focus-visible,
.bp-mega__tile:focus-visible,
.bp-mega__more:focus-visible {
    outline: 2px solid var(--em-600);
    outline-offset: 2px;
}

/* Feature tile: one next step per menu. Shown where there is room for it beside two columns. */
.bp-mega__tile {
    display: none;
    grid-column: 3;
    grid-row: 1 / -1;
    align-self: start;
    align-content: start;
    gap: 8px;
    padding: 24px 24px 22px;
    border-radius: 20px;
    background: #fff;
    border: 1px solid var(--line);
    transition:
        border-color 0.3s var(--ease-out),
        box-shadow 0.5s var(--ease-out);
}

.bp-mega__tile:hover {
    border-color: var(--line-strong);
    box-shadow: 0 22px 44px -28px rgba(2, 26, 20, 0.4);
}

.bp-mega__tile-label {
    font-size: 0.8125rem;
    font-weight: 600;
    color: var(--gold-700);
}

.bp-mega__tile-title {
    font-size: 1.3125rem;
    font-weight: 600;
    letter-spacing: -0.022em;
    line-height: 1.22;
    color: var(--ink);
}

.bp-mega__tile-text {
    font-size: 0.875rem;
    line-height: 1.5;
    color: var(--ink-3);
}

.bp-mega__tile-cta {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-top: 10px;
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--em-600);
}

.bp-mega__tile .bp-arrow,
.bp-mega__more .bp-arrow {
    transition: transform 0.45s var(--ease-out);
}

.bp-mega__tile:hover .bp-arrow,
.bp-mega__more:hover .bp-arrow {
    transform: translateX(calc(3px * var(--dir))) scaleX(var(--dir));
}

@media (min-width: 1360px) {
    .bp-mega__grid {
        grid-template-columns: var(--lead-w) minmax(0, 1fr) 17.5rem;
    }
    .bp-mega__tile {
        display: grid;
    }
}

/* Footer line: what the menu covers, and the way to see all of it. */
.bp-mega__foot {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px 28px;
    margin-top: 28px;
    padding-block: 16px 20px;
    border-top: 1px solid var(--line);
    font-size: 0.8125rem;
    color: var(--ink-3);
}

.bp-mega__foot p {
    flex: 1;
    min-width: 0;
}

.bp-mega__more {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.875rem;
    font-weight: 600;
    white-space: nowrap;
    color: var(--em-600);
}

html[lang='ar'] .bp-mega__lead-title,
html[lang='ar'] .bp-mega__item-title,
html[lang='ar'] .bp-mega__tile-title {
    letter-spacing: 0;
}

/* The page behind steps back: dimmed and softly blurred. */
.bp-mega-scrim {
    position: fixed;
    inset: 0;
    z-index: 40;
    background: rgba(2, 26, 20, 0.22);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.5s var(--ease-out);
}

.bp-mega-scrim.is-on {
    opacity: 1;
    pointer-events: auto;
}
</style>
