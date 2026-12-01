<template>
  <div class="rounded-2xl bg-surface-0 dark:bg-surface-800 shadow-sm">
    <!-- Header -->
    <div class="flex items-center justify-between p-6 border-b border-surface-100 dark:border-surface-700">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl flex items-center justify-center" style="background: linear-gradient(135deg, #1a4f4f 0%, #6FCE74 100%);">
          <i class="pi pi-bullseye text-white"></i>
        </div>
        <div>
          <h2 class="text-lg font-bold text-surface-900 dark:text-surface-0">{{ t('Objectives') }}</h2>
          <p v-if="loading" class="text-xs text-surface-500">
            <Skeleton height="12px" width="14rem" borderRadius="4px" />
          </p>
          <p v-else class="text-xs text-surface-500">
            <span v-if="unit?.level === 1">{{ t('Define strategic objectives by perspective') }}</span>
            <span v-else>{{ t('Cascade objectives from parent unit') }}</span>
            · {{ t('{shown} of {total}', { shown: displayRows.length, total: rawRows.length }) }}
          </p>
        </div>
      </div>
      <Button
        v-if="canAddObjective"
        :label="t('Add Objective')"
        icon="pi pi-plus"
        :disabled="loading || !isBscApproved"
        @click="openAdd"
        style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%); border: none; color: #ffffff;"
      />
    </div>

    <div v-if="!isBscApproved" class="mx-6 mt-4 rounded-xl border border-amber-200 bg-amber-50 dark:bg-amber-950/30 px-4 py-3 text-sm text-amber-900 dark:text-amber-100">
      <i class="pi pi-info-circle me-2 opacity-80"></i>{{ t('This Balanced Scorecard is not approved yet. Objectives and KPIs can be added after approval.') }}
    </div>

    <!-- Loading: filter bar + table-shaped rows -->
    <div v-if="loading" class="border-t border-surface-100 dark:border-surface-700 overflow-x-auto">
      <div class="flex flex-wrap items-center gap-3 px-4 py-3 bg-surface-50/80 dark:bg-surface-900/50 border-b border-surface-100 dark:border-surface-700 animate-pulse">
        <Skeleton height="2rem" width="10rem" borderRadius="6px" />
        <Skeleton height="2rem" width="12rem" borderRadius="6px" />
      </div>
      <table class="w-full border-collapse text-sm">
        <thead>
          <tr class="bg-surface-50 dark:bg-surface-900 border-b border-surface-200 dark:border-surface-700">
            <th class="py-3 px-4"><Skeleton height="11px" width="1.25rem" borderRadius="4px" /></th>
            <th class="py-3 px-4"><Skeleton height="11px" width="6rem" borderRadius="4px" /></th>
            <th v-if="unit.level > 1" class="py-3 px-4"><Skeleton height="11px" width="7rem" borderRadius="4px" /></th>
            <th class="py-3 px-4"><Skeleton height="11px" width="5rem" borderRadius="4px" /></th>
            <th class="py-3 px-4"><Skeleton height="11px" width="4rem" borderRadius="4px" /></th>
            <th class="py-3 px-4"><Skeleton height="11px" width="2.5rem" borderRadius="4px" /></th>
            <th class="py-3 px-4"><Skeleton height="11px" width="4rem" borderRadius="4px" /></th>
            <th class="py-3 px-4"><Skeleton height="11px" width="4rem" borderRadius="4px" /></th>
          </tr>
        </thead>
        <tbody class="animate-pulse">
          <tr v-for="n in 8" :key="'obj-sk-' + n" class="border-b border-surface-100 dark:border-surface-700">
            <td class="py-3 px-4"><Skeleton height="12px" width="1rem" borderRadius="4px" /></td>
            <td class="py-3 px-4"><Skeleton height="14px" width="100%" style="max-width: 14rem" borderRadius="4px" /></td>
            <td v-if="unit.level > 1" class="py-3 px-4"><Skeleton height="12px" width="6rem" borderRadius="4px" /></td>
            <td class="py-3 px-4"><Skeleton height="22px" width="5.5rem" borderRadius="9999px" /></td>
            <td class="py-3 px-4 text-center"><Skeleton height="22px" width="4.5rem" borderRadius="9999px" class="mx-auto" /></td>
            <td class="py-3 px-4 text-center"><Skeleton height="12px" width="1.25rem" borderRadius="4px" class="mx-auto" /></td>
            <td class="py-3 px-4"><Skeleton height="12px" width="3.5rem" borderRadius="4px" /></td>
            <td class="py-3 px-4 text-center"><Skeleton height="28px" width="4.5rem" borderRadius="6px" class="mx-auto" /></td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Empty -->
    <div v-else-if="rawRows.length === 0" class="p-12 text-center">
      <div class="w-20 h-20 mx-auto rounded-2xl flex items-center justify-center mb-4" style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%);">
        <i class="pi pi-bullseye text-white text-3xl"></i>
      </div>
      <h3 class="text-lg font-bold text-surface-900 dark:text-surface-0 mb-1">{{ t('No objectives yet') }}</h3>
      <p class="text-sm text-surface-500 mb-4">{{ t('Start by defining the first objective for this unit.') }}</p>
      <Button
        v-if="canAddObjective"
        :label="t('Add First Objective')"
        icon="pi pi-plus"
        :disabled="!isBscApproved"
        @click="openAdd"
        style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%); border: none; color: #ffffff;"
      />
    </div>

    <!-- Table -->
    <div v-else class="overflow-x-auto border-t border-surface-100 dark:border-surface-700">
      <div class="flex flex-wrap items-center gap-3 px-4 py-3 bg-surface-50/80 dark:bg-surface-900/50 border-b border-surface-100 dark:border-surface-700">
        <label class="text-[11px] font-semibold text-surface-500 uppercase tracking-wide whitespace-nowrap">{{ t('Filter by status') }}</label>
        <Select
          v-model="statusFilter"
          :options="statusFilterOptions"
          optionLabel="label"
          optionValue="value"
          class="min-w-[10rem] max-w-[14rem]"
          size="small"
        />
        <label class="text-[11px] font-semibold text-surface-500 uppercase tracking-wide whitespace-nowrap ms-2">{{ t('Sort by') }}</label>
        <Select
          v-model="sortBy"
          :options="sortOptions"
          optionLabel="label"
          optionValue="value"
          class="min-w-[11rem] max-w-[16rem]"
          size="small"
        />
      </div>
      <table class="w-full border-collapse text-sm">
        <thead>
          <tr class="bg-surface-50 dark:bg-surface-900 border-b border-surface-200 dark:border-surface-700">
            <th class="text-left py-3 px-4 text-[13px] font-semibold text-surface-500 uppercase tracking-wide whitespace-nowrap">{{ t('#') }}</th>
            <th class="text-left py-3 px-4 text-[13px] font-semibold text-surface-500 uppercase tracking-wide whitespace-nowrap">{{ t('Objective Name') }}</th>
            <th v-if="unit.level > 1" class="text-left py-3 px-4 text-[13px] font-semibold text-surface-500 uppercase tracking-wide whitespace-nowrap min-w-[160px]">{{ t('Linked parent objective') }}</th>
            <th class="text-left py-3 px-4 text-[13px] font-semibold text-surface-500 uppercase tracking-wide whitespace-nowrap">{{ t('Perspective') }}</th>
            <th class="text-center py-3 px-4 text-[13px] font-semibold text-surface-500 uppercase tracking-wide whitespace-nowrap min-w-[7rem]">{{ t('Status') }}</th>
            <th class="text-center py-3 px-4 text-[13px] font-semibold text-surface-500 uppercase tracking-wide whitespace-nowrap">{{ t('KPIs') }}</th>
            <th class="text-right py-3 px-4 text-[13px] font-semibold text-surface-500 uppercase tracking-wide whitespace-nowrap">{{ t('Updated') }}</th>
            <th class="text-center py-3 px-4 text-[13px] font-semibold text-surface-500 uppercase tracking-wide whitespace-nowrap">{{ t('Actions') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="displayRows.length === 0">
            <td :colspan="unit.level > 1 ? 8 : 7" class="py-10 text-center text-sm text-surface-500">{{ t('No rows match filters') }}</td>
          </tr>
          <template v-else>
          <tr v-for="(obj, idx) in displayRows" :key="obj.id"
              class="border-b border-surface-100 dark:border-surface-700 hover:bg-surface-50 dark:hover:bg-surface-700/40 transition-colors">

            <!-- # -->
            <td class="py-3 px-4 text-surface-400 text-xs">{{ idx + 1 }}</td>

            <!-- Name + description -->
            <td class="py-3 px-4" style="min-width:300px">
              <div class="font-semibold text-surface-900 dark:text-surface-0">{{ obj.name }}</div>
              <div v-if="obj.description" class="text-xs text-surface-400 mt-0.5 line-clamp-2 max-w-sm">{{ obj.description }}</div>
              <div v-if="obj.status === 'rejected' && obj.rejection_reason" class="text-[11px] text-red-600 dark:text-red-400 mt-1 line-clamp-2 max-w-md">
                {{ obj.rejection_reason }}
              </div>
            </td>

            <td v-if="unit.level > 1" class="py-3 px-4 align-top">
              <span class="text-xs font-medium text-indigo-700 dark:text-indigo-300 line-clamp-2">
                {{ linkedParentName(obj) }}
              </span>
            </td>

            <!-- Perspective -->
            <td class="py-3 px-4 whitespace-nowrap">
              <span v-if="getPersp(obj)"
                    class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
                    :style="`background:${getPersp(obj).color}22; color:${getPersp(obj).color};`">
                <PerspectiveIcon :perspective-value="getPersp(obj).value" :size="11" :color="getPersp(obj).color" />
                {{ translatePerspective(t, getPersp(obj)) }}
              </span>
              <span v-else class="text-xs text-surface-400">—</span>
            </td>

            <!-- Status -->
            <td class="py-3 px-4 text-center whitespace-nowrap align-middle">
              <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border"
                    :class="statusChipClass(obj.status)">{{ statusLabel(obj.status) }}</span>
              <div class="flex flex-wrap items-center justify-center gap-0.5 mt-1.5">
                <Button v-if="canSubmitObjective(obj)" size="small" text rounded
                        class="!w-7 !h-7 inline-flex items-center justify-center !text-indigo-600"
                        :aria-label="t('Submit for approval')"
                        v-tooltip.top="t('Submit for approval')"
                        @click="runSubmitObjective(obj)">
                  <i class="pi pi-send text-sm" aria-hidden="true" />
                </Button>
                <template v-if="canApproveRejectObjective(obj)">
                  <Button size="small" text rounded severity="success"
                          class="!w-7 !h-7 inline-flex items-center justify-center"
                          :aria-label="t('Approve')"
                          v-tooltip.top="t('Approve')"
                          @click="openApproveObjective(obj)">
                    <i class="pi pi-check text-sm" aria-hidden="true" />
                  </Button>
                  <Button size="small" text rounded severity="danger"
                          class="!w-7 !h-7 inline-flex items-center justify-center"
                          :aria-label="t('Reject')"
                          v-tooltip.top="t('Reject')"
                          @click="openRejectObjective(obj)">
                    <i class="pi pi-times text-sm" aria-hidden="true" />
                  </Button>
                </template>
              </div>
            </td>

            <!-- KPI count -->
            <td class="py-3 px-4 text-center whitespace-nowrap">
              <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
                <i class="pi pi-chart-line text-[10px]"></i>
                {{ getKpisByObjective(obj.id).length }}
              </span>
            </td>

            <!-- Updated -->
            <td class="py-3 px-4 text-right whitespace-nowrap text-[11px] text-surface-500 tabular-nums">
              {{ formatUpdatedShort(obj.updated_at) }}
            </td>

            <!-- Actions -->
            <td class="py-3 px-4 text-center whitespace-nowrap">
              <div class="flex items-center justify-center gap-1">
                <Button v-if="showViewObjective(obj)" size="small" text rounded
                        v-tooltip.top="t('View Objective')"
                        class="inline-flex items-center justify-center text-surface-600 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-800 !w-8 !h-8"
                        :aria-label="t('View Objective')"
                        @click="openViewObjective(obj)">
                  <i class="pi pi-eye text-sm" aria-hidden="true" />
                </Button>
                <Button v-if="showEditDeleteObjective(obj)" size="small" text rounded
                        v-tooltip.top="t('Edit Objective')"
                        class="inline-flex items-center justify-center text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 !w-8 !h-8"
                        :aria-label="t('Edit Objective')"
                        @click="openEdit(obj)">
                  <i class="pi pi-pencil text-sm" aria-hidden="true" />
                </Button>
                <Button v-if="showEditDeleteObjective(obj)" size="small" text rounded severity="danger"
                        v-tooltip.top="t('Delete Objective')"
                        class="inline-flex items-center justify-center !w-8 !h-8"
                        :aria-label="t('Delete Objective')"
                        @click="confirmDelete(obj)">
                  <i class="pi pi-trash text-sm" aria-hidden="true" />
                </Button>
              </div>
            </td>
          </tr>
          </template>
        </tbody>
      </table>
    </div>

    <ObjectiveFormDialog v-model:visible="dialogVisible" :unit="unit" :objective="editing" @submit="handleSubmit" />

    <Dialog v-model:visible="showApproveObjectiveDialog" :header="t('Approve')" modal class="w-full max-w-lg">
      <div class="space-y-4 pt-1">
        <div v-if="approveObjectiveTarget">
          <p class="text-xs font-semibold uppercase tracking-wide text-surface-500 dark:text-surface-400">{{ t('Objective') }}</p>
          <div class="mt-1 flex flex-wrap items-center gap-2">
            <p class="text-lg font-semibold text-surface-900 dark:text-surface-0"><span class="ltr-inline">{{ approveObjectiveTarget.name }}</span></p>
            <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full" :class="workflowDialogStatusChipClass(approveObjectiveTarget.status)">{{ statusLabel(approveObjectiveTarget.status) }}</span>
          </div>
        </div>
        <BscWorkflowReviewSummary :rows="approveObjectiveReviewRows" />
        <div>
          <label class="text-xs font-semibold text-surface-600 dark:text-surface-400 uppercase tracking-wide block mb-1.5">{{ t('Approval comment (optional)') }}</label>
          <Textarea v-model="approveObjectiveComment" rows="3" class="w-full" autoResize />
        </div>
      </div>
      <template #footer>
        <Button :label="t('Cancel')" outlined severity="secondary" @click="showApproveObjectiveDialog = false" />
        <Button :label="t('Approve')" icon="pi pi-check" :loading="savingObjectiveApprove" severity="success" @click="confirmApproveObjective" />
      </template>
    </Dialog>

    <Dialog v-model:visible="showRejectObjectiveDialog" :header="t('Reject')" modal class="w-full max-w-lg">
      <div class="space-y-4 pt-1">
        <div v-if="rejectObjectiveTarget">
          <p class="text-xs font-semibold uppercase tracking-wide text-surface-500 dark:text-surface-400">{{ t('Objective') }}</p>
          <div class="mt-1 flex flex-wrap items-center gap-2">
            <p class="text-lg font-semibold text-surface-900 dark:text-surface-0"><span class="ltr-inline">{{ rejectObjectiveTarget.name }}</span></p>
            <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full" :class="workflowDialogStatusChipClass(rejectObjectiveTarget.status)">{{ statusLabel(rejectObjectiveTarget.status) }}</span>
          </div>
        </div>
        <BscWorkflowReviewSummary :rows="rejectObjectiveReviewRows" />
        <div>
          <label class="text-xs font-semibold text-surface-600 dark:text-surface-400 uppercase tracking-wide block mb-1.5">{{ t('Rejection reason') }}</label>
          <Textarea v-model="rejectObjectiveReason" rows="4" class="w-full" autoResize />
        </div>
      </div>
      <template #footer>
        <Button :label="t('Cancel')" outlined severity="secondary" @click="showRejectObjectiveDialog = false" />
        <Button :label="t('Reject')" icon="pi pi-times" :loading="savingObjectiveReject" :disabled="!rejectObjectiveReason.trim()" severity="danger" @click="confirmRejectObjective" />
      </template>
    </Dialog>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useConfirm } from 'primevue/useconfirm'
import { useToast } from 'primevue/usetoast'
import { toastWorkflowSuccess, toastWorkflowError } from '@/utils/workflowToast'
import { useI18n } from 'vue-i18n'
import Dialog from 'primevue/dialog'
import Textarea from 'primevue/textarea'
import { useAuthStore } from '@/stores/auth'
import {
  getObjectivesByUnit, createObjective, updateObjective, deleteObjective,
  submitObjective, approveObjective, rejectObjective,
  getEffectivePerspective, PERSPECTIVES, bscKpis, bscObjectives,
} from '@/service/bscStore'
import ObjectiveFormDialog from './ObjectiveFormDialog.vue'
import BscWorkflowReviewSummary from '@/components/bsc/BscWorkflowReviewSummary.vue'
import { workflowObjectiveSummaryRows } from '@/utils/bscWorkflowReview.js'
import Skeleton from 'primevue/skeleton'
import Select from 'primevue/select'
import PerspectiveIcon from '@/components/ui/PerspectiveIcon.vue'
import { translatePerspective } from '@/utils/perspectiveLabels.js'
import { useBscEditingPermissions } from '@/composables/useBscEditingPermissions.js'

function tsIso(iso) {
  if (!iso) return 0
  const x = Date.parse(iso)
  return Number.isNaN(x) ? 0 : x
}

const wfRankObjective = (s) =>
  ({ pending: 0, rejected: 1, draft: 2, approved: 3 }[s || 'approved'] ?? 9)

const props = defineProps({
  unit: { type: Object, required: true },
  loading: { type: Boolean, default: false },
})

const confirm = useConfirm()
const toast = useToast()
const { t } = useI18n()
const auth = useAuthStore()
const { canAddObjective, isSuperAdmin } = useBscEditingPermissions()
const saving = ref(false)

const rawRows = computed(() => (props.unit ? getObjectivesByUnit(props.unit.id) : []))
const statusFilter = ref('all')
const sortBy = ref('latest')

const statusFilterOptions = computed(() => [
  { label: t('All statuses'), value: 'all' },
  { label: t('Draft'), value: 'draft' },
  { label: t('Pending'), value: 'pending' },
  { label: t('Approved'), value: 'approved' },
  { label: t('Rejected'), value: 'rejected' },
])

const sortOptions = computed(() => [
  { label: t('Latest updated first'), value: 'latest' },
  { label: t('Needs attention first'), value: 'attention' },
])

const displayRows = computed(() => {
  let list = [...rawRows.value]
  if (statusFilter.value !== 'all') {
    list = list.filter(o => (o.status || 'approved') === statusFilter.value)
  }
  if (sortBy.value === 'latest') {
    list.sort((a, b) => tsIso(b.updated_at) - tsIso(a.updated_at))
  } else {
    list.sort((a, b) => {
      const ar = wfRankObjective(a.status)
      const br = wfRankObjective(b.status)
      if (ar !== br) return ar - br
      return tsIso(b.updated_at) - tsIso(a.updated_at)
    })
  }
  return list
})

const formatUpdatedShort = (iso) => {
  if (!iso) return '—'
  try {
    return new Intl.DateTimeFormat(undefined, { dateStyle: 'short', timeStyle: 'short' }).format(new Date(iso))
  } catch {
    return '—'
  }
}

const isBscApproved = computed(() => !props.unit?.status || props.unit.status === 'approved')

const dialogVisible = ref(false)
const editing = ref(null)

const statusChipClass = (s) => {
  const key = s || 'approved'
  const map = {
    draft: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-600',
    pending: 'bg-amber-100 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200 border-amber-200 dark:border-amber-800',
    approved: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200 border-emerald-200 dark:border-emerald-800',
    rejected: 'bg-red-100 text-red-900 dark:bg-red-950/40 dark:text-red-200 border-red-200 dark:border-red-800',
  }
  return map[key] || map.approved
}

const statusLabel = (s) => {
  const key = s || 'approved'
  const labels = { draft: 'Draft', pending: 'Pending', approved: 'Approved', rejected: 'Rejected' }
  return labels[key] ? t(labels[key]) : key
}

/** Chips inside approve/reject dialogs (match scorecard detail dialogs). */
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

const canSubmitObjective = (obj) => {
  if (isSuperAdmin.value) return false  // Super Admin auto-approves on save — no submit button
  if (!obj?.status || !['draft', 'rejected'].includes(obj.status)) return false
  if (isSuperAdmin.value) return true
  if (auth.hasPermission('edit scorecards')) return true
  return obj.created_by != null && String(auth.user?.id) === String(obj.created_by)
}

const canApproveRejectObjective = (obj) =>
  !!(obj && auth.hasPermission('approve scorecards') && obj.status === 'pending')

/** Edit/delete: always visible for Super Admin; otherwise only while draft or rejected. */
const showEditDeleteObjective = (obj) =>
  !!(obj && (isSuperAdmin.value || ['draft', 'rejected'].includes(obj.status || '')))

/** View (eye) icon: approved/pending for normal users; Super Admin always sees it unless edit is shown. */
const showViewObjective = (obj) =>
  !!(obj && !isSuperAdmin.value && ['approved', 'pending'].includes(obj.status || ''))

const apiDetail = (e) => {
  if (e == null) return t('Something went wrong')
  if (typeof e === 'string') return e
  return e.message || e.response?.data?.message || t('Something went wrong')
}

const openAdd = () => { editing.value = null; dialogVisible.value = true }
const openEdit = (row) => { editing.value = { ...row }; dialogVisible.value = true }
const openViewObjective = (row) => { editing.value = { ...row }; dialogVisible.value = true }

const handleSubmit = async (data) => {
  saving.value = true
  try {
    if (editing.value?.id) {
      const { objective, message } = await updateObjective(editing.value.id, data)
      // Super Admin: submit triggers server-side auto-approve (approve scorecards → approved directly)
      if (isSuperAdmin.value) await submitObjective(objective?.id || editing.value.id)
      toastWorkflowSuccess(toast, {
        res: { message },
        fallbackSummary: isSuperAdmin.value ? t('Objective approved') : t('Objective updated'),
        detail: objective?.name || data?.name,
      })
    } else {
      const { objective, message } = await createObjective({ ...data, balanced_scorecard_id: props.unit.id })
      // Super Admin: submit triggers server-side auto-approve (approve scorecards → approved directly)
      if (isSuperAdmin.value) await submitObjective(objective?.id)
      toastWorkflowSuccess(toast, {
        res: { message },
        fallbackSummary: isSuperAdmin.value ? t('Objective approved') : t('Objective created'),
        detail: objective?.name || data?.name,
      })
    }
    dialogVisible.value = false
  } catch (e) {
    toastWorkflowError(toast, { summary: t('Error'), detail: apiDetail(e) })
  } finally {
    saving.value = false
  }
}

const confirmDelete = (row) => {
  confirm.require({
    message: `Delete objective "${row.name}"? Linked KPIs will also be removed.`,
    header: 'Confirm Delete', icon: 'pi pi-exclamation-triangle',
    acceptClass: 'p-button-danger',
    accept: async () => {
      try {
        const res = await deleteObjective(row.id)
        toastWorkflowSuccess(toast, {
          res,
          fallbackSummary: t('Objective deleted'),
          detail: row.name,
        })
      } catch (e) {
        toastWorkflowError(toast, { summary: t('Error'), detail: apiDetail(e) })
      }
    },
  })
}

const runSubmitObjective = async (obj) => {
  try {
    // Super Admin bypasses the approval workflow — approve directly
    const res = isSuperAdmin.value
      ? await approveObjective(obj.id, {})
      : await submitObjective(obj.id)
    toastWorkflowSuccess(toast, {
      res,
      fallbackSummary: isSuperAdmin.value ? t('Approved') : t('Submitted for approval'),
      detail: obj.name,
    })
  } catch (e) {
    toastWorkflowError(toast, { summary: t('Submission failed'), detail: apiDetail(e) })
  }
}

const showApproveObjectiveDialog = ref(false)
const approveObjectiveTarget = ref(null)
const approveObjectiveComment = ref('')
const savingObjectiveApprove = ref(false)
const showRejectObjectiveDialog = ref(false)
const rejectObjectiveTarget = ref(null)
const rejectObjectiveReason = ref('')
const savingObjectiveReject = ref(false)

const openApproveObjective = (obj) => {
  approveObjectiveTarget.value = obj
  approveObjectiveComment.value = ''
  showApproveObjectiveDialog.value = true
}

const confirmApproveObjective = async () => {
  if (!approveObjectiveTarget.value) return
  savingObjectiveApprove.value = true
  try {
    const res = await approveObjective(approveObjectiveTarget.value.id, {
      approval_comment: approveObjectiveComment.value.trim() || undefined,
    })
    const name = approveObjectiveTarget.value?.name
    toastWorkflowSuccess(toast, {
      res,
      fallbackSummary: t('Approved'),
      detail: name,
    })
    showApproveObjectiveDialog.value = false
  } catch (e) {
    toastWorkflowError(toast, { summary: t('Approval failed'), detail: apiDetail(e) })
  } finally {
    savingObjectiveApprove.value = false
  }
}

const openRejectObjective = (obj) => {
  rejectObjectiveTarget.value = obj
  rejectObjectiveReason.value = ''
  showRejectObjectiveDialog.value = true
}

const confirmRejectObjective = async () => {
  const reason = rejectObjectiveReason.value.trim()
  if (!reason || !rejectObjectiveTarget.value) return
  savingObjectiveReject.value = true
  try {
    const res = await rejectObjective(rejectObjectiveTarget.value.id, { rejection_reason: reason })
    const name = rejectObjectiveTarget.value?.name
    toastWorkflowSuccess(toast, {
      res,
      fallbackSummary: t('Rejected'),
      detail: name,
    })
    showRejectObjectiveDialog.value = false
  } catch (e) {
    toastWorkflowError(toast, { summary: t('Rejection failed'), detail: apiDetail(e) })
  } finally {
    savingObjectiveReject.value = false
  }
}

const getPersp = (obj) => {
  const v = getEffectivePerspective(obj)
  return PERSPECTIVES.find(p => p.value === v) || null
}

/** Resolve parent objective name (loaded via parent unit objectives). */
const linkedParentName = (obj) => {
  const pid = obj.parentObjectiveId ?? obj.parent_objective_id
  if (!pid) return '—'
  const p = bscObjectives.find(o => String(o.id) === String(pid))
  return p?.name ?? '—'
}

const approveObjectiveReviewRows = computed(() =>
  workflowObjectiveSummaryRows(approveObjectiveTarget.value, {
    t,
    unitName: props.unit?.name,
    perspectiveLabel: approveObjectiveTarget.value ? getPersp(approveObjectiveTarget.value)?.label : undefined,
    linkedObjectiveLabel:
      approveObjectiveTarget.value && props.unit.level > 1 && linkedParentName(approveObjectiveTarget.value) !== '—'
        ? linkedParentName(approveObjectiveTarget.value)
        : undefined,
  }),
)

const rejectObjectiveReviewRows = computed(() =>
  workflowObjectiveSummaryRows(rejectObjectiveTarget.value, {
    t,
    unitName: props.unit?.name,
    perspectiveLabel: rejectObjectiveTarget.value ? getPersp(rejectObjectiveTarget.value)?.label : undefined,
    linkedObjectiveLabel:
      rejectObjectiveTarget.value && props.unit.level > 1 && linkedParentName(rejectObjectiveTarget.value) !== '—'
        ? linkedParentName(rejectObjectiveTarget.value)
        : undefined,
  }),
)

const getKpisByObjective = (objectiveId) =>
  bscKpis.filter(k => String(k.objectiveId ?? k.bsc_objective_id) === String(objectiveId))
</script>
