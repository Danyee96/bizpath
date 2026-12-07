<script setup>
// MISA licence eligibility check: six questions, answered one at a time, then a general indication
// with the specific points to check. Nothing is sent anywhere; answers live only in this page.
import { computed, nextTick, reactive, ref, useId } from 'vue';
import { useSite } from '../i18n';
import { useLazyContent } from '../lazyContent';
import { SAUDI_ELIGIBILITY_SLUG } from '../slugs';
import { breadcrumbLd, faqLd, useSeo } from '../seo';
import BpArrow from '../components/BpArrow.vue';
import BpButton from '../components/BpButton.vue';
import BpPageHero from '../components/BpPageHero.vue';
import BpPageFaq from '../components/BpPageFaq.vue';

const { c, lp, isRtl } = useSite();
const saudi = useLazyContent('saudi');
const e = computed(() => saudi.value?.eligibility);
const uid = useId();

const step = ref(0);
const answers = reactive({});
const heading = ref(null);

const total = computed(() => e.value?.questions.length || 0);
const done = computed(() => total.value > 0 && step.value >= total.value);
const current = computed(() => e.value?.questions[step.value]);
const chosen = computed(() => (e.value ? e.value.questions.map((q) => q.options.find((o) => o.value === answers[q.id])).filter(Boolean) : []));
const resultKey = computed(() => ['good', 'check', 'review'][Math.max(0, ...chosen.value.map((o) => o.level))]);
const notes = computed(() => chosen.value.filter((o) => o.note).map((o) => e.value.notes[o.note]));
const progress = computed(() => (done.value ? 100 : Math.round((step.value / total.value) * 100)));

const path = `/jurisdictions/saudi-arabia/${SAUDI_ELIGIBILITY_SLUG}`;
const crumbs = computed(() => [
    { name: c.value.ui.home, path: '' },
    { name: c.value.nav.jurisdictions, path: '/jurisdictions' },
    { name: c.value.jurisdictions['saudi-arabia'].name, path: '/jurisdictions/saudi-arabia' },
    { name: c.value.nav.eligibility, path }
]);

useSeo(() => (e.value ? { title: e.value.meta.title, description: e.value.meta.description, path, jsonLd: [breadcrumbLd(crumbs.value), faqLd(c.value.pageFaqs.eligibility)] } : null));

// Focus moves to the new question (or the result) once the swap transition has finished.
const go = (to) => (step.value = to);
const focusHeading = () => nextTick(() => heading.value?.focus());
const next = () => current.value && answers[current.value.id] && go(step.value + 1);
const back = () => step.value > 0 && go(step.value - 1);
function restart() {
    Object.keys(answers).forEach((k) => delete answers[k]);
    go(0);
}
</script>

<template>
    <div v-if="e">
        <BpPageHero :eyebrow="e.hero.eyebrow" :title="e.hero.title" :lead="e.hero.lead" :crumbs="crumbs" compact />

        <section class="el-section">
            <div class="bp-container el">
                <div class="el-card">
                    <div
                        class="el-progress"
                        role="progressbar"
                        :aria-label="`${e.question} ${Math.min(step + 1, total)} ${e.of} ${total}`"
                        aria-valuemin="0"
                        aria-valuemax="100"
                        :aria-valuenow="progress"
                        :style="{ '--steps': total }"
                    >
                        <span v-for="i in total" :key="i" class="el-progress__seg" :class="{ 'is-on': done || i <= step + 1 }"></span>
                    </div>

                    <Transition name="el-swap" mode="out-in" @after-enter="focusHeading">
                        <form v-if="!done" :key="current.id" class="el-q" @submit.prevent="next">
                            <p class="el-count">{{ e.question }} {{ step + 1 }} {{ e.of }} {{ total }}</p>
                            <fieldset :aria-describedby="`${uid}-help`">
                                <legend ref="heading" tabindex="-1" class="bp-h3 el-q__title">{{ current.q }}</legend>
                                <p :id="`${uid}-help`" class="el-help">{{ current.help }}</p>
                                <div class="el-options">
                                    <label v-for="o in current.options" :key="o.value" class="el-option" :class="{ 'is-on': answers[current.id] === o.value }">
                                        <RadioButton v-model="answers[current.id]" class="el-option__control" :name="current.id" :value="o.value" />
                                        <span class="el-option__label">{{ o.label }}</span>
                                        <span class="el-option__mark" aria-hidden="true">
                                            <svg viewBox="0 0 14 14" width="12" height="12" fill="none"><path d="m3 7.4 2.6 2.6L11 4.4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" /></svg>
                                        </span>
                                    </label>
                                </div>
                            </fieldset>
                            <div class="el-nav">
                                <button v-if="step > 0" type="button" class="el-back" @click="back">{{ isRtl ? '→' : '←' }} {{ e.back }}</button>
                                <BpButton type="submit" variant="primary" :class="{ 'is-disabled': !answers[current.id] }" :aria-disabled="!answers[current.id]">
                                    {{ step === total - 1 ? e.finish : e.next }}
                                </BpButton>
                            </div>
                        </form>

                        <div v-else key="result" class="el-result" :class="`is-${resultKey}`" role="status">
                            <div class="el-result__head">
                                <span class="el-result__icon" aria-hidden="true">
                                    <svg v-if="resultKey === 'good'" viewBox="0 0 24 24" width="26" height="26" fill="none"><path d="m6 12.5 4 4L18 8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" /></svg>
                                    <svg v-else viewBox="0 0 24 24" width="26" height="26" fill="none"><path d="M12 7v6.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" /><circle cx="12" cy="17" r="1.3" fill="currentColor" /></svg>
                                </span>
                                <p class="el-result__eyebrow">{{ e.resultEyebrow }}</p>
                            </div>
                            <h2 ref="heading" tabindex="-1" class="bp-h2 el-result__title">{{ e.results[resultKey].title }}</h2>
                            <p class="bp-lead el-result__text">{{ e.results[resultKey].text }}</p>

                            <div class="el-block">
                                <h3 class="bp-h4">{{ e.pointsTitle }}</h3>
                                <ul v-if="notes.length" class="el-notes">
                                    <li v-for="n in notes" :key="n">{{ n }}</li>
                                </ul>
                                <p v-else class="el-help">{{ e.noPoints }}</p>
                            </div>

                            <div class="el-block">
                                <h3 class="bp-h4">{{ e.nextTitle }}</h3>
                                <ol class="el-steps">
                                    <li v-for="(s, i) in e.nextSteps" :key="s">
                                        <span class="el-steps__num">{{ i + 1 }}</span>
                                        <span>{{ s }}</span>
                                    </li>
                                </ol>
                            </div>

                            <div class="el-actions">
                                <BpButton :to="{ path: lp('contact'), query: { service: 'company-formation', jurisdiction: 'saudi-arabia' } }" variant="gold">{{ e.cta }}</BpButton>
                                <RouterLink :to="lp('jurisdictions/saudi-arabia/misa-licence')" class="bp-link">{{ e.guide }} <BpArrow :size="16" /></RouterLink>
                                <button type="button" class="el-back el-restart" @click="restart">{{ e.restart }}</button>
                            </div>
                        </div>
                    </Transition>

                    <p class="el-disclaimer">{{ e.disclaimer }}</p>
                </div>
            </div>
        </section>
        <BpPageFaq :items="c.pageFaqs.eligibility" :eyebrow="c.ui.commonQuestions" :title="c.home.faq.title" />
    </div>
</template>

<style scoped>
/* Matches the consultation form (components/BpInquiryForm.vue): white card over the hero,
   segmented progress, tappable answer rows and the same navigation row. */
.el-section {
    position: relative;
    z-index: 2;
    margin-top: -56px;
    padding-bottom: clamp(64px, 8vw, 120px);
}

.el {
    display: grid;
    justify-items: center;
}

.el-card {
    width: 100%;
    max-width: 50rem;
    display: grid;
    gap: 28px;
    padding: clamp(24px, 4vw, 52px);
    border-radius: 28px;
    background: #fff;
    border: 1px solid rgba(15, 21, 18, 0.06);
    box-shadow:
        0 1px 2px rgba(2, 26, 20, 0.04),
        0 24px 60px -32px rgba(2, 26, 20, 0.28);
}

.el-card > *,
.el-q > *,
.el-result > * {
    min-width: 0;
}

/* ---------- Progress: one segment per question ---------- */
.el-progress {
    display: grid;
    grid-template-columns: repeat(var(--steps, 6), minmax(0, 1fr));
    gap: 6px;
}

.el-progress__seg {
    height: 4px;
    border-radius: 999px;
    background: rgba(15, 21, 18, 0.08);
    overflow: hidden;
}

.el-progress__seg::after {
    content: '';
    display: block;
    height: 100%;
    border-radius: inherit;
    background: var(--em-600);
    transform: scaleX(0);
    transform-origin: left center;
    transition: transform 0.5s var(--ease-out);
}

html[dir='rtl'] .el-progress__seg::after {
    transform-origin: right center;
}

.el-progress__seg.is-on::after {
    transform: scaleX(1);
}

/* ---------- Question ---------- */
.el-q,
.el-result {
    display: grid;
    gap: 22px;
}

.el-count {
    color: var(--ink-3);
    font-size: 0.88rem;
    font-weight: 500;
}

.el-q fieldset {
    display: grid;
    gap: 10px;
    border: 0;
    padding: 0;
    margin: 0;
}

.el-q__title,
.el-result__title {
    outline: none;
}

.el-help {
    color: var(--ink-3);
}

.el-options {
    display: grid;
    gap: 10px;
    margin-top: 12px;
}

.el-option {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr) 24px;
    align-items: center;
    gap: 14px;
    min-height: 60px;
    padding: 14px 18px;
    border-radius: 16px;
    border: 1px solid var(--line-strong);
    background: #fff;
    color: var(--ink);
    font-weight: 500;
    cursor: pointer;
    transition:
        border-color 0.25s var(--ease-out),
        background-color 0.25s var(--ease-out),
        box-shadow 0.25s var(--ease-out);
}

.el-option:hover {
    border-color: var(--button-brand-outline);
}

.el-option.is-on {
    border-color: var(--button-brand-outline);
    background: color-mix(in srgb, var(--button-brand-bg) 10%, #fff);
    box-shadow: inset 0 0 0 1px var(--button-brand-outline);
}

.el-option__control {
    position: absolute;
    opacity: 0;
    inset: 0;
    margin: 0;
    cursor: pointer;
}

.el-option:has(.el-option__control:focus-within) {
    outline: 2px solid var(--button-brand-focus);
    outline-offset: 3px;
}

/* Empty circle; a filled check when chosen. */
.el-option__mark {
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    border: 1.5px solid var(--line-strong);
    color: transparent;
    transition:
        background-color 0.25s var(--ease-out),
        border-color 0.25s var(--ease-out),
        color 0.25s var(--ease-out);
}

.el-option.is-on .el-option__mark {
    border-color: var(--button-brand-bg);
    background: var(--button-brand-bg);
    color: var(--button-brand-text);
}

/* ---------- Navigation ---------- */
.el-nav,
.el-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 16px 24px;
}

.el-nav {
    padding-top: 18px;
    border-top: 1px solid var(--line);
}

.el-actions {
    justify-content: flex-start;
    padding-top: 8px;
}

.el-nav .bp-btn {
    margin-inline-start: auto;
}

.el-nav .is-disabled {
    opacity: 0.4;
    pointer-events: none;
}

.el-back {
    padding: 10px 0;
    border: 0;
    background: none;
    color: var(--ink-2);
    font: inherit;
    font-weight: 500;
    cursor: pointer;
    transition: color 0.2s;
}

.el-back:hover {
    color: var(--ink);
}

.el-restart {
    color: var(--em-600);
    font-weight: 600;
}

/* ---------- Result ---------- */
.el-result {
    --tone: var(--em-600);
}

.el-result.is-check {
    --tone: var(--gold-700);
}

.el-result.is-review {
    --tone: #b4532a;
}

.el-result__head {
    display: flex;
    align-items: center;
    gap: 12px;
}

.el-result__icon {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: color-mix(in srgb, var(--tone) 12%, #fff);
    color: var(--tone);
}

.el-result__eyebrow {
    color: var(--tone);
    font-size: 0.88rem;
    font-weight: 600;
}

.el-result__text {
    color: var(--ink-2);
}

.el-block {
    display: grid;
    gap: 12px;
    padding: 20px 22px;
    border-radius: 18px;
    background: var(--paper);
    border: 1px solid var(--line);
}

.el-notes {
    display: grid;
    gap: 10px;
}

.el-notes li {
    position: relative;
    padding-inline-start: 18px;
    color: var(--ink-2);
}

.el-notes li::before {
    content: '';
    position: absolute;
    inset-inline-start: 0;
    top: 0.62em;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--tone);
}

.el-steps {
    display: grid;
    gap: 12px;
    color: var(--ink-2);
}

.el-steps li {
    display: flex;
    gap: 12px;
}

.el-steps__num {
    flex: none;
    display: inline-grid;
    place-items: center;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: var(--em-600);
    color: #fff;
    font-family: 'Inter', sans-serif;
    font-size: 0.78rem;
    font-weight: 600;
}

.el-disclaimer {
    padding-top: 18px;
    border-top: 1px solid var(--line);
    font-size: 0.84rem;
    color: var(--ink-3);
}

@media (max-width: 640px) {
    .el-nav .bp-btn {
        flex: 1 1 100%;
        justify-content: center;
    }
}

.el-swap-enter-active,
.el-swap-leave-active {
    transition:
        opacity 0.3s var(--ease-out),
        transform 0.4s var(--ease-out);
}

.el-swap-enter-from {
    opacity: 0;
    transform: translateY(10px);
}

.el-swap-leave-to {
    opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
    .el-swap-enter-active,
    .el-swap-leave-active,
    .el-progress__seg::after,
    .el-option,
    .el-option__mark {
        transition: none;
    }
}
</style>
