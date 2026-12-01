<script setup>
import { computed, ref, watch, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import Card from 'primevue/card'
import Chart from 'primevue/chart'
import Skeleton from 'primevue/skeleton'
import { translatePerspective } from '@/utils/perspectiveLabels.js'
import { PERSPECTIVES } from '@/service/bscStore.js'

const props = defineProps({
  detail: { type: Object, default: null },
  loading: { type: Boolean, default: false },
  needsEntity: { type: Boolean, default: false },
  /** KPI rows available for current subsidiary/BU scope (used for empty-state messaging). */
  kpisAvailableCount: { type: Number, default: 0 },
  accentIconClass: { type: String, default: '' },
  lineChartAccent: { type: String, default: '#6FCE74' },
  isRtl: { type: Boolean, default: false },
})

const { t } = useI18n()

function perspectiveTitle(key) {
  if (key == null || key === '') return ''
  const pr = PERSPECTIVES.find((x) => x.value === key || x.label === key)
  return pr ? translatePerspective(t, pr) : String(key)
}

function scorePillClass(scoreVal) {
  if (scoreVal == null || Number.isNaN(Number(scoreVal))) {
    return 'bg-surface-100 text-surface-600 dark:bg-surface-800 dark:text-surface-300'
  }
  const v = Number(scoreVal)
  if (v >= 3.67) return 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
  if (v >= 2.34) return 'bg-sky-50 text-sky-900 dark:bg-sky-950/40 dark:text-sky-100'
  return 'bg-orange-50 text-orange-900 dark:bg-orange-950/35 dark:text-orange-100'
}

const directionLabel = computed(() => {
  const kt = props.detail?.kpi?.kpi_type
  if (kt === 'lower_is_better') return t('kpi_detail_direction_lower')
  return t('kpi_detail_direction_higher')
})

function hexToRgbCsv(hex) {
  const h = String(hex || '').replace('#', '')
  if (h.length !== 6) return '90,92,255'
  const n = parseInt(h, 16)
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`
}

const quarterlyTrendData = computed(() => {
  const rows = props.detail?.quarters ?? []
  const accent = props.lineChartAccent
  const fillRgb = hexToRgbCsv(accent)
  const vals = rows.map((r) => (r.score_value != null ? Number(r.score_value) : null))
  return {
    labels: rows.map((r) => r.label),
    datasets: [
      {
        label: t('Score'),
        data: vals,
        borderColor: accent,
        backgroundColor: `rgba(${fillRgb},0.14)`,
        fill: true,
        tension: 0.35,
        spanGaps: false,
        pointRadius: (ctx) => {
          const v = vals[ctx.dataIndex]
          return v != null && !Number.isNaN(v) ? 5 : 0
        },
        pointBackgroundColor: accent,
      },
    ],
  }
})

const quarterlyTrendOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    y: {
      position: props.isRtl ? 'right' : 'left',
      min: 1,
      max: 5,
      grid: { color: 'rgba(148,163,184,0.2)' },
      ticks: { color: '#64748b' },
    },
    x: {
      grid: { display: false },
      ticks: { color: '#64748b', maxRotation: 0 },
    },
  },
  plugins: {
    legend: { display: false },
    tooltip: { rtl: props.isRtl },
  },
}))

/** Defer PrimeVue Chart mount until KPI detail is painted (async Chart.js init vs canvas ref). */
const quarterlyLineChartReady = ref(false)

watch(
  () => [props.detail?.kpi?.id ?? null, props.isRtl],
  async ([id]) => {
    quarterlyLineChartReady.value = false
    if (id == null) return
    await nextTick()
    await new Promise((r) => requestAnimationFrame(r))
    quarterlyLineChartReady.value = true
  },
  { immediate: true },
)
</script>

<template>
  <div class="space-y-6">
    <div
      v-if="needsEntity"
      class="rounded-2xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-900 shadow-sm px-5 py-8 text-center text-sm text-surface-600 dark:text-surface-400"
    >
      {{ t('kpi_detail_select_entity') }}
    </div>

    <template v-else-if="loading">
      <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Skeleton v-for="n in 4" :key="'sk-kpi-head-' + n" height="132px" borderRadius="16px" class="shadow-sm" />
      </div>
      <Skeleton height="280px" borderRadius="16px" class="shadow-sm" />
      <Skeleton height="220px" borderRadius="16px" class="shadow-sm" />
    </template>

    <template v-else-if="detail?.kpi">
      <!-- Summary strip — mirrors dashboard summary card rhythm -->
      <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div
          class="rounded-2xl bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-700 shadow-sm overflow-hidden flex flex-col min-h-[132px]"
        >
          <div class="p-5 flex flex-col gap-2 flex-1">
            <span class="text-[11px] font-semibold uppercase tracking-wide text-surface-500 dark:text-surface-400">{{ t('KPI') }}</span>
            <div class="text-lg font-bold text-surface-900 dark:text-surface-0 leading-snug">{{ detail.kpi.name }}</div>
            <div class="text-xs text-surface-500 dark:text-surface-400 mt-auto">{{ perspectiveTitle(detail.kpi.perspective) }}</div>
          </div>
        </div>
        <div
          class="rounded-2xl bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-700 shadow-sm overflow-hidden flex flex-col min-h-[132px]"
        >
          <div class="p-5 flex flex-col gap-2 flex-1">
            <span class="text-[11px] font-semibold uppercase tracking-wide text-surface-500 dark:text-surface-400">{{ t('kpi_detail_owner') }}</span>
            <div class="text-lg font-bold text-surface-900 dark:text-surface-0 leading-snug">{{ detail.kpi.owner_label }}</div>
            <div class="text-xs text-surface-500 dark:text-surface-400 mt-auto">{{ t('Unit') }}: {{ detail.kpi.unit_of_measurement }}</div>
          </div>
        </div>
        <div
          class="rounded-2xl bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-700 shadow-sm overflow-hidden flex flex-col min-h-[132px]"
        >
          <div class="p-5 flex flex-col gap-2 flex-1">
            <span class="text-[11px] font-semibold uppercase tracking-wide text-surface-500 dark:text-surface-400">{{ t('Direction') }}</span>
            <div class="text-lg font-bold text-surface-900 dark:text-surface-0 leading-snug">{{ directionLabel }}</div>
            <div class="text-xs text-surface-500 dark:text-surface-400 mt-auto">{{ t('kpi_detail_formula_rt') }}</div>
          </div>
        </div>
        <div
          class="rounded-2xl bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-700 shadow-sm overflow-hidden flex flex-col min-h-[132px]"
        >
          <div class="p-5 flex flex-col gap-2 flex-1">
            <span class="text-[11px] font-semibold uppercase tracking-wide text-surface-500 dark:text-surface-400">{{ t('kpi_detail_weight_in_perspective') }}</span>
            <div class="text-lg font-bold text-surface-900 dark:text-surface-0 tabular-nums leading-snug">
              {{ detail.kpi.weight != null ? `${detail.kpi.weight}%` : '—' }}
            </div>
            <div class="text-xs text-surface-500 dark:text-surface-400 mt-auto">{{ perspectiveTitle(detail.kpi.perspective) }}</div>
          </div>
        </div>
      </div>

      <!-- Quarterly -->
      <Card class="bsc-dash-card rounded-2xl shadow-sm border border-surface-200 dark:border-surface-700 overflow-hidden">
        <template #title>
          <div class="space-y-1">
            <div class="flex items-center gap-2 text-base font-semibold text-surface-800 dark:text-surface-100">
              <i class="pi pi-table" :class="accentIconClass"></i>
              {{ t('Quarterly') }}
            </div>
            <p class="text-xs font-normal text-surface-500 dark:text-surface-400 tracking-wide uppercase">
              {{ t('kpi_detail_quarterly_help') }}
            </p>
          </div>
        </template>
        <template #content>
          <div class="grid grid-cols-1 xl:grid-cols-2 gap-8">
            <div class="overflow-x-auto -mx-4 sm:mx-0">
              <table class="w-full text-sm min-w-[420px]">
                <thead>
                  <tr class="border-b border-surface-200 dark:border-surface-700 text-surface-500 dark:text-surface-400 text-[11px] uppercase tracking-wide">
                    <th class="py-3 px-3 text-start font-semibold">{{ t('Quarter') }}</th>
                    <th class="py-3 px-3 font-semibold">{{ t('Target') }}</th>
                    <th class="py-3 px-3 font-semibold">{{ t('Actual') }}</th>
                    <th class="py-3 px-3 font-semibold">{{ t('R') }}</th>
                    <th class="py-3 px-3 font-semibold">{{ t('Score') }}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    v-for="(row, idx) in detail.quarters"
                    :key="idx"
                    class="border-b border-surface-100 dark:border-surface-800/80"
                    :class="
                      row.is_active_period ? 'bg-emerald-50/80 dark:bg-emerald-950/25' : 'hover:bg-surface-50/90 dark:hover:bg-surface-800/40'
                    "
                  >
                    <td class="py-3 px-3 font-medium text-surface-800 dark:text-surface-100">{{ row.label }}</td>
                    <td class="py-3 px-3 tabular-nums text-surface-600 dark:text-surface-300">{{ row.target }}</td>
                    <td class="py-3 px-3 tabular-nums text-surface-600 dark:text-surface-300">{{ row.actual }}</td>
                    <td class="py-3 px-3 tabular-nums">{{ row.ratio }}</td>
                    <td class="py-3 px-3">
                      <span
                        class="inline-flex min-w-[3rem] justify-center px-2 py-0.5 rounded-md text-xs font-semibold tabular-nums"
                        :class="scorePillClass(row.score_value)"
                      >
                        {{ row.score }}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="min-h-[260px] flex flex-col">
              <div class="flex items-center gap-2 text-sm font-semibold text-surface-700 dark:text-surface-200 mb-3">
                <i class="pi pi-chart-line" :class="accentIconClass"></i>
                {{ t('kpi_detail_score_trend') }}
              </div>
              <div class="flex-1 min-h-[220px]">
                <Chart
                  v-if="quarterlyLineChartReady"
                  key="kpi-detail-quarterly-trend"
                  type="line"
                  :data="quarterlyTrendData"
                  :options="quarterlyTrendOptions"
                  class="h-full max-h-[280px]"
                />
              </div>
            </div>
          </div>
        </template>
      </Card>

      <!-- Annual -->
      <Card class="bsc-dash-card rounded-2xl shadow-sm border border-amber-200/80 dark:border-amber-900/40 overflow-hidden bg-amber-50/30 dark:bg-amber-950/10">
        <template #title>
          <div class="space-y-1">
            <div class="flex items-center gap-2 text-base font-semibold text-surface-800 dark:text-surface-100">
              <i class="pi pi-calendar" :class="accentIconClass"></i>
              {{ t('Annual') }}
            </div>
            <p class="text-xs font-normal text-surface-600 dark:text-surface-400 tracking-wide uppercase">
              {{ t('kpi_detail_annual_help') }}
            </p>
          </div>
        </template>
        <template #content>
          <div class="rounded-xl border border-amber-200/70 dark:border-amber-900/35 bg-white/90 dark:bg-surface-900/80 px-4 py-5">
            <div class="text-xs font-semibold uppercase tracking-wide text-amber-900/90 dark:text-amber-100 mb-1">
              {{ t('kpi_detail_annual_calculation') }} — {{ detail.meta.calendar_year }}
            </div>
            <p class="text-[11px] text-surface-500 dark:text-surface-400 mb-5">{{ t('kpi_detail_independent_quarterly') }}</p>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div class="rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-0 dark:bg-surface-900 px-4 py-4">
                <div class="text-[11px] font-semibold uppercase tracking-wide text-surface-500">{{ t('kpi_detail_annual_target') }}</div>
                <div class="text-xl font-bold tabular-nums text-surface-900 dark:text-surface-0 mt-2">{{ detail.annual.target }}</div>
              </div>
              <div class="rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-0 dark:bg-surface-900 px-4 py-4">
                <div class="text-[11px] font-semibold uppercase tracking-wide text-surface-500">{{ t('kpi_detail_annual_actual') }}</div>
                <div class="text-xl font-bold tabular-nums text-surface-900 dark:text-surface-0 mt-2">{{ detail.annual.actual }}</div>
                <div class="text-[11px] text-surface-500 mt-1">{{ t('kpi_detail_year_to_date') }}</div>
              </div>
              <div class="rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-0 dark:bg-surface-900 px-4 py-4">
                <div class="text-[11px] font-semibold uppercase tracking-wide text-surface-500">{{ t('kpi_detail_annual_score') }}</div>
                <div class="text-xl font-bold tabular-nums mt-2">
                  <span
                    class="inline-flex min-w-[3.5rem] justify-center px-2 py-1 rounded-md text-base font-semibold"
                    :class="scorePillClass(detail.annual.score_value)"
                  >
                    {{ detail.annual.score }}
                  </span>
                </div>
                <div class="text-[11px] text-surface-500 mt-2">
                  {{ t('kpi_detail_ratio_hint') }} {{ detail.annual.ratio }}
                </div>
              </div>
            </div>
          </div>
        </template>
      </Card>
    </template>

    <div
      v-else-if="kpisAvailableCount === 0"
      class="space-y-6"
    >
      <!-- Summary strip — empty -->
      <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div
          v-for="(card, idx) in [
            { label: t('KPI'), value: '—', sub: '—' },
            { label: t('kpi_detail_owner'), value: '—', sub: `${t('Unit')}: —` },
            { label: t('Direction'), value: '—', sub: t('kpi_detail_formula_rt') },
            { label: t('kpi_detail_weight_in_perspective'), value: '—', sub: '—' },
          ]"
          :key="'kpi-empty-card-' + idx"
          class="rounded-2xl bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-700 shadow-sm overflow-hidden flex flex-col min-h-[132px] opacity-80"
        >
          <div class="p-5 flex flex-col gap-2 flex-1">
            <span class="text-[11px] font-semibold uppercase tracking-wide text-surface-500 dark:text-surface-400">{{ card.label }}</span>
            <div class="text-lg font-bold text-surface-400 dark:text-surface-500 leading-snug">{{ card.value }}</div>
            <div class="text-xs text-surface-400 dark:text-surface-500 mt-auto">{{ card.sub }}</div>
          </div>
        </div>
      </div>

      <!-- Quarterly — empty -->
      <Card class="bsc-dash-card rounded-2xl shadow-sm border border-surface-200 dark:border-surface-700 overflow-hidden">
        <template #title>
          <div class="space-y-1">
            <div class="flex items-center gap-2 text-base font-semibold text-surface-800 dark:text-surface-100">
              <i class="pi pi-table" :class="accentIconClass"></i>
              {{ t('Quarterly') }}
            </div>
            <p class="text-xs font-normal text-surface-500 dark:text-surface-400 tracking-wide uppercase">
              {{ t('kpi_detail_quarterly_help') }}
            </p>
          </div>
        </template>
        <template #content>
          <div class="grid grid-cols-1 xl:grid-cols-2 gap-8">
            <div class="overflow-x-auto -mx-4 sm:mx-0">
              <table class="w-full text-sm min-w-[420px]">
                <thead>
                  <tr class="border-b border-surface-200 dark:border-surface-700 text-surface-500 dark:text-surface-400 text-[11px] uppercase tracking-wide">
                    <th class="py-3 px-3 text-start font-semibold">{{ t('Quarter') }}</th>
                    <th class="py-3 px-3 font-semibold">{{ t('Target') }}</th>
                    <th class="py-3 px-3 font-semibold">{{ t('Actual') }}</th>
                    <th class="py-3 px-3 font-semibold">{{ t('R') }}</th>
                    <th class="py-3 px-3 font-semibold">{{ t('Score') }}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    v-for="q in ['Q1', 'Q2', 'Q3', 'Q4']"
                    :key="'kpi-empty-q-' + q"
                    class="border-b border-surface-100 dark:border-surface-800/80"
                  >
                    <td class="py-3 px-3 font-medium text-surface-500 dark:text-surface-400">{{ q }}</td>
                    <td class="py-3 px-3 text-surface-400 dark:text-surface-500">—</td>
                    <td class="py-3 px-3 text-surface-400 dark:text-surface-500">—</td>
                    <td class="py-3 px-3 text-surface-400 dark:text-surface-500">—</td>
                    <td class="py-3 px-3">
                      <span class="inline-flex min-w-[3rem] justify-center px-2 py-0.5 rounded-md text-xs font-semibold bg-surface-100 text-surface-400 dark:bg-surface-800 dark:text-surface-500">—</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="min-h-[260px] flex flex-col">
              <div class="flex items-center gap-2 text-sm font-semibold text-surface-700 dark:text-surface-200 mb-3">
                <i class="pi pi-chart-line" :class="accentIconClass"></i>
                {{ t('kpi_detail_score_trend') }}
              </div>
              <div class="flex-1 min-h-[220px] rounded-xl border border-dashed border-surface-200 dark:border-surface-700 bg-surface-50/60 dark:bg-surface-900/40 flex items-center justify-center">
                <div class="text-xs text-surface-400 dark:text-surface-500 flex flex-col items-center gap-2">
                  <i class="pi pi-chart-line text-2xl opacity-60" aria-hidden="true"></i>
                  <span>{{ t('No data') }}</span>
                </div>
              </div>
            </div>
          </div>
        </template>
      </Card>

      <!-- Annual — empty -->
      <Card class="bsc-dash-card rounded-2xl shadow-sm border border-amber-200/80 dark:border-amber-900/40 overflow-hidden bg-amber-50/30 dark:bg-amber-950/10">
        <template #title>
          <div class="space-y-1">
            <div class="flex items-center gap-2 text-base font-semibold text-surface-800 dark:text-surface-100">
              <i class="pi pi-calendar" :class="accentIconClass"></i>
              {{ t('Annual') }}
            </div>
            <p class="text-xs font-normal text-surface-600 dark:text-surface-400 tracking-wide uppercase">
              {{ t('kpi_detail_annual_help') }}
            </p>
          </div>
        </template>
        <template #content>
          <div class="rounded-xl border border-amber-200/70 dark:border-amber-900/35 bg-white/90 dark:bg-surface-900/80 px-4 py-5">
            <div class="text-xs font-semibold uppercase tracking-wide text-amber-900/90 dark:text-amber-100 mb-1">
              {{ t('kpi_detail_annual_calculation') }} — —
            </div>
            <p class="text-[11px] text-surface-500 dark:text-surface-400 mb-5">{{ t('kpi_detail_independent_quarterly') }}</p>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div
                v-for="(box, idx) in [
                  { label: t('kpi_detail_annual_target'), sub: '' },
                  { label: t('kpi_detail_annual_actual'), sub: t('kpi_detail_year_to_date') },
                  { label: t('kpi_detail_annual_score'), sub: `${t('kpi_detail_ratio_hint')} —` },
                ]"
                :key="'kpi-empty-annual-' + idx"
                class="rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-0 dark:bg-surface-900 px-4 py-4"
              >
                <div class="text-[11px] font-semibold uppercase tracking-wide text-surface-500">{{ box.label }}</div>
                <div class="text-xl font-bold tabular-nums text-surface-400 dark:text-surface-500 mt-2">—</div>
                <div v-if="box.sub" class="text-[11px] text-surface-400 mt-1">{{ box.sub }}</div>
              </div>
            </div>
          </div>
        </template>
      </Card>
    </div>

    <div
      v-else
      class="rounded-2xl border border-dashed border-surface-300 dark:border-surface-600 bg-surface-50/80 dark:bg-surface-900/60 px-5 py-10 text-center text-sm text-surface-600 dark:text-surface-400"
    >
      <i class="pi pi-chart-line mb-2 block text-xl opacity-70" aria-hidden="true"></i>
      {{ t('kpi_detail_pick_kpi_hint') }}
    </div>
  </div>
</template>

<style scoped>
.bsc-dash-card :deep(.p-card-title) {
  padding-bottom: 0.25rem;
}
</style>
