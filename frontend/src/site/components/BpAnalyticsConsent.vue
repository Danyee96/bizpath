<script setup>
import { ref } from 'vue';
import { analyticsConfigured, analyticsConsent, setAnalyticsConsent } from '../analytics';
import { useSite } from '../i18n';

const { c, lp } = useSite();
const open = ref(analyticsConfigured && analyticsConsent() === null);

function choose(value) {
    setAnalyticsConsent(value);
    open.value = false;
}
</script>

<template>
    <template v-if="analyticsConfigured">
        <Transition name="bp-consent">
            <aside v-if="open" class="bp-consent" role="dialog" aria-modal="false" :aria-label="c.analyticsConsent.title">
                <div>
                    <h2>{{ c.analyticsConsent.title }}</h2>
                    <p>
                        {{ c.analyticsConsent.text }}
                        <RouterLink :to="lp('legal/privacy')">{{ c.analyticsConsent.privacy }}</RouterLink>
                    </p>
                </div>
                <div class="bp-consent__actions">
                    <button type="button" class="bp-consent__decline" @click="choose('denied')">{{ c.analyticsConsent.decline }}</button>
                    <button type="button" class="bp-consent__accept" @click="choose('granted')">{{ c.analyticsConsent.accept }}</button>
                </div>
            </aside>
        </Transition>
        <button v-if="!open" type="button" class="bp-consent__settings" @click="open = true">{{ c.analyticsConsent.settings }}</button>
    </template>
</template>

<style scoped>
.bp-consent {
    position: fixed;
    z-index: 85;
    inset-inline: clamp(14px, 2vw, 28px);
    bottom: max(clamp(14px, 2vw, 28px), env(safe-area-inset-bottom));
    display: grid;
    gap: 20px;
    max-width: 720px;
    margin-inline: auto;
    padding: 22px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    border-radius: 20px;
    color: #fff;
    background: rgba(2, 26, 20, 0.98);
    box-shadow: 0 24px 70px rgba(0, 0, 0, 0.35);
}

.bp-consent h2 { margin-bottom: 6px; font-size: 1.08rem; font-weight: 650; }
.bp-consent p { color: var(--on-dark-2); font-size: 0.9rem; line-height: 1.55; }
.bp-consent a { color: var(--gold); text-decoration: underline; text-underline-offset: 3px; }
.bp-consent__actions { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.bp-consent__actions button { min-height: 42px; padding-inline: 18px; border-radius: 999px; font-weight: 600; font-size: 0.88rem; }
.bp-consent__accept { background: var(--gold); color: var(--em-950); }
.bp-consent__decline { border: 1px solid rgba(255, 255, 255, 0.25); color: #fff; }
.bp-consent__settings {
    position: fixed;
    z-index: 55;
    inset-inline-start: 12px;
    bottom: max(10px, env(safe-area-inset-bottom));
    padding: 7px 10px;
    border-radius: 999px;
    color: var(--ink-3);
    background: rgba(255, 255, 255, 0.9);
    border: 1px solid var(--line);
    font-size: 0.72rem;
}
.bp-consent-enter-active, .bp-consent-leave-active { transition: opacity 0.25s, transform 0.25s; }
.bp-consent-enter-from, .bp-consent-leave-to { opacity: 0; transform: translateY(12px); }

@media (min-width: 700px) {
    .bp-consent { grid-template-columns: 1fr auto; align-items: center; }
}

@media print {
    .bp-consent, .bp-consent__settings { display: none; }
}
</style>
