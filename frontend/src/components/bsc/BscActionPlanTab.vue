<template>
  <div class="rounded-2xl bg-white dark:bg-surface-900 shadow-sm border border-surface-100 dark:border-surface-700/60">

    <!-- ── Header ── -->
    <div class="flex flex-col gap-4 px-6 py-4 border-b border-surface-100 dark:border-surface-700/60">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
               style="background:linear-gradient(135deg,#7c3aed 0%,#a78bfa 100%)">
            <i class="pi pi-list-check text-white text-sm"></i>
          </div>
          <div>
            <h2 class="text-base font-bold text-surface-900 dark:text-white leading-tight">{{ t('Action Plan') }}</h2>
            <p v-if="loading" class="text-[11px] text-surface-500 dark:text-surface-400 mt-0.5">
              <Skeleton height="11px" width="22rem" borderRadius="4px" class="max-w-[92vw]" />
            </p>
            <p v-else class="text-[11px] text-surface-500 dark:text-surface-400 mt-0.5">
              {{ t('Create and manage action plans linked to KPIs — submit for approval when ready.') }}
            </p>
          </div>
        </div>
        <Skeleton v-if="loading" height="2.25rem" borderRadius="6px" class="w-full sm:w-72 flex-shrink-0" />
        <IconField v-else class="w-full sm:w-72">
          <InputIcon class="pi pi-search" />
          <InputText v-model="search" :placeholder="t('Search by description, owner, KPI…')" class="w-full" />
        </IconField>
      </div>

      <!-- Filter / sort bar -->
      <div v-if="loading" class="flex flex-wrap gap-3 pb-0.5 animate-pulse">
        <Skeleton height="2rem" width="10rem" borderRadius="6px" />
        <Skeleton height="2rem" width="12rem" borderRadius="6px" />
        <Skeleton height="2rem" width="8rem" borderRadius="6px" class="ms-auto" />
      </div>
      <div v-else class="flex flex-wrap items-center gap-3 pb-0.5">
        <label class="text-[11px] font-semibold text-surface-500 uppercase tracking-wide whitespace-nowrap">{{ t('Approval status') }}</label>
        <Select v-model="approvalFilter" :options="approvalFilterOptions"
                optionLabel="label" optionValue="value" class="min-w-[10rem] max-w-[14rem]" size="small" />
        <label class="text-[11px] font-semibold text-surface-500 uppercase tracking-wide whitespace-nowrap ms-2">{{ t('Sort by') }}</label>
        <Select v-model="sortBy" :options="sortOptions"
                optionLabel="label" optionValue="value" class="min-w-[11rem] max-w-[16rem]" size="small" />
        <!-- Add button (coordinator only) -->
        <Button v-if="canCreateActionPlan" :label="t('New Action Plan')" icon="pi pi-plus" size="small"
                class="ms-auto" @click="openCreateDialog" />
      </div>
    </div>

    <!-- ── Loading skeleton ── -->
    <div v-if="loading" class="border-t border-surface-100 dark:border-surface-700/60 px-4 sm:px-6 pb-6 animate-pulse">
      <div class="rounded-xl border border-surface-100 dark:border-surface-700 overflow-hidden mt-4">
        <div class="flex gap-1 px-3 py-2.5 bg-slate-50 dark:bg-slate-900/80 border-b border-slate-100 dark:border-slate-700">
          <Skeleton v-for="h in 9" :key="'ap-h-' + h" height="11px" class="flex-1 min-w-0" borderRadius="4px" />
        </div>
        <div class="divide-y divide-surface-100 dark:divide-surface-800">
          <div v-for="r in 6" :key="'ap-r-' + r" class="flex items-center gap-1 px-3 py-2.5">
            <Skeleton height="14px" class="flex-[1.5] min-w-[7rem]" borderRadius="4px" />
            <Skeleton height="12px" class="flex-1 min-w-[5rem]" borderRadius="4px" />
            <Skeleton height="12px" class="flex-1 min-w-[7rem]" borderRadius="4px" />
            <Skeleton height="12px" width="5rem" borderRadius="4px" />
            <Skeleton height="12px" width="5rem" borderRadius="4px" />
            <Skeleton height="22px" width="5rem" borderRadius="6px" />
            <Skeleton height="22px" width="5rem" borderRadius="6px" />
            <Skeleton height="28px" width="5.5rem" borderRadius="6px" />
          </div>
        </div>
      </div>
    </div>

    <!-- ── Empty state: no action plans ── -->
    <div v-else-if="actionPlans.length === 0" class="py-14 text-center px-6">
      <div class="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4 bg-violet-50 dark:bg-violet-900/20">
        <i class="pi pi-list-check text-violet-400 text-2xl"></i>
      </div>
      <h3 class="text-sm font-bold text-surface-800 dark:text-surface-100 mb-1">{{ t('No Action Plans Yet') }}</h3>
      <p class="text-xs text-surface-500 dark:text-surface-400 max-w-sm mx-auto mb-4">
        {{ t('Create an action plan linked to a KPI and submit it for approval.') }}
      </p>
      <Button v-if="canCreateActionPlan" :label="t('New Action Plan')" icon="pi pi-plus" @click="openCreateDialog" />
    </div>

    <!-- ── Empty: filter mismatch ── -->
    <div v-else-if="filteredPlans.length === 0"
         class="py-14 text-center px-6 border-t border-surface-100 dark:border-surface-700/60">
      <div class="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4 bg-surface-100 dark:bg-surface-800">
        <i class="pi pi-filter-slash text-surface-400 text-2xl"></i>
      </div>
      <h3 class="text-sm font-bold text-surface-800 dark:text-surface-100 mb-1">{{ t('No rows match filters') }}</h3>
      <p class="text-xs text-surface-500 dark:text-surface-400">{{ t('Try adjusting your search or filter criteria') }}</p>
    </div>

    <!-- ── DataTable ── -->
    <div v-else class="px-4 pb-4 sm:px-6">
      <DataTable :value="filteredPlans" dataKey="id" stripedRows paginator :rows="12"
                 :rowsPerPageOptions="[12, 24, 48]" responsiveLayout="scroll"
                 class="text-sm" :emptyMessage="t('No results')">

        <Column field="id" :header="t('Action ID')" sortable style="min-width:7rem">
          <template #body="{ data }">
            <span class="font-mono text-xs text-surface-600 dark:text-surface-300">{{ data.id }}</span>
          </template>
        </Column>

        <Column field="commentaryId" :header="t('Commentary ID')" sortable style="min-width:8rem">
          <template #body="{ data }">
            <span class="font-mono text-xs text-surface-500 dark:text-surface-400">{{ data.commentaryId || '—' }}</span>
          </template>
        </Column>

        <Column field="kpiName" :header="t('KPI')" sortable style="min-width:10rem">
          <template #body="{ data }">
            <span class="text-xs font-medium text-violet-600 dark:text-violet-400">{{ data.kpiName || '—' }}</span>
          </template>
        </Column>

        <Column field="description" :header="t('Description')" style="min-width:13rem">
          <template #body="{ data }">
            <span class="line-clamp-2 text-surface-800 dark:text-surface-200">{{ data.description || '—' }}</span>
          </template>
        </Column>

        <Column field="owner" :header="t('Owner')" sortable style="min-width:9rem">
          <template #body="{ data }">
            <span class="text-xs text-surface-600 dark:text-surface-400">{{ data.owner || '—' }}</span>
          </template>
        </Column>

        <Column field="assignDate" :header="t('Assign Date')" sortable style="min-width:8rem">
          <template #body="{ data }">
            <span class="text-xs tabular-nums">{{ formatDate(data.assignDate) }}</span>
          </template>
        </Column>

        <Column field="dueDate" :header="t('Due Date')" sortable style="min-width:8rem">
          <template #body="{ data }">
            <span class="text-xs tabular-nums">{{ formatDate(data.dueDate) }}</span>
          </template>
        </Column>

        <Column field="priority" :header="t('Priority')" sortable style="min-width:7rem">
          <template #body="{ data }">
            <span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold border"
                  :class="priorityChipClass(data.priority)">
              {{ priorityLabel(data.priority) }}
            </span>
          </template>
        </Column>

        <!-- Approval workflow column -->
        <Column :header="t('Approval')" style="min-width:9rem">
          <template #body="{ data }">
            <div class="flex flex-col items-center gap-1">
              <span class="inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold border"
                    :class="approvalChipClass(data.approvalStatus)">
                {{ approvalStatusLabel(data.approvalStatus) }}
              </span>
              <div class="flex flex-wrap justify-center gap-0.5">
                <!-- Submit for approval -->
                <Button v-if="canSubmitPlan(data)" size="small" text rounded
                        class="!w-7 !h-7 inline-flex items-center justify-center !text-violet-600"
                        v-tooltip.top="t('Submit for Approval')"
                        @click="openSubmitDialog(data)">
                  <i class="pi pi-send text-sm"></i>
                </Button>
                <!-- Approve / Reject -->
                <template v-if="canApproveRejectPlan(data)">
                  <Button size="small" text rounded severity="success"
                          class="!w-7 !h-7 inline-flex items-center justify-center"
                          v-tooltip.top="t('Approve')"
                          @click="openApproveDialog(data)">
                    <i class="pi pi-check text-sm"></i>
                  </Button>
                  <Button size="small" text rounded severity="danger"
                          class="!w-7 !h-7 inline-flex items-center justify-center"
                          v-tooltip.top="t('Reject')"
                          @click="openRejectDialog(data)">
                    <i class="pi pi-times text-sm"></i>
                  </Button>
                </template>
              </div>
              <!-- Rejection reason snippet -->
              <span v-if="data.approvalStatus === 'rejected' && data.rejectionReason"
                    class="text-[9px] text-red-600 dark:text-red-400 text-center line-clamp-2 px-1 max-w-[8rem]">
                {{ data.rejectionReason }}
              </span>
            </div>
          </template>
        </Column>

        <Column :header="t('Actions')" style="width:6rem">
          <template #body="{ data }">
            <div class="flex flex-wrap items-center justify-center gap-0.5">
              <Button rounded text size="small"
                      class="inline-flex items-center justify-center text-surface-600 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-800 !w-8 !h-8"
                      v-tooltip.top="t('View')" @click="openViewDialog(data)">
                <i class="pi pi-eye text-base"></i>
              </Button>
              <Button v-if="canEditPlan(data)" rounded text size="small"
                      class="inline-flex items-center justify-center !text-violet-600 hover:!bg-violet-50 dark:hover:!bg-violet-950/40 !w-8 !h-8"
                      v-tooltip.top="t('Edit')" @click="openEditDialog(data)">
                <i class="pi pi-pencil text-base"></i>
              </Button>
              <Button v-if="canDeletePlan(data)" rounded text size="small" severity="danger"
                      class="!w-8 !h-8 inline-flex items-center justify-center"
                      v-tooltip.top="t('Delete')" @click="removePlan(data.id)">
                <i class="pi pi-trash text-base"></i>
              </Button>
            </div>
          </template>
        </Column>
      </DataTable>
    </div>

  </div><!-- end card -->

  <!-- ══════════════════════════════════════════════════════════
       Create / Edit Dialog
  ══════════════════════════════════════════════════════════ -->
  <Dialog v-model:visible="showFormDialog"
          :header="editingPlan ? t('Edit Action Plan') : t('New Action Plan')"
          modal class="w-full max-w-2xl">
    <div class="space-y-5 pt-1">

      <!-- KPI selector -->
      <div class="flex flex-col gap-1">
        <label class="text-xs font-semibold uppercase tracking-wide text-surface-500 dark:text-surface-400">
          {{ t('Select KPI') }} <span class="text-red-500">*</span>
        </label>
        <Select v-model="form.kpiId" :options="kpiOptions" optionLabel="label" optionValue="value"
                :placeholder="t('Choose a KPI…')" show-clear class="w-full" />
      </div>

      <!-- KPI info card -->
      <Transition name="fade-slide">
        <div v-if="formKpiObj"
             class="rounded-xl border border-violet-100 dark:border-violet-900/50 bg-violet-50/40 dark:bg-violet-900/10 p-4 space-y-3">
          <p class="text-[11px] font-semibold uppercase tracking-wide text-violet-600 dark:text-violet-400 flex items-center gap-2">
            <i class="pi pi-info-circle"></i> {{ t('KPI Details') }}
          </p>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div class="flex flex-col gap-0.5">
              <label class="text-[10px] font-medium text-surface-500">{{ t('KPI Name') }}</label>
              <InputText :value="formKpiObj.name ?? '—'" disabled class="w-full text-sm" />
            </div>
            <div class="flex flex-col gap-0.5">
              <label class="text-[10px] font-medium text-surface-500">{{ t('Perspective') }}</label>
              <InputText :value="formKpiObj.perspective ?? '—'" disabled class="w-full text-sm" />
            </div>
            <div class="flex flex-col gap-0.5">
              <label class="text-[10px] font-medium text-surface-500">{{ t('Type') }}</label>
              <InputText :value="formKpiObj.direction === 'lower' ? t('Lower is better') : t('Higher is better')"
                         disabled class="w-full text-sm" />
            </div>
            <div class="flex flex-col gap-0.5">
              <label class="text-[10px] font-medium text-surface-500">{{ t('Weight (%)') }}</label>
              <InputText :value="formKpiObj.weight != null ? formKpiObj.weight + '%' : '—'" disabled class="w-full text-sm" />
            </div>
            <div class="flex flex-col gap-0.5">
              <label class="text-[10px] font-medium text-surface-500">{{ t('Owner') }}</label>
              <InputText :value="formKpiObj.owner ?? '—'" disabled class="w-full text-sm" />
            </div>
            <div class="flex flex-col gap-0.5">
              <label class="text-[10px] font-medium text-surface-500">{{ t('Unit of Measurement') }}</label>
              <InputText :value="formKpiObj.unit_of_measurement ?? formKpiObj.measurement_unit ?? '—'"
                         disabled class="w-full text-sm" />
            </div>
          </div>
        </div>
      </Transition>

      <!-- Form fields -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div class="flex flex-col gap-1">
          <label class="text-[11px] font-medium text-surface-500">{{ t('Commentary ID') }}</label>
          <InputText :value="editingPlan ? form.commentaryId : t('Auto-generated')"
                     disabled class="w-full text-sm opacity-70" />
        </div>
        <div class="flex flex-col gap-1">
          <label class="text-[11px] font-medium text-surface-500">{{ t('Owner') }}</label>
          <InputText v-model="form.owner" :placeholder="t('Responsible person or team')" :disabled="viewOnly" class="w-full text-sm" />
        </div>
        <div class="flex flex-col gap-1">
          <label class="text-[11px] font-medium text-surface-500">{{ t('Assign Date') }}</label>
          <DatePicker v-model="form.assignDate" :placeholder="t('Select date')" date-format="yy-mm-dd"
                      show-icon :disabled="viewOnly" class="w-full text-sm" />
        </div>
        <div class="flex flex-col gap-1">
          <label class="text-[11px] font-medium text-surface-500">{{ t('Due Date') }}</label>
          <DatePicker v-model="form.dueDate" :placeholder="t('Select date')" date-format="yy-mm-dd"
                      show-icon :disabled="viewOnly" class="w-full text-sm" />
        </div>
        <div class="flex flex-col gap-1">
          <label class="text-[11px] font-medium text-surface-500">{{ t('Priority') }}</label>
          <Select v-model="form.priority" :options="priorityOptions" optionLabel="label" optionValue="value"
                  :placeholder="t('Select priority')" :disabled="viewOnly" class="w-full text-sm" />
        </div>
      </div>
      <div class="flex flex-col gap-1">
        <label class="text-[11px] font-medium text-surface-500">{{ t('Description') }}</label>
        <Textarea v-model="form.description" :placeholder="t('Describe the action…')" rows="3"
                  :disabled="viewOnly" class="w-full text-sm resize-none" />
      </div>
    </div>
    <template #footer>
      <Button :label="t('Close')" outlined severity="secondary" @click="showFormDialog = false" />
      <Button v-if="!viewOnly" :label="editingPlan ? t('Save Changes') : t('Add Action Plan')"
              :icon="editingPlan ? 'pi pi-save' : 'pi pi-plus'"
              :disabled="!formValid" severity="contrast" @click="saveForm" />
    </template>
  </Dialog>

  <!-- ══════════════════════════════════════════════════════════
       Submit for Approval Dialog
  ══════════════════════════════════════════════════════════ -->
  <Dialog v-model:visible="showSubmitDialog" :header="t('Submit for Approval')" modal class="w-full max-w-lg">
    <div class="space-y-4 pt-1">
      <div v-if="dialogTarget">
        <p class="text-xs font-semibold uppercase tracking-wide text-surface-500 dark:text-surface-400">{{ t('Action Plan') }}</p>
        <div class="mt-1 flex flex-wrap items-center gap-2">
          <p class="text-lg font-semibold text-surface-900 dark:text-surface-0">{{ dialogTarget.id }}</p>
          <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full"
                :class="approvalDialogChipClass(dialogTarget.approvalStatus)">
            {{ approvalStatusLabel(dialogTarget.approvalStatus) }}
          </span>
        </div>
        <p class="mt-1 text-sm text-surface-600 dark:text-surface-400">{{ dialogTarget.description || '—' }}</p>
      </div>
      <div class="flex items-start gap-3 p-3 rounded-lg bg-violet-50 dark:bg-violet-900/20 border border-violet-100 dark:border-violet-800/50">
        <i class="pi pi-info-circle text-violet-500 mt-0.5 flex-shrink-0"></i>
        <p class="text-sm text-violet-700 dark:text-violet-300">
          {{ t('This action plan will be sent to approvers (OSM Manager, System Administrator) for review.') }}
        </p>
      </div>
    </div>
    <template #footer>
      <Button :label="t('Cancel')" outlined severity="secondary" @click="showSubmitDialog = false" />
      <Button :label="t('Submit for Approval')" icon="pi pi-send" severity="info" @click="confirmSubmit" />
    </template>
  </Dialog>

  <!-- ══════════════════════════════════════════════════════════
       Approve Dialog
  ══════════════════════════════════════════════════════════ -->
  <Dialog v-model:visible="showApproveDialog" :header="t('Approve')" modal class="w-full max-w-lg">
    <div class="space-y-4 pt-1">
      <div v-if="dialogTarget">
        <p class="text-xs font-semibold uppercase tracking-wide text-surface-500 dark:text-surface-400">{{ t('Action Plan') }}</p>
        <div class="mt-1 flex flex-wrap items-center gap-2">
          <p class="text-lg font-semibold text-surface-900 dark:text-surface-0">{{ dialogTarget.id }}</p>
          <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full"
                :class="approvalDialogChipClass(dialogTarget.approvalStatus)">
            {{ approvalStatusLabel(dialogTarget.approvalStatus) }}
          </span>
        </div>
        <p class="mt-1 text-sm text-surface-600 dark:text-surface-400">{{ dialogTarget.description || '—' }}</p>
      </div>
      <div>
        <label class="text-xs font-semibold text-surface-600 dark:text-surface-400 uppercase tracking-wide block mb-1.5">
          {{ t('Approval comment (optional)') }}
        </label>
        <Textarea v-model="dialogComment" rows="3" class="w-full" autoResize :placeholder="t('Add a note…')" />
      </div>
    </div>
    <template #footer>
      <Button :label="t('Cancel')" outlined severity="secondary" @click="showApproveDialog = false" />
      <Button :label="t('Approve')" icon="pi pi-check" :loading="savingApprove" severity="success" @click="confirmApprove" />
    </template>
  </Dialog>

  <!-- ══════════════════════════════════════════════════════════
       Reject Dialog
  ══════════════════════════════════════════════════════════ -->
  <Dialog v-model:visible="showRejectDialog" :header="t('Reject')" modal class="w-full max-w-lg">
    <div class="space-y-4 pt-1">
      <div v-if="dialogTarget">
        <p class="text-xs font-semibold uppercase tracking-wide text-surface-500 dark:text-surface-400">{{ t('Action Plan') }}</p>
        <div class="mt-1 flex flex-wrap items-center gap-2">
          <p class="text-lg font-semibold text-surface-900 dark:text-surface-0">{{ dialogTarget.id }}</p>
          <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full"
                :class="approvalDialogChipClass(dialogTarget.approvalStatus)">
            {{ approvalStatusLabel(dialogTarget.approvalStatus) }}
          </span>
        </div>
        <p class="mt-1 text-sm text-surface-600 dark:text-surface-400">{{ dialogTarget.description || '—' }}</p>
      </div>
      <div>
        <label class="text-xs font-semibold text-surface-600 dark:text-surface-400 uppercase tracking-wide block mb-1.5">
          {{ t('Rejection reason') }} <span class="text-red-500">*</span>
        </label>
        <Textarea v-model="dialogComment" rows="4" class="w-full" autoResize
                  :placeholder="t('Describe why this action plan is rejected.')" />
      </div>
    </div>
    <template #footer>
      <Button :label="t('Cancel')" outlined severity="secondary" @click="showRejectDialog = false" />
      <Button :label="t('Reject')" icon="pi pi-times" :loading="savingReject"
              :disabled="!dialogComment.trim()" severity="danger" @click="confirmReject" />
    </template>
  </Dialog>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import Select from 'primevue/select'
import InputText from 'primevue/inputtext'
import Textarea from 'primevue/textarea'
import DatePicker from 'primevue/datepicker'
import Button from 'primevue/button'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Dialog from 'primevue/dialog'
import Skeleton from 'primevue/skeleton'
import IconField from 'primevue/iconfield'
import InputIcon from 'primevue/inputicon'
import { getKpisByUnit, bscActionPlans, loadActionPlans, createActionPlan, updateActionPlan, deleteActionPlan, submitActionPlan, approveActionPlan, rejectActionPlan } from '@/service/bscStore'
import { useAuthStore } from '@/stores/auth'

const props = defineProps({
  unit: { type: Object, default: null },
  loading: { type: Boolean, default: false }
})

const { t } = useI18n()
const auth = useAuthStore()

const canCreateActionPlan = computed(() =>
  isSuperAdmin.value || auth.hasPermission('manage action plans'))

// ── KPI list ───────────────────────────────────────────────────────────────────
const kpiList = computed(() => props.unit ? getKpisByUnit(props.unit.id) : [])
const kpiOptions = computed(() => kpiList.value.map(k => ({ label: k.name, value: k.id })))
watch(() => props.unit?.id, () => { form.value.kpiId = null })

// ── Filters / search ───────────────────────────────────────────────────────────
const search = ref('')
const approvalFilter = ref('all')
const sortBy = ref('latest')

const approvalFilterOptions = computed(() => [
  { label: t('All statuses'), value: 'all' },
  { label: t('Draft'),            value: 'draft' },
  { label: t('Pending (Waiting for Approval)'), value: 'pending' },
  { label: t('Approved'),         value: 'approved' },
  { label: t('Rejected'),         value: 'rejected' },
])

const sortOptions = computed(() => [
  { label: t('Latest first'),       value: 'latest' },
  { label: t('Needs attention first'), value: 'attention' },
])

// ── Action plans — loaded from API ─────────────────────────────────────────────
const loadingPlans = ref(false)

async function fetchPlans() {
  if (!props.unit?.id) return
  loadingPlans.value = true
  try {
    await loadActionPlans({ balanced_scorecard_id: props.unit.id })
  } finally {
    loadingPlans.value = false
  }
}

onMounted(fetchPlans)
watch(() => props.unit?.id, fetchPlans)

// actionPlans is the reactive array from the store — scoped to current unit
const actionPlans = computed(() =>
  props.unit ? bscActionPlans.filter(p => String(p.kpiId) === String(p.kpiId) && true) : bscActionPlans
)

const sortedPlans = computed(() => {
  let list = [...actionPlans.value]
  if (approvalFilter.value !== 'all')
    list = list.filter(p => p.approvalStatus === approvalFilter.value)
  if (sortBy.value === 'attention') {
    const rank = s => ({ draft: 0, rejected: 1, pending: 2, approved: 3 }[s] ?? 9)
    list.sort((a, b) => rank(a.approvalStatus) - rank(b.approvalStatus))
  } else {
    list.sort((a, b) => (b._ts ?? 0) - (a._ts ?? 0))
  }
  return list
})

const filteredPlans = computed(() => {
  const q = search.value.trim().toLowerCase()
  if (!q) return sortedPlans.value
  return sortedPlans.value.filter(p =>
    [p.description, p.owner, p.kpiName, p.commentaryId, p.actionId]
      .some(f => (f || '').toLowerCase().includes(q))
  )
})

// ── Super Admin bypass ─────────────────────────────────────────────────────────
const isSuperAdmin = computed(() => auth.hasRole('Super Admin'))

// Action plan gates: 'manage action plans' permission (coordinator) or own record; approve scorecards for approval.
const canSubmitPlan = (p) => {
  if (isSuperAdmin.value) return false  // Super Admin auto-approves on save — no submit button
  if (!p?.approvalStatus || !['draft', 'rejected'].includes(p.approvalStatus)) return false
  if (auth.hasPermission('manage action plans')) return true
  return p.createdBy != null && String(auth.user?.id) === String(p.createdBy)
}
const canApproveRejectPlan = (p) =>
  !!(p && auth.hasPermission('approve scorecards') && p.approvalStatus === 'pending')
const canEditPlan = (p) => {
  if (!p?.approvalStatus) return false
  // Super Admin can edit any status
  if (isSuperAdmin.value) return true
  if (!['draft', 'rejected'].includes(p.approvalStatus)) return false
  if (auth.hasPermission('manage action plans')) return true
  return p.createdBy != null && String(auth.user?.id) === String(p.createdBy)
}
const canDeletePlan = (p) => {
  if (!p?.approvalStatus) return false
  // Super Admin can delete any status
  if (isSuperAdmin.value) return true
  if (!['draft', 'rejected'].includes(p.approvalStatus)) return false
  if (auth.hasPermission('manage action plans')) return true
  return p.createdBy != null && String(auth.user?.id) === String(p.createdBy)
}

// ── Form dialog ────────────────────────────────────────────────────────────────
const showFormDialog = ref(false)
const editingPlan = ref(null)
const viewOnly = ref(false)
const savingForm = ref(false)

const emptyForm = () => ({
  kpiId: null, commentaryId: '', description: '', owner: '',
  assignDate: null, dueDate: null, priority: null
})
const form = ref(emptyForm())

const formKpiObj = computed(() => kpiList.value.find(k => k.id === form.value.kpiId) ?? null)
const formValid = computed(() =>
  !!form.value.kpiId && !!form.value.description.trim()
)

const priorityOptions = [
  { label: t('Low'),      value: 'low' },
  { label: t('Medium'),   value: 'medium' },
  { label: t('High'),     value: 'high' },
  { label: t('Critical'), value: 'critical' }
]

function openCreateDialog() {
  editingPlan.value = null
  viewOnly.value = false
  form.value = emptyForm()
  showFormDialog.value = true
}

function openEditDialog(plan) {
  editingPlan.value = plan
  viewOnly.value = false
  form.value = {
    kpiId: plan.kpiId, commentaryId: plan.commentaryId, description: plan.description,
    owner: plan.owner, assignDate: plan.assignDate, dueDate: plan.dueDate,
    priority: plan.priority
  }
  showFormDialog.value = true
}

function openViewDialog(plan) {
  editingPlan.value = plan
  viewOnly.value = true
  form.value = {
    kpiId: plan.kpiId, commentaryId: plan.commentaryId, description: plan.description,
    owner: plan.owner, assignDate: plan.assignDate, dueDate: plan.dueDate,
    priority: plan.priority
  }
  showFormDialog.value = true
}

function _toApiPayload(f) {
  return {
    bsc_kpi_id:   f.kpiId,
    description:  f.description,
    owner:        f.owner || null,
    assign_date:  f.assignDate ? (f.assignDate instanceof Date ? f.assignDate.toISOString().slice(0, 10) : f.assignDate) : null,
    due_date:     f.dueDate   ? (f.dueDate   instanceof Date ? f.dueDate.toISOString().slice(0,   10) : f.dueDate)   : null,
    priority:     f.priority || 'medium',
  }
}

async function saveForm() {
  if (!formValid.value) return
  savingForm.value = true
  try {
    if (editingPlan.value) {
      const updated = await updateActionPlan(editingPlan.value.id, _toApiPayload(form.value))
      if (isSuperAdmin.value) await submitActionPlan(editingPlan.value.id)
    } else {
      const created = await createActionPlan(_toApiPayload(form.value))
      if (isSuperAdmin.value && created?.id) await submitActionPlan(created.id)
    }
    showFormDialog.value = false
  } catch (e) {
    console.error('[BscActionPlanTab] saveForm error:', e?.message || e)
  } finally {
    savingForm.value = false
  }
}

// ── Approval workflow ──────────────────────────────────────────────────────────
const showSubmitDialog  = ref(false)
const showApproveDialog = ref(false)
const showRejectDialog  = ref(false)
const dialogTarget  = ref(null)
const dialogComment = ref('')
const savingApprove = ref(false)
const savingReject  = ref(false)
const savingSubmit  = ref(false)

function openSubmitDialog(plan) {
  dialogTarget.value = plan; dialogComment.value = ''; showSubmitDialog.value = true
}
function openApproveDialog(plan) {
  dialogTarget.value = plan; dialogComment.value = ''; showApproveDialog.value = true
}
function openRejectDialog(plan) {
  dialogTarget.value = plan; dialogComment.value = ''; showRejectDialog.value = true
}

async function confirmSubmit() {
  if (!dialogTarget.value) return
  savingSubmit.value = true
  try {
    // Super Admin bypasses the approval workflow — approve directly
    if (isSuperAdmin.value) {
      await approveActionPlan(dialogTarget.value.id, {})
    } else {
      await submitActionPlan(dialogTarget.value.id)
    }
    showSubmitDialog.value = false
  } catch (e) {
    console.error('[BscActionPlanTab] submit error:', e?.message || e)
  } finally {
    savingSubmit.value = false
  }
}

async function confirmApprove() {
  if (!dialogTarget.value) return
  savingApprove.value = true
  try {
    await approveActionPlan(dialogTarget.value.id, { approval_comment: dialogComment.value.trim() || null })
    showApproveDialog.value = false
  } catch (e) {
    console.error('[BscActionPlanTab] approve error:', e?.message || e)
  } finally {
    savingApprove.value = false
  }
}

async function confirmReject() {
  if (!dialogComment.value.trim() || !dialogTarget.value) return
  savingReject.value = true
  try {
    await rejectActionPlan(dialogTarget.value.id, { rejection_reason: dialogComment.value.trim() })
    showRejectDialog.value = false
  } catch (e) {
    console.error('[BscActionPlanTab] reject error:', e?.message || e)
  } finally {
    savingReject.value = false
  }
}

async function removePlan(id) {
  try {
    await deleteActionPlan(id)
  } catch (e) {
    console.error('[BscActionPlanTab] delete error:', e?.message || e)
  }
}

// ── Display helpers ────────────────────────────────────────────────────────────
function formatDate(d) {
  if (!d) return '—'
  const dt = d instanceof Date ? d : new Date(d)
  return isNaN(dt) ? '—' : dt.toISOString().slice(0, 10)
}

const priorityLabel = (v) => {
  const map = { low: t('Low'), medium: t('Medium'), high: t('High'), critical: t('Critical') }
  return map[v] ?? v ?? '—'
}

const priorityChipClass = (v) => {
  const map = {
    low:      'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200 border-emerald-200 dark:border-emerald-800',
    medium:   'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-200 border-amber-200 dark:border-amber-800',
    high:     'bg-orange-100 text-orange-800 dark:bg-orange-950/40 dark:text-orange-200 border-orange-200 dark:border-orange-800',
    critical: 'bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-200 border-red-200 dark:border-red-800',
  }
  return map[v] ?? 'bg-surface-100 text-surface-600 dark:bg-surface-700 dark:text-surface-200 border-surface-200'
}

const approvalStatusLabel = (v) => {
  const map = {
    draft:    t('Draft'),
    pending:  t('Pending (Waiting for Approval)'),
    approved: t('Approved'),
    rejected: t('Rejected'),
  }
  return map[v] ?? v ?? '—'
}

const approvalChipClass = (v) => {
  const map = {
    draft:    'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-600',
    pending:  'bg-amber-100 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200 border-amber-200 dark:border-amber-800',
    approved: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200 border-emerald-200 dark:border-emerald-800',
    rejected: 'bg-red-100 text-red-900 dark:bg-red-950/40 dark:text-red-200 border-red-200 dark:border-red-800',
  }
  return map[v] ?? 'bg-surface-100 text-surface-600 border-surface-200'
}

const approvalDialogChipClass = (v) => {
  const map = {
    draft:    'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
    pending:  'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200',
    approved: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200',
    rejected: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200',
  }
  return map[v] ?? 'bg-surface-100 text-surface-600 dark:bg-surface-800 dark:text-surface-300'
}
</script>

<style scoped>
.fade-slide-enter-active,
.fade-slide-leave-active { transition: opacity .2s ease, transform .2s ease; }
.fade-slide-enter-from,
.fade-slide-leave-to { opacity: 0; transform: translateY(-6px); }
</style>
