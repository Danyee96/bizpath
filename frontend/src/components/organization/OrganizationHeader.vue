<template>
  <div class="bg-surface-0/95 dark:bg-surface-900/95 backdrop-blur-md border border-surface-200 dark:border-surface-700 rounded-2xl shadow-sm">
    <div class="px-4 sm:px-5 md:px-6 py-4">
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <!-- Page Title -->
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center flex-shrink-0" style="background: linear-gradient(135deg, #1a4f4f 0%, #6FCE74 100%);">
            <i class="pi pi-sitemap text-white text-lg sm:text-xl"></i>
          </div>
          <div class="min-w-0">
            <h1 class="text-lg sm:text-xl md:text-2xl font-bold text-surface-900 dark:text-surface-0 truncate">{{ t('org_structure_title') }}</h1>
            <p class="text-surface-500 dark:text-surface-400 text-xs sm:text-sm truncate">{{ t('org_structure_subtitle') }}</p>
          </div>
        </div>

        <!-- Header Actions -->
        <div class="flex flex-col sm:flex-row gap-2 sm:gap-3 lg:flex-shrink-0">
          <div class="bg-surface-100 dark:bg-surface-800 rounded-2xl p-1 self-start sm:self-auto">
            <SelectButton
              v-model="selectedViewMode"
              :options="viewOptions"
              optionLabel="label"
              optionValue="value"
              class="view-toggle"
            />
          </div>
          <div class="flex gap-2 sm:gap-3">
            <Button
              icon="pi pi-download"
              :label="t('Export')"
              severity="secondary"
              outlined
              class="flex-1 sm:flex-initial"
              @click="$emit('export-data')"
            />
            <Button
              :label="t('Add Unit')"
              icon="pi pi-plus"
              @click="$emit('add-unit')"
              style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%); border: none; color: #ffffff;"
              class="!text-white flex-1 sm:flex-initial whitespace-nowrap [&_.p-button-icon]:!text-white [&_.p-button-label]:!text-white"
            />
          </div>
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
  viewMode: { type: String, default: 'chart' }
})

const emit = defineEmits(['update:viewMode', 'export-data', 'add-unit'])

const selectedViewMode = ref(props.viewMode)

const viewOptions = computed(() => [
  { label: t('org_view_chart'), value: 'chart' },
  { label: t('org_view_table'), value: 'table' },
  { label: t('org_view_cards'), value: 'cards' },
])

watch(() => props.viewMode, (v) => { selectedViewMode.value = v })
watch(selectedViewMode, (v) => { emit('update:viewMode', v) })
</script>

<style scoped>
.view-toggle :deep(.p-selectbutton .p-button.p-highlight) {
  background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%);
  border-color: transparent;
  color: white;
  font-weight: 600;
}
</style>
