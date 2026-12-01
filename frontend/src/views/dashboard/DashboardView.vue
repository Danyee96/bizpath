<script setup>
import { ref, computed, watch, onMounted, nextTick } from 'vue'
import { useToast } from 'primevue/usetoast'
import { useI18n } from 'vue-i18n'
import DashboardHeader from '@/components/dashboard/dashboard/DashboardHeader.vue'
import DashboardTabs from '@/components/dashboard/dashboard/DashboardTabs.vue'
import DashboardSummaryCards from '@/components/dashboard/dashboard/DashboardSummaryCards.vue'
import DashboardKpiDetailSection from '@/components/dashboard/dashboard/DashboardKpiDetailSection.vue'
import Button from 'primevue/button'
import Card from 'primevue/card'
import Chart from 'primevue/chart'
import Select from 'primevue/select'
import SplitButton from 'primevue/splitbutton'
import Skeleton from 'primevue/skeleton'
import { fetchDashboard } from '@/service/DashboardService.js'
import { loadBscUnits, loadKpis, getKpisByUnit, bscUnits, PERSPECTIVES } from '@/service/bscStore.js'
import { bscKpiService } from '@/service/BscService.js'
import { downloadDashboardExcel, printDashboardPdf } from '@/utils/dashboardExport.js'
import { translatePerspective } from '@/utils/perspectiveLabels.js'
import { useSubsidiaryRoleTheme } from '@/composables/useSubsidiaryRoleTheme.js'
import { useAuthStore } from '@/stores/auth'
import { useDirection } from '@/composables/useDirection'

const { t } = useI18n()
const toast = useToast()

function perspectiveCardTitle(key) {
  if (key == null || key === '') return ''
  const pr = PERSPECTIVES.find((x) => x.value === key || x.label === key)
  return pr ? translatePerspective(t, pr) : String(key)
}

function perspectiveIcon(key) {
  const icons = {
    Financial: 'pi pi-wallet',
    Customer: 'pi pi-users',
    Customers: 'pi pi-users',
    'Internal Processes': 'pi pi-sitemap',
    'Learning & Growth': 'pi pi-sparkles',
  }
  return icons[key] ?? 'pi pi-compass'
}

const auth = useAuthStore()
const { isRtl } = useDirection()

/** Cross-subsidiary portfolio charts (executive tab) — requires executive dashboard permission. */
const canSeePortfolioCharts = computed(() => auth.hasPermission('executive dashboard'))

/** Bar, RAG donut, and trend row — hidden on KPI Detail (replaced by single-KPI breakdown). */
const showDashboardChartsRow = computed(() => {
  if (activeTabId.value === 'kpiDetail') return false
  if (canSeePortfolioCharts.value) return true
  return activeTabId.value === 'subsidiary'
})

const { chartBarBackgrounds, lineChartAccent, accentIconClass, tableScoreClass, isSubsidiaryRoleUser } =
  useSubsidiaryRoleTheme()

const activeTabId = ref('executive')
const periodScope = ref('quarterly')
const filterEntity = ref('all')
/** Subsidiary / BU dashboard — filter KPI performance table */
const filterPerspective = ref('all')
/** KPI Detail tab — selected KPI id (string for Select value) */
const filterKpiId = ref('')
const kpiDetailPayload = ref(null)
const kpiDetailLoading = ref(false)
/** KPI list fetch for entity scope — avoids empty-state flash before loadKpis completes */
const kpisListLoading = ref(false)

const currentCalendarYear = String(new Date().getFullYear())

/** Quarter slug q1–q4 (combined with filterYear when scope is quarterly). */
const filterQuarter = ref('q3')
/** Calendar year as string — shared: quarterly pairs with quarter; annual = FY year. */
const filterYear = ref(currentCalendarYear)

const quarterSelectOptions = [
  { label: 'Q1', value: 'q1' },
  { label: 'Q2', value: 'q2' },
  { label: 'Q3', value: 'q3' },
  { label: 'Q4', value: 'q4' },
]

const yearDropdownOptions = computed(() => {
  const y = Number(currentCalendarYear)
  const opts = []
  for (let yr = y + 1; yr >= y - 4; yr--) {
    opts.push({ label: String(yr), value: String(yr) })
  }
  return opts
})

/** API period slug: quarterly `q3-2024`, annual `2024`. */
const periodSlugForApi = computed(() => {
  if (periodScope.value === 'annual') {
    return filterYear.value
  }
  return `${filterQuarter.value}-${filterYear.value}`
})

/** Non–holding entities for scoped dashboards (holding is level 1). Coerces API level strings. */
const subsidiaryEntityOptions = computed(() => {
  return [...bscUnits]
    .filter((u) => Number(u.level) > 1)
    .sort((a, b) => String(a.name).localeCompare(String(b.name)))
    .map((u) => ({ label: u.name, value: String(u.id) }))
})

/** KPI Detail requires one subsidiary (no portfolio aggregate); other tabs include “All”. */
const toolbarEntityOptions = computed(() => {
  if (activeTabId.value === 'kpiDetail') {
    return subsidiaryEntityOptions.value
  }
  return [{ label: t('All Subsidiaries'), value: 'all' }, ...subsidiaryEntityOptions.value]
})

const tabApiByTabId = {
  executive: 'executive',
  subsidiary: 'subsidiary',
  kpiDetail: 'kpi_detail',
}

/** Tab visibility — aligned with Spatie permissions `executive|subsidiary|kpi dashboard`. */
const dashboardTabUserAccess = computed(() => ({
  executive: auth.hasPermission('executive dashboard'),
  subsidiary: auth.hasPermission('subsidiary dashboard'),
  kpiDetail: auth.hasPermission('kpi dashboard'),
}))

const dash = ref(null)
const loading = ref(false)

const kpisForEntity = computed(() => {
  if (filterEntity.value === 'all') return []
  return getKpisByUnit(filterEntity.value)
})

const kpiSelectOptions = computed(() =>
  kpisForEntity.value.map((k) => ({ label: k.name, value: String(k.id) })),
)

const kpiDetailNeedsEntity = computed(
  () => activeTabId.value === 'kpiDetail' && subsidiaryEntityOptions.value.length === 0,
)

/** PrimeVue Chart refs — used for PNG snapshots in PDF export */
const subsidiaryChartRef = ref(null)
const ragChartRef = ref(null)
const trendChartRef = ref(null)

/**
 * PrimeVue Chart runs `new Chart()` inside `import('chart.js/auto').then(...)`.
 * If the canvas unmounts before that resolves (tab switch, or `:key` remount on RTL),
 * `this.$refs.canvas` is undefined → "can't acquire context from the given item".
 */
const dashboardChartsDomReady = ref(false)

function armDashboardCharts() {
  dashboardChartsDomReady.value = false
  nextTick(() => {
    requestAnimationFrame(() => {
      dashboardChartsDomReady.value = true
    })
  })
}

watch(showDashboardChartsRow, (show) => {
  if (show) {
    armDashboardCharts()
  } else {
    dashboardChartsDomReady.value = false
  }
})

function chartSnapshot(chartRef) {
  const inst = chartRef?.value
  if (!inst?.getChart?.() || typeof inst.getBase64Image !== 'function') return null
  try {
    return inst.getBase64Image()
  } catch {
    return null
  }
}

function tabApiParam() {
  return tabApiByTabId[activeTabId.value] ?? 'subsidiary'
}

const breadcrumbLabel = computed(() => {
  const m = dash.value?.meta
  if (!m?.holding) return '—'
  const periodLabel = m.period_label ?? ''
  const ent =
    filterEntity.value === 'all'
      ? null
      : bscUnits.find((u) => String(u.id) === String(filterEntity.value))
  const kpiName = activeTabId.value === 'kpiDetail' && kpiDetailPayload.value?.kpi?.name
  if (ent && kpiName) {
    return `${m.holding.name} › ${ent.name} › ${kpiName}`
  }
  if (ent) {
    return `${m.holding.name} › ${ent.name} · ${periodLabel}`
  }
  return `${m.holding.name} · ${periodLabel}`
})

const executiveSummary = computed(() => {
  const s = dash.value?.summary
  const meta = dash.value?.meta
  if (!s) {
    return []
  }

  const scopeHint = meta?.period_label
    ? `${periodScope.value === 'annual' ? t('Annual') : t('Quarterly')} · ${meta.period_label}`
    : ''

  return [
    {
      title: t('Holding Score'),
      value: s.holding_score ?? '—',
      hint: scopeHint,
      hintTone: 'primary',
      valueTone: 'primary',
      icon: 'pi pi-star-fill',
    },
    {
      title: t('Subsidiaries'),
      value: String(s.subsidiaries_total ?? '—'),
      hint: `${s.subsidiaries_on_track ?? 0} ${t('On Track')} · ${s.subsidiaries_at_risk ?? 0} ${t('At Risk')}`,
      icon: 'pi pi-building',
    },
    {
      title: t('KPIs Tracked'),
      value: String(s.kpis_tracked ?? '—'),
      hint: `${s.rag_green ?? 0} · ${s.rag_amber ?? 0} · ${s.rag_red ?? 0}`,
      icon: 'pi pi-chart-line',
    },
    {
      title: t('Objectives'),
      value: String(s.objectives_count ?? '—'),
      hint: scopeHint,
      icon: 'pi pi-bullseye',
    },
  ]
})

/** Subsidiary / BU tab — entity score, KPI totals, RAG counts (portfolio or selected unit). */
const subsidiarySummary = computed(() => {
  const s = dash.value?.summary
  if (!s) {
    return []
  }

  const ent =
    filterEntity.value === 'all'
      ? null
      : bscUnits.find((u) => String(u.id) === String(filterEntity.value))

  const entityName = ent?.name ?? t('All Subsidiaries')
  const levelHint = filterEntity.value === 'all' ? t('Cross-subsidiary portfolio') : t('BU Level')

  const rawScore = s.holding_score_value
  const scoreStr =
    rawScore != null && rawScore !== '' && !Number.isNaN(Number(rawScore))
      ? `${Number(rawScore).toFixed(2)} / 5.0`
      : '—'

  const atRisk = (Number(s.rag_amber) || 0) + (Number(s.rag_red) || 0)

  return [
    {
      title: t('Entity Score'),
      value: scoreStr,
      hint: `${entityName} — ${levelHint}`,
      hintTone: 'primary',
      valueTone: 'primary',
      icon: 'pi pi-star-fill',
    },
    {
      title: t('Total KPIs'),
      value: String(s.kpis_tracked ?? '—'),
      hint: t('Across 4 perspectives'),
      icon: 'pi pi-chart-line',
    },
    {
      title: t('On Track'),
      value: String(s.rag_green ?? '—'),
      hint: t('On-track KPI count (score band)'),
      valueTone: 'emerald',
      hintTone: 'emerald',
      icon: 'pi pi-check-circle',
    },
    {
      title: t('At Risk / Below'),
      value: String(atRisk),
      hint: t('Need attention'),
      valueTone: 'danger',
      hintTone: 'danger',
      icon: 'pi pi-exclamation-triangle',
    },
  ]
})

const summaryCardsForTab = computed(() =>
  activeTabId.value === 'executive' ? executiveSummary.value : subsidiarySummary.value,
)

const perspectives = computed(() => dash.value?.perspectives ?? [])

const ragDistribution = computed(() => dash.value?.rag_distribution ?? [])

function ragBucketLabel(name) {
  const keys = {
    'On Track': 'rag_bucket_on_track',
    'At Risk': 'rag_bucket_at_risk',
    'Below': 'rag_bucket_below',
  }
  const key = keys[name]
  return key ? t(key) : name
}

/** Portfolio view ranks subsidiaries; scoped subsidiary / BU ranks top KPIs by contribution. */
const chartBarRows = computed(() => {
  if (activeTabId.value === 'subsidiary' && (dash.value?.top_kpi_contributions?.length ?? 0) > 0) {
    return dash.value.top_kpi_contributions
  }
  return dash.value?.subsidiary_ranking ?? []
})

const chartBarTitle = computed(() => {
  if (activeTabId.value === 'subsidiary' && (dash.value?.top_kpi_contributions?.length ?? 0) > 0) {
    return t('Top KPI contributions')
  }
  return t('Subsidiary ranking')
})

const usesTopKpiBarChart = computed(
  () => activeTabId.value === 'subsidiary' && (dash.value?.top_kpi_contributions?.length ?? 0) > 0,
)

const subsidiaryBarData = computed(() => {
  const rows = chartBarRows.value
  const palette = chartBarBackgrounds.value
  return {
    labels: rows.map((r) => r.name),
    datasets: [
      {
        label: t('Score'),
        data: rows.map((r) => r.score),
        backgroundColor: rows.map((r, i) => r.color ?? palette[i % palette.length]),
        borderRadius: 6,
        barThickness: usesTopKpiBarChart.value ? 18 : 22,
      },
    ],
  }
})

const chartExportFont = {
  family: "'Inter', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",
  size: 11,
  weight: '600',
}

const subsidiaryBarOptions = computed(() => ({
  indexAxis: 'y',
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    x: {
      reverse: isRtl.value,
      grid: { color: 'rgba(148,163,184,0.2)' },
      ticks: {
        color: '#64748b',
        max: 5,
        font: chartExportFont,
      },
      suggestedMax: 5,
      min: 0,
    },
    y: {
      position: isRtl.value ? 'right' : 'left',
      grid: { display: false },
      ticks: { color: '#475569', autoSkip: false, font: chartExportFont },
    },
  },
  plugins: { legend: { display: false } },
}))

const ragPieData = computed(() => {
  const dist = ragDistribution.value
  const s = dash.value?.summary
  if (activeTabId.value === 'subsidiary' && s && dist.length) {
    return {
      labels: dist.map((x) => ragBucketLabel(x.name)),
      datasets: [
        {
          data: [s.rag_green ?? 0, s.rag_amber ?? 0, s.rag_red ?? 0],
          backgroundColor: dist.map((x) => x.color),
          borderWidth: 3,
          borderColor: '#ffffff',
        },
      ],
    }
  }
  return {
    labels: dist.map((x) => ragBucketLabel(x.name)),
    datasets: [
      {
        data: dist.map((x) => x.value),
        backgroundColor: dist.map((x) => x.color),
        borderWidth: 3,
        borderColor: '#ffffff',
      },
    ],
  }
})

const ragLegendRows = computed(() => {
  const dist = ragDistribution.value
  const s = dash.value?.summary
  if (!dist.length) return []
  if (activeTabId.value === 'subsidiary' && s) {
    const counts = [s.rag_green ?? 0, s.rag_amber ?? 0, s.rag_red ?? 0]
    return dist.map((item, i) => ({
      color: item.color,
      legendText: `${ragBucketLabel(item.name)} · ${counts[i] ?? 0}`,
    }))
  }
  return dist.map((item) => ({
    color: item.color,
    legendText: `${ragBucketLabel(item.name)} · ${item.value}%`,
  }))
})

const ragPieOptions = computed(() => {
  const countMode = activeTabId.value === 'subsidiary'
  return {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '62%',
    layout: { padding: 4 },
    plugins: {
      legend: { display: false },
      tooltip: {
        rtl: isRtl.value,
        callbacks: {
          label(ctx) {
            const v = ctx.raw ?? ctx.parsed
            if (countMode) {
              return `${ctx.label}: ${v} ${t('KPIs')}`
            }
            return `${ctx.label}: ${v}%`
          },
        },
      },
    },
  }
})

const holdingTrendData = computed(() => {
  const ht = dash.value?.holding_trend
  const labels = ht?.labels ?? ['Q1', 'Q2', 'Q3', 'Q4']
  const values = ht?.values ?? [0, 0, 0, 0]
  const accent = lineChartAccent.value
  const fillRgb = isSubsidiaryRoleUser.value ? '100,116,139' : '90,92,255'
  return {
    labels,
    datasets: [
      {
        label: t('Holding Score'),
        data: values,
        borderColor: accent,
        backgroundColor: `rgba(${fillRgb},0.12)`,
        fill: true,
        tension: 0.35,
        pointRadius: 5,
        pointBackgroundColor: accent,
      },
    ],
  }
})

const holdingTrendOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    y: {
      position: isRtl.value ? 'right' : 'left',
      min: 1,
      max: 5,
      grid: { color: 'rgba(148,163,184,0.2)' },
      ticks: { color: '#64748b', font: chartExportFont },
    },
    x: {
      grid: { display: false },
      ticks: { color: '#64748b', font: chartExportFont },
    },
  },
  plugins: {
    legend: { display: false },
    tooltip: { rtl: isRtl.value },
  },
}))

const kpiTableRows = computed(() => dash.value?.kpi_rows ?? [])

const perspectiveFilterOptions = computed(() => [
  { label: t('All Perspectives'), value: 'all' },
  ...PERSPECTIVES.map((p) => ({
    label: translatePerspective(t, p),
    value: p.value,
  })),
])

const filteredKpiTableRows = computed(() => {
  let rows = kpiTableRows.value
  if (filterPerspective.value !== 'all') {
    rows = rows.filter((r) => r.perspective === filterPerspective.value)
  }
  return rows
})

/** Holding trend — portfolio / executive emphasis; subsidiary / BU mock focuses on KPI contribution + table. */
const showHoldingTrendChart = computed(
  () => showDashboardChartsRow.value && activeTabId.value !== 'subsidiary',
)

function goToKpiDetailTab() {
  if (!dashboardTabUserAccess.value.kpiDetail) return
  activeTabId.value = 'kpiDetail'
  if (filterEntity.value === 'all' && subsidiaryEntityOptions.value.length > 0) {
    filterEntity.value = subsidiaryEntityOptions.value[0].value
  }
}

const kpiCardTitle = computed(() => {
  const pl = dash.value?.meta?.period_label ?? ''
  return pl ? `${t('KPI performance')} — ${pl}` : t('KPI performance')
})

const tabExportLabel = computed(() => {
  const id = activeTabId.value
  if (id === 'subsidiary') return t('dashboard_tab_subsidiary_bu')
  if (id === 'kpiDetail') return t('dashboard_tab_kpi_detail')
  return t('dashboard_tab_executive')
})

const entityExportLabel = computed(() => {
  if (filterEntity.value === 'all') return t('All Subsidiaries')
  const u = bscUnits.find((x) => String(x.id) === String(filterEntity.value))
  return u?.name ?? '—'
})

const periodDisplayLabel = computed(() => {
  const meta = dash.value?.meta?.period_label
  if (meta) return meta
  if (periodScope.value === 'annual') return `FY ${filterYear.value}`
  const fq = filterQuarter.value.replace(/^q/, 'Q')
  return `${fq} ${filterYear.value}`
})

const kpiExportMenu = computed(() => [
  { label: t('PDF'), icon: 'pi pi-file-pdf', command: () => exportReport('pdf') },
  { label: t('Excel'), icon: 'pi pi-file-excel', command: () => exportReport('excel') },
])

function perspectiveBadgeClass(p) {
  const m = {
    Financial: 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200',
    Customer: 'bg-blue-50 text-blue-800 dark:bg-blue-950/40 dark:text-blue-200',
    Customers: 'bg-blue-50 text-blue-800 dark:bg-blue-950/40 dark:text-blue-200',
    'Internal Processes': 'bg-amber-50 text-amber-900 dark:bg-amber-950/30 dark:text-amber-100',
    'Learning & Growth': 'bg-violet-50 text-violet-800 dark:bg-violet-950/40 dark:text-violet-200',
  }
  return m[p] ?? 'bg-surface-100 text-surface-700'
}

function buildExportContext() {
  const meta = dash.value?.meta
  return {
    title: t('Balanced Scorecard Platform'),
    tabLabel: tabExportLabel.value,
    periodScopeLabel: periodScope.value === 'annual' ? t('Annual') : t('Quarterly'),
    periodLabel: meta?.period_label ?? periodDisplayLabel.value,
    quarterPeriod: periodSlugForApi.value,
    entityLabel: entityExportLabel.value,
    generatedAt: new Date().toLocaleString(),
    chartTitles: {
      subsidiaryRanking: t('Subsidiary ranking'),
      rag: t('KPI distribution (RAG)'),
      trend: t('Holding score trend'),
    },
    pdf: {
      wordmark: t('dashboard_pdf_wordmark'),
      brandTagline: t('Executive performance overview'),
      reportSubtitle: t('dashboard_pdf_report_subtitle'),
      stampCaption: t('Approved by OSM'),
      footerNote: t('Official dashboard PDF footer'),
      brandFooter: t('dashboard_pdf_brand_line'),
      sectionSummary: t('Executive summary'),
      sectionPerspectives: t('Perspectives'),
      sectionRanking: t('Subsidiary ranking'),
      sectionRag: t('RAG distribution'),
      sectionKpis: t('KPI performance'),
      metaGenerated: t('Generated'),
      metaView: t('View'),
      metaPeriodScope: t('Period scope'),
      metaPeriod: t('Period'),
      metaPeriodKey: t('Period key'),
      metaEntity: t('Entity scope'),
      holdingScore: t('Holding Score'),
      subsidiaries: t('Subsidiaries'),
      onTrackRisk: t('On track / At risk'),
      kpisTracked: t('KPIs Tracked'),
      objectives: t('Objectives'),
      thPerspective: t('Perspective'),
      thScore: t('Score'),
      thKpis: t('KPIs'),
      thName: t('Name'),
      thBucket: t('Bucket'),
      pct: t('%'),
      thTarget: t('Target'),
      thActual: t('Actual'),
      thR: t('R'),
      thKpiScore: t('Score'),
      thWeight: t('weight'),
      thDir: t('Dir'),
      kpiName: t('KPI'),
    },
  }
}

async function exportReport(fmt) {
  if (!dash.value?.summary) {
    toast.add({
      severity: 'warn',
      summary: t('Export'),
      detail: t('No dashboard data to export'),
      life: 3500,
    })
    return
  }

  try {
    const ctx = buildExportContext()
    // Wait for charts to settle, then snapshot — used by both PDF and Excel.
    await nextTick()
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    await new Promise((resolve) => setTimeout(resolve, 280))
    const charts = {
      subsidiaryRanking: chartSnapshot(subsidiaryChartRef),
      rag: chartSnapshot(ragChartRef),
      trend: chartSnapshot(trendChartRef),
    }
    if (fmt === 'excel') {
      await downloadDashboardExcel(dash.value, ctx, charts)
      toast.add({
        severity: 'success',
        summary: t('Export'),
        detail: t('Excel export ready'),
        life: 2800,
      })
    } else {
      await printDashboardPdf(dash.value, ctx, charts)
      toast.add({
        severity: 'success',
        summary: t('Export'),
        detail: t('PDF export hint'),
        life: 4500,
      })
    }
  } catch (e) {
    console.error(e)
    toast.add({
      severity: 'error',
      summary: t('Export'),
      detail: e?.message || t('Something went wrong'),
      life: 5000,
    })
  }
}

function viewStatDetails(stat) {
  toast.add({ severity: 'info', summary: stat.title, life: 2000 })
}

async function refreshDashboard() {
  loading.value = true
  try {
    const balancedScorecardId =
      filterEntity.value === 'all' ? undefined : Number(filterEntity.value)

    dash.value = await fetchDashboard({
      tab: tabApiParam(),
      period_scope: periodScope.value,
      period: periodSlugForApi.value,
      balanced_scorecard_id: Number.isFinite(balancedScorecardId) ? balancedScorecardId : undefined,
    })
  } catch (e) {
    console.error(e)
    toast.add({
      severity: 'error',
      summary: t('Error'),
      detail: e?.message || t('Something went wrong'),
      life: 4000,
    })
  } finally {
    loading.value = false
  }
}

async function refreshKpiDetail() {
  if (activeTabId.value !== 'kpiDetail' || filterEntity.value === 'all' || !filterKpiId.value) {
    kpiDetailPayload.value = null
    return
  }
  kpiDetailLoading.value = true
  try {
    const res = await bscKpiService.getPerformanceDetail(filterKpiId.value, {
      period_scope: periodScope.value,
      period: periodSlugForApi.value,
    })
    const body = res?.data ?? res
    kpiDetailPayload.value = body?.data ?? body
  } catch (e) {
    console.error(e)
    kpiDetailPayload.value = null
    toast.add({
      severity: 'error',
      summary: t('Error'),
      detail: e?.message || t('Something went wrong'),
      life: 4000,
    })
  } finally {
    kpiDetailLoading.value = false
  }
}

watch([filterEntity, activeTabId], async ([ent, tab]) => {
  if (tab !== 'kpiDetail' || ent === 'all') {
    kpisListLoading.value = false
    return
  }
  kpisListLoading.value = true
  try {
    await loadKpis(Number(ent))
  } finally {
    kpisListLoading.value = false
  }
})

watch(activeTabId, (tab) => {
  if (tab !== 'subsidiary') filterPerspective.value = 'all'
})

watch(
  [activeTabId, filterEntity, kpisForEntity],
  () => {
    if (activeTabId.value !== 'kpiDetail') return
    if (filterEntity.value === 'all') {
      filterKpiId.value = ''
      return
    }
    const list = kpisForEntity.value
    if (!list.length) {
      filterKpiId.value = ''
      return
    }
    const ok = list.some((k) => String(k.id) === String(filterKpiId.value))
    if (!ok) filterKpiId.value = String(list[0].id)
  },
  { flush: 'post' },
)

watch(
  [activeTabId, filterKpiId, filterEntity, periodScope, filterQuarter, filterYear],
  () => {
    refreshKpiDetail()
  },
  { flush: 'post', immediate: true },
)

watch(
  [activeTabId, periodScope, filterQuarter, filterYear, filterEntity],
  () => {
    refreshDashboard()
  },
  { flush: 'post' }
)

watch(
  [dashboardTabUserAccess, () => auth.user?.id],
  () => {
    const u = dashboardTabUserAccess.value
    const allowed = []
    if (u.executive) allowed.push('executive')
    if (u.subsidiary) allowed.push('subsidiary')
    if (u.kpiDetail) allowed.push('kpiDetail')
    if (!allowed.includes(activeTabId.value)) {
      activeTabId.value = allowed[0] ?? 'subsidiary'
    }
  },
  { immediate: true },
)

/** Keep entity aligned with visible dropdown; KPI Detail picks scoped unit or first subsidiary when invalid / “all”. */
watch(
  [activeTabId, subsidiaryEntityOptions, toolbarEntityOptions, () => auth.user?.balanced_scorecard_unit_id],
  () => {
    const subs = subsidiaryEntityOptions.value
    const opts = toolbarEntityOptions.value
    if (!opts.length) return

    const allowed = new Set(opts.map((o) => String(o.value)))
    const cur = String(filterEntity.value)

    if (allowed.has(cur)) return

    if (activeTabId.value === 'kpiDetail') {
      if (!subs.length) return
      const scoped = auth.user?.balanced_scorecard_unit_id
      const scopedOk = scoped && subs.some((o) => String(o.value) === String(scoped))
      filterEntity.value = scopedOk ? String(scoped) : subs[0].value
      return
    }

    filterEntity.value = opts[0]?.value ?? 'all'
  },
  { flush: 'post' },
)

watch(
  () => activeTabId.value,
  async (tab) => {
    if (tab !== 'kpiDetail') return
    await loadBscUnits(true)
    await nextTick()
  },
)

onMounted(async () => {
  armDashboardCharts()
  await loadBscUnits()
  await refreshDashboard()
})
</script>

<template>
  <div class="bsc-dashboard p-3 sm:p-4 md:p-6 space-y-4 sm:space-y-6">
    <DashboardHeader v-model:period-scope="periodScope" @export-report="exportReport" />

    <DashboardTabs
      v-model:active-tab-id="activeTabId"
      :loading="loading"
      :user-access="dashboardTabUserAccess"
    />

    <div class="space-y-6 max-w-[100rem] mx-auto w-full">
      <!-- Toolbar -->
      <div class="dashboard-filter-bar flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
        <div class="flex items-center gap-3 min-w-0 flex-1 flex-wrap">
          <Skeleton v-if="loading" height="18px" class="w-full max-w-xl rounded-md" aria-hidden="true" />
          <template v-else>
            <div class="flex min-w-0 items-center gap-2">
              <span class="dashboard-filter-icon"><i class="pi pi-filter" /></span>
              <div class="min-w-0">
                <span class="block text-[.625rem] font-bold uppercase tracking-[0.12em] text-surface-400 dark:text-surface-500">{{ t('Active scope') }}</span>
                <p class="truncate text-sm font-semibold text-surface-700 dark:text-surface-200">{{ breadcrumbLabel }}</p>
              </div>
            </div>
            <span
              v-if="activeTabId !== 'kpiDetail'"
              class="dashboard-period-badge"
            >
              {{ periodDisplayLabel }}
            </span>
          </template>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <template v-if="periodScope === 'quarterly'">
            <Select
              v-model="filterQuarter"
              :options="quarterSelectOptions"
              option-label="label"
              option-value="value"
              class="w-[88px] bsc-filter-select"
            />
            <Select
              v-model="filterYear"
              :options="yearDropdownOptions"
              option-label="label"
              option-value="value"
              class="w-[84px] bsc-filter-select"
            />
          </template>
          <Select
            v-else
            v-model="filterYear"
            :options="yearDropdownOptions"
            option-label="label"
            option-value="value"
            class="w-36 bsc-filter-select"
          />
          <Select
            v-if="activeTabId === 'subsidiary'"
            v-model="filterPerspective"
            :options="perspectiveFilterOptions"
            option-label="label"
            option-value="value"
            class="w-52 min-w-[192px] bsc-filter-select"
          />
          <Select
            v-model="filterEntity"
            :options="toolbarEntityOptions"
            option-label="label"
            option-value="value"
            :placeholder="activeTabId === 'kpiDetail' ? t('dashboard_entity_scope_placeholder') : undefined"
            class="w-52 min-w-[192px] bsc-filter-select"
          />
          <Select
            v-if="activeTabId === 'kpiDetail' && subsidiaryEntityOptions.length > 0 && filterEntity !== 'all'"
            v-model="filterKpiId"
            :options="kpiSelectOptions"
            option-label="label"
            option-value="value"
            :placeholder="t('kpi_detail_select_kpi')"
            class="w-56 min-w-[208px] bsc-filter-select"
          />
        </div>
      </div>

      <!-- <div
        v-if="!loading && activeTabId !== 'executive'"
        class="rounded-2xl border border-surface-200 dark:border-surface-700 bg-surface-0/90 dark:bg-surface-900/80 backdrop-blur-sm px-4 py-3 text-sm text-surface-700 dark:text-surface-200 shadow-sm"
      >
        <i class="pi pi-info-circle mr-2" :class="accentIconClass" />
        <span v-if="activeTabId === 'subsidiary'">{{ t('Subsidiary view — entity score and KPI mix for the selected unit.') }}</span>
        <span v-else>{{ t('KPI detail view — full KPI list for the selected period and scope.') }}</span>
      </div> -->

      <!-- Loading skeleton -->
      <template v-if="loading">
        <template v-if="activeTabId === 'kpiDetail'">
          <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <Skeleton v-for="n in 4" :key="'sk-kpi-' + n" height="8.25rem" borderRadius="1rem" class="shadow-sm" />
          </div>
          <Skeleton height="17.5rem" borderRadius="1rem" class="shadow-sm mt-4" />
          <Skeleton height="13.75rem" borderRadius="1rem" class="shadow-sm mt-4" />
        </template>
        <template v-else>
        <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <Skeleton v-for="n in 4" :key="'sk-sum-' + n" height="8.25rem" borderRadius="1rem" class="shadow-sm" />
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div v-for="n in 4" :key="'sk-per-' + n" class="rounded-2xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-900 shadow-sm overflow-hidden min-h-[9.25rem] flex flex-col">
            <Skeleton height=".25rem" width="100%" class="rounded-none" />
            <div class="p-4 flex flex-col gap-3 flex-1">
              <Skeleton height=".75rem" width="45%" />
              <Skeleton height="1.75rem" width="33%" class="mt-auto" />
              <Skeleton height=".375rem" width="100%" borderRadius="62.4375rem" />
            </div>
          </div>
        </div>
        <template v-if="showDashboardChartsRow">
        <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div class="xl:col-span-2 rounded-2xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-900 shadow-sm overflow-hidden p-5">
            <Skeleton height="1.125rem" width="42%" class="mb-4" borderRadius=".375rem" />
            <Skeleton height="17.5rem" borderRadius=".75rem" />
          </div>
          <div class="rounded-2xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-900 shadow-sm overflow-hidden p-5">
            <Skeleton height="1.125rem" width="55%" class="mb-4" borderRadius=".375rem" />
            <Skeleton height="15rem" borderRadius=".75rem" />
            <div class="flex flex-wrap justify-center gap-4 mt-4 pt-4 border-t border-surface-100 dark:border-surface-800">
              <Skeleton height=".875rem" width="80px" v-for="k in 3" :key="'sk-rag-' + k" />
            </div>
          </div>
        </div>
        <div class="rounded-2xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-900 shadow-sm overflow-hidden p-5">
          <Skeleton height="1.125rem" width="38%" class="mb-4" borderRadius=".375rem" />
          <Skeleton height="17.5rem" borderRadius=".75rem" />
        </div>
        </template>
        <div class="rounded-2xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-900 shadow-sm overflow-hidden p-5">
          <div class="flex flex-wrap items-center justify-between gap-4 mb-4">
            <Skeleton height="1.125rem" class="max-w-[17.5rem] w-[55%]" borderRadius=".375rem" />
            <Skeleton height="2rem" width="112px" borderRadius=".5rem" />
          </div>
          <Skeleton height="13.75rem" borderRadius=".5rem" />
        </div>
        </template>
      </template>

      <template v-else>
      <DashboardKpiDetailSection
        v-if="activeTabId === 'kpiDetail'"
        :detail="kpiDetailPayload"
        :loading="loading || kpiDetailLoading || kpisListLoading"
        :needs-entity="kpiDetailNeedsEntity"
        :kpis-available-count="kpisForEntity.length"
        :accent-icon-class="accentIconClass"
        :line-chart-accent="lineChartAccent"
        :is-rtl="isRtl"
      />

      <template v-if="activeTabId !== 'kpiDetail'">
      <DashboardSummaryCards :summary-data="summaryCardsForTab" @view-stat-details="viewStatDetails" />

      <!-- Perspective cards -->
      <section aria-labelledby="perspectives-heading">
        <div class="dashboard-section-heading">
          <div>
            <span class="dashboard-section-heading__eyebrow">{{ t('Balanced scorecard') }}</span>
            <h2 id="perspectives-heading">{{ t('Strategic perspectives') }}</h2>
          </div>
          <span class="dashboard-section-heading__line" aria-hidden="true" />
        </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div
          v-for="p in perspectives"
          :key="p.key"
          class="perspective-card group"
          :style="{ '--perspective-color': p.color }"
        >
          <div class="p-4 flex flex-col flex-1 gap-3">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold uppercase tracking-wide" :style="{ color: p.color }">{{ perspectiveCardTitle(p.key) }}</span>
              <span class="perspective-card__icon"><i :class="perspectiveIcon(p.key)" /></span>
            </div>
            <div class="flex items-end justify-between gap-2 mt-auto">
              <div>
                <div class="text-[.6875rem] text-surface-500 dark:text-surface-400 font-medium">{{ t('Score') }}</div>
                <div class="text-2xl font-bold text-surface-900 dark:text-surface-0 tabular-nums">{{ p.score }}</div>
              </div>
              <div class="text-right text-xs text-surface-500 dark:text-surface-400 leading-tight">
                <div>{{ p.kpis }} {{ t('KPIs') }}</div>
                <div>{{ t('weight') }} {{ p.weight }}%</div>
              </div>
            </div>
            <div class="h-1.5 rounded-full bg-surface-100 dark:bg-surface-800 overflow-hidden">
              <div
                class="h-full rounded-full transition-all duration-500"
                :style="{ width: `${Math.min(100, p.weight)}%`, background: p.color }"
              />
            </div>
          </div>
        </div>
      </div>
      </section>

      <!-- Charts row + trend: portfolio (drill down) or Subsidiary / KPI detail (scoped) -->
      <template v-if="showDashboardChartsRow">
      <template v-if="dashboardChartsDomReady">
      <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card class="xl:col-span-2 bsc-dash-card rounded-2xl shadow-sm border border-surface-200 dark:border-surface-700 overflow-hidden">
          <template #title>
            <div class="flex items-center gap-2 text-base font-semibold text-surface-800 dark:text-surface-100">
              <i class="pi pi-chart-bar" :class="accentIconClass"></i>
              {{ chartBarTitle }}
            </div>
          </template>
          <template #content>
            <div class="h-[17.5rem]">
              <Chart
                v-if="chartBarRows.length > 0"
                key="dash-subsidiary-bar"
                ref="subsidiaryChartRef"
                type="bar"
                :data="subsidiaryBarData"
                :options="subsidiaryBarOptions"
                class="h-full"
              />
              <div v-else class="h-full flex items-center justify-center text-sm text-surface-500">
                {{ t('No data available') }}
              </div>
            </div>
          </template>
        </Card>

        <Card class="bsc-dash-card rounded-2xl shadow-sm border border-surface-200 dark:border-surface-700 overflow-hidden">
          <template #title>
            <div class="flex items-center gap-2 text-base font-semibold text-surface-800 dark:text-surface-100">
              <i class="pi pi-chart-pie" :class="accentIconClass"></i>
              {{ t('KPI distribution (RAG)') }}
            </div>
          </template>
          <template #content>
            <div class="h-[15rem] flex flex-col items-center justify-center">
              <Chart
                key="dash-rag-doughnut"
                ref="ragChartRef"
                type="doughnut"
                :data="ragPieData"
                :options="ragPieOptions"
                class="max-h-[13.75rem] w-full"
              />
            </div>
            <div class="flex flex-wrap justify-center gap-4 pt-2 border-t border-surface-100 dark:border-surface-800 mt-2 px-2">
              <div
                v-for="(item, i) in ragLegendRows"
                :key="'rag-leg-' + i"
                class="flex items-center gap-2 rtl:flex-row-reverse text-xs text-surface-600 dark:text-surface-300"
              >
                <span class="shrink-0 w-2.5 h-2.5 rounded-full" :style="{ background: item.color }" />
                {{ item.legendText }}
              </div>
            </div>
          </template>
        </Card>
      </div>

      <!-- Holding trend — portfolio / executive (hidden on subsidiary / BU layout) -->
      <Card
        v-if="showHoldingTrendChart" class="bsc-dash-card rounded-2xl shadow-sm border border-surface-200 dark:border-surface-700 overflow-hidden">
        <template #title>
          <div class="flex items-center gap-2 text-base font-semibold text-surface-800 dark:text-surface-100">
            <i class="pi pi-chart-line" :class="accentIconClass"></i>
            {{ t('Holding score trend') }}
          </div>
        </template>
        <template #content>
          <div class="h-[17.5rem]">
            <Chart
              key="dash-holding-trend"
              ref="trendChartRef"
              type="line"
              :data="holdingTrendData"
              :options="holdingTrendOptions"
              class="h-full"
            />
          </div>
        </template>
      </Card>
      </template>
      </template>

      <!-- KPI table -->
      <Card class="bsc-dash-card rounded-2xl shadow-sm border border-surface-200 dark:border-surface-700 overflow-hidden">
        <template #title>
          <div class="flex items-center justify-between gap-4 flex-wrap">
            <div class="flex items-center gap-2 flex-wrap">
            <span class="text-base font-semibold text-surface-800 dark:text-surface-100">{{ kpiCardTitle }}</span>
            <Button
              v-if="activeTabId === 'subsidiary' && dashboardTabUserAccess.kpiDetail"
              type="button"
              :label="t('View KPI Detail')"
              icon="pi pi-arrow-right"
              icon-pos="right"
              text
              size="small"
              class="text-indigo-600 dark:text-indigo-400 font-semibold shrink-0"
              @click="goToKpiDetailTab"
            />
          </div>
            <SplitButton
              :label="t('Export')"
              icon="pi pi-download"
              :model="kpiExportMenu"
              severity="secondary"
              outlined
              size="small"
              class="whitespace-nowrap"
              @click="exportReport('pdf')"
            />
          </div>
        </template>
        <template #content>
          <div class="overflow-x-auto -mx-4 sm:mx-0">
            <table class="w-full text-sm text-left min-w-[45rem]">
              <thead>
                <tr class="border-b border-surface-200 dark:border-surface-700 text-surface-500 dark:text-surface-400 text-xs uppercase tracking-wide">
                  <th class="py-3 px-4 font-semibold">{{ t('KPI') }}</th>
                  <th class="py-3 px-4 font-semibold">{{ t('Perspective') }}</th>
                  <th class="py-3 px-4 font-semibold">{{ t('Target') }}</th>
                  <th class="py-3 px-4 font-semibold">{{ t('Actual') }}</th>
                  <th class="py-3 px-4 font-semibold">R</th>
                  <th class="py-3 px-4 font-semibold">{{ t('Score') }}</th>
                  <th class="py-3 px-4 font-semibold">{{ t('Weight') }}</th>
                  <th class="py-3 px-4 font-semibold">{{ t('Dir') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="filteredKpiTableRows.length === 0">
                  <td colspan="8" class="py-8 px-4 text-center text-surface-500">{{ t('No data available') }}</td>
                </tr>
                <tr
                  v-for="(row, idx) in filteredKpiTableRows"
                  :key="idx"
                  class="border-b border-surface-100 dark:border-surface-800/80 hover:bg-surface-50/90 dark:hover:bg-surface-800/40"
                >
                  <td class="py-3 px-4 font-medium text-surface-800 dark:text-surface-100">{{ row.name }}</td>
                  <td class="py-3 px-4">
                    <span
                      class="inline-flex items-center px-2 py-0.5 rounded-md text-[.6875rem] font-semibold uppercase tracking-wide"
                      :class="perspectiveBadgeClass(row.perspective)"
                    >
                      {{ row.perspective }}
                    </span>
                  </td>
                  <td class="py-3 px-4 tabular-nums text-surface-600 dark:text-surface-300">{{ row.target }}</td>
                  <td class="py-3 px-4 tabular-nums text-surface-600 dark:text-surface-300">{{ row.actual }}</td>
                  <td class="py-3 px-4 tabular-nums">{{ row.ratio }}</td>
                  <td class="py-3 px-4 font-semibold tabular-nums" :class="tableScoreClass">{{ row.score }}</td>
                  <td class="py-3 px-4 tabular-nums">{{ row.weight }}</td>
                  <td class="py-3 px-4 text-center text-lg">{{ row.dir }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </template>
      </Card>
      </template>
      </template>
    </div>
  </div>
</template>

<style scoped>
.bsc-dashboard {
  min-height: 100%;
  padding-bottom: 16px;
  background:
    radial-gradient(circle at 90% 0%, rgba(111, 206, 116, 0.09), transparent 448px),
    var(--p-surface-50);
}

.dashboard-filter-bar {
  padding: 14.4px 16px;
  border: .0625rem solid var(--p-surface-200);
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.8);
  box-shadow: var(--shadow-xs);
  backdrop-filter: blur(.75rem);
}

.dashboard-filter-icon {
  display: flex;
  width: 36px;
  height: 36px;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  border-radius: 11.2px;
  background: #eefbea;
  color: #2c8f6a;
}

.dashboard-period-badge {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  padding: 4.8px 10.4px;
  border: .0625rem solid rgba(44, 143, 106, 0.16);
  border-radius: 62.4375rem;
  background: #eefbea;
  color: #1a4f4f;
  font-size: 10.88px;
  font-weight: 750;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.dashboard-section-heading { display: flex; align-items: end; gap: 16px; margin: 0 0 12.8px; }
.dashboard-section-heading h2 { margin: 2.56px 0 0; color: var(--p-surface-900); font-size: 16px; font-weight: 700; }
.dashboard-section-heading__eyebrow { color: #2c8f6a; font-size: 9.92px; font-weight: 750; letter-spacing: 0.12em; text-transform: uppercase; }
.dashboard-section-heading__line { height: .0625rem; flex: 1; margin-bottom: 5.6px; background: linear-gradient(to right, var(--p-surface-200), transparent); }

.perspective-card {
  position: relative;
  display: flex;
  min-height: 9.25rem;
  overflow: hidden;
  border: .0625rem solid var(--p-surface-200);
  border-radius: 16px;
  background: color-mix(in srgb, white 98%, var(--perspective-color));
  box-shadow: var(--shadow-sm);
  transition: transform var(--duration-base) var(--ease-standard), box-shadow var(--duration-base) var(--ease-standard), border-color var(--duration-base) var(--ease-standard);
}

.perspective-card::before {
  position: absolute;
  width: .1875rem;
  inset-block: 16px;
  inset-inline-start: 0;
  border-radius: 62.4375rem;
  background: var(--perspective-color);
  content: '';
}

.perspective-card:hover { border-color: color-mix(in srgb, var(--perspective-color) 28%, var(--p-surface-200)); box-shadow: var(--shadow-md); transform: translateY(-0.125rem); }
.perspective-card__icon { display: flex; width: 32px; height: 32px; align-items: center; justify-content: center; border-radius: 10.4px; background: color-mix(in srgb, var(--perspective-color) 12%, transparent); color: var(--perspective-color); }

.bsc-dash-card :deep(.p-card-title) {
  padding-bottom: 4px;
}

:deep(.bsc-filter-select) {
  min-height: 40px;
}

:deep(.bsc-dash-card) { border-color: var(--p-surface-200); border-radius: 16px; background: rgba(255, 255, 255, 0.92); box-shadow: var(--shadow-sm); }
:deep(.bsc-dash-card .p-card-body) { padding: 20px; }

@media (max-width: 40rem) {
  .dashboard-filter-bar { padding: 12px; }
}

@media (prefers-reduced-motion: reduce) {
  .perspective-card { transition: none; }
}
</style>

<style>
.app-dark .bsc-dashboard {
  background: radial-gradient(circle at 90% 0%, rgba(111, 206, 116, 0.08), transparent 448px), #0b0c10;
}

.app-dark .dashboard-filter-bar {
  border-color: rgba(111, 206, 116, 0.11);
  background: rgba(18, 60, 63, 0.32);
}

.app-dark .dashboard-filter-icon,
.app-dark .dashboard-period-badge { border-color: rgba(111, 206, 116, 0.16); background: rgba(111, 206, 116, 0.12); color: #8fdb8f; }
.app-dark .dashboard-section-heading h2 { color: var(--p-surface-0); }
.app-dark .perspective-card { border-color: rgba(111, 206, 116, 0.1); background: color-mix(in srgb, #102a2a 96%, var(--perspective-color)); }
.app-dark .bsc-dash-card { border-color: rgba(111, 206, 116, 0.1) !important; background: rgba(16, 42, 42, 0.92) !important; }
</style>
