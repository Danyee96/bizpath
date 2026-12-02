<script setup>
// Cal.com booking calendar, embedded inline as the last step of the consultation form.
// The embed script loads only when this step opens. The visitor's details are pre-filled and the
// enquiry reference travels as booking metadata, so the Cal.com webhook (backend
// CalWebhookController) can attach the booked time to the enquiry. If the calendar cannot load,
// a link to the same booking page (also pre-filled) takes its place.
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { CAL_LINK, CAL_ORIGIN, CAL_PAGE_ORIGIN } from '../config';
import { locale } from '../i18n';

const props = defineProps({
    name: { type: String, default: '' },
    email: { type: String, default: '' },
    notes: { type: String, default: '' },
    reference: { type: String, default: '' },
    copy: { type: Object, required: true }
});
const emit = defineEmits(['booked']);

const NAMESPACE = 'bizpath-consultation';
const EMBED_SCRIPT = 'https://app.cal.com/embed/embed.js';
const LOAD_TIMEOUT = 15000;

const el = ref(null);
const state = ref('loading'); // loading | ready | failed
let timer;
let booked = false;

const prefill = computed(() => ({
    name: props.name,
    email: props.email,
    notes: props.notes,
    ...(props.reference && { 'metadata[reference]': props.reference })
}));

/** The booking page itself, with the same details, for when the embed cannot load. */
const directLink = computed(() => {
    const url = new URL(`${CAL_PAGE_ORIGIN}/${CAL_LINK}`);
    Object.entries(prefill.value).forEach(([k, v]) => v && url.searchParams.set(k, v));
    return url.toString();
});

/** Cal.com's loader: queues calls until embed.js arrives (from Cal.com's install snippet). */
function installLoader() {
    if (window.Cal) return;
    const cal = function (...args) {
        if (!cal.loaded) {
            cal.ns = {};
            cal.q = cal.q || [];
            const script = document.head.appendChild(document.createElement('script'));
            script.src = EMBED_SCRIPT;
            script.async = true;
            script.onerror = () => fail();
            cal.loaded = true;
        }
        if (args[0] === 'init') {
            const api = (...a) => api.q.push(a);
            api.q = [];
            const ns = args[1];
            if (typeof ns === 'string') {
                cal.ns[ns] = cal.ns[ns] || api;
                cal.ns[ns].q.push(args);
                cal.q.push(['initNamespace', ns]);
            } else cal.q.push(args);
            return;
        }
        cal.q.push(args);
    };
    window.Cal = cal;
}

function fail() {
    if (state.value !== 'ready') state.value = 'failed';
}

function onBooked(event) {
    // Cal.com can fire both its newer and older booking events for one booking: report it once.
    if (booked) return;
    booked = true;
    const d = event?.detail?.data || {};
    // bookingSuccessfulV2 sends startTime/endTime; the older event sends date and a booking object.
    const start = d.startTime || d.date || d.booking?.startTime || '';
    const end = d.endTime || d.booking?.endTime || '';
    emit('booked', { start, end, uid: d.uid || d.booking?.uid || '' });
}

onMounted(() => {
    installLoader();
    const Cal = window.Cal;
    if (!Cal.ns?.[NAMESPACE]) Cal('init', NAMESPACE, { origin: CAL_ORIGIN });
    const cal = Cal.ns[NAMESPACE];
    cal('inline', {
        elementOrSelector: el.value,
        calLink: CAL_LINK,
        config: { layout: 'month_view', theme: 'light', useSlotsViewOnSmallScreen: 'true', ...prefill.value }
    });
    cal('ui', {
        theme: 'light',
        layout: 'month_view',
        hideEventTypeDetails: false,
        cssVarsPerTheme: { light: { 'cal-brand': '#006B4F' } }
    });
    cal('on', { action: 'linkReady', callback: () => ((state.value = 'ready'), clearTimeout(timer)) });
    cal('on', { action: 'linkFailed', callback: fail });
    cal('on', { action: 'bookingSuccessfulV2', callback: onBooked });
    cal('on', { action: 'bookingSuccessful', callback: onBooked });
    timer = setTimeout(fail, LOAD_TIMEOUT);
});

onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
    <div class="bc" :class="`is-${state}`" :lang="locale">
        <p v-if="state === 'loading'" class="bc-status" role="status">
            <span class="bc-spinner" aria-hidden="true"></span>{{ copy.bookingLoading }}
        </p>
        <div v-if="state === 'failed'" class="bc-fallback" role="alert">
            <p>{{ copy.bookingFallback }}</p>
            <a :href="directLink" target="_blank" rel="noopener" class="bp-link">{{ copy.bookingOpen }} ↗</a>
        </div>
        <div v-show="state !== 'failed'" ref="el" class="bc-frame"></div>
    </div>
</template>

<style scoped>
.bc {
    position: relative;
    min-height: 520px;
    border-radius: 20px;
    border: 1px solid var(--line);
    background: #fff;
    overflow: hidden;
}

.bc-frame {
    width: 100%;
    min-height: 520px;
}

.bc.is-loading .bc-frame {
    opacity: 0;
}

.bc-status,
.bc-fallback {
    position: absolute;
    inset: 0;
    display: grid;
    place-content: center;
    justify-items: center;
    gap: 14px;
    padding: 24px;
    text-align: center;
    color: var(--ink-2);
    font-size: 0.95rem;
}

.bc-status {
    grid-auto-flow: column;
    align-items: center;
    gap: 12px;
}

.bc-spinner {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    border: 2px solid var(--line-strong);
    border-top-color: var(--em-600);
    animation: bc-spin 0.8s linear infinite;
}

@keyframes bc-spin {
    to {
        transform: rotate(360deg);
    }
}

@media (prefers-reduced-motion: reduce) {
    .bc-spinner {
        animation-duration: 2.4s;
    }
}
</style>
