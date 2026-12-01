<template>
  <div class="min-h-screen">

    <!-- Sticky Header -->
    <div class="sticky top-0 z-50 bg-surface-0/95 dark:bg-surface-800/95 backdrop-blur-md border-b border-surface-100 dark:border-surface-600 shadow-sm">
      <div class="px-6 py-4">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div class="flex items-center gap-3">
            <Button :icon="'pi pi-arrow-left'" severity="secondary" outlined @click="router.push('/kpi')" v-tooltip.bottom="'Back'" />
            <div class="w-10 h-10 rounded-xl flex items-center justify-center" style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%);">
              <i class="pi pi-chart-line text-white"></i>
            </div>
            <div>
              <h1 class="text-xl font-bold text-surface-900 dark:text-surface-0">{{ isEditMode ? 'Edit KPI' : 'Create Strategic KPI' }}</h1>
              <p class="text-sm text-surface-500 dark:text-surface-400 mt-0.5">{{ isEditMode ? `Editing: ${form.name}` : 'Define a new key performance indicator' }}</p>
            </div>
          </div>
          <div class="flex flex-wrap gap-2 flex-shrink-0">
            <Button label="Save Draft" icon="pi pi-save" severity="secondary" outlined :loading="saving" @click="handleSubmit('draft')" />
            <Button
              :label="isAutoApprover ? 'Save & Approve' : 'Submit for Approval'"
              :icon="isAutoApprover ? 'pi pi-check' : 'pi pi-send'"
              :loading="saving"
              @click="handleSubmit('pending')"
              style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%); border: none; color: #ffffff;"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="p-6 max-w-5xl mx-auto space-y-4">
      <div class="bg-surface-50 dark:bg-surface-800 rounded-xl p-5">
        <Skeleton height="1.25rem" width="30%" class="mb-4" />
        <div class="space-y-4"><Skeleton height="3rem" v-for="i in 6" :key="i" /></div>
      </div>
    </div>

    <!-- Form -->
    <div v-else class="p-6 max-w-5xl mx-auto space-y-4">

      <!-- Basic Info -->
      <div class="p-5 bg-surface-50 dark:bg-surface-800 rounded-xl space-y-4">
        <div class="text-sm font-semibold text-surface-700 dark:text-surface-300 flex items-center gap-2">
          <i class="pi pi-info-circle text-indigo-500"></i> Basic Information
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div class="col-span-2 flex flex-col gap-1">
            <label class="text-xs text-surface-500">KPI Name <span class="text-red-500">*</span></label>
            <InputText v-model="form.name" :class="{ 'p-invalid': errors.name }" placeholder="e.g. Customer Retention Rate" class="w-full" />
            <small v-if="errors.name" class="text-red-600 text-xs">{{ errors.name }}</small>
          </div>
          <div class="col-span-2 flex flex-col gap-1">
            <label class="text-xs text-surface-500">Description</label>
            <Textarea v-model="form.description" rows="2" autoResize placeholder="Describe the purpose and context of this KPI" class="w-full" />
          </div>
          <div class="flex flex-col gap-1">
            <label class="text-xs text-surface-500">Owning Sector</label>
            <InputText v-model="form.owning_sector" placeholder="Enter owning sector" class="w-full" />
          </div>
          <div class="flex flex-col gap-1">
            <label class="text-xs text-surface-500">Data Source</label>
            <InputText v-model="form.data_source" placeholder="Enter data source" class="w-full" />
          </div>
          <div class="flex flex-col gap-1">
            <label class="text-xs text-surface-500">Weight (%)</label>
            <InputNumber v-model="form.weight" suffix="%" :min="0" :max="100" :minFractionDigits="2" :maxFractionDigits="2" placeholder="e.g. 25.00" class="w-full" />
          </div>
          <div class="flex flex-col gap-1">
            <label class="text-xs text-surface-500">Target Years</label>
            <Select v-model="form.target_years" :options="targetYearOptions" optionLabel="label" optionValue="value" placeholder="Select year" class="w-full" />
          </div>
        </div>
      </div>

      <!-- Classification & Type -->
      <div class="p-5 bg-surface-50 dark:bg-surface-800 rounded-xl space-y-4">
        <div class="text-sm font-semibold text-surface-700 dark:text-surface-300 flex items-center gap-2">
          <i class="pi pi-tags text-indigo-500"></i> Classification & Type
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div class="flex flex-col gap-1">
            <label class="text-xs text-surface-500">Classification</label>
            <Select v-model="form.indicator_classification" :options="classificationOptions" optionLabel="label" optionValue="value" placeholder="Select classification" class="w-full" />
          </div>
          <div class="flex flex-col gap-1">
            <label class="text-xs text-surface-500">Indicator Type</label>
            <Select v-model="form.indicator_type" :options="typeOptions" optionLabel="label" optionValue="value" placeholder="Select type" class="w-full" />
          </div>
          <div class="flex flex-col gap-1">
            <label class="text-xs text-surface-500">Polarity</label>
            <Select v-model="form.polarity" :options="polarityOptions" optionLabel="label" optionValue="value" placeholder="Select polarity" class="w-full" />
          </div>
          <div class="flex flex-col gap-1">
            <label class="text-xs text-surface-500">Unit of Measurement</label>
            <Select v-model="form.unit_of_measurement" :options="unitOptions" optionLabel="label" optionValue="value" placeholder="Select unit" class="w-full" />
          </div>
          <div class="flex flex-col gap-1">
            <label class="text-xs text-surface-500">Measurement Frequency</label>
            <Select v-model="form.measurement_frequency" :options="frequencyOptions" optionLabel="label" optionValue="value" placeholder="Select frequency" class="w-full" />
          </div>
          <div class="flex flex-col gap-1">
            <label class="text-xs text-surface-500">Measurement Method</label>
            <InputText v-model="form.measurement_method" placeholder="e.g. Monthly survey, ERP report..." class="w-full" />
          </div>
        </div>
      </div>

      <!-- Dates -->
      <div class="p-5 bg-surface-50 dark:bg-surface-800 rounded-xl space-y-4">
        <div class="text-sm font-semibold text-surface-700 dark:text-surface-300 flex items-center gap-2">
          <i class="pi pi-calendar text-indigo-500"></i> Dates & Timeline
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div class="flex flex-col gap-1">
            <label class="text-xs text-surface-500">Start Date</label>
            <DatePicker v-model="form.start_date" dateFormat="yy-mm-dd" placeholder="Select start date" showIcon class="w-full" />
          </div>
          <div class="flex flex-col gap-1">
            <label class="text-xs text-surface-500">End Date</label>
            <DatePicker v-model="form.end_date" dateFormat="yy-mm-dd" placeholder="Select end date" showIcon :minDate="form.start_date" class="w-full" />
          </div>
        </div>
      </div>

      <!-- Targets & Score -->
      <div class="p-5 bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900 rounded-xl space-y-4">
        <div class="text-sm font-semibold text-indigo-700 dark:text-indigo-300 flex items-center gap-2">
          <i class="pi pi-bullseye"></i> Baseline, Targets & Score
        </div>
        <div class="grid grid-cols-3 gap-3">
          <div class="flex flex-col gap-1">
            <label class="text-xs text-surface-500">Baseline</label>
            <InputNumber v-model="form.baseline" :minFractionDigits="2" :maxFractionDigits="2" placeholder="Enter baseline" class="w-full" />
          </div>
          <div class="flex flex-col gap-1">
            <label class="text-xs text-surface-500">Final Target <span class="text-red-500">*</span></label>
            <InputNumber v-model="form.final_target" :minFractionDigits="2" :maxFractionDigits="2" placeholder="Enter final target" class="w-full" />
          </div>
          <div class="flex flex-col gap-1">
            <label class="text-xs text-surface-500">Achieved Value</label>
            <InputNumber v-model="form.achieved_value" :minFractionDigits="2" :maxFractionDigits="2" placeholder="Enter achieved" class="w-full" />
          </div>
          <div class="flex flex-col gap-1 col-span-3">
            <label class="text-xs text-surface-500">Score Scale</label>
            <Select v-model="form.numerical_scale" :options="numericalScaleOptions" optionLabel="label" optionValue="value" placeholder="Select score scale (e.g. out of 5)" class="w-full" />
          </div>
          <div v-if="form.numerical_scale" class="flex flex-col gap-1 col-span-3">
            <label class="text-xs text-surface-500">Score (out of {{ form.numerical_scale }})</label>
            <div class="flex items-center gap-3">
              <InputNumber v-model="form.score" :min="0" :max="form.numerical_scale" :maxFractionDigits="2" placeholder="Score value" class="flex-1" />
              <div class="flex items-center gap-1">
                <span v-for="i in form.numerical_scale" :key="i"
                      class="w-8 h-8 rounded-md flex items-center justify-center text-xs font-bold cursor-pointer transition-all"
                      :class="i <= (form.score || 0) ? 'text-white shadow' : 'bg-surface-100 dark:bg-surface-700 text-surface-400'"
                      :style="i <= (form.score || 0) ? 'background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%);' : ''"
                      @click="form.score = i">{{ i }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Actions -->
      <div class="flex flex-col sm:flex-row justify-end gap-3 pt-2">
        <Button label="Cancel" severity="secondary" outlined @click="router.push('/kpi')" />
        <Button label="Save Draft" icon="pi pi-save" severity="secondary" :loading="saving" @click="handleSubmit('draft')" />
        <Button
          :label="isAutoApprover ? 'Save & Approve' : 'Submit for Approval'"
          :icon="isAutoApprover ? 'pi pi-check' : 'pi pi-send'"
          :loading="saving"
          @click="handleSubmit('pending')"
          style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%); border: none; color: #ffffff;"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useToast } from 'primevue/usetoast'
import { useAuthStore } from '@/stores/auth'
import StrategicKpiService from '@/service/StrategicKpiService.js'

const router = useRouter()
const route  = useRoute()
const toast  = useToast()
const authStore = useAuthStore()

const isEditMode     = computed(() => !!route.params.id)
const isAutoApprover = computed(() => authStore.hasAnyRole(['Super Admin', 'Admin']))

const loading = ref(false)
const saving  = ref(false)
const errors  = ref({})

const form = ref({
  name: '', weight: null, owning_sector: '', data_source: '', description: '',
  indicator_classification: null, indicator_type: null, polarity: null,
  unit_of_measurement: null, measurement_frequency: null, measurement_method: '', numerical_scale: null,
  start_date: null, end_date: null, target_years: '',
  baseline: null, final_target: null, achieved_value: null, score: null
})

const classificationOptions = [
  { label: 'Strategic', value: 'Strategic' }, { label: 'Operational', value: 'Operational' }, { label: 'General', value: 'General' }
]
const typeOptions = [
  { label: 'Simple', value: 'Simple' }, { label: 'Composite', value: 'Composite' }
]
const polarityOptions = [
  { label: 'Positive (Higher is Better)', value: 'Positive' }, { label: 'Negative (Lower is Better)', value: 'Negative' }
]
const unitOptions = [
  { label: 'Percentage (%)', value: 'Percentage' }, { label: 'Number', value: 'Number' }, { label: 'Currency', value: 'Currency' },
  { label: 'Index', value: 'Index' }, { label: 'Ratio', value: 'Ratio' }, { label: 'Days', value: 'Days' },
  { label: 'Hours', value: 'Hours' }, { label: 'Count', value: 'Count' }
]
const frequencyOptions = [
  { label: 'Monthly', value: 'Monthly' }, { label: 'Quarterly', value: 'Quarterly' },
  { label: 'Semi-Annual', value: 'Semi-Annual' }, { label: 'Annual', value: 'Annual' }
]
const numericalScaleOptions = [
  { label: 'None', value: null }, ...Array.from({length: 5}, (_, i) => ({ label: String(i+1), value: i+1 }))
]
const targetYearOptions = computed(() => {
  const y = new Date().getFullYear()
  return Array.from({length: 16}, (_, i) => ({ label: String(y - 5 + i), value: String(y - 5 + i) }))
})

const handleSubmit = async (status) => {
  errors.value = {}
  if (!form.value.name?.trim()) { errors.value.name = 'KPI Name is required'; return }

  saving.value = true
  try {
    const formatDate = (d) => {
      if (!d) return null
      const dt = new Date(d)
      return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`
    }
    const payload = { ...form.value, start_date: formatDate(form.value.start_date), end_date: formatDate(form.value.end_date), status }

    if (isEditMode.value) {
      await StrategicKpiService.updateKpi(route.params.id, payload)
      toast.add({ severity: 'success', summary: 'Success', detail: 'KPI updated successfully', life: 3000 })
    } else {
      const res = await StrategicKpiService.createKpi(payload)
      const created = res?.data?.data || res?.data
      if (status === 'pending' && created?.id) {
        await StrategicKpiService.submitForApproval(created.id)
        toast.add({ severity: 'success', summary: 'Success', detail: isAutoApprover.value ? 'KPI approved' : 'KPI submitted for approval', life: 3000 })
      } else {
        toast.add({ severity: 'success', summary: 'Success', detail: 'KPI created successfully', life: 3000 })
      }
    }
    router.push('/kpi')
  } catch (err) {
    const serverErrors = err?.response?.data?.errors
    if (serverErrors) {
      for (const [k, v] of Object.entries(serverErrors)) errors.value[k] = Array.isArray(v) ? v[0] : v
    }
    toast.add({ severity: 'error', summary: 'Error', detail: err?.response?.data?.message || 'Failed to save KPI', life: 5000 })
  } finally {
    saving.value = false
  }
}

onMounted(async () => {
  if (isEditMode.value) {
    loading.value = true
    try {
      const res = await StrategicKpiService.getKpi(route.params.id)
      const kpi = res?.data?.data || res?.data
      if (kpi) {
        form.value = {
          ...kpi,
          start_date: kpi.start_date ? new Date(kpi.start_date) : null,
          end_date: kpi.end_date ? new Date(kpi.end_date) : null,
          baseline: kpi.baseline != null ? Number(kpi.baseline) : null,
          final_target: kpi.final_target != null ? Number(kpi.final_target) : null,
          achieved_value: kpi.achieved_value != null ? Number(kpi.achieved_value) : null,
          weight: kpi.weight != null ? Number(kpi.weight) : null,
        }
      }
    } catch {
      toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to load KPI', life: 5000 })
    } finally {
      loading.value = false
    }
  }
})
</script>

<style scoped>
.detail-section {
  background: var(--surface-card);
  border: 1px solid var(--surface-border);
  border-radius: 0.75rem;
  padding: 1.5rem;
}
.section-title {
  font-size: 1rem;
  font-weight: 700;
  color: var(--text-color);
  padding-bottom: 0.75rem;
  border-bottom: 2px solid #6FCE74;
  display: inline-block;
}
.form-label {
  display: block;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-color);
  margin-bottom: 0.5rem;
}
</style>
