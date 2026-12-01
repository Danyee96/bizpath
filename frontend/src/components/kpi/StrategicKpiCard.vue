<template>
  <div
    class="kpi-card rounded-xl shadow-sm transition-all duration-300 group cursor-pointer"
    @click="$emit('view', kpi)"
  >
    <!-- Top accent bar -->
    <div class="h-1 w-full rounded-t-xl" style="background: linear-gradient(90deg, #6FCE74 0%, #123C3F 100%);"></div>

    <!-- Card Header -->
    <div class="p-5 border-b border-surface-100 dark:border-surface-700">
      <div class="flex items-start justify-between gap-2 mb-3">
        <h3 class="text-base font-semibold text-surface-900 dark:text-surface-0 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-200 line-clamp-2 flex-1 leading-snug">
          {{ kpi.name }}
        </h3>

        <!-- Dot Menu -->
        <div class="relative flex-shrink-0">
          <Button
            icon="pi pi-ellipsis-v"
            class="p-button-text p-button-rounded p-button-sm"
            severity="secondary"
            @click.stop="showMenu = !showMenu"
          />
          <div
            v-if="showMenu"
            class="absolute right-0 top-8 z-50 bg-surface-0 dark:bg-surface-800 border border-surface-200 dark:border-surface-600 rounded-lg shadow-xl py-2 min-w-[130px]"
            @click.stop
          >
            <button class="w-full px-4 py-2 text-sm text-surface-700 dark:text-surface-300 hover:bg-surface-50 dark:hover:bg-surface-700 flex items-center gap-2" @click="$emit('view', kpi); showMenu = false">
              <i class="pi pi-eye text-xs text-blue-500"></i> View
            </button>
            <button v-if="canEditDelete" class="w-full px-4 py-2 text-sm text-surface-700 dark:text-surface-300 hover:bg-surface-50 dark:hover:bg-surface-700 flex items-center gap-2" @click="$emit('edit', kpi); showMenu = false">
              <i class="pi pi-pencil text-xs text-yellow-500"></i> Edit
            </button>
            <button v-if="kpi.status === 'pending' && isApprover" class="w-full px-4 py-2 text-sm text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950 flex items-center gap-2" @click="$emit('review', kpi); showMenu = false">
              <i class="pi pi-shield text-xs"></i> Review
            </button>
            <div class="border-t border-surface-100 dark:border-surface-600 my-1"></div>
            <button v-if="canEditDelete" class="w-full px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950 flex items-center gap-2" @click="$emit('delete', kpi); showMenu = false">
              <i class="pi pi-trash text-xs"></i> Delete
            </button>
          </div>
        </div>
      </div>

      <!-- Tags -->
      <div class="flex flex-wrap gap-2 mb-4">
        <Tag :value="statusLabel" :severity="statusSeverity" class="text-xs" />
        <Tag :value="kpi.indicator_classification" :severity="classificationSeverity" class="text-xs" />
        <Tag :value="kpi.indicator_type" severity="secondary" class="text-xs" />
        <span class="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full" :class="kpi.polarity === 'Positive' ? 'text-green-700 bg-green-50 dark:text-green-400 dark:bg-green-900/20' : 'text-red-700 bg-red-50 dark:text-red-400 dark:bg-red-900/20'">
          <i :class="kpi.polarity === 'Positive' ? 'pi pi-arrow-up' : 'pi pi-arrow-down'" class="text-[10px]"></i>
          {{ kpi.polarity }}
        </span>
      </div>

      <!-- Progress Bar -->
      <div>
        <div class="flex items-center justify-between mb-1">
          <span class="text-xs font-medium text-surface-500 dark:text-surface-400">Progress</span>
          <span class="text-xs font-semibold text-indigo-600 dark:text-indigo-400">{{ progressValue }}%</span>
        </div>
        <div class="h-2 rounded-full bg-surface-200 dark:bg-surface-700 overflow-hidden">
          <div class="h-full rounded-full transition-all duration-500" :style="`width: ${progressValue}%; background: linear-gradient(90deg, #6FCE74 0%, #2c8f6a 100%);`"></div>
        </div>
      </div>
    </div>

    <!-- Card Body -->
    <div class="p-5">
      <!-- Stats -->
      <div class="grid grid-cols-2 gap-3 mb-4">
        <div class="bg-indigo-50 dark:bg-indigo-950 border border-indigo-100 dark:border-indigo-900 rounded-lg p-3 text-center">
          <div class="text-lg font-bold text-surface-900 dark:text-surface-0">{{ formatVal(kpi.baseline) }}</div>
          <div class="text-xs font-medium text-indigo-600 dark:text-indigo-400">Baseline</div>
        </div>
        <div class="bg-blue-50 dark:bg-blue-950 border border-blue-100 dark:border-blue-900 rounded-lg p-3 text-center">
          <div class="text-lg font-bold text-surface-900 dark:text-surface-0">{{ formatVal(kpi.final_target) }}</div>
          <div class="text-xs font-medium text-blue-600 dark:text-blue-400">Target</div>
        </div>
      </div>

      <!-- Meta Info -->
      <div class="space-y-1.5 mb-4">
        <div v-if="kpi.unit_of_measurement" class="flex items-center gap-2 text-xs">
          <i class="pi pi-percentage text-indigo-500 text-[11px]"></i>
          <span class="text-surface-500 dark:text-surface-400"><span class="font-medium text-surface-700 dark:text-surface-300">Unit:</span> {{ kpi.unit_of_measurement }}</span>
        </div>
        <div v-if="kpi.measurement_frequency" class="flex items-center gap-2 text-xs">
          <i class="pi pi-calendar text-indigo-500 text-[11px]"></i>
          <span class="text-surface-500 dark:text-surface-400"><span class="font-medium text-surface-700 dark:text-surface-300">Frequency:</span> {{ kpi.measurement_frequency }}</span>
        </div>
        <div v-if="kpi.owning_department" class="flex items-center gap-2 text-xs">
          <i class="pi pi-building text-indigo-500 text-[11px]"></i>
          <span class="text-surface-500 dark:text-surface-400 truncate"><span class="font-medium text-surface-700 dark:text-surface-300">Department:</span> {{ kpi.owning_department.name }}</span>
        </div>
      </div>

      <!-- Actions -->
      <div class="border-t border-surface-100 dark:border-surface-700 pt-4">
        <div v-if="kpi.status === 'pending'">
          <div v-if="isApprover" class="flex gap-2">
            <Button label="Approve" icon="pi pi-check" size="small" severity="success" class="flex-1" @click.stop="$emit('approve', kpi)" />
            <Button label="Reject" icon="pi pi-times" size="small" severity="danger" outlined class="flex-1" @click.stop="$emit('reject', kpi)" />
          </div>
          <div v-else class="flex items-center justify-center gap-2 py-2 text-sm text-orange-600 dark:text-orange-400 font-medium">
            <i class="pi pi-clock animate-pulse"></i>
            <span>Waiting for Approval</span>
          </div>
        </div>
        <div v-else-if="kpi.status === 'rejected'" class="space-y-2">
          <Button label="View Details" icon="pi pi-eye" size="small" severity="danger" outlined class="w-full" @click.stop="$emit('view', kpi)" />
          <Button label="Resubmit" icon="pi pi-send" size="small" severity="warn" class="w-full" @click.stop="$emit('resubmit', kpi)" />
        </div>
        <div v-else>
          <Button label="View Details" icon="pi pi-eye" size="small" class="w-full !text-white" @click.stop="$emit('view', kpi)" style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%); border: none; color: #ffffff;" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'

const props = defineProps({
  kpi: { type: Object, required: true },
  planApproved: { type: Boolean, default: false }
})

defineEmits(['view', 'edit', 'delete', 'review', 'approve', 'reject', 'resubmit'])

const authStore = useAuthStore()
const isApprover = computed(() => authStore.hasAnyRole(['Super Admin', 'Admin', 'SMO']))
const isManager = computed(() => authStore.hasAnyRole(['Manager']))
const canEditDelete = computed(() => {
  if (isManager.value && (props.kpi.status === 'approved' || props.planApproved)) return false
  return true
})

const showMenu = ref(false)
if (typeof window !== 'undefined') {
  document.addEventListener('click', () => { showMenu.value = false })
}

const classificationSeverity = computed(() =>
  ({ Strategic: 'info', Operational: 'warn', General: 'secondary' }[props.kpi.indicator_classification] || 'secondary')
)

const statusLabel = computed(() => {
  return { draft: 'Draft', pending: 'Pending Approval', approved: 'Approved', rejected: 'Rejected' }[props.kpi.status] || 'Draft'
})
const statusSeverity = computed(() => {
  return { draft: 'secondary', pending: 'warn', approved: 'success', rejected: 'danger' }[props.kpi.status] || 'secondary'
})

const formatVal = (val) => {
  if (val === null || val === undefined) return '-'
  return Number(val).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

const progressValue = computed(() => {
  const { final_target, baseline } = props.kpi
  if (!final_target || baseline == null) return 0
  return Math.min(100, Math.round((baseline / final_target) * 100))
})
</script>

<style scoped>
.kpi-card {
  background: var(--surface-card);
  border: 1px solid var(--surface-border);
  position: relative;
  overflow: visible;
}
.kpi-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 40px rgba(111, 206, 116, 0.12);
  border-color: #6FCE74;
}
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
