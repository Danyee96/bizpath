<template>
  <div class="rounded-2xl bg-white dark:bg-surface-900 shadow-sm border border-surface-100 dark:border-surface-700/60">

    <div class="flex flex-col gap-4 px-6 py-4 border-b border-surface-100 dark:border-surface-700/60">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
               style="background:linear-gradient(135deg,#0f766e 0%,#14b8a6 100%)">
            <i class="pi pi-pencil text-white text-sm"></i>
          </div>
          <div>
            <h2 class="text-base font-bold text-surface-900 dark:text-white leading-tight">{{ t('Update KPI') }}</h2>
            <p v-if="loading" class="text-[11px] text-surface-500 dark:text-surface-400 mt-0.5">
              <Skeleton height="11px" width="22rem" borderRadius="4px" class="max-w-[92vw]" />
            </p>
            <p v-else class="text-[11px] text-surface-500 dark:text-surface-400 mt-0.5 flex flex-wrap items-center gap-x-1 gap-y-0.5">
              {{ t('Enter actuals and scores — Save submits draft or rejected measurements for approval.') }}
              <template v-if="filteredRows.length">
                <span class="opacity-40">·</span>
                <span>{{ t('Score scale') }}:</span>
                <span class="font-semibold text-teal-600 dark:text-teal-400">/ {{ scoreScale }}</span>
                <span class="opacity-40">·</span>
                <span>{{ t('Unit score') }}:</span>
                <span
                  v-if="unitAggregateScoreMeas != null"
                  class="font-semibold tabular-nums text-teal-700 dark:text-teal-300"
                  v-tooltip.bottom="t('Average of perspective scores (each perspective uses the average of its KPI scores).')"
                >
                  {{ formatAvgScore(unitAggregateScoreMeas) }}
                </span>
                <span v-else class="text-surface-400 dark:text-surface-500">—</span>
              </template>
            </p>
          </div>
        </div>
        <Skeleton v-if="loading" height="2.25rem" borderRadius="6px" class="w-full sm:w-72 flex-shrink-0" />
        <IconField v-else class="w-full sm:w-72">
          <InputIcon class="pi pi-search" />
          <InputText v-model="search" :placeholder="t('Search KPI by name, objective…')" class="w-full" />
        </IconField>
      </div>
      <div v-if="loading" class="flex flex-wrap gap-3 pb-0.5 animate-pulse">
        <Skeleton height="2rem" width="10rem" borderRadius="6px" />
        <Skeleton height="2rem" width="12rem" borderRadius="6px" />
      </div>
      <div v-else class="flex flex-wrap items-center gap-3 pb-0.5">
        <label class="text-[11px] font-semibold text-surface-500 uppercase tracking-wide whitespace-nowrap">{{ t('Measurements status') }}</label>
        <Select
          v-model="measStatusFilter"
          :options="measStatusFilterOptions"
          optionLabel="label"
          optionValue="value"
          class="min-w-[10rem] max-w-[14rem]"
          size="small"
        />
        <label class="text-[11px] font-semibold text-surface-500 uppercase tracking-wide whitespace-nowrap ms-2">{{ t('Sort by') }}</label>
        <Select
          v-model="measSort"
          :options="measSortOptions"
          optionLabel="label"
          optionValue="value"
          class="min-w-[11rem] max-w-[16rem]"
          size="small"
        />
      </div>
    </div>

    <div v-if="loading" class="border-t border-surface-100 dark:border-surface-700/60 px-4 sm:px-6 pb-6 animate-pulse">
      <div class="rounded-xl border border-surface-100 dark:border-surface-700 overflow-hidden">
        <div class="flex gap-1 px-3 py-2.5 bg-slate-50 dark:bg-slate-900/80 border-b border-slate-100 dark:border-slate-700">
          <Skeleton v-for="h in 11" :key="'mku-h-' + h" height="11px" class="flex-1 min-w-0" borderRadius="4px" />
        </div>
        <div class="divide-y divide-surface-100 dark:divide-surface-800">
          <div v-for="r in 8" :key="'mku-r-' + r" class="flex items-center gap-1 px-3 py-2.5">
            <Skeleton height="14px" class="flex-[1.6] min-w-[8rem]" borderRadius="4px" />
            <Skeleton height="12px" class="min-w-[4rem]" borderRadius="4px" />
            <Skeleton height="12px" class="flex-1 min-w-[6rem]" borderRadius="4px" />
            <Skeleton height="22px" width="4rem" borderRadius="6px" />
            <Skeleton height="12px" width="2.75rem" borderRadius="4px" />
            <Skeleton height="12px" width="2rem" borderRadius="4px" />
            <Skeleton height="12px" width="3rem" borderRadius="4px" />
            <Skeleton height="22px" width="5rem" borderRadius="6px" />
            <Skeleton height="28px" width="3.25rem" borderRadius="6px" />
          </div>
        </div>
      </div>
    </div>

    <div v-else-if="!hasObjectives" class="py-14 text-center px-6">
      <div class="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4 bg-amber-50 dark:bg-amber-900/20">
        <i class="pi pi-exclamation-triangle text-amber-500 text-2xl"></i>
      </div>
      <h3 class="text-sm font-bold text-surface-800 dark:text-surface-100 mb-1">{{ t('Define an Objective First') }}</h3>
      <p class="text-xs text-surface-500 dark:text-surface-400 max-w-sm mx-auto">
        {{ t('Each KPI must be linked to an objective. Switch to the Objectives tab to add one.') }}
      </p>
    </div>

    <div v-else-if="allKpis.length === 0" class="py-14 text-center px-6">
      <div class="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4 bg-surface-100 dark:bg-surface-800">
        <i class="pi pi-chart-line text-surface-400 text-2xl"></i>
      </div>
      <h3 class="text-sm font-bold text-surface-800 dark:text-surface-100 mb-1">{{ t('No KPIs yet') }}</h3>
      <p class="text-xs text-surface-500">{{ t('Add KPIs from the KPIs tab.') }}</p>
    </div>

    <div v-else-if="sortedMeasRows.length === 0" class="py-14 text-center px-6 border-t border-surface-100 dark:border-surface-700/60">
      <div class="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4 bg-surface-100 dark:bg-surface-800">
        <i class="pi pi-filter-slash text-surface-400 text-2xl"></i>
      </div>
      <h3 class="text-sm font-bold text-surface-800 dark:text-surface-100 mb-1">{{ t('No rows match filters') }}</h3>
      <p class="text-xs text-surface-500 dark:text-surface-400">{{ t('Try adjusting your search or filter criteria') }}</p>
    </div>

    <div v-else class="px-4 pb-4 sm:px-6">
      <DataTable
        :value="filteredRows"
        dataKey="id"
        stripedRows
        paginator
        :rows="12"
        :rowsPerPageOptions="[12, 24, 48]"
        responsiveLayout="scroll"
        class="text-sm"
        :emptyMessage="t('No results')"
      >
        <Column field="name" :header="t('KPI Name')" sortable style="min-width:12rem">
          <template #body="{ data }">
            <span class="font-semibold text-surface-900 dark:text-surface-0">{{ data.name }}</span>
          </template>
        </Column>
        <Column field="perspectiveLabel" :header="t('Perspective')" sortable style="min-width:8rem">
          <template #body="{ data }">
            <span class="text-xs font-medium text-indigo-600 dark:text-indigo-400">{{ data.perspectiveLabel }}</span>
          </template>
        </Column>
        <Column field="objectiveName" :header="t('Objective')" sortable style="min-width:10rem">
          <template #body="{ data }">
            <span class="text-xs text-surface-600 dark:text-surface-300 line-clamp-2">{{ data.objectiveName }}</span>
          </template>
        </Column>
        <Column field="kpi_type" :header="t('Type')" sortable style="min-width:7rem">
          <template #body="{ data }">
            <span
              class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold"
              :class="kpiTypeClass(data.kpi_type)"
            >
              <i :class="kpiTypeIcon(data.kpi_type)" class="text-[10px]"></i>
              {{ kpiTypeLabel(data.kpi_type) }}
            </span>
          </template>
        </Column>
        <Column field="measurement_frequency" :header="t('Frequency')" sortable style="min-width:6rem">
          <template #body="{ data }">
            <span class="text-xs text-surface-600 dark:text-surface-400">{{ data.measurement_frequency || '—' }}</span>
          </template>
        </Column>
        <Column field="weight" :header="t('Weight')" sortable style="min-width:5rem">
          <template #body="{ data }">
            <span v-if="data.weight != null" class="text-xs font-bold text-amber-600 dark:text-amber-400 tabular-nums">{{ data.weight }}%</span>
            <span v-else class="text-xs text-surface-400">—</span>
          </template>
        </Column>
        <Column style="min-width:7.25rem">
          <template #header>
            <span class="text-[11px] font-bold uppercase tracking-wide text-surface-500">{{ t('Perspective score') }}</span>
          </template>
          <template #body="{ data }">
            <div class="flex justify-center">
              <div
                v-if="perspectiveScoreForRow(data) != null"
                v-tooltip.top="t('Average of KPI scores in this perspective')"
                class="min-w-[2.25rem] h-9 px-1 rounded-full flex items-center justify-center text-[11px] font-bold text-white shadow-sm tabular-nums"
                :style="{ background: aggregateScoreGradientMeas(perspectiveScoreForRow(data)) }"
              >
                {{ formatAvgScore(perspectiveScoreForRow(data)) }}
              </div>
              <span v-else class="text-xs text-surface-400">—</span>
            </div>
          </template>
        </Column>
        <Column style="min-width:7.25rem">
          <template #header>
            <span class="text-[11px] font-bold uppercase tracking-wide text-surface-500">{{ t('Unit score') }}</span>
          </template>
          <template #body="{ data }">
            <div class="flex justify-center">
              <div
                v-if="unitAggregateScoreMeas != null"
                v-tooltip.top="t('Average of perspective scores (each perspective uses the average of its KPI scores).')"
                class="min-w-[2.25rem] h-9 px-1 rounded-full flex items-center justify-center text-[11px] font-bold text-white shadow-sm tabular-nums"
                :style="{ background: aggregateScoreGradientMeas(unitAggregateScoreMeas) }"
              >
                {{ formatAvgScore(unitAggregateScoreMeas) }}
              </div>
              <span v-else class="text-xs text-surface-400">—</span>
            </div>
          </template>
        </Column>
        <Column field="final_target" :header="t('Annual Target')" sortable style="min-width:7rem">
          <template #body="{ data }">
            <div v-if="data.final_target != null" class="flex items-center justify-end gap-0.5 font-semibold tabular-nums text-surface-800 dark:text-surface-100">
              <SaudiRiyal v-if="isCurrency(data)" :size="12" class="text-amber-500 dark:text-amber-400 flex-shrink-0" />
              {{ formatVal(data.final_target, data.unit_of_measurement) }}
            </div>
            <span v-else class="text-xs text-surface-400">—</span>
          </template>
        </Column>
        <Column :header="t('Measurements')" style="min-width:8.5rem">
          <template #body="{ data }">
            <div class="flex flex-col items-center gap-1">
              <span class="inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold border"
                    :class="statusChipClass(data.measurements_status)">{{ statusLabel(data.measurements_status) }}</span>
              <div class="flex flex-wrap justify-center gap-0.5">
                <Button v-if="canSubmitMeasurements(data)" size="small" text rounded
                        class="!w-7 !h-7 inline-flex items-center justify-center !text-teal-600"
                        :aria-label="t('Submit for approval')"
                        v-tooltip.top="t('Submit for approval')"
                        @click="runSubmitMeasurements(data)">
                  <i class="pi pi-send text-sm" aria-hidden="true" />
                </Button>
                <template v-if="canApproveRejectMeasurements(data)">
                  <Button size="small" text rounded severity="success"
                          class="!w-7 !h-7 inline-flex items-center justify-center"
                          :aria-label="t('Approve')"
                          v-tooltip.top="t('Approve')"
                          @click="openApproveMeasurements(data)">
                    <i class="pi pi-check text-sm" aria-hidden="true" />
                  </Button>
                  <Button size="small" text rounded severity="danger"
                          class="!w-7 !h-7 inline-flex items-center justify-center"
                          :aria-label="t('Reject')"
                          v-tooltip.top="t('Reject')"
                          @click="openRejectMeasurements(data)">
                    <i class="pi pi-times text-sm" aria-hidden="true" />
                  </Button>
                </template>
              </div>
              <span v-if="data.measurements_status === 'rejected' && data.measurements_rejection_reason"
                    class="text-[9px] text-red-600 dark:text-red-400 text-center line-clamp-2 px-1 max-w-[8rem]">
                {{ data.measurements_rejection_reason }}
              </span>
            </div>
          </template>
        </Column>
        <Column :header="t('Actions')" style="width:7rem">
          <template #body="{ data }">
            <div class="flex flex-wrap items-center justify-center gap-0.5">
              <Button
                v-if="showViewMeasurementsRow(data)"
                rounded
                text
                size="small"
                class="inline-flex items-center justify-center text-surface-600 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-800 !w-8 !h-8"
                :aria-label="t('View measurements')"
                v-tooltip.top="t('View measurements')"
                @click="openViewMeasurements(data)"
              >
                <i class="pi pi-eye text-base" aria-hidden="true" />
              </Button>
              <Button
                v-if="showEditMeasurements(data)"
                rounded
                text
                size="small"
                class="inline-flex items-center justify-center !text-teal-600 hover:!bg-teal-50 dark:hover:!bg-teal-950/40 !w-8 !h-8"
                :aria-label="t('Edit actuals & scores')"
                v-tooltip.top="t('Edit actuals & scores')"
                @click="openEdit(data)"
              >
                <i class="pi pi-pencil text-base text-teal-600 dark:text-teal-400" aria-hidden="true" />
              </Button>
            </div>
          </template>
        </Column>
      </DataTable>
    </div>

    <BscKpiFormDialog
      v-model:visible="dialogVisible"
      :unit="unit"
      :kpi="editing"
      :scoreScale="scoreScale"
      measurements-only
      @submit="handleSubmit"
    />

    <Dialog v-model:visible="showApproveMeasDialog" :header="t('Approve')" modal class="w-full max-w-lg">
      <div class="space-y-4 pt-1">
        <div v-if="approveMeasTarget">
          <p class="text-xs font-semibold uppercase tracking-wide text-surface-500 dark:text-surface-400">{{ t('KPI') }}</p>
          <div class="mt-1 flex flex-wrap items-center gap-2">
            <p class="text-lg font-semibold text-surface-900 dark:text-surface-0"><span class="ltr-inline">{{ approveMeasTarget.name }}</span></p>
            <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full" :class="workflowDialogStatusChipClass(approveMeasTarget.measurements_status)">{{ statusLabel(approveMeasTarget.measurements_status) }}</span>
          </div>
        </div>
        <BscWorkflowReviewSummary :rows="approveMeasReviewRows" />
        <div>
          <label class="text-xs font-semibold text-surface-600 dark:text-surface-400 uppercase tracking-wide block mb-1.5">{{ t('Approval comment (optional)') }}</label>
          <Textarea v-model="approveMeasComment" rows="3" class="w-full" autoResize />
        </div>
      </div>
      <template #footer>
        <Button :label="t('Cancel')" outlined severity="secondary" @click="showApproveMeasDialog = false" />
        <Button :label="t('Approve')" icon="pi pi-check" :loading="savingMeasApprove" severity="success" @click="confirmApproveMeasurements" />
      </template>
    </Dialog>

    <Dialog v-model:visible="showRejectMeasDialog" :header="t('Reject')" modal class="w-full max-w-lg">
      <div class="space-y-4 pt-1">
        <div v-if="rejectMeasTarget">
          <p class="text-xs font-semibold uppercase tracking-wide text-surface-500 dark:text-surface-400">{{ t('KPI') }}</p>
          <div class="mt-1 flex flex-wrap items-center gap-2">
            <p class="text-lg font-semibold text-surface-900 dark:text-surface-0"><span class="ltr-inline">{{ rejectMeasTarget.name }}</span></p>
            <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full" :class="workflowDialogStatusChipClass(rejectMeasTarget.measurements_status)">{{ statusLabel(rejectMeasTarget.measurements_status) }}</span>
          </div>
        </div>
        <BscWorkflowReviewSummary :rows="rejectMeasReviewRows" />
        <div>
          <label class="text-xs font-semibold text-surface-600 dark:text-surface-400 uppercase tracking-wide block mb-1.5">{{ t('Rejection reason') }}</label>
          <Textarea v-model="rejectMeasReason" rows="4" class="w-full" autoResize />
        </div>
      </div>
      <template #footer>
        <Button :label="t('Cancel')" outlined severity="secondary" @click="showRejectMeasDialog = false" />
        <Button :label="t('Reject')" icon="pi pi-times" :loading="savingMeasReject" :disabled="!rejectMeasReason.trim()" severity="danger" @click="confirmRejectMeasurements" />
      </template>
    </Dialog>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Skeleton from 'primevue/skeleton'
import Dialog from 'primevue/dialog'
import Textarea from 'primevue/textarea'
import { SaudiRiyal } from 'lucide-vue-next'
import { useToast } from 'primevue/usetoast'
import { toastWorkflowSuccess, toastWorkflowError, toastWorkflowWarn } from '@/utils/workflowToast'
import { useI18n } from 'vue-i18n'
import { useBscEditingPermissions } from '@/composables/useBscEditingPermissions.js'
import {
  getKpisByUnit, getObjectivesByUnit,
  updateKpi,
  submitKpiMeasurements, approveKpiMeasurements, rejectKpiMeasurements,
  getEffectivePerspective, PERSPECTIVES, bscObjectives,
  listKpiAttachments, uploadKpiAttachment, deleteKpiAttachment,
} from '@/service/bscStore'
import {
  unitAggregateScore as unitAggFn,
  perspectiveScoresByValue,
  formatAvgScore,
  aggregateScoreGradient as aggGradientFn,
} from '@/utils/bscKpiPerformanceScore.js'
import { translatePerspective } from '@/utils/perspectiveLabels.js'
import BscKpiFormDialog from './BscKpiFormDialog.vue'
import BscWorkflowReviewSummary from '@/components/bsc/BscWorkflowReviewSummary.vue'
import { workflowKpiMeasurementsSummaryRows } from '@/utils/bscWorkflowReview.js'
import Select from 'primevue/select'

function tsIso(iso) {
  if (!iso) return 0
  const x = Date.parse(iso)
  return Number.isNaN(x) ? 0 : x
}

const wfRankMeasurements = (s) =>
  ({ pending: 0, rejected: 1, draft: 2, approved: 3 }[s || 'approved'] ?? 9)

const props = defineProps({
  unit: { type: Object, required: true },
  loading: { type: Boolean, default: false },
})

const toast = useToast()
const { t } = useI18n()

// ── Roles / permissions from shared composable ───────────────────────────────
const { isSuperAdmin, isCoordinator, isContributor, isApprover, canEnterActuals, canUploadAttachments } = useBscEditingPermissions()

const search = ref('')
const measStatusFilter = ref('all')
const measSort = ref('latest')
const dialogVisible = ref(false)
const editing = ref(null)

const scoreScale = computed(() => props.unit?.level === 1 ? 4 : 5)
const allKpis = computed(() => props.unit ? getKpisByUnit(props.unit.id) : [])
const hasObjectives = computed(() => props.unit ? getObjectivesByUnit(props.unit.id).length > 0 : false)

const statusChipClass = (s) => {
  const key = s ?? 'draft'
  const map = {
    draft: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-600',
    pending: 'bg-amber-100 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200 border-amber-200 dark:border-amber-800',
    approved: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200 border-emerald-200 dark:border-emerald-800',
    rejected: 'bg-red-100 text-red-900 dark:bg-red-950/40 dark:text-red-200 border-red-200 dark:border-red-800',
  }
  return map[key] || map.draft
}

const statusLabel = (s) => {
  const key = s ?? 'draft'
  const labels = { draft: 'Draft', pending: 'Pending (Waiting for Approval)', approved: 'Approved', rejected: 'Rejected' }
  return labels[key] ? t(labels[key]) : key
}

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

const apiDetail = (e) => {
  if (e == null) return t('Something went wrong')
  if (typeof e === 'string') return e
  return e.message || e.response?.data?.message || t('Something went wrong')
}

const showEditMeasurements = (kpi) => {
  if (!kpi || kpi.status !== 'approved') return false
  if (isSuperAdmin.value) return true   // Super Admin always edits
  const ms = kpi.measurements_status ?? 'draft'
  if (ms === 'pending') return false
  // Coordinator can re-edit already-approved measurements; Contributor can only enter draft/rejected
  if (isCoordinator.value) return ['draft', 'rejected', 'approved'].includes(ms)
  if (isContributor.value) return ['draft', 'rejected'].includes(ms)
  return false
}

/** Pending (all users) or approved measurements for non-coordinators — read-only viewer */
const showViewMeasurementsRow = (kpi) => {
  if (!kpi || kpi.status !== 'approved') return false
  if (isSuperAdmin.value) return false  // Super Admin always edits, never read-only
  const ms = kpi.measurements_status ?? 'draft'
  if (!['approved', 'pending'].includes(ms)) return false
  if (ms === 'approved' && isCoordinator.value) return false  // coordinator re-edits approved
  return true
}

const canSubmitMeasurements = (kpi) => {
  if (isSuperAdmin.value) return false  // Super Admin auto-approves on save — no submit button
  if (!kpi || kpi.status !== 'approved') return false
  const ms = kpi.measurements_status ?? 'draft'
  if (!['draft', 'rejected'].includes(ms)) return false
  return isCoordinator.value || isContributor.value
}

const canApproveRejectMeasurements = (kpi) =>
  !!(kpi && isApprover.value && kpi.measurements_status === 'pending')

const perspOf = (kpi) => {
  const obj = bscObjectives.find(o => String(o.id) === String(kpi.objectiveId ?? kpi.bsc_objective_id))
  if (!obj) return null
  return PERSPECTIVES.find(p => p.value === getEffectivePerspective(obj)) ?? null
}

const objectiveName = (kpi) => {
  const o = bscObjectives.find(x => String(x.id) === String(kpi.objectiveId ?? kpi.bsc_objective_id))
  return o?.name ?? '—'
}

const measStatusFilterOptions = computed(() => [
  { label: t('All statuses'), value: 'all' },
  { label: t('Draft'), value: 'draft' },
  { label: t('Pending'), value: 'pending' },
  { label: t('Approved'), value: 'approved' },
  { label: t('Rejected'), value: 'rejected' },
])

const measSortOptions = computed(() => [
  { label: t('Latest updated first'), value: 'latest' },
  { label: t('Needs attention first'), value: 'attention' },
])

const sortedMeasRows = computed(() => {
  let list = allKpis.value.map(kpi => ({
    ...kpi,
    perspectiveLabel: perspOf(kpi) ? translatePerspective(t, perspOf(kpi)) : '—',
    objectiveName: objectiveName(kpi),
  }))
  if (measStatusFilter.value !== 'all') {
    list = list.filter(
      r => (r.measurements_status || 'approved') === measStatusFilter.value,
    )
  }
  if (measSort.value === 'latest') {
    list.sort((a, b) => tsIso(b.updated_at) - tsIso(a.updated_at))
  } else {
    list.sort((a, b) => {
      const ar = wfRankMeasurements(a.measurements_status || 'approved')
      const br = wfRankMeasurements(b.measurements_status || 'approved')
      if (ar !== br) return ar - br
      return tsIso(b.updated_at) - tsIso(a.updated_at)
    })
  }
  return list
})

const filteredRows = computed(() => {
  const q = search.value.trim().toLowerCase()
  if (!q) return sortedMeasRows.value
  return sortedMeasRows.value.filter(row =>
    [row.name, row.objectiveName, row.perspectiveLabel]
      .some(field => (field || '').toLowerCase().includes(q)),
  )
})

const perspectiveScoresMapMeas = computed(() =>
  perspectiveScoresByValue(filteredRows.value, perspOf, PERSPECTIVES, scoreScale.value),
)

const unitAggregateScoreMeas = computed(() =>
  unitAggFn(filteredRows.value, perspOf, PERSPECTIVES, scoreScale.value),
)

const perspectiveScoreForRow = (data) => {
  const v = perspOf(data)?.value
  if (v == null) return null
  return perspectiveScoresMapMeas.value[v] ?? null
}

const aggregateScoreGradientMeas = (avg) => aggGradientFn(avg, scoreScale.value)

const openEdit = (row) => {
  const raw = { ...row }
  delete raw.perspectiveLabel
  delete raw.objectiveName
  editing.value = raw
  dialogVisible.value = true
}

const openViewMeasurements = (row) => openEdit(row)

const handleSubmit = async (data, pendingFiles = []) => {
  try {
    if (!editing.value?.id) return
    const priorMeas = editing.value.measurements_status || 'approved'
    const { message } = await updateKpi(editing.value.id, data, { intent: 'measurements' })

    // Upload any supporting documents
    if (pendingFiles.length) {
      for (const file of pendingFiles) {
        try { await uploadKpiAttachment(editing.value.id, file) } catch (_) { /* non-fatal */ }
      }
    }

    if (isSuperAdmin.value) {
      // Super Admin: auto-approve without going through pending
      await submitKpiMeasurements(editing.value.id)
      toastWorkflowSuccess(toast, {
        res: { message },
        fallbackSummary: t('Measurements approved'),
        detail: editing.value?.name,
      })
    } else if (priorMeas === 'draft' || priorMeas === 'rejected' || priorMeas === 'approved') {
      try {
        const res = await submitKpiMeasurements(editing.value.id)
        toastWorkflowSuccess(toast, {
          res,
          fallbackSummary: t('Submitted for approval'),
          detail: editing.value?.name,
        })
      } catch (submitErr) {
        toastWorkflowWarn(toast, {
          summary: t('Measurements saved'),
          detail: apiDetail(submitErr),
        })
        return
      }
    } else {
      toastWorkflowSuccess(toast, {
        res: { message },
        fallbackSummary: t('Measurements updated'),
        detail: editing.value?.name,
      })
    }

    dialogVisible.value = false
  } catch (e) {
    toastWorkflowError(toast, { summary: t('Error'), detail: apiDetail(e) })
  }
}

const runSubmitMeasurements = async (kpi) => {
  try {
    // Super Admin bypasses the approval workflow — approve directly
    const res = isSuperAdmin.value
      ? await approveKpiMeasurements(kpi.id, {})
      : await submitKpiMeasurements(kpi.id)
    toastWorkflowSuccess(toast, {
      res,
      fallbackSummary: isSuperAdmin.value ? t('Approved') : t('Submitted for approval'),
      detail: kpi.name,
    })
  } catch (e) {
    toastWorkflowError(toast, { summary: t('Submission failed'), detail: apiDetail(e) })
  }
}

const showApproveMeasDialog = ref(false)
const approveMeasTarget = ref(null)
const approveMeasComment = ref('')
const savingMeasApprove = ref(false)
const showRejectMeasDialog = ref(false)
const rejectMeasTarget = ref(null)
const rejectMeasReason = ref('')
const savingMeasReject = ref(false)

const openApproveMeasurements = (kpi) => {
  approveMeasTarget.value = kpi
  approveMeasComment.value = ''
  showApproveMeasDialog.value = true
}

const confirmApproveMeasurements = async () => {
  if (!approveMeasTarget.value) return
  savingMeasApprove.value = true
  try {
    const res = await approveKpiMeasurements(approveMeasTarget.value.id, {
      approval_comment: approveMeasComment.value.trim() || undefined,
    })
    toastWorkflowSuccess(toast, {
      res,
      fallbackSummary: t('Approved'),
      detail: approveMeasTarget.value?.name,
    })
    showApproveMeasDialog.value = false
  } catch (e) {
    toastWorkflowError(toast, { summary: t('Approval failed'), detail: apiDetail(e) })
  } finally {
    savingMeasApprove.value = false
  }
}

const openRejectMeasurements = (kpi) => {
  rejectMeasTarget.value = kpi
  rejectMeasReason.value = ''
  showRejectMeasDialog.value = true
}

const confirmRejectMeasurements = async () => {
  const reason = rejectMeasReason.value.trim()
  if (!reason || !rejectMeasTarget.value) return
  savingMeasReject.value = true
  try {
    const res = await rejectKpiMeasurements(rejectMeasTarget.value.id, { rejection_reason: reason })
    toastWorkflowSuccess(toast, {
      res,
      fallbackSummary: t('Rejected'),
      detail: rejectMeasTarget.value?.name,
    })
    showRejectMeasDialog.value = false
  } catch (e) {
    toastWorkflowError(toast, { summary: t('Rejection failed'), detail: apiDetail(e) })
  } finally {
    savingMeasReject.value = false
  }
}

const approveMeasReviewRows = computed(() =>
  workflowKpiMeasurementsSummaryRows(approveMeasTarget.value, {
    t,
    unitName: props.unit?.name,
    objectiveName: approveMeasTarget.value ? objectiveName(approveMeasTarget.value) : undefined,
    definitionStatusLabel: approveMeasTarget.value ? statusLabel(approveMeasTarget.value.status) : undefined,
  }),
)

const rejectMeasReviewRows = computed(() =>
  workflowKpiMeasurementsSummaryRows(rejectMeasTarget.value, {
    t,
    unitName: props.unit?.name,
    objectiveName: rejectMeasTarget.value ? objectiveName(rejectMeasTarget.value) : undefined,
    definitionStatusLabel: rejectMeasTarget.value ? statusLabel(rejectMeasTarget.value.status) : undefined,
  }),
)

const isCurrency = (kpi) => kpi.unit_of_measurement === 'Currency'
const formatVal = (v, unit) => v == null ? '—' : unit === 'Percentage' ? `${v}%` : Number(v).toLocaleString()

const kpiTypeLabel = (type) =>
  ({
    higher_is_better: t('Higher ↑'),
    lower_is_better: t('Lower ↓'),
    milestone: t('Milestone'),
  })[type] || type || '—'

const kpiTypeIcon = (type) =>
  ({
    higher_is_better: 'pi pi-arrow-up',
    lower_is_better: 'pi pi-arrow-down',
    milestone: 'pi pi-flag',
  })[type] || 'pi pi-minus'

const kpiTypeClass = (type) =>
  ({
    higher_is_better: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400',
    lower_is_better: 'bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-400',
    milestone: 'bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-400',
  })[type] || 'bg-surface-100 text-surface-600 dark:bg-surface-700 dark:text-surface-300'
</script>
