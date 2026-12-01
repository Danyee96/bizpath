<template>
  <Dialog :visible="visible" @update:visible="$emit('update:visible', $event)" modal :style="{ width: '600px' }" :header="unit?.name || 'Unit Details'" :draggable="false">
    <template #header>
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl flex items-center justify-center" style="background: linear-gradient(135deg, #1a4f4f 0%, #6FCE74 100%);">
          <i class="pi pi-building text-white"></i>
        </div>
        <div>
          <div class="font-bold text-surface-900 dark:text-surface-0 text-lg">{{ unit?.name }}</div>
          <div class="text-sm text-surface-500">{{ unit?.type }} · Level {{ unit?.level }}</div>
        </div>
      </div>
    </template>

    <div v-if="unit" class="space-y-4">
      <!-- Stats -->
      <div class="grid grid-cols-3 gap-3">
        <div class="text-center p-3 bg-indigo-50 dark:bg-indigo-950 rounded-xl">
          <div class="text-2xl font-bold text-indigo-700 dark:text-indigo-300">{{ unit.employeeCount || 0 }}</div>
          <div class="text-xs text-indigo-500 mt-1">Employees</div>
        </div>
        <div class="text-center p-3 bg-blue-50 dark:bg-blue-950 rounded-xl">
          <div class="text-2xl font-bold text-blue-700 dark:text-blue-300">{{ unit.subUnits || 0 }}</div>
          <div class="text-xs text-blue-500 mt-1">Sub-units</div>
        </div>
        <div class="text-center p-3 bg-green-50 dark:bg-green-950 rounded-xl">
          <div class="text-2xl font-bold text-green-700 dark:text-green-300">{{ unit.performance || 0 }}%</div>
          <div class="text-xs text-green-500 mt-1">Performance</div>
        </div>
      </div>

      <!-- Manager -->
      <div class="p-4 bg-surface-50 dark:bg-surface-800 rounded-xl">
        <div class="text-xs text-surface-500 uppercase tracking-wide mb-2 font-medium">Manager</div>
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-full bg-gradient-to-r from-slate-600 to-slate-800 flex items-center justify-center text-white font-bold">
            {{ getInitials(unit.manager) }}
          </div>
          <div>
            <div class="font-semibold text-surface-900 dark:text-surface-0">{{ unit.manager }}</div>
            <div class="text-sm text-surface-500">Department Head</div>
          </div>
        </div>
      </div>

      <!-- Performance Bar -->
      <div class="p-4 bg-surface-50 dark:bg-surface-800 rounded-xl space-y-2">
        <div class="flex justify-between">
          <span class="text-sm font-medium text-surface-700 dark:text-surface-300">Overall Performance</span>
          <span class="text-sm font-bold text-indigo-600">{{ unit.performance }}%</span>
        </div>
        <div class="h-2.5 rounded-full bg-surface-200 dark:bg-surface-700 overflow-hidden">
          <div class="h-full rounded-full transition-all duration-700" :style="`width: ${unit.performance}%; background: linear-gradient(90deg, #6FCE74 0%, #2c8f6a 100%);`"></div>
        </div>
      </div>
    </div>

    <template #footer>
      <div class="flex gap-2 justify-end">
        <Button label="Close" severity="secondary" outlined @click="$emit('update:visible', false)" />
        <Button label="Edit Unit" icon="pi pi-pencil" @click="$emit('edit'); $emit('update:visible', false)" style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%); border: none; color: #ffffff;" />
      </div>
    </template>
  </Dialog>
</template>

<script setup>
defineProps({
  visible: { type: Boolean, default: false },
  unit: { type: Object, default: null }
})
defineEmits(['update:visible', 'edit'])
const getInitials = (name) => name?.split(' ').map(n => n[0]).join('').toUpperCase() || '?'
</script>
