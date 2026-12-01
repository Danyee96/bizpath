<script setup>
// MISA licence eligibility check: six questions, answered one at a time, then a general indication
// with the specific points to check. Nothing is sent anywhere; answers live only in this page.
import { computed, nextTick, reactive, ref, useId } from 'vue';
import { useSite } from '../i18n';
import { useLazyContent } from '../lazyContent';
import { SAUDI_ELIGIBILITY_SLUG } from '../slugs';
import { breadcrumbLd, useSeo } from '../seo';
import BpArrow from '../components/BpArrow.vue';
import BpButton from '../components/BpButton.vue';
import BpPageHero from '../components/BpPageHero.vue';

const { c, lp } = useSite();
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

useSeo(() => (e.value ? { title: e.value.meta.title, description: e.value.meta.description, path, jsonLd: [breadcrumbLd(crumbs.value)] } : null));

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

        <section class="bp-section--tight">
            <div class="bp-container el">
                <div class="el-card">
                    <div
                        class="el-progress"
                        role="progressbar"
                        :aria-label="`${e.question} ${Math.min(step + 1, total)} ${e.of} ${total}`"
                        aria-valuemin="0"
                        aria-valuemax="100"
                        :aria-valuenow="progress"
                    >
                        <span :style="{ inlineSize: `${progress}%` }"></span>
                    </div>

                    <Transition name="el-swap" mode="out-in" @after-enter="focusHeading">
                        <form v-if="!done" :key="current.id" class="el-q" @submit.prevent="next">
                            <p class="el-count">{{ e.question }} {{ step + 1 }} {{ e.of }} {{ total }}</p>
                            <fieldset :aria-describedby="`${uid}-help`">
                                <legend ref="heading" tabindex="-1" class="bp-h3 el-q__title">{{ current.q }}</legend>
                                <p :id="`${uid}-help`" class="el-help">{{ current.help }}</p>
                                <div class="el-options">
                                    <label v-for="o in current.options" :key="o.value" class="el-option" :class="{ 'is-on': answers[current.id] === o.value }">
                                        <input v-model="answers[current.id]" type="radio" :name="current.id" :value="o.value" />
                                        <span class="el-option__mark" aria-hidden="true"></span>
                                        <span>{{ o.label }}</span>
                                    </label>
                                </div>
                            </fieldset>
                            <div class="el-nav">
                                <button v-if="step > 0" type="button" class="el-back" @click="back">{{ e.back }}</button>
                                <BpButton type="submit" variant="primary" :class="{ 'is-disabled': !answers[current.id] }" :aria-disabled="!answers[current.id]">
                                    {{ step === total - 1 ? e.finish : e.next }}
                                </BpButton>
                            </div>
                        </form>

                        <div v-else key="result" class="el-result" :class="`is-${resultKey}`" role="status">
                            <p class="bp-eyebrow">{{ e.resultEyebrow }}</p>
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
                                        <span class="bp-num">{{ String(i + 1).padStart(2, '0') }}</span>
                                        {{ s }}
                                    </li>
                                </ol>
                            </div>

                            <div class="el-actions">
                                <BpButton :to="{ path: lp('contact'), query: { service: 'company-formation', jurisdiction: 'saudi-arabia' } }" variant="gold">{{ e.cta }}</BpButton>
                                <RouterLink :to="lp('jurisdictions/saudi-arabia/misa-licence')" class="bp-link">{{ e.guide }} <BpArrow :size="16" /></RouterLink>
                                <button type="button" class="el-back" @click="restart">{{ e.restart }}</button>
                            </div>
                        </div>
                    </Transition>

                    <p class="el-disclaimer">{{ e.disclaimer }}</p>
                </div>
            </div>
        </section>
    </div>
</template>

<style scoped>
.el {
    display: grid;
    justify-items: center;
}

.el-card {
    width: 100%;
    max-width: 52rem;
    display: grid;
    gap: 32px;
    padding: clamp(28px, 4vw, 56px);
    border-radius: 28px;
    border: 1px solid var(--line);
    background: var(--paper);
    box-shadow: 0 30px 80px -50px rgba(2, 26, 20, 0.35);
}

.el-progress {
    height: 4px;
    border-radius: 4px;
    background: var(--paper-2);
    overflow: hidden;
}

.el-progress span {
    display: block;
    block-size: 100%;
    background: var(--em-600);
    border-radius: inherit;
    transition: inline-size 0.6s var(--ease-out);
}

.el-card > *,
.el-q > *,
.el-result > * {
    min-width: 0;
}

.el-q,
.el-result {
    display: grid;
    gap: 22px;
}

.el-count {
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--gold-700);
}

html[lang='ar'] .el-count {
    letter-spacing: 0;
    text-transform: none;
    font-size: 0.9rem;
}

.el-q fieldset {
    display: grid;
    gap: 12px;
    border: 0;
    padding: 0;
    margin: 0;
}

.el-q__title,
.el-result__title {
    outline: none;
}

.el-help {
    color: var(--ink-2);
}

.el-options {
    display: grid;
    gap: 10px;
    margin-top: 10px;
}

.el-option {
    position: relative;
    display: grid;
    grid-template-columns: 22px 1fr;
    align-items: center;
    gap: 14px;
    padding: 16px 18px;
    border-radius: 16px;
    border: 1px solid var(--line-strong);
    cursor: pointer;
    transition:
        border-color 0.3s var(--ease-out),
        background-color 0.3s var(--ease-out);
}

.el-option:hover {
    border-color: var(--em-600);
}

.el-option.is-on {
    border-color: var(--em-600);
    background: var(--paper-2);
}

.el-option input {
    position: absolute;
    opacity: 0;
    inset: 0;
    margin: 0;
    cursor: pointer;
}

.el-option:has(input:focus-visible) {
    outline: 2px solid var(--em-600);
    outline-offset: 2px;
}

.el-option__mark {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    border: 1.5px solid var(--line-strong);
    display: grid;
    place-items: center;
    transition: border-color 0.3s;
}

.el-option.is-on .el-option__mark {
    border-color: var(--em-600);
}

.el-option.is-on .el-option__mark::after {
    content: '';
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--em-600);
}

.el-nav,
.el-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 16px 28px;
}

.el-actions {
    justify-content: flex-start;
    padding-top: 8px;
}

.el-nav .bp-btn {
    margin-inline-start: auto;
}

.el-nav .is-disabled {
    opacity: 0.45;
    pointer-events: none;
}

.el-back {
    font-weight: 500;
    color: var(--ink-2);
    text-decoration: underline;
    text-underline-offset: 4px;
    transition: color 0.3s;
}

.el-back:hover {
    color: var(--em-600);
}

.el-result {
    padding-inline-start: 22px;
    border-inline-start: 4px solid var(--em-600);
}

.el-result.is-check {
    border-color: var(--gold);
}

.el-result.is-review {
    border-color: #b4532a;
}

.el-result__text {
    color: var(--ink-2);
}

.el-block {
    display: grid;
    gap: 12px;
}

.el-notes {
    display: grid;
    gap: 10px;
}

.el-notes li {
    padding: 14px 18px;
    border-radius: 14px;
    background: var(--paper-2);
    color: var(--ink-2);
}

.el-steps {
    display: grid;
    gap: 10px;
    color: var(--ink-2);
}

.el-steps .bp-num {
    color: var(--gold-700);
    font-weight: 600;
    margin-inline-end: 10px;
}

.el-disclaimer {
    padding-top: 22px;
    border-top: 1px solid var(--line);
    font-size: 0.86rem;
    color: var(--ink-3);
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
    .el-progress span {
        transition: none;
    }
}
</style>
