<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import { isNavigationFailure, NavigationFailureType, useRouter } from 'vue-router';
import { useSite } from './i18n';
import { pendingScroll } from './router';
import { gsap, initSmoother, reducedMotion, refreshTriggers, scrollToElement, scrollToY, ScrollTrigger } from './motion';
import SiteHeader from './layout/SiteHeader.vue';
import SiteFooter from './layout/SiteFooter.vue';
import BpLoader from './components/BpLoader.vue';
import BpWhatsApp from './components/BpWhatsApp.vue';
import BpAnalyticsConsent from './components/BpAnalyticsConsent.vue';

const { c } = useSite();
const router = useRouter();
const curtain = ref(null);
const loader = ref(null);
const main = ref(null);
// Bumped each time the curtain rises, so the loader is a fresh element and its CSS loop starts
// from the first frame instead of wherever it had reached.
const loaderRun = ref(0);
let curtainUp = false;
let cover = null; // resolves once the curtain fully covers the page
let curtainTl = null;

function hashTarget(hash) {
    const id = hash.slice(1);
    try {
        return document.getElementById(decodeURIComponent(id));
    } catch {
        return document.getElementById(id);
    }
}

function applyScroll() {
    if (pendingScroll.hash) {
        const target = hashTarget(pendingScroll.hash);
        if (target) return scrollToElement(target, 96);
    }
    scrollToY(pendingScroll.top, false);
}

// Page transition: an emerald curtain sweeps up over the old page carrying the preloader's
// animated mark, the page swaps underneath, then the curtain lifts away. The curtain rises as
// soon as navigation starts, so it is also the loader while the next page's code and copy
// download. Reduced motion swaps pages instantly.
function raiseCurtain() {
    if (cover) return cover;
    curtainUp = true;
    curtainTl?.kill();
    loaderRun.value++;
    cover = new Promise((resolve) => {
        nextTick(() => {
            curtainTl = gsap
                .timeline({ onComplete: resolve })
                .set(curtain.value, { visibility: 'visible' })
                .fromTo(curtain.value, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.24, ease: 'power2.inOut' })
                .fromTo(loader.value, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.16, ease: 'power3.out' }, 0.08);
        });
    });
    return cover;
}

function lowerCurtain(onDone) {
    cover = null;
    curtainTl?.kill();
    curtainTl = gsap
        .timeline({
            onComplete: () => {
                gsap.set(curtain.value, { visibility: 'hidden' });
                curtainUp = false;
                onDone?.();
            }
        })
        .to(loader.value, { opacity: 0, y: -8, duration: 0.12, ease: 'power2.in' })
        .to(curtain.value, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.3, ease: 'power2.inOut' }, 0);
}

// Country slides share the home view so the carousel can keep focus and crossfade in place.
const viewKey = (route) => (route.name === 'home' || route.name === 'market-home' ? `home:${route.params.lang}` : route.path);
const swapsPage = (to, from) => from.matched.length > 0 && viewKey(to) !== viewKey(from) && to.name !== 'portal';

function onLeave(el, done) {
    if (reducedMotion() || !curtain.value || !cover) {
        // Let Vue finish the current RouterView patch before an out-in transition swaps pages.
        queueMicrotask(done);
        return;
    }
    raiseCurtain().then(done);
}

function onAfterLeave() {
    // Old page's triggers are gone; reset scroll before the new page renders.
    ScrollTrigger.getAll().forEach((t) => t.vars.id === 'page' && t.kill());
    scrollToY(0, false);
}

function onEnter(el, done) {
    nextTick(() => {
        applyScroll();
        refreshTriggers();
        main.value?.focus({ preventScroll: true });
        window.dispatchEvent(new CustomEvent('bp:page-enter'));
        if (!curtainUp) return done();
        lowerCurtain(done);
    });
}

function onHash(e) {
    const target = hashTarget(e.detail);
    if (target) scrollToElement(target, 96);
}

let removeBefore;
let removeAfter;
let removeError;
let navTimer = null;
const NAV_DELAY = 200; // ms before the curtain rises — fast cached routes skip it entirely

function cancelNavTimer() {
    if (navTimer) { clearTimeout(navTimer); navTimer = null; }
}

function uncoverFailedNavigation() {
    cancelNavTimer();
    const failed = cover;
    failed?.then(() => cover === failed && lowerCurtain());
}

onMounted(() => {
    initSmoother();
    refreshTriggers();
    window.addEventListener('bp:hash', onHash);
    // Fonts change line lengths; re-measure scroll positions once they settle.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    if (pendingScroll.hash) setTimeout(applyScroll, 300);

    // Only raise the curtain if navigation takes longer than NAV_DELAY. Fast cached routes
    // resolve before the timer fires, so afterEach cancels it and no curtain appears.
    removeBefore = router.beforeEach((to, from) => {
        if (reducedMotion() || !swapsPage(to, from)) return;
        cancelNavTimer();
        navTimer = setTimeout(() => { navTimer = null; raiseCurtain(); }, NAV_DELAY);
    });
    removeAfter = router.afterEach((to, from, failure) => {
        // Navigation finished — cancel the pending curtain if it hasn't risen yet.
        cancelNavTimer();
        // A cancelled navigation was replaced by a newer one, which keeps using this cover.
        if (!failure || isNavigationFailure(failure, NavigationFailureType.cancelled)) return;
        uncoverFailedNavigation();
    });
    removeError = router.onError(uncoverFailedNavigation);
});
onBeforeUnmount(() => {
    cancelNavTimer();
    window.removeEventListener('bp:hash', onHash);
    removeBefore?.();
    removeAfter?.();
    removeError?.();
});
</script>

<template>
    <a class="bp-skip" href="#main">{{ c.ui.skip }}</a>
    <SiteHeader />
    <div id="bp-smooth-wrapper">
        <div id="bp-smooth-content">
            <main id="main" ref="main" tabindex="-1">
                <RouterView v-slot="{ Component, route }">
                    <Transition :css="false" mode="out-in" @leave="onLeave" @after-leave="onAfterLeave" @enter="onEnter">
                        <component :is="Component" :key="viewKey(route)" />
                    </Transition>
                </RouterView>
            </main>
            <SiteFooter />
        </div>
    </div>
    <BpWhatsApp />
    <BpAnalyticsConsent />
    <div ref="curtain" class="bp-curtain" aria-hidden="true">
        <div ref="loader" class="bp-curtain__loader">
            <BpLoader :key="loaderRun" />
        </div>
    </div>
</template>

<style>
.bp-curtain {
    position: fixed;
    inset: 0;
    z-index: 90;
    display: grid;
    place-items: center;
    background: var(--em-950);
    visibility: hidden;
    pointer-events: none;
}

.bp-curtain__loader {
    opacity: 0;
}

/* The preloader's 3.2s loop, quickened so both blades draw while a quick page swap is covered. */
.bp-curtain .bp-loader {
    --bpl-loop: 2s;
}
</style>
