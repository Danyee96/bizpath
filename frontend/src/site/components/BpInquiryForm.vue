<script setup>
import { computed, nextTick, reactive, ref, useId } from 'vue';
import { locale, useSite } from '../i18n';
import { API_BASE, JURISDICTIONS, SERVICE_GROUPS, SERVICES, servicesInGroup, whatsappUrl } from '../config';
import BpButton from './BpButton.vue';
import { trackEvent } from '../analytics';

const props = defineProps({
    service: { type: String, default: '' },
    jurisdiction: { type: String, default: '' }
});

const { c, lp } = useSite();
const f = computed(() => c.value.contact.form);
const uid = useId();
const formEl = ref(null);
const startedAt = Date.now();

// ISO 3166-1 alpha-2 codes; names come from the browser in the visitor's language.
const ISO =
    'AF AX AL DZ AS AD AO AI AQ AG AR AM AW AU AT AZ BS BH BD BB BY BE BZ BJ BM BT BO BQ BA BW BR IO BN BG BF BI CV KH CM CA KY CF TD CL CN CX CC CO KM CG CD CK CR CI HR CU CW CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FK FO FJ FI FR GF PF GA GM GE DE GH GI GR GL GD GP GU GT GG GN GW GY HT VA HN HK HU IS IN ID IR IQ IE IM IL IT JM JP JE JO KZ KE KI KP KR KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MQ MR MU YT MX FM MD MC MN ME MS MA MZ MM NA NR NP NL NC NZ NI NE NG NU NF MK MP NO OM PK PW PS PA PG PY PE PH PN PL PT PR QA RE RO RU RW BL SH KN LC MF PM VC WS SM ST SA SN RS SC SL SG SX SK SI SB SO ZA GS SS ES LK SD SR SJ SE CH SY TW TJ TZ TH TL TG TK TO TT TN TR TM TC TV UG UA AE GB US UM UY UZ VU VE VN VG VI WF EH YE ZM ZW'.split(' ');
const countries = computed(() => {
    const names = new Intl.DisplayNames([locale.value], { type: 'region' });
    const collator = new Intl.Collator(locale.value);
    return ISO.map((code) => ({ code, name: names.of(code) || code })).sort((a, b) => collator.compare(a.name, b.name));
});

const form = reactive({
    name: '',
    email: '',
    phone: '',
    company: '',
    country: '',
    services: SERVICES.some((s) => s.slug === props.service) ? [props.service] : [],
    jurisdictions: JURISDICTIONS.some((j) => j.slug === props.jurisdiction) ? [props.jurisdiction] : [],
    timeline: '',
    contact_method: 'email',
    message: '',
    consent: false,
    website: '' // honeypot — real visitors never see or fill this
});

const errors = reactive({});
const touched = reactive({});
const status = ref('idle'); // idle | sending | success
const banner = ref('');
const reference = ref('');

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function check(field) {
    const e = f.value.errors;
    const v = typeof form[field] === 'string' ? form[field].trim() : form[field];
    switch (field) {
        case 'name':
        case 'country':
            return v ? '' : e.required;
        case 'email':
            return !v ? e.required : EMAIL.test(v) ? '' : e.email;
        case 'phone':
            return !v ? e.required : v.replace(/\D/g, '').length >= 7 && /^[+\d\s().-]+$/.test(v) ? '' : e.phone;
        case 'consent':
            return v ? '' : e.consent;
        default:
            return '';
    }
}
const REQUIRED = ['name', 'email', 'phone', 'country', 'consent'];
function validate(field) {
    errors[field] = check(field);
}
function blur(field) {
    touched[field] = true;
    validate(field);
}

const waFollowUp = computed(() =>
    whatsappUrl(`${c.value.ui.whatsappMessage}${reference.value ? ` (${f.value.success.reference}: ${reference.value})` : ''}`)
);

async function submit() {
    REQUIRED.forEach((k) => {
        touched[k] = true;
        validate(k);
    });
    const firstInvalid = REQUIRED.find((k) => errors[k]);
    if (firstInvalid) {
        banner.value = f.value.errors.summary;
        await nextTick();
        formEl.value?.querySelector(`[name="${firstInvalid}"]`)?.focus();
        return;
    }

    status.value = 'sending';
    banner.value = '';
    try {
        const res = await fetch(`${API_BASE}/inquiries`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ ...form, locale: locale.value, page: window.location.pathname, elapsed_ms: Date.now() - startedAt })
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok) {
            reference.value = data.reference || '';
            status.value = 'success';
            trackEvent('generate_lead', {
                form_name: 'consultation_request',
                language: locale.value,
                selected_services: form.services.length,
                selected_jurisdictions: form.jurisdictions.length
            });
            await nextTick();
            formEl.value?.closest('.bf')?.querySelector('.bf-success h3')?.focus();
            return;
        }
        status.value = 'idle';
        if (res.status === 422 && data.errors) {
            for (const key of Object.keys(data.errors)) {
                if (key in form) errors[key] = key === 'email' ? f.value.errors.email : key === 'phone' ? f.value.errors.phone : f.value.errors.required;
            }
            banner.value = f.value.errors.summary;
        } else {
            banner.value = res.status === 429 ? f.value.errors.rate : f.value.errors.network;
        }
    } catch {
        status.value = 'idle';
        banner.value = f.value.errors.network;
    }
}

function reset() {
    Object.assign(form, { name: '', email: '', phone: '', company: '', country: '', services: [], jurisdictions: [], timeline: '', contact_method: 'email', message: '', consent: false, website: '' });
    Object.keys(errors).forEach((k) => delete errors[k]);
    Object.keys(touched).forEach((k) => delete touched[k]);
    reference.value = '';
    status.value = 'idle';
}

const err = (k) => (touched[k] && errors[k]) || '';
const aria = (k) => ({ 'aria-invalid': err(k) ? 'true' : 'false', 'aria-describedby': err(k) ? `${uid}-${k}-err` : undefined });
</script>

<template>
    <div class="bf">
        <Transition name="bf-swap" mode="out-in">
            <div v-if="status === 'success'" key="ok" class="bf-success" role="status">
                <svg class="bf-success__icon" viewBox="0 0 64 64" aria-hidden="true">
                    <circle cx="32" cy="32" r="30" />
                    <path d="m20 33 8 8 16-18" />
                </svg>
                <h3 tabindex="-1" class="bp-h3">{{ f.success.title }}</h3>
                <p class="bp-body">{{ f.success.text }}</p>
                <p v-if="reference" class="bf-success__ref">
                    {{ f.success.reference }} <strong class="bp-ltr">{{ reference }}</strong>
                </p>
                <div class="bf-success__actions">
                    <BpButton :href="waFollowUp" external variant="primary">{{ f.success.whatsapp }}</BpButton>
                    <button type="button" class="bp-link" @click="reset">{{ f.success.again }}</button>
                </div>
            </div>

            <form v-else key="form" ref="formEl" class="bf-form" novalidate @submit.prevent="submit">
                <div class="bf-head">
                    <h2 class="bp-h3">{{ f.title }}</h2>
                    <p class="bf-intro">{{ f.intro }}</p>
                </div>

                <p v-if="banner" class="bf-banner" role="alert">{{ banner }}</p>

                <fieldset class="bf-group">
                    <legend class="bp-label">{{ f.servicesLabel }}</legend>
                    <div v-for="g in SERVICE_GROUPS" :key="g" class="bf-subgroup">
                        <p :id="`${uid}-group-${g}`" class="bf-subgroup__title">{{ c.serviceGroups[g].title }}</p>
                        <div class="bf-chips" role="group" :aria-labelledby="`${uid}-group-${g}`">
                            <label v-for="s in servicesInGroup(g)" :key="s.slug" class="bf-chip">
                                <input v-model="form.services" type="checkbox" name="services" :value="s.slug" />
                                <span>{{ c.services[s.slug].title }}<span v-if="s.soon" class="bp-soon">{{ c.ui.soon }}</span></span>
                            </label>
                        </div>
                    </div>
                </fieldset>

                <fieldset class="bf-group">
                    <legend class="bp-label">{{ f.jurisdictionsLabel }}</legend>
                    <div class="bf-chips">
                        <label v-for="j in JURISDICTIONS" :key="j.slug" class="bf-chip">
                            <input v-model="form.jurisdictions" type="checkbox" name="jurisdictions" :value="j.slug" />
                            <span>{{ c.jurisdictions[j.slug].name }}</span>
                        </label>
                        <label class="bf-chip">
                            <input v-model="form.jurisdictions" type="checkbox" name="jurisdictions" value="not-sure" />
                            <span>{{ f.notSure }}</span>
                        </label>
                    </div>
                </fieldset>

                <div class="bf-grid">
                    <div class="bp-field">
                        <label class="bp-label" :for="`${uid}-name`">{{ f.name }} *</label>
                        <input :id="`${uid}-name`" v-model="form.name" name="name" class="bp-input" autocomplete="name" maxlength="120" v-bind="aria('name')" @blur="blur('name')" />
                        <p v-if="err('name')" :id="`${uid}-name-err`" class="bp-error">{{ err('name') }}</p>
                    </div>
                    <div class="bp-field">
                        <label class="bp-label" :for="`${uid}-email`">{{ f.email }} *</label>
                        <input :id="`${uid}-email`" v-model="form.email" name="email" type="email" class="bp-input" autocomplete="email" maxlength="190" dir="ltr" v-bind="aria('email')" @blur="blur('email')" />
                        <p v-if="err('email')" :id="`${uid}-email-err`" class="bp-error">{{ err('email') }}</p>
                    </div>
                    <div class="bp-field">
                        <label class="bp-label" :for="`${uid}-phone`">{{ f.phone }} * <small>— {{ f.phoneHint }}</small></label>
                        <input
                            :id="`${uid}-phone`"
                            v-model="form.phone"
                            name="phone"
                            type="tel"
                            class="bp-input"
                            autocomplete="tel"
                            inputmode="tel"
                            maxlength="40"
                            dir="ltr"
                            placeholder="+1 229 536 0928"
                            v-bind="aria('phone')"
                            @blur="blur('phone')"
                        />
                        <p v-if="err('phone')" :id="`${uid}-phone-err`" class="bp-error">{{ err('phone') }}</p>
                    </div>
                    <div class="bp-field">
                        <label class="bp-label" :for="`${uid}-company`">{{ f.company }} <small>({{ f.optional }})</small></label>
                        <input :id="`${uid}-company`" v-model="form.company" name="company" class="bp-input" autocomplete="organization" maxlength="160" />
                    </div>
                    <div class="bp-field">
                        <label class="bp-label" :for="`${uid}-country`">{{ f.country }} *</label>
                        <select :id="`${uid}-country`" v-model="form.country" name="country" class="bp-input" autocomplete="country" v-bind="aria('country')" @blur="blur('country')" @change="blur('country')">
                            <option value="" disabled>{{ f.countryPlaceholder }}</option>
                            <option v-for="co in countries" :key="co.code" :value="co.code">{{ co.name }}</option>
                        </select>
                        <p v-if="err('country')" :id="`${uid}-country-err`" class="bp-error">{{ err('country') }}</p>
                    </div>
                    <div class="bp-field">
                        <label class="bp-label" :for="`${uid}-timeline`">{{ f.timeline }} <small>({{ f.optional }})</small></label>
                        <select :id="`${uid}-timeline`" v-model="form.timeline" name="timeline" class="bp-input">
                            <option value="">—</option>
                            <option v-for="o in f.timelineOptions" :key="o.value" :value="o.value">{{ o.label }}</option>
                        </select>
                    </div>
                </div>

                <fieldset class="bf-group">
                    <legend class="bp-label">{{ f.contactMethod }}</legend>
                    <div class="bf-seg">
                        <label v-for="m in f.methods" :key="m.value" class="bf-seg__opt">
                            <input v-model="form.contact_method" type="radio" name="contact_method" :value="m.value" />
                            <span>{{ m.label }}</span>
                        </label>
                    </div>
                </fieldset>

                <div class="bp-field">
                    <label class="bp-label" :for="`${uid}-message`">{{ f.message }} <small>({{ f.optional }})</small></label>
                    <textarea :id="`${uid}-message`" v-model="form.message" name="message" class="bp-input" rows="5" maxlength="4000" :placeholder="f.messagePlaceholder"></textarea>
                </div>

                <div class="bf-hp" aria-hidden="true">
                    <label :for="`${uid}-website`">Website</label>
                    <input :id="`${uid}-website`" v-model="form.website" name="website" tabindex="-1" autocomplete="off" />
                </div>

                <div class="bp-field">
                    <label class="bf-consent">
                        <input v-model="form.consent" type="checkbox" name="consent" v-bind="aria('consent')" @change="blur('consent')" />
                        <span>
                            {{ f.consent }} <RouterLink :to="lp('legal/privacy')" class="bf-consent__link">{{ f.privacy }}</RouterLink>.
                        </span>
                    </label>
                    <p v-if="err('consent')" :id="`${uid}-consent-err`" class="bp-error">{{ err('consent') }}</p>
                </div>

                <div class="bf-submit">
                    <BpButton type="submit" variant="primary" :disabled="status === 'sending'">{{ status === 'sending' ? f.sending : f.submit }}</BpButton>
                </div>
            </form>
        </Transition>
    </div>
</template>

<style scoped>
.bf-subgroup + .bf-subgroup {
    margin-top: 14px;
}

.bf-subgroup__title {
    margin-bottom: 8px;
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--ink-3);
}

html[lang='ar'] .bf-subgroup__title {
    letter-spacing: 0;
    text-transform: none;
    font-size: 0.85rem;
}

.bf {
    padding: clamp(28px, 4vw, 56px);
    border-radius: 32px;
    background: var(--paper);
    border: 1px solid var(--line);
    box-shadow: 0 50px 100px -60px rgba(2, 26, 20, 0.35);
}

.bf-form {
    display: grid;
    gap: 32px;
}

.bf-head {
    display: grid;
    gap: 8px;
}

.bf-intro {
    color: var(--ink-3);
    font-size: 0.9rem;
}

.bf-banner {
    padding: 14px 18px;
    border-radius: 14px;
    background: #fdf0ef;
    color: #8f1d14;
    font-size: 0.94rem;
}

.bf-group {
    display: grid;
    gap: 14px;
    border: 0;
    padding: 0;
    margin: 0;
}

.bf-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

.bf-chip,
.bf-seg__opt {
    position: relative;
    cursor: pointer;
}

.bf-chip input,
.bf-seg__opt input,
.bf-consent input {
    position: absolute;
    opacity: 0;
    width: 1px;
    height: 1px;
}

.bf-chip span {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    padding: 9px 16px;
    border-radius: 999px;
    border: 1px solid var(--line-strong);
    font-size: 0.92rem;
    font-weight: 500;
    color: var(--ink-2);
    transition:
        background-color 0.3s var(--ease-out),
        border-color 0.3s var(--ease-out),
        color 0.3s var(--ease-out);
}

.bf-chip:hover span {
    border-color: var(--em-600);
}

.bf-chip input:checked + span {
    background: var(--em-600);
    border-color: var(--em-600);
    color: #fff;
}

.bf-chip input:checked + span::before {
    content: '';
    width: 10px;
    height: 6px;
    border-inline-start: 1.6px solid currentColor;
    border-bottom: 1.6px solid currentColor;
    transform: translateY(-2px) rotate(-45deg);
}

html[dir='rtl'] .bf-chip input:checked + span::before {
    transform: translateY(-2px) rotate(45deg);
}

.bf-chip input:focus-visible + span,
.bf-seg__opt input:focus-visible + span,
.bf-consent input:focus-visible + span::before {
    outline: 2px solid var(--gold);
    outline-offset: 3px;
}

.bf-grid {
    display: grid;
    gap: 22px;
}

@media (min-width: 768px) {
    .bf-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

.bf-seg {
    display: inline-flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 4px;
    border-radius: 999px;
    border: 1px solid var(--line-strong);
    justify-self: start;
}

.bf-seg__opt span {
    display: inline-flex;
    align-items: center;
    height: 42px;
    padding-inline: 18px;
    border-radius: 999px;
    font-size: 0.92rem;
    font-weight: 500;
    color: var(--ink-2);
    transition:
        background-color 0.3s var(--ease-out),
        color 0.3s var(--ease-out);
}

.bf-seg__opt input:checked + span {
    background: var(--em-950);
    color: var(--on-dark);
}

.bf-hp {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
}

.bf-consent {
    position: relative;
    display: flex;
    gap: 14px;
    cursor: pointer;
    font-size: 0.92rem;
    color: var(--ink-2);
    line-height: 1.55;
}

.bf-consent span::before {
    content: '';
    flex: none;
    display: inline-block;
    width: 22px;
    height: 22px;
    margin-inline-end: 12px;
    vertical-align: -6px;
    border-radius: 7px;
    border: 1px solid var(--line-strong);
    background: #fff center / 12px no-repeat;
    transition:
        background-color 0.25s,
        border-color 0.25s;
}

.bf-consent input:checked + span::before {
    background-color: var(--em-600);
    border-color: var(--em-600);
    background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 10'><path d='m1 5 3.5 3.5L11 1.5' fill='none' stroke='white' stroke-width='1.8'/></svg>");
}

.bf-consent input[aria-invalid='true'] + span::before {
    border-color: #b42318;
}

.bf-consent__link {
    color: var(--em-600);
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 3px;
}

.bf-success {
    display: grid;
    justify-items: start;
    gap: 16px;
    padding-block: 24px;
}

.bf-success h3:focus {
    outline: none;
}

.bf-success__icon {
    width: 64px;
    height: 64px;
    fill: none;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
}

.bf-success__icon circle {
    stroke: var(--em-600);
    stroke-dasharray: 190;
    stroke-dashoffset: 190;
    animation: bf-draw 1s var(--ease-out) forwards;
}

.bf-success__icon path {
    stroke: var(--gold);
    stroke-dasharray: 40;
    stroke-dashoffset: 40;
    animation: bf-draw 0.6s 0.6s var(--ease-out) forwards;
}

@keyframes bf-draw {
    to {
        stroke-dashoffset: 0;
    }
}

.bf-success__ref {
    padding: 12px 18px;
    border-radius: 14px;
    background: var(--paper-2);
    color: var(--ink-2);
}

.bf-success__ref strong {
    color: var(--ink);
    font-weight: 700;
    letter-spacing: 0.04em;
}

.bf-success__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 20px;
    margin-top: 8px;
}

.bf-swap-enter-active,
.bf-swap-leave-active {
    transition:
        opacity 0.4s var(--ease-out),
        transform 0.5s var(--ease-out);
}

.bf-swap-enter-from,
.bf-swap-leave-to {
    opacity: 0;
    transform: translateY(12px);
}
</style>
