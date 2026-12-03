<script setup>
import { ref, useId } from 'vue';
import { gsap, reducedMotion } from '../motion';

defineProps({
    items: { type: Array, required: true },
    tone: { type: String, default: 'light' }
});

const open = ref(-1);
const uid = useId();

function toggle(i) {
    open.value = open.value === i ? -1 : i;
}

// Height animation for the answer panel (instant when reduced motion is preferred).
function enter(el, done) {
    if (reducedMotion()) return done();
    gsap.fromTo(el, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.6, ease: 'expo.out', onComplete: done });
}
function leave(el, done) {
    if (reducedMotion()) return done();
    gsap.to(el, { height: 0, opacity: 0, duration: 0.4, ease: 'power3.inOut', onComplete: done });
}
</script>

<template>
    <ul class="bp-faq" :class="`bp-faq--${tone}`">
        <li v-for="(item, i) in items" :key="item.q" class="bp-faq__item" :class="{ 'is-open': open === i }">
            <h3>
                <button :id="`${uid}-q${i}`" type="button" class="bp-faq__q" :aria-expanded="open === i" :aria-controls="`${uid}-a${i}`" @click="toggle(i)">
                    <span>{{ item.q }}</span>
                    <span class="bp-faq__icon" aria-hidden="true"></span>
                </button>
            </h3>
            <Transition :css="false" @enter="enter" @leave="leave">
                <div v-show="open === i" :id="`${uid}-a${i}`" role="region" :aria-labelledby="`${uid}-q${i}`" class="bp-faq__a">
                    <p>{{ item.a }}</p>
                </div>
            </Transition>
        </li>
    </ul>
</template>

<style scoped>
.bp-faq {
    border-top: 1px solid var(--line);
}

.bp-faq__item {
    border-bottom: 1px solid var(--line);
}

.bp-faq__q {
    display: flex;
    width: 100%;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    padding: 26px 0;
    text-align: start;
    font-size: clamp(1.05rem, 1.4vw, 1.25rem);
    font-weight: 600;
    letter-spacing: -0.012em;
    line-height: 1.35;
    transition: color 0.3s var(--ease-out);
}

html[lang='ar'] .bp-faq__q {
    letter-spacing: 0;
    line-height: 1.6;
}

.bp-faq__q:hover {
    color: var(--button-brand-outline);
}

.bp-faq__icon {
    position: relative;
    flex: none;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    border: 1px solid var(--line-strong);
    transition:
        background-color 0.4s var(--ease-out),
        border-color 0.4s var(--ease-out),
        transform 0.5s var(--ease-out);
}

.bp-faq__icon::before,
.bp-faq__icon::after {
    content: '';
    position: absolute;
    inset: 50% auto auto 50%;
    width: 12px;
    height: 1.5px;
    background: currentColor;
    transform: translate(-50%, -50%);
}

.bp-faq__icon::after {
    transform: translate(-50%, -50%) rotate(90deg);
    transition: transform 0.5s var(--ease-out);
}

.is-open .bp-faq__icon {
    background: var(--button-brand-bg);
    border-color: var(--button-brand-bg);
    color: var(--button-brand-text);
}

.is-open .bp-faq__icon::after {
    transform: translate(-50%, -50%) rotate(0deg);
}

.bp-faq__a {
    overflow: hidden;
}

.bp-faq__a p {
    max-width: 46rem;
    padding-bottom: 28px;
    padding-inline-end: 60px;
    color: var(--ink-2);
}

.bp-faq--dark {
    border-color: var(--line-dark);
}

.bp-faq--dark .bp-faq__item {
    border-color: var(--line-dark);
}

.bp-faq--dark .bp-faq__q:hover {
    color: var(--button-brand-bg);
}

.bp-faq--dark .bp-faq__icon {
    border-color: var(--line-dark);
}

.bp-faq--dark .is-open .bp-faq__icon {
    background: var(--button-brand-bg);
    border-color: var(--button-brand-bg);
    color: var(--button-brand-text);
}

.bp-faq--dark .bp-faq__a p {
    color: var(--on-dark-2);
}
</style>
