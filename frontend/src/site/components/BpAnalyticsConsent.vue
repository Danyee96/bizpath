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
        <Teleport to="body">
            <Transition name="bp-consent">
                <!-- A non-modal dialog. <aside> may not take role="dialog" (ARIA in HTML), so it is a <div>. -->
                <div v-if="open" class="bp-consent" role="dialog" aria-modal="false" aria-labelledby="bp-consent-title">
                    <div>
                        <h2 id="bp-consent-title">{{ c.analyticsConsent.title }}</h2>
                        <p>
                            {{ c.analyticsConsent.text }}
                            <RouterLink :to="lp('legal/privacy')">{{ c.analyticsConsent.privacy }}</RouterLink>
                        </p>
                    </div>
                    <div class="bp-consent__actions">
                        <button type="button" class="bp-consent__decline" @click="choose('denied')">{{ c.analyticsConsent.decline }}</button>
                        <button type="button" class="bp-consent__accept" @click="choose('granted')">{{ c.analyticsConsent.accept }}</button>
                    </div>
                </div>
            </Transition>
        </Teleport>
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
.bp-consent__accept { background: var(--button-brand-bg); color: var(--button-brand-text); }
.bp-consent__decline { border: 1px solid var(--button-brand-bg); color: var(--button-brand-bg); }
.bp-consent__settings {
    min-height: 44px;
    padding-inline: 12px;
    color: var(--on-dark-2);
    font-size: 0.86rem;
    text-align: start;
}

.bp-consent__settings:hover {
    color: var(--on-dark);
}
.bp-consent-enter-active, .bp-consent-leave-active { transition: opacity 0.25s, transform 0.25s; }
.bp-consent-enter-from, .bp-consent-leave-to { opacity: 0; transform: translateY(12px); }

@media (min-width: 700px) {
    .bp-consent { grid-template-columns: 1fr auto; align-items: center; }
}

@media (max-width: 699px), (max-height: 500px) {
    .bp-consent {
        gap: 14px;
        max-block-size: calc(100dvh - 32px - env(safe-area-inset-bottom));
        overflow-y: auto;
        padding: 16px;
    }

    .bp-consent__actions {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        align-items: stretch;
        gap: 8px;
    }

    .bp-consent__actions button {
        min-height: 44px;
        padding: 6px 8px;
        line-height: 1.25;
    }
}

@media print {
    .bp-consent, .bp-consent__settings { display: none; }
}
</style>
