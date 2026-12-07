<script setup>
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue';
import { useSite } from '../i18n';
import { CONTACT, whatsappUrl } from '../config';
import { gsap, pauseScroll, reducedMotion } from '../motion';
import BpArrow from '../components/BpArrow.vue';
import BpButton from '../components/BpButton.vue';
import BpLangSwitch from '../components/BpLangSwitch.vue';
import BpLogo from '../components/BpLogo.vue';
import { MENUS, useMenus } from './navMenus';

const open = defineModel('open', { type: Boolean, default: false });
const { c, lp, home } = useSite();
const { to, menus } = useMenus();
const root = ref(null);
const closeBtn = ref(null);
const group = ref(null);
const wa = computed(() => whatsappUrl(c.value.ui.whatsappMessage));

function close() {
    open.value = false;
}

function trap(e) {
    if (e.key === 'Escape') return close();
    if (e.key !== 'Tab' || !root.value) return;
    const items = [...root.value.querySelectorAll('a[href], button:not([disabled])')].filter((item) => item.getClientRects().length);
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
    }
}

watch(open, (isOpen) => {
    pauseScroll(isOpen);
    if (isOpen) {
        group.value = null;
        document.addEventListener('keydown', trap);
        nextTick(() => closeBtn.value?.focus());
    } else {
        document.removeEventListener('keydown', trap);
    }
});
onBeforeUnmount(() => {
    document.removeEventListener('keydown', trap);
    if (open.value) pauseScroll(false);
});

function enter(el, done) {
    if (reducedMotion()) return done();
    // Grow from the burger button's corner (mirrored in RTL).
    const x = document.documentElement.dir === 'rtl' ? 44 : window.innerWidth - 44;
    const r = Math.hypot(window.innerWidth, window.innerHeight);
    gsap.timeline({ onComplete: done })
        .fromTo(el, { clipPath: `circle(0px at ${x}px 38px)` }, { clipPath: `circle(${r}px at ${x}px 38px)`, duration: 0.8, ease: 'expo.inOut' })
        .from(el.querySelectorAll('[data-stagger]'), { opacity: 0, y: 28, duration: 0.7, stagger: 0.05, ease: 'expo.out' }, 0.3);
}
function leave(el, done) {
    if (reducedMotion()) return done();
    gsap.to(el, { opacity: 0, duration: 0.3, ease: 'power2.out', onComplete: done });
}
</script>

<template>
    <Transition :css="false" @enter="enter" @leave="leave">
        <div v-if="open" id="bp-mobile-menu" ref="root" class="bp-mmenu bp-dark" role="dialog" aria-modal="true" :aria-label="c.ui.menu">
            <div class="bp-container bp-mmenu__bar">
                <RouterLink :to="home" :aria-label="c.ui.homeLabel"><BpLogo tone="light" :height="26" /></RouterLink>
                <div class="bp-mmenu__actions">
                    <BpLangSwitch />
                    <button ref="closeBtn" type="button" class="bp-mmenu__close" :aria-label="c.ui.closeMenu" @click="close">
                        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="m4 4 12 12M16 4 4 16" stroke="currentColor" stroke-width="1.6" /></svg>
                    </button>
                </div>
            </div>

            <nav class="bp-container bp-mmenu__nav" :aria-label="c.ui.mainNav">
                <ul class="bp-mmenu__list">
                    <li v-for="name in MENUS" :key="name" data-stagger>
                        <button type="button" class="bp-mmenu__link" :aria-expanded="group === name" @click="group = group === name ? null : name">
                            {{ c.nav[name] }}
                            <span class="bp-mmenu__plus" :class="{ 'is-open': group === name }" aria-hidden="true"></span>
                        </button>
                        <ul v-show="group === name" class="bp-mmenu__sub">
                            <template v-if="menus[name].rail">
                                <template v-for="section in menus[name].rail" :key="section.key">
                                    <li class="bp-mmenu__group">{{ section.title }}</li>
                                    <li v-for="link in section.links" :key="link.key">
                                        <RouterLink :to="to(link)">
                                            {{ link.title }}<span v-if="link.soon" class="bp-soon">{{ c.ui.soon }}</span>
                                        </RouterLink>
                                    </li>
                                </template>
                            </template>
                            <template v-else>
                                <li class="bp-mmenu__group">{{ menus[name].lead.label }}</li>
                                <li v-for="link in menus[name].lead.links" :key="link.key">
                                    <RouterLink :to="to(link)">
                                        {{ link.title }}<span v-if="link.soon" class="bp-soon">{{ c.ui.soon }}</span>
                                    </RouterLink>
                                </li>
                                <template v-for="section in menus[name].columns" :key="section.label">
                                    <li class="bp-mmenu__group">{{ section.label }}</li>
                                    <li v-for="link in section.links" :key="link.key">
                                        <RouterLink :to="to(link)">
                                            {{ link.title }}<span v-if="link.soon" class="bp-soon">{{ c.ui.soon }}</span>
                                        </RouterLink>
                                    </li>
                                </template>
                            </template>
                            <li v-for="link in menus[name].more" :key="link.label">
                                <RouterLink :to="to(link)" class="bp-mmenu__all">{{ link.label }}</RouterLink>
                            </li>
                        </ul>
                    </li>
                    <li data-stagger>
                        <RouterLink :to="lp('immigration')" class="bp-mmenu__link">
                            {{ c.immigration.label }} <BpArrow :size="20" />
                        </RouterLink>
                    </li>
                    <li data-stagger>
                        <RouterLink :to="lp('news')" class="bp-mmenu__link">
                            {{ c.nav.news }} <BpArrow :size="20" />
                        </RouterLink>
                    </li>
                    <li data-stagger>
                        <RouterLink :to="lp('resources')" class="bp-mmenu__link">
                            {{ c.nav.resources }} <BpArrow :size="20" />
                        </RouterLink>
                    </li>
                </ul>
            </nav>

            <div class="bp-container bp-mmenu__foot" data-stagger>
                <BpButton :to="lp('contact')" variant="gold">{{ c.cta.book }}</BpButton>
                <div class="bp-mmenu__row">
                    <a :href="wa" target="_blank" rel="noopener">{{ c.cta.whatsapp }}</a>
                    <a :href="CONTACT.phoneHref" class="bp-ltr">{{ CONTACT.phoneDisplay }}</a>
                </div>
            </div>
        </div>
    </Transition>
</template>

<style scoped>
.bp-mmenu {
    position: fixed;
    inset: 0;
    z-index: 90;
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding-bottom: max(28px, env(safe-area-inset-bottom));
}

.bp-mmenu__bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: var(--header-h);
    flex: none;
}

.bp-mmenu__actions {
    display: flex;
    align-items: center;
    gap: 4px;
}

.bp-mmenu__actions :deep(.bp-lang__btn) {
    padding-inline: 8px;
}

.bp-mmenu__close {
    width: 48px;
    height: 48px;
    display: grid;
    place-content: center;
    border-radius: 50%;
    border: 1px solid var(--line-dark);
}

.bp-mmenu__nav {
    flex: 1;
    padding-block: 28px;
}

.bp-mmenu__list > li {
    border-bottom: 1px solid var(--line-dark);
}

.bp-mmenu__link {
    display: flex;
    width: 100%;
    align-items: center;
    justify-content: space-between;
    padding: 18px 0;
    font-size: clamp(1.75rem, 7vw, 2.4rem);
    font-weight: 600;
    letter-spacing: -0.03em;
    text-align: start;
}

html[lang='ar'] .bp-mmenu__link {
    letter-spacing: 0;
}

.bp-mmenu__plus {
    position: relative;
    width: 18px;
    height: 18px;
}

.bp-mmenu__plus::before,
.bp-mmenu__plus::after {
    content: '';
    position: absolute;
    inset: 50% 0 auto;
    height: 1.6px;
    background: var(--gold);
}

.bp-mmenu__plus::after {
    transform: rotate(90deg);
    transition: transform 0.4s var(--ease-out);
}

.bp-mmenu__plus.is-open::after {
    transform: rotate(0);
}

.bp-mmenu__sub {
    display: grid;
    gap: 2px;
    padding-bottom: 18px;
}

.bp-mmenu__group {
    padding: 14px 0 4px;
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--gold);
}

html[lang='ar'] .bp-mmenu__group {
    letter-spacing: 0;
    text-transform: none;
    font-size: 0.85rem;
}

.bp-mmenu__sub a {
    display: flex;
    align-items: baseline;
    gap: 12px;
    padding: 9px 0;
    color: var(--on-dark-2);
    font-size: 1.05rem;
}

.bp-mmenu__code {
    min-width: 2.8rem;
    font-size: 0.8rem;
    font-weight: 700;
    color: var(--gold);
    font-family: 'Inter', sans-serif;
}

.bp-mmenu__all {
    color: var(--gold) !important;
    font-weight: 600;
}

.bp-mmenu__foot {
    display: grid;
    gap: 22px;
    flex: none;
}

.bp-mmenu__row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    color: var(--on-dark-2);
    font-size: 0.95rem;
}
</style>
