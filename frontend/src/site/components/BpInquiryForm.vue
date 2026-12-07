<script setup>
// Free consultation, in up to three short steps: what you need → how to reach you → pick a time.
// Leaving step 2 saves the enquiry (so no lead is lost if the visitor never books); step 3 embeds the
// Cal.com calendar with their details filled in, and only appears when CAL_LINK is configured.
import { computed, nextTick, reactive, ref, useId, watch } from 'vue';
import { locale, useSite } from '../i18n';
import { API_BASE, CAL_LINK, JURISDICTIONS, SERVICE_GROUPS, SERVICES, servicesInGroup, whatsappUrl } from '../config';
import { LOCALE_META } from '../slugs';
import BpButton from './BpButton.vue';
import BpCalBooking from './BpCalBooking.vue';
import { trackEvent } from '../analytics';

const props = defineProps({
    service: { type: String, default: '' },
    jurisdiction: { type: String, default: '' },
    immigration: { type: String, default: '' }
});

const { c, lp, isRtl } = useSite();
const f = computed(() => c.value.contact.form);
const immigrationContext = computed(() => {
    const destination = Object.hasOwn(c.value.immigration.countries, props.immigration) && c.value.immigration.countries[props.immigration];
    if (destination) return destination.title;
    return props.immigration === 'general' ? c.value.immigration.title : '';
});
const messageLimit = computed(() => immigrationContext.value ? 4000 - immigrationContext.value.length - 2 : 4000);
const uid = useId();
const root = ref(null);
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
const booking = ref(null); // { start, end, uid } once a time is booked

/* ---------- Step 1: country first, then the services offered there ---------- */
// Choosing a country narrows the services to those offered in it (SERVICES[].regions). With no
// country (or "not sure"), every service is available. Short lists show in full; long ones lead
// with the most-asked-for services and "Show all" reveals the rest by discipline.
const POPULAR = ['company-formation', 'licences-registrations', 'banking-payments', 'market-entry-consulting', 'gro-pro-services', 'work-visas', 'accounting', 'zakat-tax'];
const SHOW_IN_FULL = 10;
const showAllServices = ref(false);
const chosenCountries = computed(() => form.jurisdictions.filter((j) => j !== 'not-sure'));
const availableServices = computed(() =>
    chosenCountries.value.length ? SERVICES.filter((s) => s.regions.some((r) => chosenCountries.value.includes(r))) : SERVICES
);
const isAvailable = (slug) => availableServices.value.some((s) => s.slug === slug);
const listInFull = computed(() => availableServices.value.length <= SHOW_IN_FULL);
const popularServices = computed(() => availableServices.value.filter((s) => POPULAR.includes(s.slug) || form.services.includes(s.slug)));
const servicesInGroupHere = (g) => servicesInGroup(g).filter((s) => isAvailable(s.slug));

// A service that is not offered in any chosen country drops out of the selection.
watch(availableServices, () => {
    form.services = form.services.filter(isAvailable);
});

/** "Services available in the United Kingdom", or a general label for none / several countries. */
const servicesLegend = computed(() => {
    const chosen = chosenCountries.value;
    if (!chosen.length) return f.value.servicesShort;
    if (chosen.length > 1) return f.value.servicesForMany;
    const names = c.value.home.market.countryNames || {};
    return f.value.servicesFor.replace('{country}', names[chosen[0]] || c.value.jurisdictions[chosen[0]].name);
});

/** What the visitor chose in step 1, as one line for the step 2 summary. */
const selectionSummary = computed(() =>
    [
        immigrationContext.value,
        form.services.map((s) => c.value.services[s]?.title).filter(Boolean).join(', '),
        form.jurisdictions.map((j) => (j === 'not-sure' ? f.value.notSure : c.value.jurisdictions[j]?.name)).join(', ')
    ]
        .filter(Boolean)
        .join(' · ')
);

/* ---------- Steps ---------- */
const canBook = Boolean(CAL_LINK);
const stepLabels = computed(() => (canBook ? f.value.steps : f.value.steps.slice(0, 2)));
const step = ref(1);
const stepOf = computed(() => f.value.stepOf.replace('{n}', step.value).replace('{total}', stepLabels.value.length));

async function goTo(n) {
    step.value = n;
    banner.value = '';
    await nextTick();
    root.value?.querySelector('[data-step-title]')?.focus();
    root.value?.scrollIntoView?.({ block: 'start', behavior: 'smooth' });
}

/* ---------- Validation ---------- */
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

/* ---------- Step 2: save the enquiry ---------- */
async function submit() {
    REQUIRED.forEach((k) => {
        touched[k] = true;
        validate(k);
    });
    const firstInvalid = REQUIRED.find((k) => errors[k]);
    if (firstInvalid) {
        banner.value = f.value.errors.summary;
        await nextTick();
        root.value?.querySelector(`[name="${firstInvalid}"]`)?.focus();
        return;
    }

    status.value = 'sending';
    banner.value = '';
    try {
        const res = await fetch(`${API_BASE}/inquiries`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
                ...form,
                message: [immigrationContext.value, form.message.trim()].filter(Boolean).join('\n\n'),
                locale: locale.value,
                page: window.location.pathname,
                elapsed_ms: Date.now() - startedAt
            })
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok) {
            reference.value = data.reference || '';
            trackEvent('generate_lead', {
                form_name: 'consultation_request',
                language: locale.value,
                selected_services: form.services.length,
                selected_jurisdictions: form.jurisdictions.length
            });
            status.value = 'idle';
            if (canBook) return goTo(3);
            return finish();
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

/* ---------- Step 3: book a time ---------- */
const bookingNotes = computed(() =>
    [
        immigrationContext.value,
        form.services.length && `${f.value.servicesLabel} ${form.services.map((s) => c.value.services[s]?.title).filter(Boolean).join(', ')}`,
        form.jurisdictions.length &&
            `${f.value.jurisdictionsLabel} ${form.jurisdictions.map((j) => (j === 'not-sure' ? f.value.notSure : c.value.jurisdictions[j]?.name)).join(', ')}`,
        `${f.value.phone}: ${form.phone}`,
        form.message.trim() && form.message.trim().slice(0, 600),
        reference.value && `${f.value.success.reference}: ${reference.value}`
    ]
        .filter(Boolean)
        .join('\n')
);

function onBooked(b) {
    booking.value = b;
    trackEvent('consultation_booked', { language: locale.value });
    finish();
}

function finish() {
    status.value = 'success';
}

function focusResult(el) {
    el.querySelector('.bf-success h3, [data-step-title]')?.focus();
}

/** The booked time in the visitor's own time zone and language. */
const bookedWhen = computed(() => {
    const start = booking.value?.start ? new Date(booking.value.start) : null;
    if (!start || Number.isNaN(start.getTime())) return '';
    return new Intl.DateTimeFormat(LOCALE_META[locale.value].intl, { dateStyle: 'full', timeStyle: 'short' }).format(start);
});

function reset() {
    Object.assign(form, { name: '', email: '', phone: '', company: '', country: '', services: [], jurisdictions: [], timeline: '', contact_method: 'email', message: '', consent: false, website: '' });
    Object.keys(errors).forEach((k) => delete errors[k]);
    Object.keys(touched).forEach((k) => delete touched[k]);
    reference.value = '';
    booking.value = null;
    status.value = 'idle';
    goTo(1);
}

const err = (k) => (touched[k] && errors[k]) || '';
const aria = (k) => ({ 'aria-invalid': err(k) ? 'true' : 'false', 'aria-describedby': err(k) ? `${uid}-${k}-err` : undefined });
</script>

<template>
    <div ref="root" class="bf">
        <Transition name="bf-swap" mode="out-in" @after-enter="focusResult">
            <div v-if="status === 'success'" key="ok" class="bf-success" role="status">
                <svg class="bf-success__icon" viewBox="0 0 64 64" aria-hidden="true">
                    <circle cx="32" cy="32" r="30" />
                    <path d="m20 33 8 8 16-18" />
                </svg>
                <template v-if="booking">
                    <h3 tabindex="-1" class="bp-h3">{{ f.bookedTitle }}</h3>
                    <p v-if="bookedWhen" class="bf-when">
                        <span class="bp-label">{{ f.bookedWhen }}</span>
                        <strong>{{ bookedWhen }}</strong>
                    </p>
                    <p class="bp-body">{{ f.bookedText.replace('{email}', form.email) }}</p>
                </template>
                <template v-else>
                    <h3 tabindex="-1" class="bp-h3">{{ f.success.title }}</h3>
                    <p class="bp-body">{{ f.success.text }}</p>
                </template>
                <p v-if="reference" class="bf-success__ref">
                    {{ f.success.reference }} <strong class="bp-ltr">{{ reference }}</strong>
                </p>
                <div class="bf-success__actions">
                    <BpButton :href="waFollowUp" external variant="primary">{{ f.success.whatsapp }}</BpButton>
                    <button type="button" class="bp-link" @click="reset">{{ f.success.again }}</button>
                </div>
            </div>

            <div v-else key="form" class="bf-form">
                <div class="bf-head">
                    <h2 class="bp-h3">{{ f.title }}</h2>
                    <!-- Progress: a segment per step, filled as the visitor moves through -->
                    <ol class="bf-progress" :aria-label="stepOf" :style="{ '--steps': stepLabels.length }">
                        <li
                            v-for="(label, i) in stepLabels"
                            :key="label"
                            class="bf-progress__step"
                            :class="{ 'is-current': i + 1 === step, 'is-done': i + 1 < step }"
                            :aria-current="i + 1 === step ? 'step' : undefined"
                        >
                            <span class="bf-progress__bar" aria-hidden="true"></span>
                            <span class="bf-progress__label">{{ label }}</span>
                        </li>
                    </ol>
                </div>

                <p v-if="banner" class="bf-banner" role="alert">{{ banner }}</p>

                <!-- Step 1: what they need -->
                <form v-if="step === 1" class="bf-step" novalidate @submit.prevent="goTo(2)">
                    <div class="bf-step__head">
                        <h3 tabindex="-1" data-step-title class="bp-h4">{{ f.step1Title }}</h3>
                        <p class="bf-intro">{{ immigrationContext || f.step1Intro }}</p>
                    </div>

                    <fieldset v-if="!immigrationContext" class="bf-group">
                        <legend class="bf-legend">{{ f.jurisdictionsLabel }}</legend>
                        <div class="bf-tiles">
                            <label v-for="j in JURISDICTIONS" :key="j.slug" class="bf-tile" :style="{ '--country': j.accent }">
                                <Checkbox v-model="form.jurisdictions" class="bf-choice-control" name="jurisdictions" :value="j.slug" />
                                <span class="bf-tile__body">
                                    <span class="bf-tile__code">{{ j.code }}</span>
                                    <span class="bf-tile__name">{{ c.jurisdictions[j.slug].name }}</span>
                                </span>
                            </label>
                            <label class="bf-tile is-unsure">
                                <Checkbox v-model="form.jurisdictions" class="bf-choice-control" name="jurisdictions" value="not-sure" />
                                <span class="bf-tile__body">
                                    <span class="bf-tile__code">?</span>
                                    <span class="bf-tile__name">{{ f.notSure }}</span>
                                </span>
                            </label>
                        </div>
                    </fieldset>

                    <fieldset v-if="!immigrationContext" class="bf-group">
                        <legend class="bf-legend" aria-live="polite">{{ servicesLegend }}</legend>
                        <div v-if="listInFull || !showAllServices" class="bf-chips">
                            <label v-for="s in listInFull ? availableServices : popularServices" :key="s.slug" class="bf-chip">
                                <Checkbox v-model="form.services" class="bf-choice-control" name="services" :value="s.slug" />
                                <span>{{ c.services[s.slug].title }}<em v-if="s.soon" class="bf-chip__soon">{{ c.ui.soon }}</em></span>
                            </label>
                        </div>
                        <template v-else>
                            <template v-for="g in SERVICE_GROUPS" :key="g">
                                <div v-if="servicesInGroupHere(g).length" class="bf-subgroup">
                                    <p :id="`${uid}-group-${g}`" class="bf-subgroup__title">{{ c.serviceGroups[g].title }}</p>
                                    <div class="bf-chips" role="group" :aria-labelledby="`${uid}-group-${g}`">
                                        <label v-for="s in servicesInGroupHere(g)" :key="s.slug" class="bf-chip">
                                            <Checkbox v-model="form.services" class="bf-choice-control" name="services" :value="s.slug" />
                                            <span>{{ c.services[s.slug].title }}<em v-if="s.soon" class="bf-chip__soon">{{ c.ui.soon }}</em></span>
                                        </label>
                                    </div>
                                </div>
                            </template>
                        </template>
                        <button v-if="!listInFull" type="button" class="bf-more" :aria-expanded="showAllServices" @click="showAllServices = !showAllServices">
                            {{ showAllServices ? f.showFewer : f.showAll.replace('{n}', availableServices.length) }}
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
                        </button>
                    </fieldset>

                    <fieldset class="bf-group">
                        <legend class="bf-legend">{{ f.timeline }} <small>({{ f.optional }})</small></legend>
                        <div class="bf-chips">
                            <label v-for="o in f.timelineOptions" :key="o.value" class="bf-chip is-radio">
                                <RadioButton
                                    v-model="form.timeline"
                                    class="bf-choice-control"
                                    name="timeline"
                                    :value="o.value"
                                    @click="form.timeline === o.value && (form.timeline = '')"
                                />
                                <span>{{ o.label }}</span>
                            </label>
                        </div>
                    </fieldset>

                    <div class="bf-nav">
                        <BpButton type="submit" variant="primary">{{ f.next }}</BpButton>
                    </div>
                </form>

                <!-- Step 2: how to reach them; saves the enquiry -->
                <form v-else-if="step === 2" class="bf-step" novalidate @submit.prevent="submit">
                    <div class="bf-step__head">
                        <h3 tabindex="-1" data-step-title class="bp-h4">{{ f.step2Title }}</h3>
                        <p class="bf-intro">{{ f.intro }}</p>
                    </div>

                    <div class="bf-summary">
                        <p class="bf-summary__text">{{ selectionSummary || f.noneSelected }}</p>
                        <button type="button" class="bf-summary__edit" @click="goTo(1)">{{ f.edit }}</button>
                    </div>

                    <div class="bf-grid">
                        <div class="bp-field">
                            <label class="bp-label" :for="`${uid}-name`">{{ f.name }} *</label>
                            <InputText :id="`${uid}-name`" v-model="form.name" name="name" class="bp-input" autocomplete="name" dir="auto" maxlength="120" v-bind="aria('name')" @blur="blur('name')" />
                            <p v-if="err('name')" :id="`${uid}-name-err`" class="bp-error">{{ err('name') }}</p>
                        </div>
                        <div class="bp-field">
                            <label class="bp-label" :for="`${uid}-email`">{{ f.email }} *</label>
                            <InputText :id="`${uid}-email`" v-model="form.email" name="email" type="email" class="bp-input" autocomplete="email" maxlength="190" dir="ltr" v-bind="aria('email')" @blur="blur('email')" />
                            <p v-if="err('email')" :id="`${uid}-email-err`" class="bp-error">{{ err('email') }}</p>
                        </div>
                        <div class="bp-field">
                            <label class="bp-label" :for="`${uid}-phone`">{{ f.phone }} * <small>— {{ f.phoneHint }}</small></label>
                            <InputText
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
                            <InputText :id="`${uid}-company`" v-model="form.company" name="company" class="bp-input" autocomplete="organization" dir="auto" maxlength="160" />
                        </div>
                        <div class="bp-field">
                            <label class="bp-label" :for="`${uid}-country`">{{ f.country }} *</label>
                            <Select
                                :input-id="`${uid}-country`"
                                v-model="form.country"
                                :options="countries"
                                option-label="name"
                                option-value="code"
                                name="country"
                                class="bp-select"
                                autocomplete="country"
                                :placeholder="f.countryPlaceholder"
                                :invalid="Boolean(err('country'))"
                                @blur="blur('country')"
                                @change="blur('country')"
                            />
                            <p v-if="err('country')" :id="`${uid}-country-err`" class="bp-error">{{ err('country') }}</p>
                        </div>
                    </div>

                    <fieldset class="bf-group">
                        <legend class="bp-label">{{ f.contactMethod }}</legend>
                        <div class="bf-seg">
                            <label v-for="m in f.methods" :key="m.value" class="bf-seg__opt">
                                <RadioButton v-model="form.contact_method" class="bf-choice-control" name="contact_method" :value="m.value" />
                                <span>{{ m.label }}</span>
                            </label>
                        </div>
                    </fieldset>

                    <div class="bp-field">
                        <label class="bp-label" :for="`${uid}-message`">{{ f.message }} <small>({{ f.optional }})</small></label>
                        <Textarea :id="`${uid}-message`" v-model="form.message" name="message" class="bp-input" dir="auto" rows="4" :maxlength="messageLimit" :placeholder="immigrationContext ? c.immigration.enquiry : f.messagePlaceholder" />
                    </div>

                    <div class="bf-hp" aria-hidden="true">
                        <label :for="`${uid}-website`">Website</label>
                        <InputText :id="`${uid}-website`" v-model="form.website" name="website" tabindex="-1" autocomplete="off" />
                    </div>

                    <div class="bp-field">
                        <label class="bf-consent">
                            <Checkbox
                                v-model="form.consent"
                                class="bf-choice-control"
                                name="consent"
                                binary
                                :invalid="Boolean(err('consent'))"
                                @change="blur('consent')"
                            />
                            <span>
                                {{ f.consent }} <RouterLink :to="lp('legal/privacy')" class="bf-consent__link">{{ f.privacy }}</RouterLink>.
                            </span>
                        </label>
                        <p v-if="err('consent')" :id="`${uid}-consent-err`" class="bp-error">{{ err('consent') }}</p>
                    </div>

                    <div class="bf-nav">
                        <button type="button" class="bf-back" @click="goTo(1)">{{ isRtl ? '→' : '←' }} {{ f.back }}</button>
                        <BpButton type="submit" variant="primary" :disabled="status === 'sending'">
                            {{ status === 'sending' ? f.sending : canBook ? f.toBooking : f.submit }}
                        </BpButton>
                    </div>
                </form>

                <!-- Step 3: pick a time (Cal.com) -->
                <div v-else class="bf-step">
                    <div class="bf-step__head">
                        <h3 tabindex="-1" data-step-title class="bp-h4">{{ f.step3Title }}</h3>
                        <p class="bf-intro">{{ f.step3Intro }}</p>
                    </div>
                    <BpCalBooking :name="form.name" :email="form.email" :notes="bookingNotes" :reference="reference" :copy="f" @booked="onBooked" />
                    <div class="bf-nav bf-nav--quiet">
                        <p class="bf-saved">✓ {{ f.saved }}</p>
                        <button type="button" class="bp-link" @click="finish">{{ f.skipBooking }}</button>
                    </div>
                </div>
            </div>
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
    padding: clamp(24px, 4vw, 52px);
    border-radius: 28px;
    background: #fff;
    border: 1px solid rgba(15, 21, 18, 0.06);
    box-shadow:
        0 1px 2px rgba(2, 26, 20, 0.04),
        0 24px 60px -32px rgba(2, 26, 20, 0.28);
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

.bf-choice-control {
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
    background: #fff;
    font-size: 0.92rem;
    font-weight: 500;
    color: var(--ink-2);
    transition:
        background-color 0.3s var(--ease-out),
        border-color 0.3s var(--ease-out),
        color 0.3s var(--ease-out);
}

.bf-chip:hover span {
    border-color: var(--button-brand-outline);
}

.bf-chip .p-checkbox-checked + span,
.bf-chip .p-radiobutton-checked + span {
    background: var(--button-brand-bg);
    border-color: var(--button-brand-bg);
    color: var(--button-brand-text);
}

.bf-chip .p-checkbox-checked + span::before,
.bf-chip .p-radiobutton-checked + span::before {
    content: '';
    width: 10px;
    height: 6px;
    border-inline-start: 1.6px solid currentColor;
    border-bottom: 1.6px solid currentColor;
    transform: translateY(-2px) rotate(-45deg);
}

html[dir='rtl'] .bf-chip .p-checkbox-checked + span::before,
html[dir='rtl'] .bf-chip .p-radiobutton-checked + span::before {
    transform: translateY(-2px) rotate(45deg);
}

.bf-chip .bf-choice-control:focus-within + span,
.bf-seg__opt .bf-choice-control:focus-within + span,
.bf-consent .bf-choice-control:focus-within + span::before {
    outline: 2px solid var(--button-brand-focus);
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

.bf-seg__opt .p-radiobutton-checked + span {
    background: var(--button-brand-bg);
    color: var(--button-brand-text);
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

.bf-consent .p-checkbox-checked + span::before {
    background-color: var(--button-brand-bg);
    border-color: var(--button-brand-bg);
    background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 10'><path d='m1 5 3.5 3.5L11 1.5' fill='none' stroke='%230f1512' stroke-width='1.8'/></svg>");
}

.bf-consent .p-invalid + span::before {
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

.bf-step {
    display: grid;
    gap: 28px;
}

.bf-step__head {
    display: grid;
    gap: 6px;
}

.bf-step__head h3:focus {
    outline: none;
}

.bf-nav {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding-top: 8px;
    border-top: 1px solid var(--line);
}

.bf-nav > :only-child {
    margin-inline-start: auto;
}

.bf-nav--quiet {
    border-top: 0;
    padding-top: 0;
}

.bf-back {
    border: 0;
    background: none;
    padding: 10px 0;
    color: var(--ink-2);
    font: inherit;
    font-weight: 500;
    cursor: pointer;
}

.bf-back:hover {
    color: var(--ink);
}

.bf-saved {
    color: var(--em-600);
    font-size: 0.9rem;
    font-weight: 500;
}

.bf-when {
    display: grid;
    gap: 4px;
    padding: 14px 18px;
    border-radius: 14px;
    border: 1px solid var(--line);
    background: #fff;
}

.bf-when strong {
    color: var(--ink);
    font-size: 1.05rem;
}

/* ---------- Progress ---------- */
.bf-progress {
    display: grid;
    grid-template-columns: repeat(var(--steps, 3), minmax(0, 1fr));
    gap: 8px;
    margin: 10px 0 0;
    padding: 0;
    list-style: none;
}

.bf-progress__step {
    display: grid;
    gap: 10px;
    color: var(--ink-3);
    font-size: 0.82rem;
    font-weight: 500;
}

.bf-progress__bar {
    height: 4px;
    border-radius: 999px;
    background: rgba(15, 21, 18, 0.08);
    overflow: hidden;
}

.bf-progress__bar::after {
    content: '';
    display: block;
    height: 100%;
    border-radius: inherit;
    background: var(--em-600);
    transform: scaleX(0);
    transform-origin: left center;
    transition: transform 0.6s var(--ease-out);
}

html[dir='rtl'] .bf-progress__bar::after {
    transform-origin: right center;
}

.bf-progress__step.is-done .bf-progress__bar::after,
.bf-progress__step.is-current .bf-progress__bar::after {
    transform: scaleX(1);
}

.bf-progress__step.is-current {
    color: var(--ink);
    font-weight: 600;
}

/* ---------- Step 1 ---------- */
.bf-legend {
    margin-bottom: 4px;
    padding: 0;
    font-size: 0.95rem;
    font-weight: 600;
    color: var(--ink);
}

.bf-legend small {
    font-weight: 400;
    color: var(--ink-3);
}

.bf-chip__soon {
    font-style: normal;
    font-size: 0.72rem;
    font-weight: 600;
    color: var(--gold-700);
}

.bf-chip .p-checkbox-checked + span .bf-chip__soon,
.bf-chip .p-radiobutton-checked + span .bf-chip__soon {
    color: inherit;
    opacity: 0.8;
}

.bf-more {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    justify-self: start;
    padding: 6px 0;
    border: 0;
    background: none;
    color: var(--em-600);
    font: inherit;
    font-size: 0.92rem;
    font-weight: 600;
    cursor: pointer;
}

.bf-more svg {
    transition: transform 0.3s var(--ease-out);
}

.bf-more[aria-expanded='true'] svg {
    transform: rotate(180deg);
}

.bf-tiles {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
}

@media (min-width: 768px) {
    .bf-tiles {
        grid-template-columns: repeat(4, minmax(0, 1fr));
    }
}

.bf-tile {
    position: relative;
    cursor: pointer;
}

.bf-tile .bf-choice-control {
    position: absolute;
    opacity: 0;
    width: 1px;
    height: 1px;
}

.bf-tile__body {
    display: grid;
    gap: 6px;
    height: 100%;
    padding: 14px 16px;
    border-radius: 16px;
    border: 1px solid var(--line-strong);
    background: #fff;
    transition:
        border-color 0.25s var(--ease-out),
        box-shadow 0.25s var(--ease-out),
        background-color 0.25s var(--ease-out);
}

.bf-tile__code {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    font-family: 'Inter', sans-serif;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    color: var(--ink-3);
}

/* Each jurisdiction's accent, as a dot before its code. */
.bf-tile__code::before {
    content: '';
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--country, var(--line-strong));
}

.bf-tile.is-unsure .bf-tile__code::before {
    display: none;
}

.bf-tile__name {
    color: var(--ink);
    font-size: 0.95rem;
    font-weight: 500;
    line-height: 1.3;
}

.bf-tile:hover .bf-tile__body {
    border-color: var(--button-brand-outline);
}

.bf-tile .p-checkbox-checked + .bf-tile__body {
    border-color: var(--button-brand-outline);
    background: color-mix(in srgb, var(--button-brand-bg) 10%, #fff);
    box-shadow: inset 0 0 0 1px var(--button-brand-outline);
}

.bf-tile .bf-choice-control:focus-within + .bf-tile__body {
    outline: 2px solid var(--button-brand-focus);
    outline-offset: 3px;
}

/* ---------- Step 2 ---------- */
.bf-summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 14px 18px;
    border-radius: 14px;
    background: var(--paper);
    border: 1px solid var(--line);
}

.bf-summary__text {
    color: var(--ink-2);
    font-size: 0.92rem;
    line-height: 1.45;
}

.bf-summary__edit {
    flex: none;
    border: 0;
    background: none;
    padding: 4px 0;
    color: var(--em-600);
    font: inherit;
    font-size: 0.92rem;
    font-weight: 600;
    cursor: pointer;
}

@media (max-width: 640px) {
    .bf-nav :deep(.bp-btn) {
        flex: 1 1 100%;
        justify-content: center;
    }

    .bf-progress__label {
        font-size: 0.74rem;
    }
}
</style>
