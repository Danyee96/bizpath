<template>
  <!-- Wait for units API — skeleton layout (no spinner-only flash) -->
  <div v-if="unitsLoading" class="min-h-[50vh] px-4 sm:px-6 py-8 max-w-[1600px] mx-auto space-y-6 animate-pulse">
    <Skeleton height="168px" borderRadius="16px" class="w-full shadow-sm" />
    <div class="flex flex-col lg:flex-row gap-6">
      <div class="hidden lg:flex lg:w-80 flex-shrink-0 flex-col gap-4">
        <Skeleton height="88px" borderRadius="12px" />
        <Skeleton height="112px" borderRadius="12px" />
        <Skeleton height="192px" borderRadius="12px" />
        <Skeleton height="96px" borderRadius="12px" />
      </div>
      <div class="flex-1 space-y-4 min-w-0">
        <Skeleton height="52px" borderRadius="10px" />
        <Skeleton borderRadius="14px" class="w-full min-h-[min(420px,55vh)]" />
      </div>
    </div>
  </div>

  <div v-else-if="!unit" class="flex items-center justify-center min-h-screen">
    <div class="text-center">
      <i class="pi pi-exclamation-triangle text-5xl text-amber-500 mb-3"></i>
      <h3 class="text-lg font-bold text-surface-700 dark:text-surface-200 mb-1">{{ t('Unit not found') }}</h3>
      <p class="text-sm text-surface-500 mb-4">{{ t('The requested BSC unit does not exist.') }}</p>
      <Button type="button" class="gap-2 inline-flex items-center" @click="$router.push('/bsc')">
        <ArrowLeft class="w-4 h-4 rtl:-scale-x-100 shrink-0" aria-hidden="true" />
        {{ t('Back to Balanced Scorecards') }}
      </Button>
    </div>
  </div>

  <div v-else class="bsc-detail flex flex-col min-h-screen w-full overflow-x-hidden">

    <!-- ═════════════ Full-width Row Header ═════════════ -->
    <div class="relative w-full text-white overflow-hidden flex-shrink-0" :style="`background: ${levelGradient(unit.level)};`">
      <div class="relative px-6 py-5">
        <!-- Breadcrumb -->
        <button class="text-white/70 hover:text-white text-xs flex items-center gap-1.5 mb-4" @click="$router.push('/bsc')">
          <ArrowLeft class="w-3 h-3 shrink-0 rtl:-scale-x-100" aria-hidden="true" /> {{ t('All Scorecards') }}
        </button>

        <!-- Row layout -->
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <!-- Left: icon + name -->
          <div class="flex items-center gap-5">
            <div class="w-16 h-16 rounded-apple-lg bg-white/20 backdrop-blur flex items-center justify-center border border-white/30 flex-shrink-0">
              <i class="pi pi-th-large text-white text-2xl"></i>
            </div>
            <div>
              <h1 class="text-2xl font-bold leading-tight mb-1"><span class="ltr-inline">{{ unit.name }}</span></h1>
              <span class="text-sm text-white/70"><span class="ltr-inline">{{ unit.type }}</span></span>
            </div>
          </div>
          <!-- Right: status + workflow -->
          <div v-if="unit" class="flex flex-wrap items-center gap-2 justify-end">
            <span class="text-xs font-semibold px-3 py-1 rounded-full" :class="statusChipClass(unit.status)">{{ statusLabel(unit.status) }}</span>
            <Button v-if="canSubmitUnit(unit)" :label="t('Submit for approval')" icon="pi pi-send" size="small"
                    class="bg-white/15 border-white/40 text-white hover:bg-white/25"
                    @click="runSubmit(unit)" />
            <template v-if="canApproveReject(unit)">
              <Button :label="t('Approve')" icon="pi pi-check" size="small" severity="success" @click="openApproveDialog(unit)" />
              <Button :label="t('Reject')" icon="pi pi-times" size="small" severity="danger" outlined
                      class="!border-white/50 !text-white hover:!bg-white/10"
                      @click="openRejectDialog(unit)" />
            </template>
          </div>
        </div>

        <div v-if="unit && unit.status && unit.status !== 'approved'" class="mt-4 rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-sm text-white/95">
          <i class="pi pi-info-circle me-2 opacity-90"></i>
          {{ t('This Balanced Scorecard is not approved yet. Objectives and KPIs can be added after approval.') }}
          <span v-if="unit.status === 'rejected' && unit.rejection_reason" class="block mt-2 text-white/80 text-xs leading-relaxed">
            {{ unit.rejection_reason }}
          </span>
        </div>
      </div>
    </div>

    <!-- ═════════════ Body: Sidebar + Main ═════════════ -->
    <div class="flex flex-1 min-h-0 overflow-x-hidden">

    <!-- ═════════════ Graphic Sidebar ═════════════ -->
    <aside class="bsc-sidebar w-80 border-r border-surface-200 dark:border-surface-700 bg-surface-0 dark:bg-surface-800 hidden lg:block overflow-y-auto">

      <div v-if="loading" class="p-5 space-y-5 animate-pulse">
        <div class="grid grid-cols-2 gap-3">
          <Skeleton height="88px" borderRadius="12px" />
          <Skeleton height="88px" borderRadius="12px" />
        </div>
        <Skeleton height="220px" borderRadius="12px" />
        <Skeleton height="140px" borderRadius="12px" />
        <Skeleton height="72px" borderRadius="12px" />
      </div>

      <div v-else class="p-5 space-y-5">

        <!-- Quick Stats -->
        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-xl p-3 bg-violet-50 dark:bg-violet-950/40 border border-violet-100 dark:border-violet-900">
            <div class="flex items-center gap-1.5 text-[11px] text-violet-700 dark:text-violet-300 mb-1">
              <Target class="w-3 h-3 shrink-0" aria-hidden="true" /> {{ t('Objectives') }}
            </div>
            <div class="text-2xl font-bold text-violet-700 dark:text-violet-200 leading-none">{{ objectives.length }}</div>
          </div>
          <div class="rounded-xl p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900">
            <div class="flex items-center gap-1.5 text-[11px] text-emerald-700 dark:text-emerald-300 mb-1">
              <TrendingUp class="w-3 h-3 shrink-0" aria-hidden="true" /> {{ t('KPIs') }}
            </div>
            <div class="text-2xl font-bold text-emerald-700 dark:text-emerald-200 leading-none">{{ kpis.length }}</div>
          </div>
        </div>

        <!-- Perspective Donut -->
        <div class="rounded-xl p-4 border border-surface-100 dark:border-surface-700">
          <h4 class="text-xs font-semibold text-surface-700 dark:text-surface-200 mb-3 flex items-center gap-1.5">
            <Clock class="w-3.5 h-3.5 shrink-0 text-indigo-500" stroke-width="2" aria-hidden="true" /> {{ t('Perspective Mix') }}
          </h4>
          <div v-if="hasPerspectiveData" class="flex justify-center mb-3">
            <Chart
              :key="`persp-${unit?.id ?? 'none'}`"
              type="doughnut"
              :data="perspectiveChartData"
              :options="chartOptions"
              class="w-28 h-28"
            />
          </div>
          <div v-else class="flex justify-center mb-3">
            <div class="w-24 h-24 rounded-full bg-surface-100 dark:bg-surface-700 flex items-center justify-center">
              <Clock class="w-9 h-9 text-surface-300" stroke-width="1.75" aria-hidden="true" />
            </div>
          </div>
          <div class="space-y-2">
            <div v-for="p in PERSPECTIVES" :key="p.value" class="flex items-center gap-2 text-xs min-w-0 w-full">
              <PerspectiveIcon
                :perspective-value="p.value"
                :size="12"
                :color="p.color"
              />
              <span class="text-surface-600 dark:text-surface-300 flex-1 truncate text-start">{{ t(p.labelKey) }}</span>
              <span class="font-semibold text-surface-700 dark:text-surface-200 shrink-0 tabular-nums">{{ perspectiveCounts[p.value] || 0 }}</span>
            </div>
          </div>
        </div>

        <!-- Hierarchy -->
        <div class="rounded-xl p-4 border border-surface-100 dark:border-surface-700">
          <h4 class="text-xs font-semibold text-surface-700 dark:text-surface-200 mb-3 flex items-center gap-1.5">
            <Network class="w-3.5 h-3.5 shrink-0 text-indigo-500" aria-hidden="true" /> {{ t('Hierarchy') }}
          </h4>
          <div class="space-y-2">
            <div v-for="(node, idx) in ancestry" :key="node.id"
                 class="flex items-center gap-2 text-xs"
                 :class="idx === ancestry.length - 1 ? 'font-semibold text-surface-900 dark:text-surface-0' : 'text-surface-500 dark:text-surface-400'">
              <Circle v-if="idx === ancestry.length - 1" class="w-2.5 h-2.5 shrink-0 fill-indigo-500 text-indigo-500" aria-hidden="true" />
              <ChevronRight v-else class="w-3 h-3 shrink-0 text-surface-400 rtl:-scale-x-100 opacity-90" aria-hidden="true" />
              <span class="truncate">{{ node.name }}</span>
            </div>
            <div v-if="children.length > 0" class="pt-2 mt-2 border-t border-surface-100 dark:border-surface-700">
              <div class="text-[10px] uppercase tracking-wide text-surface-400 mb-1">{{ t('Sub-units ({n})', { n: children.length }) }}</div>
              <div v-for="c in children" :key="c.id"
                   class="flex items-center gap-2 text-xs text-surface-600 dark:text-surface-300 hover:text-indigo-600 cursor-pointer py-0.5"
                   @click="$router.push('/bsc/' + c.id)">
                <ChevronRight class="w-3 h-3 shrink-0 text-indigo-400 rtl:-scale-x-100" aria-hidden="true" />
                <span class="truncate">{{ c.name }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Unit score rollup (aligned with KPIs tab averages) -->
        <div class="rounded-xl p-3 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900">
          <div class="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
            <i class="pi pi-info-circle text-indigo-500 shrink-0"></i>
            <span class="text-surface-600 dark:text-surface-300">{{ t('Unit score') }}:</span>
            <span class="font-bold tabular-nums text-indigo-700 dark:text-indigo-300">
              {{ sidebarUnitScore != null ? formatAvgScore(sidebarUnitScore) : '—' }}
            </span>
            <span class="text-surface-500 dark:text-surface-400">/ {{ scoreScale }}</span>
          </div>
          <p class="mt-1.5 text-[10px] text-surface-500 dark:text-surface-400 leading-snug">
            {{ t('Average of perspective scores from KPI achievement.') }}
          </p>
        </div>

      </div>
    </aside>

    <!-- ═════════════ Main Content ═════════════ -->
    <div class="flex-1 min-w-0">

      <!-- Tabs -->
      <div class="p-6">
        <Tabs v-model:value="activeDetailTab">
          <TabList>
            <Tab v-if="canSeeObjectivesTab" value="0">
              <span class="flex items-center gap-2">
                <i class="pi pi-bullseye"></i> {{ t('Objectives') }}
                <Skeleton v-if="loading" width="1.75rem" height="1.125rem" borderRadius="9999px" class="flex-shrink-0" />
                <span v-else class="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300">{{ objectives.length }}</span>
              </span>
            </Tab>
            <Tab v-if="canSeeKpisTab" value="1">
              <span class="flex items-center gap-2">
                <i class="pi pi-chart-line"></i> {{ t('KPIs') }}
                <Skeleton v-if="loading" width="1.75rem" height="1.125rem" borderRadius="9999px" class="flex-shrink-0" />
                <span v-else class="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">{{ kpis.length }}</span>
              </span>
            </Tab>
            <Tab v-if="canSeeUpdateKpiTab" value="2">
              <span class="flex items-center gap-2">
                <i class="pi pi-pencil"></i> {{ t('Update KPI') }}
                <Skeleton v-if="loading" width="1.75rem" height="1.125rem" borderRadius="9999px" class="flex-shrink-0" />
                <span v-else class="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300">{{ kpis.length }}</span>
              </span>
            </Tab>
            <Tab v-if="canSeeActionPlanTab" value="3">
              <span class="flex items-center gap-2">
                <i class="pi pi-list-check"></i> {{ t('Action Plan') }}
              </span>
            </Tab>
          </TabList>
          <TabPanels>
            <TabPanel v-if="canSeeObjectivesTab" value="0">
              <BscObjectivesTab :unit="unit" :loading="loading" />
            </TabPanel>
            <TabPanel v-if="canSeeKpisTab" value="1">
              <BscKpisTab :unit="unit" :loading="loading" />
            </TabPanel>
            <TabPanel v-if="canSeeUpdateKpiTab" value="2">
              <BscKpisUpdateTab :unit="unit" :loading="loading" />
            </TabPanel>
            <TabPanel v-if="canSeeActionPlanTab" value="3">
              <BscActionPlanTab :unit="unit" :loading="loading" />
            </TabPanel>
          </TabPanels>
        </Tabs>
      </div>

    </div>
    </div> <!-- end body flex -->
  </div>

  <!-- Approve / reject (same flows as list view) -->
  <Dialog v-model:visible="showApproveDialog" :header="t('Approve')" modal class="w-full max-w-lg">
    <div class="space-y-4 pt-1">
      <div v-if="approveTarget">
        <p class="text-xs font-semibold uppercase tracking-wide text-surface-500 dark:text-surface-400">{{ t('Balanced Scorecard unit') }}</p>
        <div class="mt-1 flex flex-wrap items-center gap-2">
          <p class="text-lg font-semibold text-surface-900 dark:text-surface-0"><span class="ltr-inline">{{ approveTarget.name }}</span></p>
          <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full" :class="workflowDialogStatusChipClass(approveTarget.status)">{{ statusLabel(approveTarget.status) }}</span>
        </div>
      </div>
      <BscWorkflowReviewSummary :rows="approveReviewRows" />
      <div>
        <label class="text-xs font-semibold text-surface-600 dark:text-surface-400 uppercase tracking-wide block mb-1.5">{{ t('Approval comment (optional)') }}</label>
        <Textarea v-model="approveComment" rows="3" class="w-full" autoResize />
      </div>
    </div>
    <template #footer>
      <Button :label="t('Cancel')" outlined severity="secondary" @click="showApproveDialog = false" />
      <Button :label="t('Approve')" icon="pi pi-check" :loading="savingApprove" severity="success" @click="confirmApprove" />
    </template>
  </Dialog>

  <Dialog v-model:visible="showRejectDialog" :header="t('Reject')" modal class="w-full max-w-lg">
    <div class="space-y-4 pt-1">
      <div v-if="rejectTarget">
        <p class="text-xs font-semibold uppercase tracking-wide text-surface-500 dark:text-surface-400">{{ t('Balanced Scorecard unit') }}</p>
        <div class="mt-1 flex flex-wrap items-center gap-2">
          <p class="text-lg font-semibold text-surface-900 dark:text-surface-0"><span class="ltr-inline">{{ rejectTarget.name }}</span></p>
          <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full" :class="workflowDialogStatusChipClass(rejectTarget.status)">{{ statusLabel(rejectTarget.status) }}</span>
        </div>
      </div>
      <BscWorkflowReviewSummary :rows="rejectReviewRows" />
      <div>
        <label class="text-xs font-semibold text-surface-600 dark:text-surface-400 uppercase tracking-wide block mb-1.5">{{ t('Rejection reason') }}</label>
        <Textarea v-model="rejectReason" rows="4" class="w-full" :placeholder="t('Describe why this scorecard is rejected.')" autoResize />
      </div>
    </div>
    <template #footer>
      <Button :label="t('Cancel')" outlined severity="secondary" @click="showRejectDialog = false" />
      <Button :label="t('Reject')" icon="pi pi-times" :loading="savingReject" :disabled="!rejectReason.trim()" severity="danger" @click="confirmReject" />
    </template>
  </Dialog>
</template>

<script setup>
import { computed, onMounted, watch, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useToast } from 'primevue/usetoast'
import { toastWorkflowSuccess, toastWorkflowError } from '@/utils/workflowToast'
import { useAuthStore } from '@/stores/auth'
import {
  bscUnits, bscObjectives, bscKpis, PERSPECTIVES,
  getUnit, getObjectivesByUnit, getKpisByUnit, getEffectivePerspective,
  loadBscUnits, loadObjectives, loadKpis,
  ensureBscUnitLoaded,
  submitBscUnit, approveBscUnit, rejectBscUnit,
} from '@/service/bscStore'
import BscObjectivesTab from '@/components/bsc/BscObjectivesTab.vue'
import BscKpisTab from '@/components/bsc/BscKpisTab.vue'
import BscKpisUpdateTab from '@/components/bsc/BscKpisUpdateTab.vue'
import BscActionPlanTab from '@/components/bsc/BscActionPlanTab.vue'
import BscWorkflowReviewSummary from '@/components/bsc/BscWorkflowReviewSummary.vue'
import { balancedScorecardWorkflowSummaryRows } from '@/utils/bscWorkflowReview.js'
import { useBscEditingPermissions } from '@/composables/useBscEditingPermissions'
import {
  unitAggregateScore as computeUnitAggregateScore,
  formatAvgScore,
} from '@/utils/bscKpiPerformanceScore.js'
import { bscLevelRoleLabel } from '@/utils/bscLevels.js'
import Skeleton from 'primevue/skeleton'
import PerspectiveIcon from '@/components/ui/PerspectiveIcon.vue'
import { ArrowLeft, ChevronRight, Circle, Clock, Network, Target, TrendingUp } from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()
const { t } = useI18n()

const {
  canSeeObjectivesTab, canSeeKpisTab, canSeeUpdateKpiTab, canSeeActionPlanTab,
  isContributor,
} = useBscEditingPermissions()

/** Syncs with URL ?tab=objectives|kpis|update-kpi so refresh keeps the same tab */
function parseDetailTabQuery(tabQuery) {
  const raw = Array.isArray(tabQuery) ? tabQuery[0] : tabQuery
  const s = raw == null || raw === '' ? '' : String(raw).toLowerCase()
  if (s === 'kpis' || s === 'kpi' || s === '1') return canSeeKpisTab.value ? '1' : defaultTab()
  if (s === 'update-kpi' || s === 'update' || s === 'measurements' || s === '2') return canSeeUpdateKpiTab.value ? '2' : defaultTab()
  if (s === 'action-plan' || s === 'action' || s === '3') return canSeeActionPlanTab.value ? '3' : defaultTab()
  return defaultTab()
}

/** First visible tab for this user */
function defaultTab() {
  if (canSeeObjectivesTab.value) return '0'
  if (canSeeKpisTab.value) return '1'
  if (canSeeUpdateKpiTab.value) return '2'
  if (canSeeActionPlanTab.value) return '3'
  return '0'
}

function detailTabToQuery(tabVal) {
  if (tabVal === '1') return 'kpis'
  if (tabVal === '2') return 'update-kpi'
  return 'objectives'
}

const activeDetailTab = ref('0')

watch(
  () => [route.params.unitId, route.query.tab],
  () => {
    activeDetailTab.value = parseDetailTabQuery(route.query.tab)
  },
  { immediate: true },
)

watch(activeDetailTab, (tabVal) => {
  const desired = detailTabToQuery(tabVal)
  const curRaw = route.query.tab
  const curStr = Array.isArray(curRaw) ? curRaw[0] : curRaw
  const currentSlug =
    curStr == null || curStr === '' ? 'objectives' : String(curStr).toLowerCase()
  if (currentSlug === desired) return
  router.replace({ query: { ...route.query, tab: desired } })
})

const toast = useToast()
const auth = useAuthStore()
const loading = ref(false)
/** False only after loadBscUnits() resolves — avoids false “Unit not found” on refresh before store fills */
const unitsLoading = ref(true)

const levelRole = (lvl) => bscLevelRoleLabel(lvl, t)

function enrichWorkflowUnit(u) {
  if (!u) return null
  const parent = u.parentId ? getUnit(u.parentId) : null
  return {
    ...u,
    parentName: u.parentName ?? (parent ? parent.name : '—'),
  }
}

const unit = computed(() => {
  const raw = route.params.unitId
  return getUnit(raw) || getUnit(Number(raw)) || bscUnits.find(u => String(u.id) === String(raw))
})

const objectives = computed(() => unit.value ? getObjectivesByUnit(unit.value.id) : [])
const kpis       = computed(() => unit.value ? getKpisByUnit(unit.value.id) : [])

async function fetchData() {
  if (!unit.value) return
  loading.value = true
  try {
    const uid = unit.value.id
    const tasks = [
      loadObjectives(uid),
      loadKpis(uid),
    ]
    if (unit.value.parentId) {
      tasks.push(loadObjectives(unit.value.parentId))
      tasks.push(loadKpis(unit.value.parentId))
    }
    await Promise.all(tasks)
  } finally {
    loading.value = false
  }
}

/** One fast GET by id (or cache), then tab data; full unit list loads in background for hierarchy/sidebar */
async function bootstrapDetail() {
  const id = route.params.unitId
  unitsLoading.value = true
  try {
    await ensureBscUnitLoaded(id)
  } finally {
    unitsLoading.value = false
  }
  if (!unit.value) return
  loadBscUnits().catch(() => {})
  await fetchData()
}

onMounted(() => bootstrapDetail())

watch(() => route.params.unitId, () => bootstrapDetail())

const scoreScale = computed(() => unit.value?.level === 1 ? 4 : 5)

function perspOfKpiSidebar(kpi) {
  const obj = bscObjectives.find(o => String(o.id) === String(kpi.objectiveId ?? kpi.bsc_objective_id))
  if (!obj) return null
  return PERSPECTIVES.find(p => p.value === getEffectivePerspective(obj)) ?? null
}

/** Same rollup as KPIs tab — requires objectives + KPIs loaded for this unit */
const sidebarUnitScore = computed(() => {
  if (!unit.value?.id || !kpis.value.length) return null
  return computeUnitAggregateScore(kpis.value, perspOfKpiSidebar, PERSPECTIVES, scoreScale.value)
})

const perspectiveCounts = computed(() => {
  const counts = {}
  PERSPECTIVES.forEach(p => { counts[p.value] = 0 })
  objectives.value.forEach(o => {
    const v = getEffectivePerspective(o)
    if (v && counts[v] != null) counts[v]++
  })
  return counts
})

const perspectiveChartData = computed(() => ({
  labels: PERSPECTIVES.map((p) => t(p.labelKey)),
  datasets: [{
    data: PERSPECTIVES.map(p => perspectiveCounts.value[p.value] || 0),
    backgroundColor: PERSPECTIVES.map(p => p.color),
    borderWidth: 0
  }]
}))

const hasPerspectiveData = computed(
  () =>
    objectives.value.length > 0 &&
    PERSPECTIVES.some((p) => (perspectiveCounts.value[p.value] || 0) > 0),
)

const chartOptions = {
  cutout: '62%', responsive: true, maintainAspectRatio: false,
  plugins: { legend: { display: false } }, elements: { arc: { borderWidth: 0 } }
}

const ancestry = computed(() => {
  const chain = []
  let cur = unit.value
  while (cur) {
    chain.unshift(cur)
    cur = cur.parentId ? getUnit(cur.parentId) : null
  }
  return chain
})

const children = computed(() =>
  unit.value ? bscUnits.filter(u => u.parentId === unit.value.id) : []
)

const statusChipClass = (s) => {
  const key = s || 'approved'
  const map = {
    draft: 'bg-white/20 text-white border border-white/30',
    pending: 'bg-amber-400/90 text-amber-950 border border-amber-300/50',
    approved: 'bg-emerald-400/90 text-emerald-950 border border-emerald-300/50',
    rejected: 'bg-red-400/90 text-red-950 border border-red-300/50',
  }
  return map[key] || 'bg-white/15 text-white border border-white/25'
}

/** Chips inside approve/reject dialogs (light surfaces — not hero overlay) */
const workflowDialogStatusChipClass = (s) => {
  const key = s || 'approved'
  const map = {
    draft: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
    pending: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200',
    approved: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200',
    rejected: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200',
  }
  return map[key] || 'bg-surface-100 text-surface-600 dark:bg-surface-800 dark:text-surface-300'
}

const statusLabel = (s) => {
  const key = s || 'approved'
  const labels = { draft: 'Draft', pending: 'Pending', approved: 'Approved', rejected: 'Rejected' }
  return labels[key] ? t(labels[key]) : key
}

const canSubmitUnit = (u) => {
  if (!u?.status || !['draft', 'rejected'].includes(u.status)) return false
  if (auth.hasPermission('edit scorecards')) return true
  return u.created_by != null && String(auth.user?.id) === String(u.created_by)
}

const canApproveReject = (u) =>
  !!(u && auth.hasPermission('approve scorecards') && u.status === 'pending')

function apiDetail(e) {
  if (e == null) return t('Something went wrong')
  if (typeof e === 'string') return e
  return e.message || e.response?.data?.message || t('Something went wrong')
}

const showApproveDialog = ref(false)
const approveTarget = ref(null)
const approveComment = ref('')
const savingApprove = ref(false)
const showRejectDialog = ref(false)
const rejectTarget = ref(null)
const rejectReason = ref('')
const savingReject = ref(false)

const approveReviewRows = computed(() =>
  balancedScorecardWorkflowSummaryRows(enrichWorkflowUnit(approveTarget.value), { t, levelRole }),
)

const rejectReviewRows = computed(() =>
  balancedScorecardWorkflowSummaryRows(enrichWorkflowUnit(rejectTarget.value), { t, levelRole }),
)

const openApproveDialog = (u) => {
  approveTarget.value = u
  approveComment.value = ''
  showApproveDialog.value = true
}

const confirmApprove = async () => {
  if (!approveTarget.value) return
  savingApprove.value = true
  try {
    const res = await approveBscUnit(approveTarget.value.id, {
      approval_comment: approveComment.value.trim() || undefined,
    })
    toastWorkflowSuccess(toast, {
      res,
      fallbackSummary: t('Approved'),
      detail: approveTarget.value?.name,
    })
    showApproveDialog.value = false
    await loadBscUnits(true)
  } catch (e) {
    toastWorkflowError(toast, { summary: t('Approval failed'), detail: apiDetail(e) })
  } finally {
    savingApprove.value = false
  }
}

const openRejectDialog = (u) => {
  rejectTarget.value = u
  rejectReason.value = ''
  showRejectDialog.value = true
}

const confirmReject = async () => {
  const reason = rejectReason.value.trim()
  if (!reason || !rejectTarget.value) return
  savingReject.value = true
  try {
    const res = await rejectBscUnit(rejectTarget.value.id, { rejection_reason: reason })
    toastWorkflowSuccess(toast, {
      res,
      fallbackSummary: t('Rejected'),
      detail: rejectTarget.value?.name,
    })
    showRejectDialog.value = false
    await loadBscUnits(true)
  } catch (e) {
    toastWorkflowError(toast, { summary: t('Rejection failed'), detail: apiDetail(e) })
  } finally {
    savingReject.value = false
  }
}

const runSubmit = async (u) => {
  try {
    const res = await submitBscUnit(u.id)
    toastWorkflowSuccess(toast, {
      res,
      fallbackSummary: t('Submitted for approval'),
      detail: u?.name,
    })
    await loadBscUnits(true)
  } catch (e) {
    toastWorkflowError(toast, { summary: t('Submission failed'), detail: apiDetail(e) })
  }
}

const levelGradient = (lvl) => ({
  1: 'linear-gradient(135deg, #123C3F 0%, #1a4f4f 100%)',
  2: 'linear-gradient(135deg, #1a4f4f 0%, #6FCE74 100%)',
  3: 'linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%)'
}[lvl] || 'linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%)')

</script>

<style scoped>
.bsc-sidebar { box-shadow: inset -1px 0 0 rgba(0,0,0,0.04); }
</style>
