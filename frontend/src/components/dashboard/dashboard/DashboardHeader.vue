<script setup>
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import brandLogo from '@/assets/images/logo/bizpath-logo.webp'

const { t } = useI18n()
const props = defineProps({
  periodScope: { type: String, default: 'quarterly' },
})
const emit = defineEmits(['update:periodScope', 'export-report'])

function normalizePeriod(value) {
  if (value === 'executive') return 'quarterly'
  return value === 'annual' ? 'annual' : 'quarterly'
}

const selectedPeriod = ref(normalizePeriod(props.periodScope))
const periodOptions = [
  { label: t('Quarterly'), value: 'quarterly' },
  { label: t('Annual'), value: 'annual' },
]
const exportOptions = [
  {
    label: t('PDF'),
    icon: 'pi pi-file-pdf',
    command: () => emit('export-report', 'pdf'),
  },
  {
    label: t('Excel'),
    icon: 'pi pi-file-excel',
    command: () => emit('export-report', 'excel'),
  },
]

watch(
  () => props.periodScope,
  (value) => {
    selectedPeriod.value = normalizePeriod(value)
  },
  { immediate: true },
)
watch(selectedPeriod, (value) => emit('update:periodScope', value))
</script>

<template>
  <section class="dashboard-hero" aria-labelledby="dashboard-title">
    <div class="dashboard-hero__glow dashboard-hero__glow--one" />
    <div class="dashboard-hero__glow dashboard-hero__glow--two" />

    <div class="dashboard-hero__content">
      <div class="flex min-w-0 items-center gap-4 sm:gap-5">
        <div class="dashboard-hero__logo-wrap">
          <img :src="brandLogo" alt="BizPath" class="dashboard-hero__logo" />
        </div>
        <div class="min-w-0">
          <div class="dashboard-hero__eyebrow">
            <span class="dashboard-hero__eyebrow-dot" aria-hidden="true" />
            {{ t('Executive performance overview') }}
          </div>
          <h1 id="dashboard-title" class="dashboard-hero__title">
            {{ t('Balanced Scorecard Platform') }}
          </h1>
          <p class="dashboard-hero__subtitle">
            {{ t('Track strategic performance, priorities and progress in one place') }}
          </p>
        </div>
      </div>

      <div class="dashboard-hero__actions">
        <div class="dashboard-period-control">
          <span class="dashboard-period-control__label">{{ t('Reporting period') }}</span>
          <SelectButton
            v-model="selectedPeriod"
            :options="periodOptions"
            option-label="label"
            option-value="value"
            class="view-toggle"
            :aria-label="t('Reporting period')"
          />
        </div>
        <SplitButton
          :label="t('Export')"
          icon="pi pi-download"
          :model="exportOptions"
          class="dashboard-export-button"
          @click="$emit('export-report', 'pdf')"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.dashboard-hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border: 1px solid rgba(111, 206, 116, 0.3);
  border-radius: 1.25rem;
  background: linear-gradient(
    118deg,
    rgba(9, 43, 44, 0.98) 0%,
    rgba(18, 60, 63, 0.97) 52%,
    rgba(26, 79, 79, 0.95) 100%
  );
  box-shadow: 0 18px 42px -28px rgba(8, 47, 47, 0.75);
}

.dashboard-hero::after {
  position: absolute;
  inset: 0;
  z-index: -1;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px);
  background-size: 32px 32px;
  content: '';
  mask-image: linear-gradient(to right, transparent, black 60%);
}

.dashboard-hero__content {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  padding: 1.5rem;
}

.dashboard-hero__glow {
  position: absolute;
  z-index: -1;
  border-radius: 999px;
  pointer-events: none;
}

.dashboard-hero__glow--one {
  width: 18rem;
  height: 18rem;
  inset-inline-end: -5rem;
  top: -10rem;
  background: rgba(111, 206, 116, 0.18);
}

.dashboard-hero__glow--two {
  width: 10rem;
  height: 10rem;
  inset-inline-start: 32%;
  bottom: -8rem;
  background: rgba(143, 219, 143, 0.12);
}

.dashboard-hero__logo-wrap {
  display: flex;
  padding: 0 1rem;
  height: 4.25rem;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(255, 255, 255, 0.68);
  border-radius: 1rem;
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 10px 28px -14px rgba(0, 0, 0, 0.55);
}

.dashboard-hero__logo {
  height: 1.75rem;
  width: auto;
}

.dashboard-hero__eyebrow {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: 0.35rem;
  color: #bceabd;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.dashboard-hero__eyebrow-dot {
  width: 0.42rem;
  height: 0.42rem;
  border-radius: 999px;
  background: #6fce74;
  box-shadow: 0 0 0 4px rgba(111, 206, 116, 0.12);
}

.dashboard-hero__title {
  margin: 0;
  color: white;
  font-size: clamp(1.3rem, 2vw, 1.85rem);
  font-weight: 750;
  letter-spacing: -0.025em;
  line-height: 1.15;
}

.dashboard-hero__subtitle {
  margin: 0.45rem 0 0;
  color: rgba(236, 253, 237, 0.68);
  font-size: 0.82rem;
}

.dashboard-hero__actions {
  display: flex;
  flex: 0 0 auto;
  align-items: flex-end;
  gap: 0.75rem;
}

.dashboard-period-control {
  padding: 0.35rem;
  border: 1px solid rgba(255, 255, 255, 0.13);
  border-radius: 0.875rem;
  background: rgba(4, 27, 28, 0.28);
  backdrop-filter: blur(12px);
}

.dashboard-period-control__label {
  display: block;
  padding: 0.1rem 0.55rem 0.3rem;
  color: rgba(236, 253, 237, 0.62);
  font-size: 0.625rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.view-toggle :deep(.p-togglebutton) {
  border-color: transparent;
  background: transparent;
  color: rgba(255, 255, 255, 0.72);
  font-size: 0.8rem;
}

.view-toggle :deep(.p-togglebutton.p-togglebutton-checked),
.view-toggle :deep(.p-button.p-highlight) {
  border-color: rgba(255, 255, 255, 0.22);
  background: #6fce74;
  color: #123c3f;
  font-weight: 700;
  box-shadow: 0 5px 14px -8px rgba(0, 0, 0, 0.65);
}

.dashboard-export-button :deep(.p-button) {
  border-color: rgba(255, 255, 255, 0.28);
  background: rgba(255, 255, 255, 0.1);
  color: white;
  backdrop-filter: blur(10px);
}

.dashboard-export-button :deep(.p-button:hover) {
  border-color: rgba(255, 255, 255, 0.42);
  background: rgba(255, 255, 255, 0.17);
}

@media (max-width: 900px) {
  .dashboard-hero__content {
    align-items: stretch;
    flex-direction: column;
  }
  .dashboard-hero__actions {
    justify-content: space-between;
  }
}

@media (max-width: 560px) {
  .dashboard-hero__content {
    gap: 1.25rem;
    padding: 1.1rem;
  }
  .dashboard-hero__logo-wrap {
    padding: 0 0.75rem;
    height: 3.75rem;
  }
  .dashboard-hero__logo {
    height: 1.35rem;
  }
  .dashboard-hero__subtitle {
    display: none;
  }
  .dashboard-hero__actions {
    align-items: stretch;
    flex-direction: column;
  }
  .dashboard-export-button {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dashboard-hero__glow {
    display: none;
  }
}
</style>
