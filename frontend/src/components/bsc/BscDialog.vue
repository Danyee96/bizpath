<template>
  <Dialog
    :visible="visible"
    @update:visible="$emit('update:visible', $event)"
    :header="dialogHeader"
    modal
    class="w-full max-w-md"
    :draggable="false"
  >
    <div class="space-y-4 pt-2">
      <!-- Name -->
      <div>
        <label class="text-xs font-semibold text-surface-600 uppercase tracking-wide block mb-1.5">
          {{ t('Unit Name') }} *
        </label>
        <InputText
          v-model="form.name"
          :placeholder="t('e.g. Strategy & Planning')"
          class="w-full"
          :class="{ 'p-invalid': submitted && !form.name.trim() }"
          autofocus
        />
        <small v-if="submitted && !form.name.trim()" class="text-red-500 text-xs">
          {{ t('Unit name is required.') }}
        </small>
      </div>

      <!-- Parent Unit -->
      <div>
        <label class="text-xs font-semibold text-surface-600 uppercase tracking-wide block mb-1.5">
          {{ t('Parent Unit') }}
        </label>
        <Select
          v-model="form.parentId"
          :options="parentOptions"
          optionLabel="label"
          optionValue="id"
          :placeholder="t('None (Top-level / Level 1)')"
          class="w-full"
          showClear
        />
        <p v-if="parentOptions.length === 0 && bscUnits.some(u => u.level >= 2)"
           class="text-xs text-amber-600 mt-1.5 flex items-center gap-1">
          <i class="pi pi-exclamation-triangle text-[11px]"></i>
          {{ t('Only Level 1 and Level 2 units can be parent units (max 3 levels).') }}
        </p>
        <p v-if="mode === 'create'" class="text-xs text-surface-400 mt-1.5">
          <i class="pi pi-info-circle text-[10px]"></i>
          {{ t('Leaving empty creates a Level 1 unit. Maximum depth is 3 levels.') }}
        </p>
        <p v-else-if="mode === 'resubmit'" class="text-xs text-surface-400 mt-1.5">
          <i class="pi pi-info-circle text-[10px]"></i>
          {{ t('Update details below, then submit again for approval.') }}
        </p>
        <p v-else-if="mode === 'edit'" class="text-xs text-surface-400 mt-1.5">
          <i class="pi pi-info-circle text-[10px]"></i>
          {{ t('Save updates to name or parent. Approval status stays the same until you submit again.') }}
        </p>
      </div>

      <!-- Level preview badge -->
      <div v-if="form.name"
           class="p-3 rounded-xl border border-indigo-100 dark:border-indigo-900/50 bg-indigo-50/50 dark:bg-indigo-950/30">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
               :style="`background: ${levelGradient(derivedLevel)};`">
            <i class="pi pi-th-large text-white text-sm"></i>
          </div>
          <div>
            <div class="text-sm font-bold text-surface-900 dark:text-surface-0">{{ form.name }}</div>
            <div class="flex items-center gap-2 mt-0.5">
              <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold" :class="levelChipClass(derivedLevel)">
                {{ levelRole(derivedLevel) }}
              </span>
              <span v-if="form.parentId" class="text-xs text-surface-400">
                {{ t('under') }} {{ parentDisplayName }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <template #footer>
      <Button :label="t('Cancel')" outlined severity="secondary" @click="cancel" />
      <Button
        :label="primaryButtonLabel"
        :icon="primaryButtonIcon"
        :loading="submitting"
        :disabled="!form.name.trim() || submitting"
        @click="handleSubmit"
        style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%); border: none; color: #fff;"
      />
    </template>
  </Dialog>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useToast } from 'primevue/usetoast'
import { toastWorkflowSuccess, toastWorkflowError } from '@/utils/workflowToast'
import { bscUnits, createBscUnit, updateBscUnit, submitBscUnit } from '@/service/bscStore'
import BscService from '@/service/BscService.js'
import { bscLevelRoleLabel } from '@/utils/bscLevels.js'

const props = defineProps({
  visible: { type: Boolean, default: false },
  /** create | resubmit | edit */
  mode: {
    type: String,
    default: 'create',
    validator: (v) => v === 'create' || v === 'resubmit' || v === 'edit',
  },
  /** Required when mode is `resubmit` or `edit` */
  unit: { type: Object, default: null },
})
const emit = defineEmits(['update:visible', 'submit'])

const { t } = useI18n()
const toast = useToast()
const levelRole = (lvl) => bscLevelRoleLabel(lvl, t)
const submitting = ref(false)
const submitted = ref(false)
const form = ref({ name: '', parentId: null })
/** Approved parent candidates from API (scoped correctly for unit-based users). */
const parentRows = ref([])

const dialogHeader = computed(() =>
  props.mode === 'create' ? t('Add Unit') : t('Edit Unit'),
)

const primaryButtonLabel = computed(() => {
  if (props.mode === 'resubmit') return t('Resubmit for approval')
  if (props.mode === 'edit') return t('Save Changes')
  return t('Add Unit')
})

const primaryButtonIcon = computed(() => {
  if (props.mode === 'resubmit') return 'pi pi-send'
  if (props.mode === 'edit') return 'pi pi-check'
  return 'pi pi-plus'
})

watch(() => props.visible, async (open) => {
  if (!open) return
  submitted.value = false
  if ((props.mode === 'resubmit' || props.mode === 'edit') && props.unit) {
    form.value = {
      name: props.unit.name || '',
      parentId: props.unit.parentId ?? props.unit.parent_id ?? null,
    }
  } else {
    form.value = { name: '', parentId: null }
  }
  try {
    const res = await BscService.getParentOptions()
    const raw = Array.isArray(res?.data) ? res.data : []
    parentRows.value = raw
  } catch {
    parentRows.value = []
  }
})

// Only Level 1 and Level 2 approved units can be parents (max 3 levels); exclude self when editing
const parentOptions = computed(() => {
  const excludeId =
    (props.mode === 'resubmit' || props.mode === 'edit') && props.unit?.id != null
      ? props.unit.id
      : null

  const mapRow = (u) => ({
    id: u.id,
    label: `${u.name} (${levelRole(u.level)})`,
    level: u.level,
  })

  const fromApi = parentRows.value
    .filter((u) => !excludeId || String(u.id) !== String(excludeId))
    .map(mapRow)

  if (fromApi.length > 0) {
    return fromApi
  }

  return bscUnits
    .filter(
      (u) =>
        u.level < 3 &&
        (!u.status || u.status === 'approved') &&
        (!excludeId || String(u.id) !== String(excludeId)),
    )
    .map((u) => mapRow(u))
})

const parentDisplayName = computed(() => {
  const id = form.value.parentId
  if (!id) return ''
  const r = parentRows.value.find((u) => String(u.id) === String(id))
  if (r?.name) return r.name
  return bscUnits.find((u) => String(u.id) === String(id))?.name ?? ''
})

const derivedLevel = computed(() => {
  if (!form.value.parentId) return 1
  const pid = form.value.parentId
  const pr = parentRows.value.find((u) => String(u.id) === String(pid))
  if (pr && typeof pr.level === 'number') return pr.level + 1
  const u = bscUnits.find((x) => String(x.id) === String(pid))
  return u ? u.level + 1 : 1
})

const levelGradient = (lvl) => ({
  1: 'linear-gradient(135deg, #123C3F 0%, #1a4f4f 100%)',
  2: 'linear-gradient(135deg, #1a4f4f 0%, #6FCE74 100%)',
  3: 'linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%)'
}[lvl] || 'linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%)')

const levelChipClass = (lvl) => ({
  1: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300',
  2: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  3: 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300'
}[lvl] || 'bg-surface-100 text-surface-600')

const cancel = () => {
  submitted.value = false
  emit('update:visible', false)
}

const handleSubmit = async () => {
  submitted.value = true
  if (!form.value.name.trim() || submitting.value) return
  if (props.mode === 'resubmit' || props.mode === 'edit') {
    if (!props.unit?.id) {
      toastWorkflowError(toast, { summary: t('Error'), detail: t('No unit selected.') })
      return
    }
  }
  submitting.value = true
  try {
    if (props.mode === 'edit' && props.unit) {
      const { message } = await updateBscUnit(props.unit.id, {
        name: form.value.name.trim(),
        parent_id: form.value.parentId ?? null,
      })
      toastWorkflowSuccess(toast, {
        res: { message },
        fallbackSummary: t('Saved'),
        detail: form.value.name.trim(),
      })
      emit('submit', props.unit)
      emit('update:visible', false)
      return
    }
    if (props.mode === 'resubmit' && props.unit) {
      await updateBscUnit(props.unit.id, {
        name: form.value.name.trim(),
        parent_id: form.value.parentId ?? null,
      })
      const submitRes = await submitBscUnit(props.unit.id)
      toastWorkflowSuccess(toast, {
        res: submitRes,
        fallbackSummary: t('Submitted for approval'),
        detail: form.value.name.trim(),
      })
      emit('submit', props.unit)
      emit('update:visible', false)
      return
    }
    const { unit: created, message } = await createBscUnit({
      name: form.value.name.trim(),
      parent_id: form.value.parentId || null,
    })
    toastWorkflowSuccess(toast, {
      res: { message },
      fallbackSummary: t('Balanced Scorecard created'),
      detail: created?.name ? `"${created.name}" ${t('added')}` : '',
    })
    emit('submit', created)
    emit('update:visible', false)
  } catch (err) {
    toastWorkflowError(toast, {
      summary: t('Failed'),
      detail:
        err?.message ||
        (props.mode === 'resubmit'
          ? t('Could not resubmit for approval')
          : props.mode === 'edit'
            ? t('Could not save changes')
            : t('Could not create Balanced Scorecard')),
    })
  } finally {
    submitting.value = false
  }
}
</script>
