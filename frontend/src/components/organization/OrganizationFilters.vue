<template>
  <div class="bg-surface-0/95 dark:bg-surface-900/95 backdrop-blur-md border-b border-surface-200 dark:border-surface-700">
    <div class="px-6 py-4">
      <div class="flex flex-col lg:flex-row gap-4">
        <!-- Search -->
        <div class="flex-1 max-w-md">
          <IconField>
            <InputIcon class="pi pi-search" />
            <InputText
              v-model="localSearchQuery"
              :placeholder="t('org_search_placeholder')"
              class="w-full"
            />
          </IconField>
        </div>

        <!-- Filters -->
        <div class="flex flex-wrap gap-3">
          <MultiSelect
            v-model="localSelectedDepartments"
            :options="departmentOptions"
            optionLabel="label"
            optionValue="value"
            display="chip"
            filter
            :placeholder="t('org_filter_department')"
            :maxSelectedLabels="3"
            class="min-w-[200px]"
          />
          <Select
            v-model="localStatusFilter"
            :options="statusOptions"
            optionLabel="label"
            optionValue="value"
            :placeholder="t('org_filter_status')"
            class="min-w-[160px]"
          />
          <Button
            :label="t('org_reset')"
            icon="pi pi-refresh"
            severity="secondary"
            outlined
            @click="resetFilters"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const props = defineProps({
  searchQuery: { type: String, default: '' },
  selectedDepartments: { type: Array, default: () => [] },
  statusFilter: { type: String, default: 'all' }
})

const emit = defineEmits(['update:searchQuery', 'update:selectedDepartments', 'update:statusFilter'])

const localSearchQuery = ref(props.searchQuery)
const localSelectedDepartments = ref([...props.selectedDepartments])
const localStatusFilter = ref(props.statusFilter)

const departmentOptions = computed(() => [
  { label: t('org_dept_it'), value: 'it' },
  { label: t('org_dept_hr'), value: 'hr' },
  { label: t('org_dept_finance'), value: 'finance' },
  { label: t('org_dept_marketing'), value: 'marketing' },
  { label: t('org_dept_operations'), value: 'operations' },
  { label: t('org_dept_sales'), value: 'sales' },
  { label: t('org_dept_rd'), value: 'rd' },
])

const statusOptions = computed(() => [
  { label: t('All statuses'), value: 'all' },
  { label: t('Approved'), value: 'approved' },
  { label: t('Pending approval'), value: 'pending' },
  { label: t('Draft'), value: 'draft' },
  { label: t('Rejected'), value: 'rejected' },
])

watch(() => props.searchQuery, (v) => { localSearchQuery.value = v })
watch(() => props.selectedDepartments, (v) => { localSelectedDepartments.value = [...v] })
watch(() => props.statusFilter, (v) => { localStatusFilter.value = v })

watch(localSearchQuery, (v) => emit('update:searchQuery', v))
watch(localSelectedDepartments, (v) => emit('update:selectedDepartments', v), { deep: true })
watch(localStatusFilter, (v) => emit('update:statusFilter', v))

const resetFilters = () => {
  localSearchQuery.value = ''
  localSelectedDepartments.value = []
  localStatusFilter.value = 'all'
}
</script>
