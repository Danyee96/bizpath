<template>
  <Dialog :visible="visible" @update:visible="$emit('update:visible', $event)" modal :style="{ width: '640px' }" :draggable="false">
    <template #header>
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl flex items-center justify-center" style="background: linear-gradient(135deg, #1a4f4f 0%, #6FCE74 100%);">
          <i class="pi pi-pencil text-white"></i>
        </div>
        <div>
          <div class="font-bold text-surface-900 dark:text-surface-0 text-lg">Edit Unit</div>
          <div class="text-sm text-surface-500">{{ unit?.name }}</div>
        </div>
      </div>
    </template>

    <form v-if="form" @submit.prevent="handleSubmit" class="space-y-4">
      <!-- Basic Info -->
      <div class="p-4 bg-surface-50 dark:bg-surface-800 rounded-xl space-y-3">
        <div class="text-sm font-semibold text-surface-700 dark:text-surface-300 flex items-center gap-2">
          <i class="pi pi-info-circle text-indigo-500"></i> Basic Information
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div class="col-span-2 flex flex-col gap-1">
            <label class="text-xs text-surface-500">Unit Name *</label>
            <InputText v-model="form.name" placeholder="Enter unit name" class="w-full" />
          </div>
          <div class="flex flex-col gap-1">
            <label class="text-xs text-surface-500">Unit Type *</label>
            <Select v-model="form.type" :options="unitTypes" placeholder="Select type" class="w-full" />
          </div>
          <div class="flex flex-col gap-1">
            <label class="text-xs text-surface-500">Employee Count</label>
            <InputNumber v-model="form.employeeCount" placeholder="0" class="w-full" />
          </div>
          <div class="col-span-2 flex flex-col gap-1">
            <label class="text-xs text-surface-500">Description</label>
            <Textarea v-model="form.description" placeholder="Unit description..." rows="2" class="w-full" />
          </div>
          <div class="col-span-2 flex flex-col gap-1">
            <label class="text-xs text-surface-500">Manager Name</label>
            <InputText v-model="form.manager" placeholder="Manager full name" class="w-full" />
          </div>
        </div>
      </div>
    </form>

    <template #footer>
      <div class="flex items-center justify-between">
        <Button label="Delete Unit" icon="pi pi-trash" severity="danger" outlined :disabled="(unit?.subUnits || 0) > 0" v-tooltip.top="(unit?.subUnits || 0) > 0 ? 'Cannot delete: has sub-units' : ''" @click="handleDelete" />
        <div class="flex gap-2">
          <Button label="Cancel" severity="secondary" outlined @click="$emit('update:visible', false)" />
          <Button label="Save Changes" icon="pi pi-check" @click="handleSubmit" style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%); border: none; color: #ffffff;" />
        </div>
      </div>
    </template>
  </Dialog>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  visible: { type: Boolean, default: false },
  unit: { type: Object, default: null }
})
const emit = defineEmits(['update:visible', 'submit', 'delete'])

const unitTypes = ['Executive', 'Sector', 'Department', 'Team']
const form = ref(null)

watch(() => props.unit, (val) => {
  if (val) form.value = { ...val }
}, { immediate: true })

const handleSubmit = () => {
  emit('submit', { ...form.value })
  emit('update:visible', false)
}
const handleDelete = () => {
  emit('delete', props.unit)
  emit('update:visible', false)
}
</script>
