<template>
  <Dialog
    :visible="visible"
    @update:visible="$emit('update:visible', $event)"
    modal
    :style="{ width: '600px' }"
    :draggable="false"
  >
    <template #header>
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl flex items-center justify-center"
             style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%);">
          <i class="pi pi-bullseye text-white"></i>
        </div>
        <div>
          <div class="font-bold text-surface-900 dark:text-surface-0 text-lg">
            {{ dialogTitle }}
          </div>
          <div class="text-sm text-surface-500">
            <span class="ltr-inline">{{ unit?.name }}</span>
            · {{ levelRole(unit?.level) }}
          </div>
        </div>
      </div>
    </template>

    <div v-if="form" class="space-y-5 py-2">
      <div
        v-if="viewOnly"
        class="rounded-lg border border-emerald-200/80 bg-emerald-50 dark:bg-emerald-950/30 px-3 py-2 text-xs text-emerald-900 dark:text-emerald-100"
      >
        <i class="pi pi-eye me-1.5 opacity-80"></i>
        {{ t('View only approved') }}
      </div>

      <!-- Name -->
      <div class="flex flex-col gap-1.5">
        <label class="text-sm font-semibold text-surface-700 dark:text-surface-200">
          {{ t('Objective Name') }} <span class="text-red-500">*</span>
        </label>
        <InputText
          v-model="form.name"
          :placeholder="t('e.g. Increase Revenue by 25%')"
          class="w-full"
          :readonly="viewOnly"
          :class="{ 'p-invalid': submitted && !form.name.trim() }"
          autofocus
        />
        <small v-if="submitted && !form.name.trim()" class="text-red-500 text-xs">{{ t('Name is required.') }}</small>
      </div>

      <!-- Description -->
      <div class="flex flex-col gap-1.5">
        <label class="text-sm font-semibold text-surface-700 dark:text-surface-200">
          {{ t('Description') }} <span class="text-surface-400 font-normal text-xs">({{ t('optional') }})</span>
        </label>
        <Textarea
          v-model="form.description"
          rows="3"
          :placeholder="t('Describe the objective and its intended outcome...')"
          class="w-full"
          :readonly="viewOnly"
        />
      </div>

      <!-- BSC Perspective -->
      <div class="p-4 rounded-xl border space-y-3"
           style="background: rgba(111, 206, 116,0.06); border-color: rgba(111, 206, 116,0.2);">
        <div class="text-sm font-semibold flex items-center gap-2" style="color: #6FCE74;">
          <i class="pi pi-sitemap"></i> {{ t('BSC Perspective') }}
        </div>
        <div class="flex flex-col gap-1.5">
          <label class="text-xs text-surface-500">{{ t('Perspective') }} <span class="text-red-500">*</span></label>
          <div class="grid grid-cols-2 gap-2">
            <div
              v-for="p in PERSPECTIVES"
              :key="p.value"
              class="flex items-center gap-2.5 p-3 rounded-xl border-2 transition-all duration-200"
              :class="[
                form.perspective === p.value
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/40'
                  : 'border-surface-200 dark:border-surface-700',
                viewOnly ? 'opacity-95 cursor-default' : 'cursor-pointer hover:border-surface-300 dark:hover:border-surface-600',
              ]"
              @click="pickPerspective(p.value)"
            >
              <div class="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                   :style="`background: ${p.color}22;`">
                <PerspectiveIcon :perspective-value="p.value" :size="16" :color="p.color" />
              </div>
              <div class="min-w-0 flex-1">
                <div class="text-sm font-semibold text-surface-800 dark:text-surface-0 truncate">{{ translatePerspective(t, p) }}</div>
              </div>
              <i v-if="form.perspective === p.value" class="pi pi-check-circle flex-shrink-0"
                 style="color: #6FCE74;"></i>
            </div>
          </div>
          <small v-if="submitted && !form.perspective" class="text-red-500 text-xs">
            {{ t('Please select a perspective.') }}
          </small>
        </div>
      </div>

      <!-- Parent objective (Level 2 ↔ Level 1, Level 3 ↔ Level 2) -->
      <div v-if="needsParentObjective"
           class="p-4 rounded-xl border border-dashed border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/40 dark:bg-indigo-950/15 space-y-3">
        <div class="text-xs font-semibold text-indigo-700 dark:text-indigo-300 flex items-center gap-2">
          <i class="pi pi-link"></i>
          {{ t('Linked parent objective') }} <span class="text-red-500">*</span>
        </div>
        <p class="text-[11px] text-surface-500 dark:text-surface-400 leading-relaxed">
          {{ t('Pick the objective on the parent scorecard unit with the same perspective.') }}
        </p>
        <p v-if="!form.perspective" class="text-[11px] text-surface-500 dark:text-surface-400">
          {{ t('Select a perspective first to load parent objectives.') }}
        </p>
        <Select
          v-model="form.parentObjectiveId"
          :options="parentObjectiveOptions"
          optionLabel="label"
          optionValue="value"
          :placeholder="form.perspective ? t('Select parent objective…') : t('Select perspective first…')"
          class="w-full"
          :disabled="viewOnly || loadingParentObjectives || !form.perspective || !parentObjectiveOptions.length"
          :class="{
            'p-invalid':
              submitted &&
              needsParentObjective &&
              (!form.parentObjectiveId || selectedParentPerspectiveRemaining === 0),
          }"
        />
        <small v-if="submitted && needsParentObjective && !form.parentObjectiveId && form.perspective"
               class="text-red-500 text-xs flex items-center gap-1">
          <i class="pi pi-exclamation-circle text-[10px]"></i>
          {{ t('Parent objective is required.') }}
        </small>
        <small
          v-if="needsParentObjective && form.parentObjectiveId && selectedParentPerspectiveRemaining === 0"
          class="text-red-500 text-xs flex items-center gap-1"
        >
          <i class="pi pi-exclamation-circle text-[10px]"></i>
          {{ t('No remaining perspective weight. Reduce another KPI\'s weight or choose a different objective.') }}
        </small>
        <div v-if="form.perspective && !loadingParentObjectives && parentObjectiveOptions.length === 0"
             class="flex items-start gap-2 p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/25 border border-amber-100 dark:border-amber-900/40">
          <i class="pi pi-info-circle text-amber-600 text-sm mt-0.5 flex-shrink-0"></i>
          <span class="text-[11px] text-amber-800 dark:text-amber-200 leading-relaxed">
            {{ t('No objectives at this perspective on the parent unit yet. Create one there first.') }}
          </span>
        </div>
      </div>

      <!-- Info banner: KPIs added after saving -->
      <!-- <div class="flex items-start gap-3 p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/40">
        <i class="pi pi-info-circle text-indigo-500 text-sm mt-0.5 flex-shrink-0"></i>
        <p class="text-xs text-indigo-700 dark:text-indigo-300">
          KPIs can be added from the <strong>KPIs tab</strong> after the objective is created.
        </p>
      </div> -->

    </div>

    <template #footer>
      <div class="flex justify-end gap-2">
        <Button :label="viewOnly ? t('Close') : t('Cancel')" severity="secondary" outlined @click="cancel" />
        <Button
          v-if="!viewOnly"
          :label="isEdit ? t('Save Changes') : t('Create Objective')"
          icon="pi pi-check"
          :disabled="primaryObjectiveActionDisabled"
          @click="handleSubmit"
          style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%); border: none; color: #ffffff;"
        />
      </div>
    </template>
  </Dialog>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import {
  PERSPECTIVES,
  getParentObjectives,
  getUsedPerspectiveWeight,
  getUsedKpiWeightForObjective,
  loadObjectives,
  loadKpis,
} from '@/service/bscStore'
import { bscLevelRoleLabel } from '@/utils/bscLevels.js'
import PerspectiveIcon from '@/components/ui/PerspectiveIcon.vue'
import { translatePerspective } from '@/utils/perspectiveLabels.js'

const { t } = useI18n()
const levelRole = (lvl) => bscLevelRoleLabel(lvl, t)

const props = defineProps({
  visible:   { type: Boolean, default: false },
  unit:      { type: Object,  default: null },
  objective: { type: Object,  default: null }
})
const emit = defineEmits(['update:visible', 'submit'])

const isEdit = computed(() => !!props.objective)

/** Approved / pending objectives can only be viewed in the dialog — same pattern as KPI/workflow locks */
const viewOnly = computed(() =>
  !!(props.objective && ['approved', 'pending'].includes(props.objective.status || '')),
)

const dialogTitle = computed(() => {
  if (!isEdit.value) return t('Add Objective')
  if (viewOnly.value) return t('View Objective')
  return t('Edit Objective')
})

const submitted = ref(false)
const loadingParentObjectives = ref(false)

function fmtPct(n) {
  if (n == null || Number.isNaN(n)) return '—'
  return Number(n).toLocaleString(undefined, { maximumFractionDigits: 2 })
}

const blank = () => ({
  name:               '',
  description:        '',
  perspective:        null,
  parentObjectiveId:   null,
})

const form = ref(blank())

function pickPerspective(value) {
  if (viewOnly.value) return
  form.value.perspective = value
}

/** Level 2 cascades from Level 1; Level 3 from Level 2 */
const needsParentObjective = computed(() =>
  (props.unit?.level ?? 1) > 1 && !!props.unit?.parentId
)

/** Same remaining-% logic as KPI form: parent unit’s perspective KPI budget (100% − used). */
const parentObjectiveOptions = computed(() => {
  if (!needsParentObjective.value || !props.unit?.parentId || !form.value?.perspective) return []
  const parentUnitId = props.unit.parentId
  const rows = getParentObjectives(props.unit.id).filter(o => o.perspective === form.value.perspective)
  return rows.map(o => {
    const perspectiveRemaining = Math.max(
      0,
      100 - getUsedPerspectiveWeight(parentUnitId, o.perspective),
    )
    const usedByKpisLabel = Math.min(100, Math.max(0, getUsedKpiWeightForObjective(o.id)))
    return {
      label: `${o.name} (${fmtPct(usedByKpisLabel)}% ${t('used by KPIs')})`,
      value: o.id,
      remaining: perspectiveRemaining,
    }
  })
})

const selectedParentPerspectiveRemaining = computed(() => {
  if (!form.value?.parentObjectiveId) return null
  const sel = parentObjectiveOptions.value.find(
    o => String(o.value) === String(form.value.parentObjectiveId),
  )
  return sel?.remaining ?? null
})

/** Level 2/3: cannot save while linked parent perspective KPI budget is fully used (100%). */
const primaryObjectiveActionDisabled = computed(
  () =>
    viewOnly.value ||
    (needsParentObjective.value &&
      !!form.value?.perspective &&
      !!form.value?.parentObjectiveId &&
      selectedParentPerspectiveRemaining.value === 0),
)

async function ensureParentObjectivesLoaded() {
  if (!needsParentObjective.value || !props.unit?.parentId) return
  loadingParentObjectives.value = true
  try {
    await Promise.all([
      loadObjectives(props.unit.parentId),
      loadKpis(props.unit.parentId),
    ])
  } finally {
    loadingParentObjectives.value = false
  }
}

watch(
  () => [props.visible, props.unit?.id, props.unit?.parentId],
  () => {
    if (props.visible && props.unit?.parentId) ensureParentObjectivesLoaded()
  },
  { immediate: true }
)

watch(() => form.value?.perspective, () => {
  if (!form.value || !needsParentObjective.value) return
  const ok = parentObjectiveOptions.value.some(o => String(o.value) === String(form.value.parentObjectiveId))
  if (!ok) form.value.parentObjectiveId = null
})

watch(() => [props.visible, props.objective], () => {
  if (!props.visible) return
  submitted.value = false
  form.value = props.objective
    ? {
        name:               props.objective.name               || '',
        description:        props.objective.description        || '',
        perspective:        props.objective.perspective        || null,
        parentObjectiveId:    props.objective.parentObjectiveId ?? props.objective.parent_objective_id ?? null,
      }
    : blank()
}, { immediate: true })

const cancel = () => {
  submitted.value = false
  emit('update:visible', false)
}

const handleSubmit = () => {
  const st = props.objective?.status || ''
  if (['approved', 'pending'].includes(st)) return
  submitted.value = true
  if (!form.value.name?.trim() || !form.value.perspective) return
  if (needsParentObjective.value && !form.value.parentObjectiveId) return
  if (
    needsParentObjective.value &&
    form.value.parentObjectiveId &&
    selectedParentPerspectiveRemaining.value === 0
  ) {
    return
  }

  const payload = {
    name:        form.value.name.trim(),
    description: form.value.description?.trim() || '',
    perspective: form.value.perspective,
    unitId:      props.unit?.id,
  }
  if (needsParentObjective.value) {
    payload.parent_objective_id = form.value.parentObjectiveId
  } else {
    payload.parent_objective_id = null
  }

  emit('submit', payload)
  submitted.value = false
  emit('update:visible', false)
}
</script>
