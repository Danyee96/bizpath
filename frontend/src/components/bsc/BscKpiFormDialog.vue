<template>
  <Dialog
    :visible="visible"
    @update:visible="$emit('update:visible', $event)"
    modal
    :style="{ width: '900px', maxWidth: '98vw' }"
    :draggable="false"
    contentStyle="padding: 0;"
  >
    <!-- ── Header ── -->
    <template #header>
      <div class="flex items-center gap-3 w-full">
        <div class="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
             style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%);">
          <i class="pi pi-chart-line text-white text-base"></i>
        </div>
        <div class="flex-1 min-w-0">
          <div class="font-bold text-surface-900 dark:text-surface-0 text-lg leading-tight">
            {{ dialogTitle }}
          </div>
          <div class="text-xs text-surface-400 truncate">{{ unit?.name }}</div>
        </div>
        <!-- Step pills -->
        <div class="hidden sm:flex items-center gap-1 ml-4">
          <button v-for="(s, i) in STEPS" v-show="!measurementsOnly || i >= 2" :key="i"
                  @click="goStep(i)"
                  class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                  :class="activeStep === i
                    ? 'text-white shadow-md'
                    : stepDone(i)
                      ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100'
                      : 'bg-surface-100 dark:bg-surface-700 text-surface-500 dark:text-surface-400 hover:bg-surface-200 dark:hover:bg-surface-600'"
                  :style="activeStep === i ? 'background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%);' : ''">
            <i v-if="stepDone(i) && activeStep !== i" class="pi pi-check text-[10px]"></i>
            <span v-else class="text-[10px]">{{ i + 1 }}</span>
            {{ s.short }}
          </button>
        </div>
      </div>
    </template>

    <div v-if="form" class="flex flex-col" style="height: 74vh;">

      <div v-if="measurementsOnly" class="mx-6 pt-4 flex-shrink-0">
        <div class="rounded-lg border border-teal-200/80 bg-teal-50 dark:bg-teal-950/30 px-3 py-2 text-xs text-teal-900 dark:text-teal-100">
          <i class="pi pi-info-circle me-1.5 opacity-80"></i>
          {{ t('Period targets and scores are saved here; draft or rejected measurements are submitted for approval when you save.') }}
        </div>
      </div>

      <div v-if="viewOnly" class="mx-6 pt-4 flex-shrink-0">
        <div class="rounded-lg border border-emerald-200/80 bg-emerald-50 dark:bg-emerald-950/30 px-3 py-2 text-xs text-emerald-900 dark:text-emerald-100">
          <i class="pi pi-eye me-1.5 opacity-80"></i>
          {{ t('View only approved') }}
        </div>
      </div>

      <!-- ── Step Progress Bar ── -->
      <div class="px-6 pt-4 pb-0 flex-shrink-0">
        <div class="flex items-center gap-2 mb-3">
          <div v-for="(s, i) in STEPS" v-show="!measurementsOnly || i >= 2" :key="'bar-'+i" class="flex-1 flex items-center gap-1">
            <div class="h-1.5 flex-1 rounded-full transition-all duration-300"
                 :style="i <= activeStep
                   ? 'background: linear-gradient(90deg, #6FCE74, #2c8f6a);'
                   : 'background: #e2e8f0;'">
            </div>
          </div>
        </div>
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center gap-2">
            <div class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                 style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%);">
              {{ activeStep + 1 }}
            </div>
            <div>
              <div class="text-sm font-bold text-surface-800 dark:text-surface-0">{{ STEPS[activeStep].label }}</div>
              <div class="text-xs text-surface-400">{{ STEPS[activeStep].desc }}</div>
            </div>
          </div>
              <div class="text-xs text-surface-400">{{ t('Step {n} of {total}', { n: activeStep + 1, total: STEPS.length }) }}</div>
        </div>
      </div>

      <!-- ── Step Content (scrollable) ── -->
      <div class="flex-1 overflow-y-auto px-6 pb-4" :inert="viewOnly">

        <!-- ── STEP 0: Basic Info ── -->
        <div v-show="activeStep === 0" class="space-y-4">
          <div class="flex flex-col gap-1.5">
            <label class="text-xs font-semibold text-surface-600 dark:text-surface-300">
              {{ t('KPI Name') }} <span class="text-red-500">*</span>
            </label>
            <InputText v-model="form.name"
                       placeholder="e.g. Customer Retention Rate"
                       class="w-full text-sm"
                       :class="{ 'p-invalid': submitted && !form.name.trim() }" />
            <small v-if="submitted && !form.name.trim()" class="text-red-500 text-xs flex items-center gap-1">
              <i class="pi pi-exclamation-circle text-[10px]"></i> KPI name is required.
            </small>
          </div>

          <div class="flex flex-col gap-1.5">
            <label class="text-xs font-semibold text-surface-600 dark:text-surface-300">
              {{ t('Description') }} <span class="text-surface-400 font-normal">({{ t('optional') }})</span>
            </label>
            <Textarea v-model="form.description" rows="3" class="w-full text-sm"
                      placeholder="What does this KPI measure? How is it calculated?" />
          </div>

          <div class="flex flex-col gap-1.5">
            <label class="text-xs font-semibold text-surface-600 dark:text-surface-300">
              {{ t('Linked Objective') }} <span class="text-red-500">*</span>
            </label>
            <Select v-model="form.objectiveId"
                    :options="objectiveOptions"
                    optionLabel="label"
                    optionValue="value"
                    :placeholder="t('Select an objective…')"
                    class="w-full"
                    :disabled="!objectiveOptions.length"
                    :class="{ 'p-invalid': submitted && !form.objectiveId }" />
            <p v-if="objectiveOptions.length"
               class="text-[10px] text-surface-400 dark:text-surface-500 mt-1 leading-snug">
              {{ t('Bracket % shows KPI usage on that objective (same as the dropdown).') }}
            </p>
            <div v-if="!objectiveOptions.length"
                 class="flex items-center gap-2 p-3 rounded-lg bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-900/40">
              <i class="pi pi-exclamation-triangle text-orange-500 text-sm flex-shrink-0"></i>
              <span class="text-xs text-orange-700 dark:text-orange-300">{{ t('No objectives found. Create an objective first before adding KPIs.') }}</span>
            </div>
            <transition name="fade">
              <div v-if="linkedPerspective"
                   class="flex items-center gap-2 p-2.5 rounded-lg border"
                   :style="`background:${linkedPerspective.color}08; border-color:${linkedPerspective.color}33;`">
                <i :class="linkedPerspective.icon" class="text-sm flex-shrink-0" :style="`color:${linkedPerspective.color}`"></i>
                <div class="text-xs">
                  <span class="text-surface-500">{{ t('Perspective:') }} </span>
                  <span class="font-semibold" :style="`color:${linkedPerspective.color}`">{{ translatePerspective(t, linkedPerspective) }}</span>
                </div>
              </div>
            </transition>
            <transition name="fade">
              <small v-if="submitted && !form.objectiveId && objectiveOptions.length"
                     class="text-red-500 text-xs flex items-center gap-1">
                <i class="pi pi-exclamation-circle text-[10px]"></i> Please select a linked objective.
              </small>
            </transition>
          </div>

          <!-- ── KPI Weight (100% budget per objective) ── -->
          <transition name="fade">
            <div v-if="form.objectiveId && linkedPerspective" class="flex flex-col gap-2">
              <label class="text-xs font-semibold text-surface-600 dark:text-surface-300">
                {{ t('KPI Weight (%)') }}
                <span v-if="!perspectiveWeightExhausted" class="text-surface-400 font-normal">({{ t('optional') }})</span>
              </label>

              <!-- KPI weight budget card for linked objective -->
              <div class="rounded-xl border transition-colors overflow-hidden"
                   :class="perspectiveWeightExhausted
                     ? 'border-red-300 dark:border-red-800/80 bg-red-50/50 dark:bg-red-950/20'
                     : ''"
                   :style="!perspectiveWeightExhausted ? `background:${linkedPerspective.color}08; border-color:${linkedPerspective.color}33;` : ''">
                <div class="p-3">
                  <div class="flex items-center justify-between mb-2">
                    <div class="flex items-center gap-1.5 text-xs font-semibold"
                         :style="`color:${linkedPerspective.color}`">
                      <i class="pi pi-chart-pie text-[11px]"></i>
                      <span>{{ translatePerspective(t, linkedPerspective) }}</span>
                      <span class="font-normal text-surface-500">· {{ t('for this objective') }}</span>
                    </div>
                    <div class="text-xs font-bold"
                         :class="remainingPerspectiveWeight <= 0 ? 'text-red-600 dark:text-red-400' :
                                 remainingPerspectiveWeight < 20 ? 'text-amber-600 dark:text-amber-400' :
                                 'text-emerald-600 dark:text-emerald-400'">
                      {{ fmt(remainingPerspectiveWeight) }}% {{ t('remaining') }}
                    </div>
                  </div>
                  <div class="w-full h-2.5 rounded-full bg-surface-200 dark:bg-surface-700 overflow-hidden flex">
                    <div class="h-full rounded-l-full transition-all duration-300"
                         :style="`width:${Math.min(100, usedPerspectiveWeight)}%; background:${linkedPerspective.color};`">
                    </div>
                    <div v-if="!perspectiveWeightExhausted && form.weight != null && form.weight > 0 && usedPerspectiveWeight + form.weight <= 100"
                         class="h-full transition-all duration-300"
                         :style="`width:${form.weight}%; background:${linkedPerspective.color}66;`">
                    </div>
                  </div>
                  <div class="flex justify-between text-[10px] text-surface-400 mt-1.5">
                    <span>{{ fmt(usedPerspectiveWeight) }}% {{ t('used by KPIs on this objective') }}</span>
                    <span class="font-semibold">100% {{ t('total') }}</span>
                  </div>
                </div>

                <!-- Full allocation: message only (no numeric input — avoids confusing empty field) -->
                <div v-if="perspectiveWeightExhausted"
                     class="px-3 pb-3 pt-0">
                  <div class="rounded-lg border border-red-200/80 dark:border-red-900/60 bg-white/60 dark:bg-slate-900/40 px-3 py-2.5 flex gap-2.5 items-start">
                    <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-100 dark:bg-red-950/60">
                      <i class="pi pi-lock text-red-600 dark:text-red-400 text-sm"></i>
                    </span>
                    <div class="min-w-0 flex-1 space-y-1">
                      <p class="text-xs font-bold text-red-800 dark:text-red-200 leading-snug">
                        {{ t('This objective has reached 100% KPI weight allocation.') }}
                      </p>
                      <p class="text-[11px] text-surface-600 dark:text-surface-400 leading-relaxed">
                        {{ t('You cannot continue until some weight is freed (edit or delete another KPI on this objective).') }}
                      </p>
                      <p v-if="submitted && perspectiveWeightExhausted"
                         class="text-[11px] font-semibold text-red-600 dark:text-red-400 flex items-center gap-1 pt-0.5">
                        <i class="pi pi-ban text-[10px]"></i>
                        {{ t('Cannot go to the next step.') }}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Weight input only when there is remaining budget -->
              <template v-if="!perspectiveWeightExhausted">
                <InputNumber
                  v-model="form.weight"
                  suffix="%"
                  :min="0"
                  :max="remainingPerspectiveWeight"
                  class="w-full"
                  :placeholder="`${fmt(remainingPerspectiveWeight)}% ${t('remaining')}`"
                  :class="{ 'p-invalid': form.objectiveId && form.weight != null && form.weight > remainingPerspectiveWeight }" />
                <transition name="fade">
                  <small v-if="form.objectiveId && form.weight != null && form.weight > remainingPerspectiveWeight"
                         class="text-red-500 text-xs flex items-center gap-1 mt-1">
                    <i class="pi pi-exclamation-circle text-[10px]"></i>
                    {{ t('KPI weight ({w}%) exceeds remaining weight on this objective ({rem}%).', { w: form.weight, rem: fmt(remainingPerspectiveWeight) }) }}
                  </small>
                </transition>
              </template>
            </div>
          </transition>
        </div>

        <!-- ── STEP 1: KPI Type & Frequency ── -->
        <div v-show="activeStep === 1" class="space-y-5">

          <!-- KPI Type -->
          <div class="flex flex-col gap-2">
            <label class="text-xs font-semibold text-surface-600 dark:text-surface-300">
              {{ t('KPI Type') }} <span class="text-red-500">*</span>
            </label>
            <div class="grid grid-cols-3 gap-3">
              <div v-for="t in KPI_TYPES" :key="t.value"
                   @click="form.kpi_type = t.value"
                   class="relative flex flex-col items-center gap-2 p-4 rounded-xl border-2 cursor-pointer transition-all group"
                   :class="form.kpi_type === t.value
                     ? 'shadow-md'
                     : 'border-surface-200 dark:border-surface-700 hover:border-surface-300 dark:hover:border-surface-600'"
                   :style="form.kpi_type === t.value
                     ? `border-color: ${t.color}; background: ${t.color}0d;`
                     : ''">
                <div class="w-10 h-10 rounded-full flex items-center justify-center"
                     :style="`background: ${t.color}18;`">
                  <i :class="t.icon" class="text-xl" :style="`color: ${t.color}`"></i>
                </div>
                <div class="text-center">
                  <div class="text-sm font-semibold text-surface-800 dark:text-surface-0">{{ t.label }}</div>
                  <div class="text-[11px] text-surface-400 mt-0.5">{{ t.hint }}</div>
                </div>
                <div v-if="form.kpi_type === t.value"
                     class="absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center"
                     :style="`background: ${t.color};`">
                  <i class="pi pi-check text-white text-[10px]"></i>
                </div>
              </div>
            </div>
          </div>

          <!-- Frequency -->
          <div class="flex flex-col gap-2">
            <label class="text-xs font-semibold text-surface-600 dark:text-surface-300">
              {{ t('Measurement Frequency') }} <span class="text-red-500">*</span>
            </label>
            <div class="grid grid-cols-4 gap-2">
              <div v-for="f in FREQUENCIES" :key="f.value"
                   @click="onFrequencyChange(f.value)"
                   class="flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 cursor-pointer transition-all text-center"
                   :class="form.measurement_frequency === f.value
                     ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/40 shadow-sm'
                     : 'border-surface-200 dark:border-surface-700 hover:border-surface-300'">
                <div class="w-8 h-8 rounded-lg flex items-center justify-center"
                     :style="form.measurement_frequency === f.value
                       ? 'background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%);'
                       : 'background: #f1f5f9;'">
                  <i :class="[f.icon, 'text-sm', form.measurement_frequency === f.value ? 'text-white' : 'text-surface-400']"></i>
                </div>
                <div class="text-xs font-semibold text-surface-800 dark:text-surface-0">{{ f.label }}</div>
                <div class="text-[10px] text-surface-400">{{ f.periods }} period{{ f.periods > 1 ? 's' : '' }}</div>
              </div>
            </div>
          </div>

          <!-- Numeric fields row -->
          <div class="grid grid-cols-2 gap-3">
            <div class="flex flex-col gap-1.5">
              <label class="text-xs font-semibold text-surface-600 dark:text-surface-300">{{ t('Unit of Measurement') }}</label>
              <Select v-model="form.unit_of_measurement" :options="UOM_OPTIONS" class="w-full" />
            </div>
            <div class="flex flex-col gap-1.5">
              <label class="flex items-center gap-1.5 text-xs font-semibold text-surface-600 dark:text-surface-300">
                {{ t('Baseline Value') }}
                <span v-if="isCurrency" class="inline-flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-700">
                  <SaudiRiyal :size="10" /> SAR
                </span>
              </label>
              <InputNumber v-model="form.baseline" class="w-full" :minFractionDigits="0" :maxFractionDigits="4"
                           :placeholder="t('Starting point')"
                           :class="{ 'p-invalid': submitted && errors.step1.some(e => e.includes('Baseline') || e.includes('baseline')) }" />
            </div>
            <div class="col-span-2 flex flex-col gap-1.5">
              <label class="flex items-center gap-1.5 text-xs font-semibold text-surface-600 dark:text-surface-300">
                {{ t('Annual Target') }} <span class="text-red-500">*</span>
                <span v-if="isCurrency" class="inline-flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-700">
                  <SaudiRiyal :size="10" /> SAR
                </span>
              </label>
              <InputNumber v-model="form.final_target" class="w-full" :minFractionDigits="0" :maxFractionDigits="4"
                           :placeholder="t('Full-year target')"
                           :class="{ 'p-invalid': submitted && form.final_target == null }" />
              <small v-if="submitted && form.final_target == null" class="text-red-500 text-xs flex items-center gap-1">
                <i class="pi pi-exclamation-circle text-[10px]"></i> Annual target is required.
              </small>
            </div>
          </div>

          <!-- Baseline vs Target validation banner -->
          <transition name="fade">
            <div v-if="submitted && errors.step1.some(e => e.includes('aseline'))"
                 class="flex items-start gap-2 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
              <i class="pi pi-exclamation-triangle text-red-500 text-sm flex-shrink-0 mt-0.5"></i>
              <div class="space-y-0.5">
                <p v-for="e in errors.step1.filter(e => e.includes('aseline'))" :key="e"
                   class="text-xs text-red-700 dark:text-red-300">{{ e }}</p>
              </div>
            </div>
          </transition>
        </div>

        <!-- ── STEP 2: Period Targets ── -->
        <div v-show="activeStep === 2">
          <div class="flex items-center justify-between mb-3">
            <p class="text-xs text-surface-500">
              <template v-if="measurementsActualsOnly">
                {{ t('Enter actual values for each period. Targets follow the approved KPI definition.') }}
              </template>
              <template v-else>
                Enter target and actual values for each <strong>{{ currentFrequency?.label }}</strong> period.
                {{ t('Period targets must sum exactly to the annual target.') }}
              </template>
            </p>
            <span class="text-xs font-semibold text-indigo-600 bg-indigo-50 dark:bg-indigo-900/30 px-2 py-1 rounded-lg">
              {{ form.periodTargets.length }} {{ t('periods') }}
            </span>
          </div>

          <!-- Live budget status bar (definition workflow — skip when entering actuals only on approved KPIs) -->
          <div v-if="form.final_target != null && !measurementsActualsOnly" class="mb-3 p-3 rounded-xl border"
               :class="{
                 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800': periodTargetStatus === 'equal',
                 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800':         periodTargetStatus === 'under',
                 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800':                 periodTargetStatus === 'over'
               }">
            <div class="flex items-center justify-between mb-2">
              <div class="flex items-center gap-2 text-xs font-semibold"
                   :class="{
                     'text-emerald-700 dark:text-emerald-300': periodTargetStatus === 'equal',
                     'text-amber-700 dark:text-amber-300':     periodTargetStatus === 'under',
                     'text-red-700 dark:text-red-300':         periodTargetStatus === 'over'
                   }">
                <i :class="{
                     'pi pi-check-circle': periodTargetStatus === 'equal',
                     'pi pi-info-circle':  periodTargetStatus === 'under',
                     'pi pi-exclamation-triangle': periodTargetStatus === 'over'
                   }"></i>
                <span v-if="periodTargetStatus === 'equal'">{{ t('Period targets match the annual target') }} ✓</span>
                <span v-else-if="periodTargetStatus === 'under'">
                  {{ t('Remaining to allocate:') }}
                  <strong class="ml-1">{{ fmt(Number(form.final_target) - annualTargetSum) }}</strong>
                </span>
                <span v-else>
                  {{ t('Exceeded by:') }}
                  <strong class="ml-1">{{ fmt(annualTargetSum - Number(form.final_target)) }}</strong>
                </span>
              </div>
              <div class="text-xs font-mono"
                   :class="{
                     'text-emerald-600 dark:text-emerald-400': periodTargetStatus === 'equal',
                     'text-amber-600 dark:text-amber-400':     periodTargetStatus === 'under',
                     'text-red-600 dark:text-red-400':         periodTargetStatus === 'over'
                   }">
                {{ fmt(annualTargetSum) }} / {{ fmt(form.final_target) }}
              </div>
            </div>
            <!-- Progress bar -->
            <div class="w-full h-2 rounded-full bg-surface-200 dark:bg-surface-700 overflow-hidden">
              <div class="h-full rounded-full transition-all duration-300"
                   :class="{
                     'bg-emerald-500': periodTargetStatus === 'equal',
                     'bg-amber-400':   periodTargetStatus === 'under',
                     'bg-red-500':     periodTargetStatus === 'over'
                   }"
                   :style="`width: ${Math.min(100, form.final_target > 0 ? (annualTargetSum / form.final_target) * 100 : 0)}%`">
              </div>
            </div>
          </div>

          <!-- Step 2 validation error (on submit attempt) -->
          <transition name="fade">
            <div v-if="submitted && errors.step2.length"
                 class="flex items-center gap-2 p-3 mb-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
              <i class="pi pi-exclamation-triangle text-red-500 text-sm flex-shrink-0"></i>
              <p class="text-xs text-red-700 dark:text-red-300">{{ errors.step2[0] }}</p>
            </div>
          </transition>

          <div class="rounded-xl overflow-hidden border border-surface-200 dark:border-surface-700">
            <table class="w-full border-collapse">
              <thead>
                <tr style="background: linear-gradient(135deg, #1a4f4f 0%, #6FCE74 100%);">
                  <th class="py-3 px-4 text-left text-xs font-semibold text-white w-20">{{ t('Period') }}</th>
                  <th class="py-3 px-4 text-right text-xs font-semibold text-white">{{ t('Target') }}</th>
                  <th class="py-3 px-4 text-right text-xs font-semibold text-white">{{ t('Actual') }}</th>
                  <th class="py-3 px-4 text-right text-xs font-semibold text-white w-28">{{ t('Achievement') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(p, idx) in form.periodTargets" :key="p.period"
                    class="border-b border-surface-100 dark:border-surface-700 transition-colors hover:bg-indigo-50/30 dark:hover:bg-indigo-950/20"
                    :class="idx % 2 === 0 ? 'bg-white dark:bg-surface-900' : 'bg-surface-50 dark:bg-surface-800/60'">
                  <td class="py-2.5 px-4">
                    <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg text-xs font-bold text-white flex-shrink-0"
                          style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%);">
                      {{ p.label }}
                    </span>
                  </td>
                  <td class="py-2 px-2">
                    <span v-if="measurementsActualsOnly"
                          class="block text-right text-sm tabular-nums text-surface-700 dark:text-surface-200 py-2 px-1">
                      {{ p.target != null ? fmt(p.target) : '—' }}
                    </span>
                    <InputNumber v-else v-model="p.target" class="w-full" inputClass="text-right text-sm"
                                 :minFractionDigits="0" :maxFractionDigits="4" placeholder="—"
                                 :class="{ 'p-invalid': p.target != null && Number(form.final_target) > 0 && annualTargetSum > Number(form.final_target) }" />
                  </td>
                  <td class="py-2 px-2">
                    <InputNumber v-model="p.actual" class="w-full" inputClass="text-right text-sm"
                                 :minFractionDigits="0" :maxFractionDigits="4" placeholder="—" />
                  </td>
                  <td class="py-2.5 px-4 text-right">
                    <div class="flex flex-col items-end gap-1">
                      <span class="text-sm font-bold" :class="vsTargetColor(p)">{{ vsTargetPct(p) }}</span>
                      <div v-if="p.target && p.actual != null" class="w-16 h-1.5 rounded-full bg-surface-100 dark:bg-surface-700 overflow-hidden">
                        <div class="h-full rounded-full transition-all"
                             :class="vsTargetColor(p).includes('emerald') ? 'bg-emerald-500' : 'bg-red-400'"
                             :style="`width: ${Math.min(100, (p.actual / p.target) * 100)}%`"></div>
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
              <tfoot>
                <tr class="border-t-2"
                    :class="{
                      'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700': periodTargetStatus === 'equal',
                      'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700':         periodTargetStatus === 'under',
                      'bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-700':                 periodTargetStatus === 'over',
                      'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-200 dark:border-indigo-800':     form.final_target == null
                    }">
                  <td class="py-3 px-4 text-xs font-bold"
                      :class="{
                        'text-emerald-700 dark:text-emerald-300': periodTargetStatus === 'equal',
                        'text-amber-700 dark:text-amber-300':     periodTargetStatus === 'under',
                        'text-red-700 dark:text-red-300':         periodTargetStatus === 'over',
                        'text-indigo-700 dark:text-indigo-300':   form.final_target == null
                      }">{{ t('Total') }}</td>
                  <td class="py-3 px-4 text-right text-sm font-bold"
                      :class="{
                        'text-emerald-700 dark:text-emerald-300': periodTargetStatus === 'equal',
                        'text-amber-700 dark:text-amber-300':     periodTargetStatus === 'under',
                        'text-red-700 dark:text-red-300':         periodTargetStatus === 'over',
                        'text-indigo-700 dark:text-indigo-300':   form.final_target == null
                      }">
                    {{ fmt(annualTargetSum) }}
                    <span v-if="form.final_target != null" class="text-[10px] font-normal opacity-70">/ {{ fmt(form.final_target) }}</span>
                  </td>
                  <td class="py-3 px-4 text-right text-sm font-bold"
                      :class="{
                        'text-emerald-700 dark:text-emerald-300': periodTargetStatus === 'equal',
                        'text-amber-700 dark:text-amber-300':     periodTargetStatus === 'under',
                        'text-red-700 dark:text-red-300':         periodTargetStatus === 'over',
                        'text-indigo-700 dark:text-indigo-300':   form.final_target == null
                      }">{{ fmt(annualActualSum) }}</td>
                  <td class="py-3 px-4 text-right">
                    <span class="text-sm font-bold" :class="vsTargetColor({ target: annualTargetSum, actual: annualActualSum })">
                      {{ vsTargetPct({ target: annualTargetSum, actual: annualActualSum }) }}
                    </span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          <!-- ── Supporting Documents (Contributor / Super Admin only) ── -->
          <div v-if="measurementsOnly && canUploadAttachments" class="mt-5 space-y-3">
            <div class="flex items-center gap-2">
              <i class="pi pi-paperclip text-indigo-500 text-sm"></i>
              <span class="text-xs font-bold text-surface-700 dark:text-surface-200 uppercase tracking-wide">{{ t('Supporting Documents') }}</span>
              <span class="text-[10px] text-surface-400 font-normal">({{ t('optional') }})</span>
            </div>

            <!-- Drop zone -->
            <label
              class="flex flex-col items-center justify-center gap-2 w-full rounded-xl border-2 border-dashed border-indigo-200 dark:border-indigo-800 bg-indigo-50/40 dark:bg-indigo-950/20 py-6 cursor-pointer hover:border-indigo-400 dark:hover:border-indigo-600 transition-colors"
              :for="'kpi-file-upload-' + (kpi?.id || 'new')"
            >
              <i class="pi pi-upload text-2xl text-indigo-400"></i>
              <span class="text-xs text-surface-500 dark:text-surface-400 text-center px-4">
                {{ t('Drag & drop or click to upload') }}<br>
                <span class="text-[10px] opacity-70">PDF, Word, Excel, PowerPoint, Images — max 20 MB each</span>
              </span>
              <input
                :id="'kpi-file-upload-' + (kpi?.id || 'new')"
                type="file"
                multiple
                accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.png,.jpg,.jpeg,.gif,.webp,.csv,.txt,.zip"
                class="hidden"
                @change="onFilesPicked"
              />
            </label>

            <!-- Pending (not-yet-uploaded) files -->
            <div v-if="pendingFiles.length" class="space-y-1.5">
              <p class="text-[10px] font-semibold text-surface-400 uppercase tracking-wide">{{ t('Ready to upload') }}</p>
              <div v-for="(f, i) in pendingFiles" :key="i"
                   class="flex items-center gap-2 px-3 py-2 rounded-lg bg-white dark:bg-surface-800 border border-surface-100 dark:border-surface-700 shadow-sm">
                <i class="pi pi-file text-indigo-500 flex-shrink-0"></i>
                <span class="text-xs text-surface-700 dark:text-surface-200 flex-1 truncate">{{ f.name }}</span>
                <span class="text-[10px] text-surface-400">{{ (f.size / 1024).toFixed(0) }} KB</span>
                <button type="button" class="text-red-400 hover:text-red-600 ml-1" @click="removePendingFile(i)">
                  <i class="pi pi-times text-xs"></i>
                </button>
              </div>
            </div>

            <!-- Already-uploaded attachments for existing KPI -->
            <div v-if="existingAttachments.length" class="space-y-1.5">
              <p class="text-[10px] font-semibold text-surface-400 uppercase tracking-wide">{{ t('Uploaded documents') }}</p>
              <div v-for="att in existingAttachments" :key="att.id"
                   class="flex items-center gap-2 px-3 py-2 rounded-lg bg-white dark:bg-surface-800 border border-surface-100 dark:border-surface-700 shadow-sm">
                <i class="pi pi-file-pdf text-red-400 flex-shrink-0" v-if="att.mime_type?.includes('pdf')"></i>
                <i class="pi pi-image text-emerald-400 flex-shrink-0" v-else-if="att.mime_type?.startsWith('image/')"></i>
                <i class="pi pi-file text-indigo-400 flex-shrink-0" v-else></i>
                <a :href="att.url" target="_blank" rel="noopener"
                   class="text-xs text-indigo-600 dark:text-indigo-400 hover:underline flex-1 truncate">
                  {{ att.original_name }}
                </a>
                <span class="text-[10px] text-surface-400 flex-shrink-0">{{ att.uploader?.name }}</span>
                <button type="button" class="text-red-400 hover:text-red-600 ml-1 flex-shrink-0"
                        :title="t('Delete')"
                        @click="removeExistingAttachment(att)">
                  <i class="pi pi-trash text-xs"></i>
                </button>
              </div>
            </div>

            <p v-if="!pendingFiles.length && !existingAttachments.length"
               class="text-[11px] text-surface-400 italic text-center py-1">{{ t('No documents attached yet.') }}</p>
          </div>
        </div>

        <!-- ── STEP 3: Period Scoring ── -->
        <div v-show="activeStep === 3" class="space-y-4">
          <!-- Header -->
          <div class="flex items-center gap-3">
            <p class="text-xs text-surface-500 flex-1">
              Scores are automatically calculated from actuals using the methodology below.
              <strong>(Scale: {{ scoreScale }})</strong>
            </p>
          </div>

          <!-- Global methodology legend -->
  

          <div :class="scoringGroups.length === 1 ? 'grid grid-cols-1 gap-4 max-w-lg mx-auto' : 'grid grid-cols-2 gap-4'">
            <div v-for="g in scoringGroups" :key="g.id"
                 class="rounded-xl border overflow-hidden transition-shadow hover:shadow-md"
                 :class="g.scoreAvg !== '—' ? 'border-indigo-200 dark:border-indigo-800 shadow-sm' : 'border-surface-200 dark:border-surface-700'">

              <!-- Card header -->
              <div class="px-4 py-3 flex items-center justify-between"
                   style="background: linear-gradient(135deg, #1a4f4f 0%, #6FCE74 100%);">
                <div class="flex items-center gap-2">
                  <div class="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center">
                    <span class="text-xs font-bold text-white">{{ g.short }}</span>
                  </div>
                  <span class="text-sm font-semibold text-white">{{ g.label }}</span>
                </div>
                <div class="flex items-center gap-1">
                  <span class="text-lg font-bold text-white">{{ g.scoreAvg }}</span>
                  <span class="text-xs text-white/60">/ {{ scoreScale }}</span>
                </div>
              </div>

              <!-- Monthly / Quarterly: per-period rows with individual score inputs -->
              <template v-if="g.type === 'quarters'">
                <table class="w-full border-collapse">
                  <thead>
                    <tr class="bg-surface-50 dark:bg-surface-900 border-b border-surface-100 dark:border-surface-700">
                      <th class="py-2 px-3 text-left text-[11px] font-semibold text-surface-500 uppercase tracking-wide">Period</th>
                      <th class="py-2 px-3 text-right text-[11px] font-semibold text-surface-500 uppercase tracking-wide">Target</th>
                      <th class="py-2 px-3 text-right text-[11px] font-semibold text-surface-500 uppercase tracking-wide">Actual</th>
                      <th class="py-2 px-3 text-center text-[11px] font-semibold text-surface-500 uppercase tracking-wide">Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="row in g.rows" :key="row.period"
                        class="border-b border-surface-100 dark:border-surface-700 last:border-0">
                      <td class="py-2 px-3">
                        <span class="text-xs font-medium text-surface-700 dark:text-surface-200 bg-surface-100 dark:bg-surface-700 px-2 py-0.5 rounded-md">
                          {{ row.label }}
                        </span>
                      </td>
                      <td class="py-2 px-3 text-right text-xs text-surface-500">{{ fmt(row.target) }}</td>
                      <td class="py-2 px-3 text-right text-xs text-surface-500">{{ fmt(row.actual) }}</td>
                      <td class="py-2 px-2 text-center">
                        <span v-if="calcScoreFromActual(row.actual, row.target) != null"
                              class="inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold text-white"
                              style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%);">
                          {{ calcScoreFromActual(row.actual, row.target) }}
                        </span>
                        <span v-else class="text-xs text-surface-300">—</span>
                      </td>
                    </tr>
                    <tr v-if="!g.rows.length">
                      <td colspan="4" class="py-4 text-center text-xs text-surface-400 italic">No periods in this group.</td>
                    </tr>
                  </tbody>
                </table>
              </template>

              <!-- Semi-Annual / Annual: period info rows only (no score input) -->
              <template v-else>
                <div class="p-4 space-y-2">
                  <div v-for="row in g.rows" :key="row.period"
                       class="flex items-center justify-between py-1.5 border-b border-surface-100 dark:border-surface-700 last:border-0">
                    <span class="text-xs font-medium text-surface-600 dark:text-surface-300">
                      {{ row.label }} — Target
                    </span>
                    <div class="flex items-center gap-2">
                      <span class="text-xs text-surface-400">{{ fmt(row.actual) }} / {{ fmt(row.target) }}</span>
                      <span v-if="calcScoreFromActual(row.actual, row.target) != null"
                            class="inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold text-white"
                            style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%);">
                        {{ calcScoreFromActual(row.actual, row.target) }}
                      </span>
                      <span v-else class="inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold text-surface-300 bg-surface-100 dark:bg-surface-700">—</span>
                    </div>
                  </div>
                </div>
              </template>

              <!-- Score bar -->
              <div v-if="g.scoreAvg !== '—'" class="px-3 py-2 bg-surface-50 dark:bg-surface-900 border-t border-surface-100 dark:border-surface-700">
                <div class="flex items-center gap-2">
                  <div class="flex-1 h-2 rounded-full bg-surface-200 dark:bg-surface-700 overflow-hidden">
                    <div class="h-full rounded-full transition-all duration-300"
                         :class="parseFloat(g.scoreAvg)/scoreScale >= 0.8 ? 'bg-emerald-500' : parseFloat(g.scoreAvg)/scoreScale >= 0.5 ? 'bg-amber-400' : 'bg-red-400'"
                         :style="`width: ${Math.min(100,(parseFloat(g.scoreAvg)/scoreScale)*100)}%`"></div>
                  </div>
                  <span class="text-xs font-bold" :class="scoreColor(g.scoreAvg)">{{ ((parseFloat(g.scoreAvg)/scoreScale)*100).toFixed(0) }}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- ── STEP 4: Annual Scoring ── -->
        <div v-show="activeStep === 4" class="space-y-4">
          <p class="text-xs text-surface-500">
            Review the annual KPI score averaged across all quarters.
          </p>

          <div class="rounded-xl overflow-hidden border border-surface-200 dark:border-surface-700">
            <div class="px-4 py-3" style="background: linear-gradient(135deg, #123C3F 0%, #1a4f4f 100%);">
              <span class="text-sm font-bold text-white">{{ t('Annual Performance Summary') }}</span>
            </div>

            <table class="w-full border-collapse">
              <thead>
                <tr class="bg-surface-50 dark:bg-surface-900 border-b border-surface-100 dark:border-surface-700">
                  <th class="py-2.5 px-4 text-left text-xs font-semibold text-surface-500 uppercase tracking-wide">Period</th>
                  <th class="py-2.5 px-4 text-center text-xs font-semibold text-surface-500 uppercase tracking-wide">Score</th>
                  <th class="py-2.5 px-4 text-right text-xs font-semibold text-surface-500 uppercase tracking-wide">% of Max</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(g, idx) in scoringGroups" :key="g.id"
                    class="border-b border-surface-100 dark:border-surface-700 last:border-0"
                    :class="idx % 2 === 0 ? 'bg-white dark:bg-surface-900' : 'bg-surface-50/50 dark:bg-surface-800/40'">
                  <td class="py-3 px-4">
                    <div class="flex items-center gap-2">
                      <div class="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                           style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%);">
                        {{ g.short }}
                      </div>
                      <span class="text-sm text-surface-700 dark:text-surface-200 font-medium">{{ g.label }}</span>
                    </div>
                  </td>
                  <td class="py-3 px-4 text-center">
                    <span class="text-base font-bold" :class="scoreColor(g.scoreAvg)">{{ g.scoreAvg }}</span>
                    <span class="text-xs text-surface-400 ml-1">/ {{ scoreScale }}</span>
                  </td>
                  <td class="py-3 px-4 text-right">
                    <span class="text-sm font-bold" :class="g.scoreAvg !== '—' ? 'text-indigo-600 dark:text-indigo-400' : 'text-surface-400'">
                      {{ g.scoreAvg !== '—' ? ((parseFloat(g.scoreAvg) / scoreScale) * 100).toFixed(1) + '%' : '—' }}
                    </span>
                  </td>
                </tr>
              </tbody>
              <tfoot>
                <tr style="background: linear-gradient(135deg, #1a4f4f 0%, #6FCE74 100%);">
                  <td colspan="2" class="py-4 px-4 text-sm font-bold text-white">
                    <div class="flex items-center gap-2">
                      <i class="pi pi-star-fill text-yellow-300 text-base"></i>
                      {{ t('Annual KPI Score') }}
                    </div>
                  </td>
                  <td class="py-4 px-4 text-right">
                    <div class="inline-flex items-end gap-1">
                      <span class="text-2xl font-black text-white">{{ annualScore }}</span>
                      <span class="text-sm text-white/60 mb-0.5">/ {{ scoreScale }}</span>
                    </div>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          <!-- Score Legend -->
          <div class="flex items-center gap-3 p-3 rounded-xl bg-surface-50 dark:bg-surface-800 border border-surface-100 dark:border-surface-700">
            <span class="text-xs text-surface-500 font-semibold flex-shrink-0">{{ t('Score Guide:') }}</span>
            <div class="flex items-center gap-4 text-xs">
              <div class="flex items-center gap-1.5">
                <div class="w-3 h-3 rounded-full bg-red-400"></div>
                <span class="text-surface-500">{{ t('< 50% · Poor') }}</span>
              </div>
              <div class="flex items-center gap-1.5">
                <div class="w-3 h-3 rounded-full bg-amber-400"></div>
                <span class="text-surface-500">{{ t('50–80% · Fair') }}</span>
              </div>
              <div class="flex items-center gap-1.5">
                <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                <span class="text-surface-500">{{ t('> 80% · Good') }}</span>
              </div>
            </div>
          </div>
        </div>

      </div><!-- end scrollable -->

      <!-- ── Bottom Navigation ── -->
      <div class="flex-shrink-0 px-6 py-4 border-t border-surface-100 dark:border-surface-700 bg-surface-50/50 dark:bg-surface-900/50">
        <div class="flex items-center justify-between">
          <!-- Left: summary badge -->
          <div class="text-xs text-surface-400">
            <transition name="fade" mode="out-in">
              <span v-if="form.kpi_type && form.measurement_frequency" :key="form.kpi_type + form.measurement_frequency">
                <span class="font-semibold" :style="`color: ${KPI_TYPES.find(tp=>tp.value===form.kpi_type)?.color}`">
                  {{ KPI_TYPES.find(tp=>tp.value===form.kpi_type)?.label }}
                </span>
                <span class="mx-1">·</span>
                <span>{{ currentFrequency?.label }}</span>
                <span class="mx-1">·</span>
                <span>{{ form.periodTargets.length }} periods</span>
              </span>
            </transition>
          </div>

          <!-- Right: nav buttons -->
          <div class="flex items-center gap-2">
            <Button v-if="activeStep > (measurementsOnly ? 2 : 0)"
                    :label="t('Back')"
                    icon="pi pi-chevron-left"
                    severity="secondary"
                    outlined
                    size="small"
                    @click="goBackStep" />
            <template v-if="!viewOnly">
              <Button v-if="activeStep < STEPS.length - 1"
                      :label="t('Next')"
                      icon="pi pi-chevron-right"
                      iconPos="right"
                      size="small"
                      :disabled="activeStep === 0 && perspectiveWeightExhausted"
                      @click="nextStep"
                      style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%); border: none; color: #fff;" />
              <Button v-else
                      :label="isEdit ? t('Save Changes') : t('Create KPI')"
                      icon="pi pi-check"
                      @click="handleSubmit"
                      style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); border: none; color: #fff;" />
            </template>
            <template v-else>
              <Button v-if="activeStep < STEPS.length - 1"
                      :label="t('Next')"
                      icon="pi pi-chevron-right"
                      iconPos="right"
                      size="small"
                      @click="nextStep"
                      style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%); border: none; color: #fff;" />
              <Button v-else
                      :label="t('Close')"
                      severity="secondary"
                      outlined
                      size="small"
                      @click="closeDialog" />
            </template>
          </div>
        </div>
      </div>

    </div>

    <!-- empty footer to hide PrimeVue's default -->
    <template #footer></template>
  </Dialog>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { SaudiRiyal } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'
import { getObjectivesByUnit, getEffectivePerspective, PERSPECTIVES, getUsedKpiWeightForObjective, listKpiAttachments, deleteKpiAttachment } from '@/service/bscStore'
import { translatePerspective } from '@/utils/perspectiveLabels.js'
import { useBscEditingPermissions } from '@/composables/useBscEditingPermissions'

const props = defineProps({
  visible:            { type: Boolean, default: false },
  unit:               { type: Object,  default: null },
  kpi:                { type: Object,  default: null },
  scoreScale:         { type: Number,  default: 5 },
  defaultObjectiveId: { type: [String, Number], default: null },
  /** When true, only steps for period actuals / scores are shown (Update KPI tab). */
  measurementsOnly:   { type: Boolean, default: false },
})
const emit = defineEmits(['update:visible', 'submit'])

const { t } = useI18n()
const { isCoordinator, canUploadAttachments } = useBscEditingPermissions()
const isEdit = computed(() => !!props.kpi)

// ── Attachments (Supporting Documents) ──
const pendingFiles = ref([])        // files chosen but not yet uploaded (uploaded on save)
const existingAttachments = ref([]) // already-uploaded attachments from server

function onFilesPicked(evt) {
  const files = Array.from(evt.target.files || [])
  pendingFiles.value.push(...files)
  evt.target.value = '' // reset input so same file can be re-added
}

function removePendingFile(idx) {
  pendingFiles.value.splice(idx, 1)
}

async function removeExistingAttachment(att) {
  try {
    await deleteKpiAttachment(props.kpi?.id, att.id)
    existingAttachments.value = existingAttachments.value.filter(a => a.id !== att.id)
  } catch (_) { /* ignore */ }
}

async function loadExistingAttachments(kpiId) {
  if (!kpiId || !props.measurementsOnly) return
  try {
    existingAttachments.value = await listKpiAttachments(kpiId)
  } catch (_) {
    existingAttachments.value = []
  }
}

/** Approved KPI flow on Update tab — users enter actuals only; targets stay from the signed-off definition. */
const measurementsActualsOnly = computed(() => props.measurementsOnly && !!props.kpi)
const submitted = ref(false)
const activeStep = ref(0)

/** Definition or measurements workflow locked — browse steps but cannot edit fields or save */
const viewOnly = computed(() => {
  if (!props.kpi) return false
  if (props.measurementsOnly) {
    const ms = props.kpi.measurements_status ?? 'approved'
    if (ms === 'pending') return true
    if (['draft', 'rejected'].includes(ms)) return false
    return !isCoordinator.value
  }
  const ds = props.kpi.status ?? 'approved'
  if (ds === 'pending') return true
  if (['draft', 'rejected'].includes(ds)) return false
  return !isCoordinator.value
})

const dialogTitle = computed(() => {
  if (!props.kpi) return props.measurementsOnly ? t('Update KPI') : t('New KPI')
  if (viewOnly.value) return props.measurementsOnly ? t('View measurements') : t('View KPI')
  return props.measurementsOnly ? t('Update KPI') : t('Edit KPI')
})

function closeDialog() {
  emit('update:visible', false)
}

// ── Per-step validation errors ──
const errors = computed(() => {
  const f = form.value
  const e = { step0: [], step1: [], step2: [], step3: [] }
  // Step 0
  if (!f.name?.trim())    e.step0.push('KPI name is required.')
  if (!f.objectiveId)     e.step0.push('Linked objective is required.')
  // Block step advance when this objective's 100% KPI weight budget is already used
  if (f.objectiveId && remainingPerspectiveWeight.value <= 0) {
    e.step0.push(t('No remaining weight on this objective. Reduce another KPI\'s weight or choose another objective.'))
  }
  if (f.objectiveId && f.weight != null) {
    const rem = remainingPerspectiveWeight.value
    if (f.weight < 0)    e.step0.push(t('Weight cannot be negative.'))
    else if (f.weight > rem) e.step0.push(
      t('KPI weight ({w}%) exceeds remaining weight on this objective ({rem}%).', {
        w: f.weight, rem: fmt(rem)
      })
    )
  }
  // Step 1
  if (!f.final_target && f.final_target !== 0) e.step1.push('Annual target is required.')
  if (f.baseline != null && f.final_target != null && f.kpi_type !== 'lower_is_better' && f.baseline > f.final_target)
    e.step1.push('Baseline cannot exceed the annual target.')
  if (f.baseline != null && f.final_target != null && f.kpi_type === 'lower_is_better' && f.baseline < f.final_target)
    e.step1.push('For "Lower is Better" KPIs, baseline should be higher than (or equal to) the target.')
  // Step 2 — period targets must sum exactly to the annual target (definition workflow only)
  if (!measurementsActualsOnly.value) {
    const periodSum = (f.periodTargets || []).reduce((s, p) => s + (Number(p.target) || 0), 0)
    if (f.periodTargets?.every(p => p.target == null)) {
      e.step2.push(t('Enter at least one period target.'))
    } else if (f.final_target != null) {
      if (periodSum > Number(f.final_target)) {
        e.step2.push(
          t('Period targets sum ({sum}) exceeds the annual target ({target}). Reduce some periods.', {
            sum:    fmt(periodSum),
            target: fmt(f.final_target)
          })
        )
      } else if (Math.abs(periodSum - Number(f.final_target)) > 0.0001) {
        e.step2.push(
          t('Period targets must add up to the annual target. Remaining: {remaining}.', {
            remaining: fmt(Number(f.final_target) - periodSum)
          })
        )
      }
    }
  }
  // Step 3 — scores are auto-calculated; no manual entry required
  return e
})

const isCurrency = computed(() => form.value?.unit_of_measurement === 'Currency')

// ── Step config (reactive via computed to stay in sync with locale) ──
const STEP_BASES = computed(() => [
  { label: t('Basic Information'),   short: t('Basic'),    desc: t('Name, description and linked objective') },
  { label: t('KPI Type & Settings'), short: t('Settings'), desc: t('KPI type, frequency, targets and measurement') },
  { label: t('Period Targets'),      short: t('Targets'),  desc: t('Per-period target and actual values') },
  null,
  { label: t('Annual Summary'),      short: t('Summary'),  desc: t('Final annual KPI score overview') }
])

const KPI_TYPES = computed(() => [
  { value: 'higher_is_better', label: t('Higher is Better'), hint: t('More = better performance'), icon: 'pi pi-arrow-up',   color: '#10b981' },
  { value: 'lower_is_better',  label: t('Lower is Better'),  hint: t('Less = better performance'), icon: 'pi pi-arrow-down', color: '#f59e0b' },
  { value: 'milestone',        label: t('Milestone'),         hint: t('Achieved / Not Achieved'),   icon: 'pi pi-flag',       color: '#8b5cf6' }
])

const FREQUENCIES = computed(() => [
  { value: 'Monthly',     label: t('Monthly'),     icon: 'pi pi-calendar',       periods: 12 },
  { value: 'Quarterly',   label: t('Quarterly'),   icon: 'pi pi-calendar-plus',  periods: 4  },
  { value: 'Semi-Annual', label: t('Semi-Annual'), icon: 'pi pi-calendar-times', periods: 2  },
  { value: 'Annual',      label: t('Annual'),      icon: 'pi pi-calendar-minus', periods: 1  }
])

const UOM_OPTIONS = ['Percentage', 'Number', 'Currency', 'Days', 'Count', 'Ratio']
const MONTH_NAMES = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

// ── Builders ──
function buildPeriods(freq) {
  if (freq === 'Monthly')     return MONTH_NAMES.map((m, i) => ({ period: `m${i+1}`, label: m,       target: null, actual: null }))
  if (freq === 'Quarterly')   return [1,2,3,4].map(q => ({ period: `q${q}`, label: `Q${q}`,          target: null, actual: null }))
  if (freq === 'Semi-Annual') return [1,2].map(h    => ({ period: `h${h}`, label: `H${h}`,           target: null, actual: null }))
  return [{ period: 'annual', label: 'Annual', target: null, actual: null }]
}

function buildQuarterScores() {
  const obj = {}
  ;[1,2,3,4].forEach(q => {
    [(q-1)*3+1, (q-1)*3+2, q*3].forEach(m => { obj[`q${q}_m${m}`] = null })
    obj[`q${q}_q${q}`]               = null
    obj[`q${q}_h${q <= 2 ? 1 : 2}`] = null
    obj[`q${q}_annual`]              = null
  })
  return obj
}

function buildAnnualWeights() { return { q1: 25, q2: 25, q3: 25, q4: 25 } }

const blank = () => ({
  name:                  '',
  description:           '',
  objectiveId:           props.defaultObjectiveId || null,
  kpi_type:              'higher_is_better',
  measurement_frequency: 'Quarterly',
  unit_of_measurement:   'Number',
  weight:                null,
  baseline:              null,
  final_target:          null,
  periodTargets:         buildPeriods('Quarterly'),
  quarterScores:         buildQuarterScores()
})

const form = ref(blank())

// ── Dynamic step labels ──
const SCORING_META = computed(() => ({
  Monthly:       { label: t('Monthly Scoring'),    short: t('Scoring'), desc: t('Score each month, grouped by quarter') },
  Quarterly:     { label: t('Quarterly Scoring'),  short: t('Scoring'), desc: t('Score each quarter') },
  'Semi-Annual': { label: t('Half-Year Scoring'),  short: t('Scoring'), desc: t('Score each half-year period (H1 & H2)') },
  Annual:        { label: t('Annual Scoring'),     short: t('Scoring'), desc: t('Score the single annual period') }
}))
const STEPS = computed(() => {
  const meta = SCORING_META.value[form.value?.measurement_frequency] || SCORING_META.value.Quarterly
  return STEP_BASES.value.map((s, i) => i === 3 ? meta : s)
})

// Auto-fill weight with remaining perspective budget when objective is selected (new KPI only)
watch(() => form.value?.objectiveId, (newId, oldId) => {
  if (!newId || !form.value) return
  // Only auto-fill when the user just picked an objective and weight is still blank
  if (newId !== oldId && form.value.weight == null && remainingPerspectiveWeight.value > 0) {
    form.value.weight = remainingPerspectiveWeight.value
  }
})

watch(() => [props.visible, props.kpi, props.defaultObjectiveId, props.measurementsOnly], () => {
  if (!props.visible) return
  submitted.value = false
  pendingFiles.value = []
  activeStep.value = props.measurementsOnly && props.kpi ? 2 : 0
  loadExistingAttachments(props.kpi?.id)
  if (props.kpi) {
    // Resolve period targets: handle both camelCase (store) and snake_case (raw API),
    // deep-clone each item so edits don't mutate the store, and fall back to
    // fresh periods only when genuinely missing (not just an empty array from no-save).
    const freq = props.kpi.measurement_frequency || 'Quarterly'
    const rawPeriods = props.kpi.periodTargets ?? props.kpi.period_targets ?? null
    const hasPeriods = Array.isArray(rawPeriods) && rawPeriods.length > 0

    const periodTargets = hasPeriods
      ? rawPeriods.map(p => ({
          period: p.period,
          label:  p.label,
          target: p.target != null ? Number(p.target) : null,
          actual: p.actual != null ? Number(p.actual) : null,
        }))
      : buildPeriods(freq)

    const rawScores = props.kpi.quarterScores ?? props.kpi.quarter_scores ?? null
    const quarterScores = rawScores && typeof rawScores === 'object' && Object.keys(rawScores).length > 0
      ? { ...rawScores }
      : buildQuarterScores()

    form.value = {
      ...blank(),
      ...props.kpi,
      objectiveId:  props.kpi.objectiveId ?? props.kpi.bsc_objective_id ?? null,
      periodTargets,
      quarterScores,
    }
  } else {
    const f = blank()
    f.objectiveId = props.defaultObjectiveId || null
    form.value = f
  }
}, { immediate: true, deep: false })

// ── Step logic ──
function stepDone(i) {
  if (i === 0) return errors.value.step0.length === 0
  if (i === 1) return errors.value.step1.length === 0 && !!(form.value.kpi_type && form.value.measurement_frequency && form.value.final_target != null)
  if (i === 2) return form.value.periodTargets.some(p => p.target != null)
  if (i === 3) return Object.values(form.value.quarterScores).some(v => v != null)
  return false
}

function goStep(i) {
  if (props.measurementsOnly && i < 2) return
  activeStep.value = i
}

function goBackStep() {
  if (props.measurementsOnly) {
    activeStep.value = Math.max(2, activeStep.value - 1)
  } else {
    activeStep.value--
  }
}

function nextStep() {
  if (viewOnly.value) {
    submitted.value = false
    if (activeStep.value < STEPS.value.length - 1) activeStep.value++
    return
  }
  submitted.value = true
  if (activeStep.value === 0 && errors.value.step0.length) return
  if (activeStep.value === 1 && errors.value.step1.length) return
  if (activeStep.value === 2 && errors.value.step2.length) return
  submitted.value = false
  activeStep.value++
}

// ── Frequency ──
function onFrequencyChange(freq) {
  if (freq === form.value.measurement_frequency) return  // no change — don't reset periods
  form.value.measurement_frequency = freq
  form.value.periodTargets = buildPeriods(freq)
}

const currentFrequency = computed(() =>
  FREQUENCIES.value.find(f => f.value === form.value?.measurement_frequency)
)

// ── Objectives / Perspective ──
/**
 * Dropdown labels: objective name + KPI weights summed **for that objective only**
 * (perspective budget logic below still uses the shared pool).
 */
const objectiveOptions = computed(() => {
  if (!props.unit) return []
  const excludeKpiId = props.kpi?.id ?? null
  return getObjectivesByUnit(props.unit.id).map((o) => {
    const usedByKpis = Math.min(100, Math.max(0, getUsedKpiWeightForObjective(o.id, excludeKpiId)))
    return {
      label: `${o.name} (${fmt(usedByKpis)}% ${t('used by KPIs')})`,
      value: o.id,
    }
  })
})

const linkedPerspective = computed(() => {
  if (!form.value?.objectiveId || !props.unit) return null
  const obj = getObjectivesByUnit(props.unit.id).find(o => o.id === form.value.objectiveId)
  if (!obj) return null
  const persp = getEffectivePerspective(obj)
  return PERSPECTIVES.find(p => p.value === persp) || null
})

/** KPI weights already on the linked objective only (matches dropdown “% used by KPIs”). */
const usedPerspectiveWeight = computed(() => {
  if (!form.value?.objectiveId) return 0
  return getUsedKpiWeightForObjective(form.value.objectiveId, props.kpi?.id ?? null)
})

// Remaining budget for this KPI on that objective (max 100% per objective)
const remainingPerspectiveWeight = computed(() =>
  Math.max(0, 100 - usedPerspectiveWeight.value)
)

/** True when the linked objective has no KPI weight left — blocks Next / submit */
const perspectiveWeightExhausted = computed(() =>
  !!(form.value?.objectiveId && remainingPerspectiveWeight.value <= 0)
)

// ── Quarter helpers ──
function quarterRows(q) {
  const freq = form.value.measurement_frequency
  if (freq === 'Monthly')     return [(q-1)*3, (q-1)*3+1, q*3-1].map(i => form.value.periodTargets[i]).filter(Boolean)
  if (freq === 'Quarterly')   return form.value.periodTargets.filter(p => p.period === `q${q}`)
  if (freq === 'Semi-Annual') {
    if (q === 1) return [form.value.periodTargets[0]].filter(Boolean)
    if (q === 3) return [form.value.periodTargets[1]].filter(Boolean)
    return []
  }
  return q === 4 ? form.value.periodTargets : []
}

// ── Scoring Methodology ────────────────────────────────────────────────────
const SCORE_THRESHOLDS_5 = [
  { score: 1, pct: 0.75, label: '-25%' },
  { score: 2, pct: 0.90, label: '-10%' },
  { score: 3, pct: 1.00, label: 'Target' },
  { score: 4, pct: 1.15, label: '+15%' },
  { score: 5, pct: 1.30, label: '+30%' }
]
const SCORE_THRESHOLDS_4 = [
  { score: 1, pct: 0.70, label: '-30%' },
  { score: 2, pct: 0.90, label: '-10%' },
  { score: 3, pct: 1.00, label: 'Target' },
  { score: 4, pct: 1.25, label: '+25%' }
]

const scoreThresholds = computed(() =>
  props.scoreScale === 4 ? SCORE_THRESHOLDS_4 : SCORE_THRESHOLDS_5
)

function calcScoreFromActual(actual, target) {
  if (actual == null || !target) return null
  const thresholds = scoreThresholds.value
  const kpiType = form.value.kpi_type

  if (kpiType === 'milestone') {
    return actual >= target ? thresholds[thresholds.length - 1].score : thresholds[0].score
  }

  const ratio = actual / target
  if (kpiType === 'lower_is_better') {
    // Invert: lower actual relative to target = higher score
    // ratio=1 = at target (score 3 for 5-scale), ratio<1 = better, ratio>1 = worse
    let score = thresholds[thresholds.length - 1].score
    for (const t of [...thresholds].reverse()) {
      const invertedPct = 2 - t.pct // mirrors the threshold around 1.0
      if (ratio >= invertedPct) { score = t.score; break }
    }
    return score
  }

  // Higher is better (default)
  let score = thresholds[0].score
  for (const t of thresholds) {
    if (ratio >= t.pct) score = t.score
  }
  return score
}

function autoFillScores() {
  const freq = form.value.measurement_frequency
  const pts = form.value.periodTargets
  if (freq === 'Quarterly') {
    pts.forEach((p, i) => {
      const q = i + 1
      const s = calcScoreFromActual(p.actual, p.target)
      if (s != null) form.value.quarterScores[`q${q}_q${q}`] = s
    })
  } else if (freq === 'Monthly') {
    pts.forEach((p, i) => {
      const q = Math.floor(i / 3) + 1
      const m = i + 1
      const s = calcScoreFromActual(p.actual, p.target)
      if (s != null) form.value.quarterScores[`q${q}_m${m}`] = s
    })
  } else if (freq === 'Semi-Annual') {
    const s0 = calcScoreFromActual(pts[0]?.actual, pts[0]?.target)
    const s1 = calcScoreFromActual(pts[1]?.actual, pts[1]?.target)
    if (s0 != null) form.value.quarterScores['q1_h1'] = s0
    if (s1 != null) form.value.quarterScores['q3_h2'] = s1
  } else if (freq === 'Annual') {
    const s = calcScoreFromActual(pts[0]?.actual, pts[0]?.target)
    if (s != null) form.value.quarterScores['q4_annual'] = s
  }
}

// ── Helpers ────────────────────────────────────────────────────────────────
function fmt(n) {
  if (n == null || isNaN(n)) return '—'
  return Number(n).toLocaleString(undefined, { maximumFractionDigits: 2 })
}

function qAvg(q) {
  const freq = form.value.measurement_frequency
  if (freq === 'Quarterly') {
    const s = form.value.quarterScores[`q${q}_q${q}`]
    return s != null ? s.toFixed(2) : '—'
  }
  if (freq === 'Annual') {
    const s = form.value.quarterScores['q4_annual']
    return q === 4 && s != null ? s.toFixed(2) : '—'
  }
  if (freq === 'Semi-Annual') {
    const key = q <= 2 ? 'q1_h1' : 'q3_h2'
    const s = form.value.quarterScores[key]
    return (q === 1 || q === 3) && s != null ? s.toFixed(2) : '—'
  }
  const vals = [(q-1)*3+1, (q-1)*3+2, q*3]
    .map(m => form.value.quarterScores[`q${q}_m${m}`])
    .filter(v => v != null)
  return vals.length ? (vals.reduce((a,b) => a+b, 0) / vals.length).toFixed(2) : '—'
}

function weightedScore(q) {
  const score = parseFloat(qAvg(q))
  if (isNaN(score)) return '—'
  return score.toFixed(2)
}

// ── Scoring groups: frequency-adaptive cards for Step 3 & Step 4 ──
const scoringGroups = computed(() => {
  const freq = form.value?.measurement_frequency
  const fmtS = v => (v != null ? parseFloat(v).toFixed(2) : '—')

  // Helper: avg score of an array of periodTarget rows
  const avgOf = rows => {
    const scores = rows.map(r => calcScoreFromActual(r.actual, r.target)).filter(v => v != null)
    return scores.length ? fmtS(scores.reduce((a, b) => a + b, 0) / scores.length) : '—'
  }

  if (freq === 'Monthly' || freq === 'Quarterly') {
    return [1,2,3,4].map(q => {
      const rows = quarterRows(q)
      return {
        id: String(q), label: `Quarter ${q}`, short: `Q${q}`,
        type: 'quarters', qIndex: q,
        scoreAvg: avgOf(rows),
        rows
      }
    })
  }
  if (freq === 'Semi-Annual') {
    const r1 = (form.value?.periodTargets || []).slice(0, 1)
    const r2 = (form.value?.periodTargets || []).slice(1, 2)
    return [
      { id: 'h1', label: 'First Half',  short: 'H1', type: 'direct', scoreAvg: avgOf(r1), rows: r1 },
      { id: 'h2', label: 'Second Half', short: 'H2', type: 'direct', scoreAvg: avgOf(r2), rows: r2 }
    ]
  }
  // Annual
  const rows = form.value?.periodTargets || []
  return [{
    id: 'annual', label: 'Annual', short: 'Annual', type: 'direct',
    scoreAvg: avgOf(rows),
    rows
  }]
})

const annualScore = computed(() => {
  const scores = scoringGroups.value.map(g => parseFloat(g.scoreAvg)).filter(v => !isNaN(v))
  return scores.length ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(2) : '—'
})

const annualTargetSum = computed(() =>
  (form.value.periodTargets || []).reduce((s, p) => s + (Number(p.target) || 0), 0)
)
const annualActualSum = computed(() =>
  (form.value.periodTargets || []).reduce((s, p) => s + (Number(p.actual) || 0), 0)
)

// 'equal' | 'under' | 'over' — drives live color feedback on Step 2
const periodTargetStatus = computed(() => {
  const target = Number(form.value?.final_target)
  if (!target) return 'under'
  const diff = annualTargetSum.value - target
  if (Math.abs(diff) < 0.0001) return 'equal'
  return diff > 0 ? 'over' : 'under'
})

// ── Formatters ──
function vsTargetPct(p) {
  if (!p.target || p.actual == null) return '—'
  return ((p.actual / p.target) * 100).toFixed(1) + '%'
}

function vsTargetColor(p) {
  if (!p.target || p.actual == null) return 'text-surface-400'
  const ratio = p.actual / p.target
  const good = form.value.kpi_type === 'lower_is_better' ? ratio <= 1 : ratio >= 1
  return good ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'
}

function scoreColor(val) {
  if (val === '—') return 'text-surface-400'
  const ratio = parseFloat(val) / props.scoreScale
  if (ratio >= 0.8) return 'text-emerald-600 dark:text-emerald-400'
  if (ratio >= 0.5) return 'text-amber-500 dark:text-amber-400'
  return 'text-red-500 dark:text-red-400'
}

// ── Submit ──
const handleSubmit = () => {
  const defSt = props.kpi?.status || ''
  if (!props.measurementsOnly) {
    if (defSt === 'pending') return
    if (defSt === 'approved' && viewOnly.value) return
  }
  if (props.measurementsOnly && props.kpi) {
    const ms = props.kpi.measurements_status ?? 'approved'
    if (ms === 'pending') return
    if (ms === 'approved' && viewOnly.value) return
  }
  submitted.value = true
  if (errors.value.step0.length || errors.value.step1.length || errors.value.step2.length) return
  const files = [...pendingFiles.value]
  emit('submit', {
    ...form.value,
    unitId:     props.unit?.id,
    scoreScale: props.scoreScale,
    score:      annualScore.value === '—' ? null : parseFloat(annualScore.value)
  }, files)
  submitted.value = false
  emit('update:visible', false)
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
