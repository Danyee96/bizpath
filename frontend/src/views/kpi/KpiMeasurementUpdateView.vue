<template>
  <div class="min-h-screen">

    <!-- Header -->
    <div class="sticky top-0 z-50 bg-surface-0/95 dark:bg-surface-800/95 backdrop-blur-md border-b border-surface-100 dark:border-surface-600 shadow-sm">
      <div class="px-6 py-4">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div class="flex items-center gap-3">
            <Button icon="pi pi-arrow-left" severity="secondary" outlined @click="router.push('/kpi')" v-tooltip.bottom="'Back'" />
            <div class="w-10 h-10 rounded-xl flex items-center justify-center" style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%);">
              <i class="pi pi-chart-bar text-white"></i>
            </div>
            <div>
              <h1 class="text-xl font-bold text-surface-900 dark:text-surface-0">Update KPI Measurements</h1>
              <p class="text-sm text-surface-500 dark:text-surface-400">{{ kpi?.name || 'Loading...' }}</p>
            </div>
          </div>
          <div class="flex items-center gap-3">
            <label class="text-sm font-medium text-surface-600 dark:text-surface-400">Year:</label>
            <Select v-model="selectedYear" :options="yearOptions" optionLabel="label" optionValue="value" class="w-36" @change="loadForm" />
          </div>
        </div>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="p-6 space-y-4">
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div v-for="n in 4" :key="n" class="rounded-xl p-4 bg-surface-50 dark:bg-surface-800"><Skeleton height="3rem" /></div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div v-for="n in 4" :key="n" class="rounded-xl p-5 bg-surface-50 dark:bg-surface-800"><Skeleton height="10rem" /></div>
      </div>
    </div>

    <div v-else-if="kpi" class="p-6 space-y-6">

      <!-- KPI Summary Cards -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div class="p-4 rounded-xl text-white" style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%);">
          <div class="text-2xl font-bold">{{ formatVal(kpi.final_target) }}</div>
          <div class="text-sm opacity-90">Final Target</div>
        </div>
        <div class="p-4 rounded-xl text-white" style="background: linear-gradient(135deg, #2c8f6a 0%, #1a4f4f 100%);">
          <div class="text-2xl font-bold">{{ formatVal(kpi.baseline) }}</div>
          <div class="text-sm opacity-90">Baseline</div>
        </div>
        <div class="p-4 rounded-xl text-white" style="background: linear-gradient(135deg, #1a4f4f 0%, #123C3F 100%);">
          <div class="text-2xl font-bold">{{ completedPeriods }}/{{ totalPeriods }}</div>
          <div class="text-sm opacity-90">Periods Filled</div>
        </div>
        <div class="p-4 rounded-xl text-white" style="background: linear-gradient(135deg, #123C3F 0%, #123C3F 100%);">
          <div class="text-2xl font-bold">{{ approvedPeriods }}</div>
          <div class="text-sm opacity-90">Approved</div>
        </div>
      </div>

      <!-- KPI Info -->
      <div class="bg-surface-0 dark:bg-surface-800 border border-surface-100 dark:border-surface-700 rounded-xl p-5">
        <div class="flex flex-wrap items-center gap-3 mb-3">
          <Tag :value="kpi.indicator_classification" severity="info" />
          <Tag :value="kpi.indicator_type" severity="secondary" />
          <Tag :value="kpi.measurement_frequency" severity="secondary" />
          <span class="text-sm text-surface-500 dark:text-surface-400"><strong>Unit:</strong> {{ kpi.unit_of_measurement }}</span>
        </div>
        <!-- Overall Progress -->
        <div class="space-y-1">
          <div class="flex justify-between text-xs">
            <span class="text-surface-600 dark:text-surface-400">Overall Progress</span>
            <span class="font-semibold text-indigo-600">{{ progressValue }}%</span>
          </div>
          <div class="h-2 rounded-full bg-surface-200 dark:bg-surface-700 overflow-hidden">
            <div class="h-full rounded-full transition-all duration-500" :style="`width: ${progressValue}%; background: linear-gradient(90deg, #6FCE74 0%, #2c8f6a 100%);`"></div>
          </div>
        </div>
      </div>

      <!-- Measurement Periods -->
      <div class="bg-surface-0 dark:bg-surface-800 border border-surface-100 dark:border-surface-700 rounded-xl overflow-hidden">
        <div class="p-5 border-b border-surface-100 dark:border-surface-700" style="background: linear-gradient(135deg, rgba(111, 206, 116,0.05) 0%, rgba(56,57,179,0.05) 100%);">
          <h2 class="text-lg font-bold text-surface-800 dark:text-surface-100 flex items-center gap-2">
            <i class="pi pi-calendar text-indigo-600"></i>
            Measurement Periods — {{ selectedYear }}
          </h2>
          <p class="text-sm text-surface-500 dark:text-surface-400 mt-1">Enter achieved values for each measurement period.</p>
          <p v-if="kpi.require_attachments" class="mt-2 flex items-center gap-2 text-sm text-orange-700 dark:text-orange-400 font-medium">
            <i class="pi pi-exclamation-triangle"></i> Attachments are required when submitting measurements.
          </p>
        </div>

        <div class="p-6">
          <div v-if="periodSlots.length === 0" class="text-center py-8">
            <i class="pi pi-calendar-times text-4xl text-surface-300 dark:text-surface-600 mb-3"></i>
            <p class="text-surface-500">No measurement periods available</p>
          </div>

          <div v-else :class="periodGridClass">
            <div
              v-for="slot in periodSlots" :key="slot.period_key"
              class="border rounded-xl p-5 transition-all"
              :class="slotBorderClass(slot)"
            >
              <!-- Period Header -->
              <div class="flex items-center justify-between mb-4">
                <h3 class="text-sm font-bold text-surface-800 dark:text-surface-100">{{ slot.period_label }}</h3>
                <Tag v-if="slot.measurement" :value="statusLabel(slot.measurement.status)" :severity="statusSeverity(slot.measurement.status)" class="text-xs" />
                <Tag v-else value="Not Entered" severity="secondary" class="text-xs" />
              </div>

              <!-- Target -->
              <div class="mb-3">
                <span class="text-xs font-semibold text-surface-500 dark:text-surface-400">Target</span>
                <p class="text-sm font-bold text-surface-800 dark:text-surface-100">{{ formatVal(slot.target) }}</p>
              </div>

              <!-- Achieved Input -->
              <div class="mb-3">
                <label class="text-xs font-semibold text-surface-500 dark:text-surface-400 block mb-1">Achieved <span class="text-red-600">*</span></label>
                <InputNumber
                  v-model="slotForms[slot.period_key].achieved"
                  class="w-full"
                  :minFractionDigits="2" :maxFractionDigits="4" :min="0"
                  placeholder="Enter achieved value"
                  :disabled="slot.measurement?.status === 'approved' || slot.measurement?.status === 'pending'"
                />
              </div>

              <!-- Notes -->
              <div class="mb-3">
                <label class="text-xs font-semibold text-surface-500 dark:text-surface-400 block mb-1">Notes</label>
                <Textarea
                  v-model="slotForms[slot.period_key].notes"
                  class="w-full" rows="2" placeholder="Enter notes if any"
                  :disabled="slot.measurement?.status === 'approved' || slot.measurement?.status === 'pending'"
                />
              </div>

              <!-- Computed Preview -->
              <div v-if="slotForms[slot.period_key].achieved !== null && slot.target" class="mb-3 p-3 bg-indigo-50 dark:bg-indigo-950 rounded-lg space-y-1">
                <div class="flex justify-between text-xs">
                  <span class="text-surface-500">Achieved Score</span>
                  <span class="font-mono font-bold text-surface-800 dark:text-surface-100">{{ computeAchievedScore(slot).toFixed(4) }}</span>
                </div>
              </div>

              <!-- Approved Info -->
              <div v-if="slot.measurement?.status === 'approved'" class="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                <div class="flex items-center gap-2 text-xs text-green-700 dark:text-green-400">
                  <i class="pi pi-check-circle"></i><span class="font-semibold">Approved</span>
                </div>
                <div class="text-xs text-green-600 dark:text-green-400 mt-1">Achieved: {{ formatVal(slot.measurement.achieved) }}</div>
              </div>

              <div v-else-if="slot.measurement?.status === 'rejected'" class="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg mb-3">
                <div class="flex items-center gap-2 text-xs text-red-700 dark:text-red-400">
                  <i class="pi pi-times-circle"></i><span class="font-semibold">Rejected</span>
                </div>
                <p v-if="slot.measurement.rejection_reason" class="text-xs text-red-600 mt-1">{{ slot.measurement.rejection_reason }}</p>
              </div>

              <!-- File Upload -->
              <div v-if="!slot.measurement || (slot.measurement.status !== 'approved' && slot.measurement.status !== 'pending')" class="mb-3">
                <label class="text-xs font-semibold text-surface-500 dark:text-surface-400 block mb-1">
                  Attachments <span v-if="kpi.require_attachments" class="text-red-600">*</span>
                </label>
                <div v-if="slot.measurement?.attachments?.length" class="space-y-1 mb-2">
                  <div v-for="(att, ai) in slot.measurement.attachments" :key="ai" class="flex items-center gap-2 text-xs bg-surface-50 dark:bg-surface-700 rounded px-2 py-1">
                    <i class="pi pi-file text-indigo-600"></i>
                    <span class="truncate flex-1">{{ att.name }}</span>
                    <Button icon="pi pi-trash" severity="danger" text size="small" @click="handleRemoveAttachment(slot.measurement.id, ai)" />
                  </div>
                </div>
                <input :ref="el => fileInputRefs[slot.period_key] = el" type="file" accept=".pdf,.doc,.docx,.xls,.xlsx" class="hidden" @change="e => handleFileUpload(e, slot)" />
                <Button icon="pi pi-upload" label="Upload" severity="secondary" outlined size="small" @click="fileInputRefs[slot.period_key]?.click()" :loading="uploadingSlot === slot.period_key" />
              </div>

              <!-- Pending -->
              <div v-if="slot.measurement?.status === 'pending' && !isApprover" class="flex items-center justify-center gap-2 py-2 text-sm text-orange-600 dark:text-orange-400 font-medium mt-4">
                <i class="pi pi-clock animate-pulse"></i><span>Waiting for Approval</span>
              </div>
            </div>
          </div>

          <!-- Bulk Actions -->
          <div v-if="editableSlots.length > 0" class="mt-6 p-5 border border-indigo-200 dark:border-indigo-800 rounded-xl" style="background: linear-gradient(135deg, rgba(111, 206, 116,0.05) 0%, rgba(255,255,255,0) 100%);">
            <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 class="text-sm font-bold text-surface-800 dark:text-surface-100 flex items-center gap-2">
                  <i class="pi pi-send text-indigo-600"></i>
                  {{ editableSlots.length === 1 ? 'Actions' : 'Bulk Actions' }}
                </h3>
                <p class="text-xs text-surface-500 dark:text-surface-400 mt-1">{{ submittableSlots.length }} of {{ editableSlots.length }} periods ready to submit</p>
              </div>
              <div class="flex gap-3">
                <Button
                  :label="editableSlots.length === 1 ? 'Save Draft' : 'Save All Drafts'"
                  icon="pi pi-save" severity="secondary" outlined
                  :loading="bulkSaving === 'draft'"
                  :disabled="draftableSlots.length === 0 || bulkSaving !== null"
                  @click="handleBulkSave('draft')"
                />
                <Button
                  :label="isApprover ? 'Save All' : 'Submit All'"
                  icon="pi pi-send"
                  :loading="bulkSaving === 'pending'"
                  :disabled="submittableSlots.length === 0 || bulkSaving !== null"
                  @click="handleBulkSave('pending')"
                  style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%); border: none; color: #ffffff;"
                />
              </div>
            </div>
            <!-- Bulk Progress -->
            <div v-if="bulkSaving" class="mt-4">
              <div class="flex justify-between text-xs text-surface-600 dark:text-surface-400 mb-1">
                <span>Processing...</span><span>{{ bulkProgress }} / {{ bulkTotal }}</span>
              </div>
              <div class="h-2 bg-surface-100 dark:bg-surface-700 rounded-full overflow-hidden">
                <div class="h-full rounded-full transition-all duration-300" :style="`width: ${bulkTotal > 0 ? (bulkProgress / bulkTotal) * 100 : 0}%; background: linear-gradient(90deg, #6FCE74, #2c8f6a);`"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useToast } from 'primevue/usetoast'
import { useAuthStore } from '@/stores/auth'
import KpiMeasurementService from '@/service/KpiMeasurementService.js'

const route = useRoute()
const router = useRouter()
const toast = useToast()
const authStore = useAuthStore()
const isApprover = computed(() => authStore.hasAnyRole(['Super Admin', 'Admin', 'SMO']))

const loading = ref(true)
const kpi = ref(null)
const periodSlots = ref([])
const slotForms = reactive({})
const fileInputRefs = reactive({})
const uploadingSlot = ref(null)
const bulkSaving = ref(null)
const bulkProgress = ref(0)
const bulkTotal = ref(0)

const currentYear = new Date().getFullYear()
const selectedYear = ref(currentYear)
const yearOptions = Array.from({ length: 7 }, (_, i) => ({
  label: String(currentYear - 3 + i), value: currentYear - 3 + i
}))

const formatVal = (val) => {
  if (val === null || val === undefined) return '—'
  return Number(val).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}
const statusLabel = (s) => ({ draft: 'Draft', pending: 'Pending Approval', approved: 'Approved', rejected: 'Rejected' }[s] || 'Draft')
const statusSeverity = (s) => ({ draft: 'secondary', pending: 'warn', approved: 'success', rejected: 'danger' }[s] || 'secondary')

const progressValue = computed(() => {
  if (!kpi.value) return 0
  const ft = kpi.value.final_target || 0
  if (!ft) return 0
  const achieved = totalAchieved.value || kpi.value.baseline || 0
  return Math.min(100, Math.round((achieved / ft) * 100))
})

const totalAchieved = computed(() =>
  periodSlots.value.reduce((sum, slot) => {
    const f = slotForms[slot.period_key]
    const v = f?.achieved ?? (slot.measurement?.achieved != null ? Number(slot.measurement.achieved) : null)
    return sum + (v != null ? v : 0)
  }, 0)
)

const completedPeriods = computed(() =>
  periodSlots.value.filter(s => slotForms[s.period_key]?.achieved != null || s.measurement?.achieved != null).length
)
const totalPeriods = computed(() => periodSlots.value.length)
const approvedPeriods = computed(() => periodSlots.value.filter(s => s.measurement?.status === 'approved').length)

const periodGridClass = computed(() => {
  const count = periodSlots.value.length
  if (count === 12) return 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'
  if (count === 4) return 'grid grid-cols-1 md:grid-cols-2 gap-4'
  return 'grid grid-cols-1 md:grid-cols-2 gap-4'
})

const slotBorderClass = (slot) => {
  if (!slot.measurement) return 'border-surface-200 dark:border-surface-600'
  const s = slot.measurement.status
  if (s === 'approved') return 'border-green-300 dark:border-green-700 bg-green-50/30 dark:bg-green-900/10'
  if (s === 'pending') return 'border-orange-300 dark:border-orange-700 bg-orange-50/30 dark:bg-orange-900/10'
  if (s === 'rejected') return 'border-red-300 dark:border-red-700 bg-red-50/30 dark:bg-red-900/10'
  return 'border-surface-200 dark:border-surface-600'
}

const computeAchievedScore = (slot) => {
  const achieved = slotForms[slot.period_key]?.achieved
  const target = slot.target || kpi.value?.final_target || 0
  if (achieved === null || achieved === undefined || !target) return 0
  return achieved / target
}

const editableSlots = computed(() =>
  periodSlots.value.filter(s => s.measurement?.status !== 'approved' && s.measurement?.status !== 'pending')
)
const draftableSlots = computed(() =>
  editableSlots.value.filter(s => slotForms[s.period_key]?.achieved !== null && slotForms[s.period_key]?.achieved !== undefined)
)
const submittableSlots = computed(() =>
  draftableSlots.value.filter(s => {
    if (kpi.value?.require_attachments && !(s.measurement?.attachments?.length)) return false
    return true
  })
)

const handleBulkSave = async (requestedStatus) => {
  const slots = requestedStatus === 'pending' ? submittableSlots.value : draftableSlots.value
  if (!slots.length) return
  bulkSaving.value = requestedStatus
  bulkProgress.value = 0
  bulkTotal.value = slots.length
  let success = 0, fail = 0
  for (const slot of slots) {
    try {
      await KpiMeasurementService.saveMeasurement({
        kpi_id: kpi.value.id, period_key: slot.period_key, period_label: slot.period_label,
        period_year: selectedYear.value, target: slot.target,
        achieved: slotForms[slot.period_key].achieved, notes: slotForms[slot.period_key].notes || null,
        status: requestedStatus
      })
      success++
    } catch { fail++ }
    bulkProgress.value++
  }
  if (success > 0 && fail === 0) {
    toast.add({ severity: 'success', summary: 'Success', detail: `${success} measurement(s) ${requestedStatus === 'pending' ? 'submitted' : 'saved'}`, life: 4000 })
  } else if (success > 0) {
    toast.add({ severity: 'warn', summary: 'Partial Success', detail: `${success} succeeded, ${fail} failed`, life: 5000 })
  } else {
    toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to save measurements', life: 5000 })
  }
  bulkSaving.value = null
  await loadForm()
}

const handleFileUpload = async (event, slot) => {
  const file = event.target.files?.[0]
  if (!file) return
  uploadingSlot.value = slot.period_key
  try {
    let measurementId = slot.measurement?.id
    if (!measurementId) {
      const f = slotForms[slot.period_key]
      const res = await KpiMeasurementService.saveMeasurement({
        kpi_id: kpi.value.id, period_key: slot.period_key, period_label: slot.period_label,
        period_year: selectedYear.value, target: slot.target,
        achieved: f.achieved || 0, notes: f.notes || null, status: 'draft'
      })
      measurementId = res?.data?.id
    }
    if (measurementId) {
      await KpiMeasurementService.uploadAttachment(measurementId, file)
      toast.add({ severity: 'success', summary: 'Success', detail: 'Attachment uploaded', life: 3000 })
      await loadForm()
    }
  } catch {
    toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to upload attachment', life: 3000 })
  } finally {
    uploadingSlot.value = null
    if (fileInputRefs[slot.period_key]) fileInputRefs[slot.period_key].value = ''
  }
}

const handleRemoveAttachment = async (measurementId, index) => {
  try {
    await KpiMeasurementService.removeAttachment(measurementId, index)
    toast.add({ severity: 'success', summary: 'Success', detail: 'Attachment removed', life: 3000 })
    await loadForm()
  } catch {
    toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to remove attachment', life: 3000 })
  }
}

const loadForm = async () => {
  loading.value = true
  try {
    const kpiId = route.params.kpiId
    const response = await KpiMeasurementService.getMeasurementForm(kpiId, { year: selectedYear.value })
    const data = response?.data
    kpi.value = data.kpi
    periodSlots.value = data.period_slots
    data.period_slots.forEach(slot => {
      slotForms[slot.period_key] = {
        achieved: slot.measurement?.achieved !== undefined ? Number(slot.measurement.achieved) : null,
        notes: slot.measurement?.notes || ''
      }
    })
  } catch {
    toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to load measurement form', life: 3000 })
  } finally {
    loading.value = false
  }
}

onMounted(loadForm)
</script>
