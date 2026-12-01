<template>
  <div class="rounded-2xl bg-white dark:bg-surface-900 shadow-sm border border-surface-100 dark:border-surface-700/60">

    <!-- ── Card Header ──────────────────────────────────────────────── -->
    <div class="flex items-center justify-between px-6 py-4 border-b border-surface-100 dark:border-surface-700/60">
      <div class="flex items-center gap-3">
        <div class="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
             style="background:linear-gradient(135deg,#1a4f4f 0%,#6FCE74 100%)">
          <i class="pi pi-chart-line text-white text-sm"></i>
        </div>
        <div>
          <h2 class="text-base font-bold text-surface-900 dark:text-white leading-tight">{{ t('KPIs') }}</h2>
          <p v-if="loading" class="text-[11px] text-surface-500 dark:text-surface-400 mt-0.5">
            <Skeleton height="11px" width="11rem" borderRadius="4px" />
          </p>
          <p v-else class="text-[11px] text-surface-500 dark:text-surface-400 mt-0.5 flex flex-wrap items-center gap-x-1 gap-y-0.5">
            {{ t('Score scale') }}:
            <span class="font-semibold text-indigo-500 dark:text-indigo-400">/ {{ scoreScale }}</span>
            <span class="mx-0.5 opacity-40">·</span>
            <span class="font-medium text-surface-600 dark:text-surface-300">{{ filteredSortedKpis.length }} {{ t('KPIs') }}</span>
            <span v-if="statusFilter !== 'all'" class="text-surface-400 dark:text-surface-500">({{ allKpis.length }} {{ t('total') }})</span>
            <template v-if="filteredSortedKpis.length">
              <span class="opacity-40">·</span>
              <span>{{ t('Unit score') }}:</span>
              <span
                v-if="unitAggregateScore != null"
                class="font-semibold tabular-nums text-teal-600 dark:text-teal-400"
                v-tooltip.bottom="t('Average of perspective scores (each perspective uses the average of its KPI scores).')"
              >
                {{ formatAvgScore(unitAggregateScore) }}
              </span>
              <span v-else class="text-surface-400 dark:text-surface-500">—</span>
            </template>
          </p>
        </div>
      </div>
      <Button
        v-if="canAddKpi"
        :label="t('Add KPI')"
        icon="pi pi-plus"
        size="small"
        @click="openAdd"
        :disabled="loading || !hasObjectives || !isBscApproved || !hasApprovedObjectives"
        class="font-semibold"
        style="background:linear-gradient(135deg,#6FCE74 0%,#2c8f6a 100%);border:none;color:#fff;box-shadow:0 2px 8px rgba(111, 206, 116,.35)"
      />
    </div>

    <div v-if="hasObjectives && !isBscApproved" class="mx-6 mt-4 rounded-xl border border-amber-200 bg-amber-50 dark:bg-amber-950/30 px-4 py-3 text-sm text-amber-900 dark:text-amber-100">
      <i class="pi pi-info-circle me-2 opacity-80"></i>{{ t('This Balanced Scorecard is not approved yet. Objectives and KPIs can be added after approval.') }}
    </div>

    <div v-else-if="hasObjectives && !hasApprovedObjectives && isBscApproved" class="mx-6 mt-4 rounded-xl border border-amber-200 bg-amber-50 dark:bg-amber-950/30 px-4 py-3 text-sm text-amber-900 dark:text-amber-100">
      <i class="pi pi-info-circle me-2 opacity-80"></i>{{ t('Approve objectives before adding KPIs. KPIs link only to approved objectives.') }}
    </div>

    <!-- ── Loading ───────────────────────────────────────────────────── -->
    <div v-if="loading" class="px-4 sm:px-6 py-8 border-t border-surface-100 dark:border-surface-700/60 space-y-4">
      <div class="flex flex-wrap items-center gap-3 animate-pulse">
        <Skeleton height="2rem" width="10rem" borderRadius="6px" />
        <Skeleton height="2rem" width="12rem" borderRadius="6px" />
      </div>
      <div class="rounded-xl border border-surface-100 dark:border-surface-700 overflow-hidden">
        <div class="flex gap-2 px-3 py-2.5 bg-slate-50 dark:bg-slate-900/80 border-b border-slate-100 dark:border-slate-700">
          <Skeleton v-for="c in 6" :key="'sk-h-' + c" height="12px" class="flex-1 min-w-0" borderRadius="4px" />
        </div>
        <div class="divide-y divide-surface-100 dark:divide-surface-800">
          <div v-for="r in 8" :key="'sk-r-' + r" class="flex items-center gap-3 px-3 py-3">
            <Skeleton height="14px" class="flex-[2]" borderRadius="4px" />
            <Skeleton height="14px" width="2rem" borderRadius="4px" />
            <Skeleton height="14px" class="flex-1 min-w-[4rem]" borderRadius="4px" />
            <Skeleton height="22px" width="4.5rem" borderRadius="6px" />
            <Skeleton height="28px" width="28px" shape="circle" />
          </div>
        </div>
      </div>
    </div>

    <!-- ── No objectives state ──────────────────────────────────────── -->
    <div v-else-if="!hasObjectives" class="py-14 text-center px-6">
      <div class="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4 bg-amber-50 dark:bg-amber-900/20">
        <i class="pi pi-exclamation-triangle text-amber-500 text-2xl"></i>
      </div>
      <h3 class="text-sm font-bold text-surface-800 dark:text-surface-100 mb-1">{{ t('Define an Objective First') }}</h3>
      <p class="text-xs text-surface-500 dark:text-surface-400 max-w-sm mx-auto">
        {{ t('Each KPI must be linked to an objective. Switch to the Objectives tab to add one.') }}
      </p>
    </div>

    <!-- ── Empty state ──────────────────────────────────────────────── -->
    <div v-else-if="allKpis.length === 0" class="py-14 text-center px-6">
      <div class="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4"
           style="background:linear-gradient(135deg,#6FCE74 0%,#2c8f6a 100%)">
        <i class="pi pi-chart-line text-white text-2xl"></i>
      </div>
      <h3 class="text-sm font-bold text-surface-800 dark:text-surface-100 mb-1">{{ t('No KPIs yet') }}</h3>
      <p class="text-xs text-surface-500 dark:text-surface-400 mb-4">{{ t('Add the first KPI to start tracking performance.') }}</p>
      <Button
        v-if="canAddKpi"
        :label="t('Add First KPI')"
        icon="pi pi-plus"
        size="small"
        @click="openAdd"
        :disabled="!isBscApproved || !hasApprovedObjectives"
        style="background:linear-gradient(135deg,#6FCE74 0%,#2c8f6a 100%);border:none;color:#fff;"
      />
    </div>

    <div v-else-if="filteredSortedKpis.length === 0" class="py-14 text-center px-6 border-t border-surface-100 dark:border-surface-700/60">
      <div class="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4 bg-surface-100 dark:bg-surface-800">
        <i class="pi pi-filter-slash text-surface-400 text-2xl"></i>
      </div>
      <h3 class="text-sm font-bold text-surface-800 dark:text-surface-100 mb-1">{{ t('No rows match filters') }}</h3>
      <p class="text-xs text-surface-500 dark:text-surface-400">{{ t('Try adjusting your search or filter criteria') }}</p>
    </div>

    <!-- ── TreeTable ────────────────────────────────────────────────── -->
    <div v-else class="border-t border-surface-100 dark:border-surface-700/60">
      <div class="flex flex-wrap items-center gap-3 px-4 sm:px-6 py-3 bg-surface-50/80 dark:bg-surface-900/40 border-b border-surface-100 dark:border-surface-700/60">
        <label class="text-[11px] font-semibold text-surface-500 uppercase tracking-wide whitespace-nowrap">{{ t('Filter by status') }}</label>
        <Select
          v-model="statusFilter"
          :options="kpiDefStatusFilterOptions"
          optionLabel="label"
          optionValue="value"
          class="min-w-[10rem] max-w-[14rem]"
          size="small"
        />
        <label class="text-[11px] font-semibold text-surface-500 uppercase tracking-wide whitespace-nowrap ms-2">{{ t('Sort by') }}</label>
        <Select
          v-model="sortBy"
          :options="sortOptions"
          optionLabel="label"
          optionValue="value"
          class="min-w-[11rem] max-w-[16rem]"
          size="small"
        />
      </div>
      <div class="kpi-tree-wrap overflow-x-auto">
      <TreeTable
        :value="treeNodes"
        v-model:expandedKeys="expandedKeys"
        :rowClass="rowClass"
        class="kpi-tree-table"
      >

        <!-- ① Name / Expander ─────────────────────────────────── -->
        <Column expander style="min-width:250px;width:250px">
          <template #header>
            <span class="th-label">{{ t('Perspective / KPI Name') }}</span>
          </template>
          <template #body="{ node }">

            <!-- PERSPECTIVE -->
            <div v-if="node.data.type === 'perspective'" class="flex items-center gap-2">
              <span class="w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0"
                    :style="`background:${node.data.persp.color}20`">
                <PerspectiveIcon
                  :perspective-value="node.data.persp.value"
                  :size="14"
                  :color="node.data.persp.color"
                />
              </span>
              <span class="font-bold text-[13px]" :style="`color:${node.data.persp.color}`">
                {{ translatePerspective(t, node.data.persp) }}
              </span>
              <span class="text-[11px] text-surface-400 dark:text-surface-500 ml-0.5">
                ({{ node.data.kpiCount }})
              </span>
            </div>

            <!-- KPI -->
            <div v-else-if="node.data.type === 'kpi'" class="min-w-0">
              <div class="font-semibold text-[13px] text-surface-900 dark:text-white leading-snug truncate">
                {{ node.data.name }}
              </div>
              <div v-if="node.data.description"
                   class="text-[11px] text-surface-400 dark:text-surface-500 line-clamp-1 mt-0.5">
                {{ node.data.description }}
              </div>
            </div>

            <!-- PERIOD -->
            <div v-else class="flex items-center gap-2 pl-2">
              <span class="w-1.5 h-1.5 rounded-full flex-shrink-0 opacity-70"
                    :style="`background:${node.data.perspColor}`"></span>
              <span class="text-xs text-surface-500 dark:text-surface-400 font-medium">
                {{ node.data.label }}
              </span>
            </div>
          </template>
        </Column>

        <!-- ② # ───────────────────────────────────────────────── -->
        <Column style="width:44px;min-width:44px">
          <template #header>
            <span class="th-label w-full text-center">#</span>
          </template>
          <template #body="{ node }">
            <div class="text-center">
              <span v-if="node.data.type === 'kpi'"
                    class="text-[11px] font-bold text-surface-400 dark:text-surface-500 tabular-nums">
                {{ node.data.idx }}
              </span>
            </div>
          </template>
        </Column>

        <!-- ③ Objective ─────────────────────────────────────────── -->
        <Column style="min-width:145px">
          <template #header>
            <span class="th-label">{{ t('Objective') }}</span>
          </template>
          <template #body="{ node }">
            <span v-if="node.data.type === 'kpi'"
                  class="text-xs font-medium text-indigo-600 dark:text-indigo-400 leading-snug line-clamp-2">
              {{ node.data.objectiveName }}
            </span>
          </template>
        </Column>

        <!-- ④ Type ─────────────────────────────────────────────── -->
        <Column style="min-width:115px">
          <template #header>
            <span class="th-label">{{ t('Type') }}</span>
          </template>
          <template #body="{ node }">
            <span v-if="node.data.type === 'kpi'"
                  class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold"
                  :class="kpiTypeClass(node.data.kpi_type)">
              <i :class="kpiTypeIcon(node.data.kpi_type)" class="text-[10px]"></i>
              {{ kpiTypeLabel(node.data.kpi_type) }}
            </span>
          </template>
        </Column>

        <!-- ⑤ Frequency ──────────────────────────────────────────── -->
        <Column style="min-width:100px">
          <template #header>
            <span class="th-label">{{ t('Freq.') }}</span>
          </template>
          <template #body="{ node }">
            <span v-if="node.data.type === 'kpi'"
                  class="text-xs px-2 py-0.5 rounded-md font-medium
                         bg-slate-100 dark:bg-slate-700/60
                         text-slate-600 dark:text-slate-300">
              {{ node.data.measurement_frequency || '—' }}
            </span>
          </template>
        </Column>

        <!-- ⑥ Weight — right-aligned ────────────────────────────── -->
        <Column style="min-width:80px">
          <template #header>
            <span class="th-label w-full justify-end">{{ t('Weight') }}</span>
          </template>
          <template #body="{ node }">
            <!-- Perspective: total used / 100% pill -->
            <div v-if="node.data.type === 'perspective'" class="flex justify-end">
              <span class="text-[11px] px-2 py-0.5 rounded-full font-bold"
                    :style="`background:${node.data.persp.color}18;color:${node.data.persp.color}`">
                {{ node.data.totalWeight.toFixed(0) }}%
              </span>
            </div>
            <!-- KPI: weight -->
            <div v-else-if="node.data.type === 'kpi'" class="text-right">
              <span v-if="node.data.weight != null"
                    class="text-xs font-bold text-amber-600 dark:text-amber-400 tabular-nums">
                {{ node.data.weight }}%
              </span>
              <span v-else class="text-xs text-surface-300 dark:text-surface-600">—</span>
            </div>
          </template>
        </Column>

        <!-- ⑦ Period Target — expanded rows only (per-period targets) ─ -->
        <Column style="min-width:115px">
          <template #header>
            <span class="th-label w-full justify-end">{{ t('Period Target') }}</span>
          </template>
          <template #body="{ node }">
            <!-- KPI row: targets live per expanded period -->
            <div v-if="node.data.type === 'kpi'" class="text-right">
              <span class="text-xs text-surface-400 dark:text-surface-600">—</span>
            </div>
            <!-- Period target -->
            <div v-else-if="node.data.type === 'period'" class="text-right">
              <span v-if="node.data.target != null"
                    class="text-[13px] font-semibold text-surface-700 dark:text-surface-200 tabular-nums">
                {{ formatNum(node.data.target) }}
              </span>
              <span v-else class="text-xs text-surface-300 dark:text-surface-600">—</span>
            </div>
          </template>
        </Column>

        <!-- ⑧ Baseline (KPI); expanded periods show actual here ───────── -->
        <Column style="min-width:115px">
          <template #header>
            <span class="th-label w-full justify-end">{{ t('Baseline') }}</span>
          </template>
          <template #body="{ node }">
            <!-- KPI: baseline -->
            <div v-if="node.data.type === 'kpi'" class="text-right">
              <span v-if="node.data.baseline != null"
                    v-tooltip.bottom="cumActualTooltip(node.data)"
                    class="inline-flex items-center justify-end gap-0.5 text-[13px] font-semibold tabular-nums
                           text-surface-700 dark:text-surface-200">
                <SaudiRiyal v-if="isCurrency(node.data)" :size="12"
                            class="text-amber-500 dark:text-amber-400 flex-shrink-0" />
                {{ formatVal(node.data.baseline, node.data.unit_of_measurement) }}
              </span>
              <span v-else class="text-xs text-surface-300 dark:text-surface-600">—</span>
            </div>
            <!-- Period: actual; line 2 = % vs period target -->
            <div v-else-if="node.data.type === 'period'" class="text-right">
              <div>
                <span :class="node.data.actual != null
                        ? 'text-[13px] font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums'
                        : 'text-xs text-surface-300 dark:text-surface-600'">
                  {{ node.data.actual != null ? formatNum(node.data.actual) : '—' }}
                </span>
              </div>
              <div v-if="periodAchievePct(node.data) != null" class="mt-0.5">
                <span class="text-[10px] font-bold tabular-nums"
                      :class="pctClass(periodAchievePct(node.data))">
                  {{ periodAchievePct(node.data) }}%
                </span>
              </div>
            </div>
          </template>
        </Column>

        <!-- ⑨ Annual Target (KPI); periods keep achievement % ─────────── -->
        <Column style="min-width:115px">
          <template #header>
            <span class="th-label w-full justify-end">{{ t('Annual Target') }}</span>
          </template>
          <template #body="{ node }">
            <template v-if="node.data.type === 'kpi'">
              <div class="text-right">
                <span v-if="node.data.final_target != null"
                      class="inline-flex items-center justify-end gap-0.5 text-[13px] font-bold
                             text-surface-800 dark:text-surface-100 tabular-nums">
                  <SaudiRiyal v-if="isCurrency(node.data)" :size="12"
                              class="text-amber-500 dark:text-amber-400 flex-shrink-0" />
                  {{ formatVal(node.data.final_target, node.data.unit_of_measurement) }}
                </span>
                <span v-else class="text-xs text-surface-300 dark:text-surface-600">—</span>
              </div>
            </template>
            <template v-else-if="node.data.type === 'period'">
              <div class="text-right">
                <span class="text-xs text-surface-400 dark:text-surface-600">—</span>
              </div>
            </template>
          </template>
        </Column>

        <!-- ⑪ Perspective score — dedicated column (visible vs buried in Score) -->
        <Column style="min-width:7.5rem;width:7.5rem">
          <template #header>
            <span class="th-label w-full justify-center cursor-help"
                  v-tooltip.top="t('Average of KPI scores in this perspective')">
              {{ t('Perspective score') }}
            </span>
          </template>
          <template #body="{ node }">
            <div v-if="node.data.type === 'period'" class="flex justify-center text-xs text-surface-400">—</div>
            <div v-else-if="node.data.type === 'perspective' || node.data.type === 'kpi'" class="flex justify-center">
              <div v-if="node.data.perspectiveAggregate != null"
                   v-tooltip.top="t('Average of KPI scores in this perspective')"
                   class="min-w-[2.25rem] h-9 px-1 rounded-full flex items-center justify-center
                          text-[11px] font-bold text-white cursor-help shadow-sm tabular-nums"
                   :style="`background:${aggregateScoreGradient(node.data.perspectiveAggregate)}`">
                {{ formatAvgScore(node.data.perspectiveAggregate) }}
              </div>
              <span v-else class="text-xs text-surface-400 dark:text-surface-600">—</span>
            </div>
          </template>
        </Column>

        <!-- ⑫ Unit score — average of perspective scores -->
        <Column style="min-width:7.5rem;width:7.5rem">
          <template #header>
            <span class="th-label w-full justify-center cursor-help"
                  v-tooltip.bottom="t('Average of perspective scores (each perspective uses the average of its KPI scores).')">
              {{ t('Unit score') }}
            </span>
          </template>
          <template #body="{ node }">
            <div v-if="node.data.type === 'period'" class="flex justify-center text-xs text-surface-400">—</div>
            <div v-else class="flex justify-center">
              <div v-if="unitAggregateScore != null"
                   class="min-w-[2.25rem] h-9 px-1 rounded-full flex items-center justify-center
                          text-[11px] font-bold text-white cursor-help shadow-sm tabular-nums"
                   :style="`background:${aggregateScoreGradient(unitAggregateScore)}`">
                {{ formatAvgScore(unitAggregateScore) }}
              </div>
              <span v-else class="text-xs text-surface-400 dark:text-surface-600">—</span>
            </div>
          </template>
        </Column>

        <!-- ⑬ KPI Score — centered ──────────────────────────────────── -->
        <Column style="min-width:90px;width:90px">
          <template #header>
            <span class="th-label w-full justify-center cursor-help"
                  v-tooltip.top="scoreMethodologyTooltip">
              {{ t('KPI score') }} / {{ scoreScale }}
              <i class="pi pi-info-circle text-[9px] opacity-60 ml-1"></i>
            </span>
          </template>
          <template #body="{ node }">
            <div v-if="node.data.type === 'period'" />
            <div v-else-if="node.data.type === 'perspective'" />
            <div v-else-if="node.data.type === 'kpi'" class="flex justify-center">
              <div v-if="autoScore(node.data) != null"
                   v-tooltip.top="rowScoreTooltip(node.data)"
                   class="w-8 h-8 rounded-full flex items-center justify-center
                          text-sm font-bold text-white cursor-help"
                   :style="`background:${scoreGradient(node.data)}`">
                {{ autoScore(node.data) }}
              </div>
              <span v-else class="text-xs text-surface-300 dark:text-surface-600">—</span>
            </div>
          </template>
        </Column>

        <!-- ⑭ Definition workflow ───────────────────────────────── -->
        <Column style="min-width:118px;width:118px">
          <template #header>
            <span class="th-label w-full justify-center">{{ t('Definition') }}</span>
          </template>
          <template #body="{ node }">
            <div v-if="node.data.type === 'kpi'" class="flex flex-col items-center gap-1">
              <span class="inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold border"
                    :class="statusChipClass(node.data.status)">{{ statusLabel(node.data.status) }}</span>
              <div class="flex flex-wrap justify-center gap-0.5">
                <Button v-if="canSubmitKpiDefinition(node.data)" size="small" text rounded
                        class="!w-7 !h-7 inline-flex items-center justify-center !text-indigo-600"
                        :aria-label="t('Submit for approval')"
                        v-tooltip.top="t('Submit for approval')"
                        @click="runSubmitKpi(node.data)">
                  <i class="pi pi-send text-sm" aria-hidden="true" />
                </Button>
                <template v-if="canApproveRejectKpi(node.data)">
                  <Button size="small" text rounded severity="success"
                          class="!w-7 !h-7 inline-flex items-center justify-center"
                          :aria-label="t('Approve')"
                          v-tooltip.top="t('Approve')"
                          @click="openApproveKpi(node.data)">
                    <i class="pi pi-check text-sm" aria-hidden="true" />
                  </Button>
                  <Button size="small" text rounded severity="danger"
                          class="!w-7 !h-7 inline-flex items-center justify-center"
                          :aria-label="t('Reject')"
                          v-tooltip.top="t('Reject')"
                          @click="openRejectKpi(node.data)">
                    <i class="pi pi-times text-sm" aria-hidden="true" />
                  </Button>
                </template>
              </div>
              <span v-if="node.data.status === 'rejected' && node.data.rejection_reason"
                    class="text-[9px] text-red-600 dark:text-red-400 text-center line-clamp-2 px-1 max-w-[7rem]">
                {{ node.data.rejection_reason }}
              </span>
            </div>
          </template>
        </Column>

        <!-- ⑮ Actions — centered ───────────────────────────────── -->
        <Column style="min-width:80px;width:80px">
          <template #header>
            <span class="th-label w-full justify-center">{{ t('Actions') }}</span>
          </template>
          <template #body="{ node }">
            <div v-if="node.data.type === 'kpi'" class="flex items-center justify-center gap-0.5">
              <Button v-if="showViewKpiDefinition(node.data) && !showEditDeleteKpi(node.data) && !showCoordinatorEditApprovedKpi(node.data)" size="small" text rounded
                      v-tooltip.top="t('View KPI')"
                      class="inline-flex items-center justify-center text-surface-600 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-800 !w-7 !h-7"
                      :aria-label="t('View KPI')"
                      @click="openEdit(node.data)">
                <i class="pi pi-eye text-sm" aria-hidden="true" />
              </Button>
              <Button v-if="showEditDeleteKpi(node.data) || showCoordinatorEditApprovedKpi(node.data)" size="small" text rounded
                      v-tooltip.top="t('Edit KPI')"
                      class="inline-flex items-center justify-center !text-indigo-500 hover:!bg-indigo-50 dark:hover:!bg-indigo-950/40 !w-7 !h-7"
                      :aria-label="t('Edit KPI')"
                      @click="openEdit(node.data)">
                <i class="pi pi-pencil text-sm" aria-hidden="true" />
              </Button>
              <Button v-if="showEditDeleteKpi(node.data)" size="small" text rounded severity="danger"
                      v-tooltip.top="t('Delete KPI')"
                      class="inline-flex items-center justify-center !w-7 !h-7"
                      :aria-label="t('Delete KPI')"
                      @click="confirmDelete(node.data)">
                <i class="pi pi-trash text-sm" aria-hidden="true" />
              </Button>
            </div>
          </template>
        </Column>

      </TreeTable>
      </div>
    </div>

    <Dialog v-model:visible="showApproveKpiDialog" :header="t('Approve')" modal class="w-full max-w-lg">
      <div class="space-y-4 pt-1">
        <div v-if="approveKpiTarget">
          <p class="text-xs font-semibold uppercase tracking-wide text-surface-500 dark:text-surface-400">{{ t('KPI') }}</p>
          <div class="mt-1 flex flex-wrap items-center gap-2">
            <p class="text-lg font-semibold text-surface-900 dark:text-surface-0"><span class="ltr-inline">{{ approveKpiTarget.name }}</span></p>
            <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full" :class="workflowDialogStatusChipClass(approveKpiTarget.status)">{{ statusLabel(approveKpiTarget.status) }}</span>
          </div>
        </div>
        <BscWorkflowReviewSummary :rows="approveKpiReviewRows" />
        <div>
          <label class="text-xs font-semibold text-surface-600 dark:text-surface-400 uppercase tracking-wide block mb-1.5">{{ t('Approval comment (optional)') }}</label>
          <Textarea v-model="approveKpiComment" rows="3" class="w-full" autoResize />
        </div>
      </div>
      <template #footer>
        <Button :label="t('Cancel')" outlined severity="secondary" @click="showApproveKpiDialog = false" />
        <Button :label="t('Approve')" icon="pi pi-check" :loading="savingKpiApprove" severity="success" @click="confirmApproveKpi" />
      </template>
    </Dialog>

    <Dialog v-model:visible="showRejectKpiDialog" :header="t('Reject')" modal class="w-full max-w-lg">
      <div class="space-y-4 pt-1">
        <div v-if="rejectKpiTarget">
          <p class="text-xs font-semibold uppercase tracking-wide text-surface-500 dark:text-surface-400">{{ t('KPI') }}</p>
          <div class="mt-1 flex flex-wrap items-center gap-2">
            <p class="text-lg font-semibold text-surface-900 dark:text-surface-0"><span class="ltr-inline">{{ rejectKpiTarget.name }}</span></p>
            <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full" :class="workflowDialogStatusChipClass(rejectKpiTarget.status)">{{ statusLabel(rejectKpiTarget.status) }}</span>
          </div>
        </div>
        <BscWorkflowReviewSummary :rows="rejectKpiReviewRows" />
        <div>
          <label class="text-xs font-semibold text-surface-600 dark:text-surface-400 uppercase tracking-wide block mb-1.5">{{ t('Rejection reason') }}</label>
          <Textarea v-model="rejectKpiReason" rows="4" class="w-full" autoResize />
        </div>
      </div>
      <template #footer>
        <Button :label="t('Cancel')" outlined severity="secondary" @click="showRejectKpiDialog = false" />
        <Button :label="t('Reject')" icon="pi pi-times" :loading="savingKpiReject" :disabled="!rejectKpiReason.trim()" severity="danger" @click="confirmRejectKpi" />
      </template>
    </Dialog>

    <BscKpiFormDialog
      v-model:visible="dialogVisible"
      :unit="unit"
      :kpi="editing"
      :scoreScale="scoreScale"
      @submit="handleSubmit"
    />
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import TreeTable from 'primevue/treetable'
import Column   from 'primevue/column'
import { SaudiRiyal } from 'lucide-vue-next'
import PerspectiveIcon from '@/components/ui/PerspectiveIcon.vue'
import { translatePerspective } from '@/utils/perspectiveLabels.js'
import { useConfirm } from 'primevue/useconfirm'
import { useToast }   from 'primevue/usetoast'
import { toastWorkflowSuccess, toastWorkflowError } from '@/utils/workflowToast'
import { useI18n }    from 'vue-i18n'
import {
  getKpisByUnit, getObjectivesByUnit,
  createKpi, updateKpi, deleteKpi,
  submitKpi, approveKpi, rejectKpi,
  getEffectivePerspective, PERSPECTIVES, bscObjectives,
} from '@/service/bscStore'
import BscKpiFormDialog from './BscKpiFormDialog.vue'
import BscWorkflowReviewSummary from '@/components/bsc/BscWorkflowReviewSummary.vue'
import { workflowKpiDefinitionSummaryRows } from '@/utils/bscWorkflowReview.js'
import Skeleton from 'primevue/skeleton'
import Dialog from 'primevue/dialog'
import Textarea from 'primevue/textarea'
import Select from 'primevue/select'
import { useAuthStore } from '@/stores/auth'
import {
  periodList,
  cumulativePct as cumulativePctUtil,
  autoScore as kpiAutoScoreUtil,
  perspectiveAggregateScore as perspectiveAggFn,
  unitAggregateScore as unitAggFn,
  formatAvgScore,
  aggregateScoreGradient as aggGradientFn,
} from '@/utils/bscKpiPerformanceScore.js'
import { useBscEditingPermissions } from '@/composables/useBscEditingPermissions.js'

function tsIso(iso) {
  if (!iso) return 0
  const x = Date.parse(iso)
  return Number.isNaN(x) ? 0 : x
}

const wfRankKpiDef = (s) =>
  ({ pending: 0, rejected: 1, draft: 2, approved: 3 }[s || 'approved'] ?? 9)

const props = defineProps({
  unit: { type: Object, required: true },
  loading: { type: Boolean, default: false },
})

const confirm = useConfirm()
const toast   = useToast()
const { t }   = useI18n()
const auth    = useAuthStore()
const { canAddKpi, canEditKpiDefinition, isApprover, isSuperAdmin } = useBscEditingPermissions()

const scoreScale    = computed(() => props.unit?.level === 1 ? 4 : 5)
const allKpis       = computed(() => props.unit ? getKpisByUnit(props.unit.id) : [])
const statusFilter  = ref('all')
const sortBy        = ref('latest')

const kpiDefStatusFilterOptions = computed(() => [
  { label: t('All statuses'), value: 'all' },
  { label: t('Draft'), value: 'draft' },
  { label: t('Pending'), value: 'pending' },
  { label: t('Approved'), value: 'approved' },
  { label: t('Rejected'), value: 'rejected' },
])

const sortOptions = computed(() => [
  { label: t('Latest updated first'), value: 'latest' },
  { label: t('Needs attention first'), value: 'attention' },
])

const filteredSortedKpis = computed(() => {
  let list = [...allKpis.value]
  if (statusFilter.value !== 'all') {
    list = list.filter(k => (k.status || 'approved') === statusFilter.value)
  }
  if (sortBy.value === 'latest') {
    list.sort((a, b) => tsIso(b.updated_at) - tsIso(a.updated_at))
  } else {
    list.sort((a, b) => {
      const ar = wfRankKpiDef(a.status)
      const br = wfRankKpiDef(b.status)
      if (ar !== br) return ar - br
      return tsIso(b.updated_at) - tsIso(a.updated_at)
    })
  }
  return list
})

const hasObjectives = computed(() => props.unit ? getObjectivesByUnit(props.unit.id).length > 0 : false)
const hasApprovedObjectives = computed(() =>
  props.unit ? getObjectivesByUnit(props.unit.id).some(o => o.status === 'approved') : false)
const isBscApproved = computed(() => !props.unit?.status || props.unit.status === 'approved')

const statusChipClass = (s) => {
  const key = s || 'approved'
  const map = {
    draft: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-600',
    pending: 'bg-amber-100 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200 border-amber-200 dark:border-amber-800',
    approved: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200 border-emerald-200 dark:border-emerald-800',
    rejected: 'bg-red-100 text-red-900 dark:bg-red-950/40 dark:text-red-200 border-red-200 dark:border-red-800',
  }
  return map[key] || map.approved
}

const statusLabel = (s) => {
  const key = s || 'approved'
  const labels = { draft: 'Draft', pending: 'Pending', approved: 'Approved', rejected: 'Rejected' }
  return labels[key] ? t(labels[key]) : key
}

const workflowDialogStatusChipClass = (s) => {
  const key = s || 'approved'
  const map = {
    draft: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
    pending: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200',
    approved: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200',
    rejected: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200',
  }
  return map[key] || 'bg-surface-100 text-surface-600 dark:bg-surface-800 dark:text-surface-300'
}

const objectiveLabelForKpi = (kpi) => {
  if (!kpi) return undefined
  const id = kpi.objectiveId ?? kpi.bsc_objective_id
  const o = bscObjectives.find(x => String(x.id) === String(id))
  return o?.name || undefined
}

const canSubmitKpiDefinition = (kpi) => {
  if (isSuperAdmin.value) return false  // Super Admin auto-approves on save — no submit button
  if (!kpi?.status || !['draft', 'rejected'].includes(kpi.status)) return false
  return canEditKpiDefinition.value
}

const canApproveRejectKpi = (kpi) =>
  !!(kpi && isApprover.value && kpi.status === 'pending')

/** Super Admin can edit/delete any KPI regardless of status; coordinators only draft/rejected. */
const showEditDeleteKpi = (kpi) =>
  !!(kpi && (isSuperAdmin.value || (['draft', 'rejected'].includes(kpi.status || '') && canEditKpiDefinition.value)))

/** Approved KPI definitions — coordinators/admins can amend (re-submits after edit). */
const showCoordinatorEditApprovedKpi = (kpi) =>
  !!(kpi && kpi.status === 'approved' && canEditKpiDefinition.value && !isSuperAdmin.value)

/** View (eye) — approved/pending for non-super-admin non-coordinator users. */
const showViewKpiDefinition = (kpi) =>
  !!(kpi && !isSuperAdmin.value && ['approved', 'pending'].includes(kpi.status || ''))

const apiDetail = (e) => {
  if (e == null) return t('Something went wrong')
  if (typeof e === 'string') return e
  return e.message || e.response?.data?.message || t('Something went wrong')
}

const showApproveKpiDialog = ref(false)
const approveKpiTarget = ref(null)
const approveKpiComment = ref('')
const savingKpiApprove = ref(false)
const showRejectKpiDialog = ref(false)
const rejectKpiTarget = ref(null)
const rejectKpiReason = ref('')
const savingKpiReject = ref(false)

const openApproveKpi = (kpi) => {
  approveKpiTarget.value = kpi
  approveKpiComment.value = ''
  showApproveKpiDialog.value = true
}

const confirmApproveKpi = async () => {
  if (!approveKpiTarget.value) return
  savingKpiApprove.value = true
  try {
    const res = await approveKpi(approveKpiTarget.value.id, {
      approval_comment: approveKpiComment.value.trim() || undefined,
    })
    toastWorkflowSuccess(toast, {
      res,
      fallbackSummary: t('Approved'),
      detail: approveKpiTarget.value?.name,
    })
    showApproveKpiDialog.value = false
  } catch (e) {
    toastWorkflowError(toast, { summary: t('Approval failed'), detail: apiDetail(e) })
  } finally {
    savingKpiApprove.value = false
  }
}

const openRejectKpi = (kpi) => {
  rejectKpiTarget.value = kpi
  rejectKpiReason.value = ''
  showRejectKpiDialog.value = true
}

const confirmRejectKpi = async () => {
  const reason = rejectKpiReason.value.trim()
  if (!reason || !rejectKpiTarget.value) return
  savingKpiReject.value = true
  try {
    const res = await rejectKpi(rejectKpiTarget.value.id, { rejection_reason: reason })
    toastWorkflowSuccess(toast, {
      res,
      fallbackSummary: t('Rejected'),
      detail: rejectKpiTarget.value?.name,
    })
    showRejectKpiDialog.value = false
  } catch (e) {
    toastWorkflowError(toast, { summary: t('Rejection failed'), detail: apiDetail(e) })
  } finally {
    savingKpiReject.value = false
  }
}

const approveKpiReviewRows = computed(() =>
  workflowKpiDefinitionSummaryRows(approveKpiTarget.value, {
    t,
    unitName: props.unit?.name,
    objectiveName: objectiveLabelForKpi(approveKpiTarget.value),
  }),
)

const rejectKpiReviewRows = computed(() =>
  workflowKpiDefinitionSummaryRows(rejectKpiTarget.value, {
    t,
    unitName: props.unit?.name,
    objectiveName: objectiveLabelForKpi(rejectKpiTarget.value),
  }),
)

const runSubmitKpi = async (kpi) => {
  try {
    // Super Admin bypasses the approval workflow — approve directly
    const res = isSuperAdmin.value
      ? await approveKpi(kpi.id, {})
      : await submitKpi(kpi.id)
    toastWorkflowSuccess(toast, {
      res,
      fallbackSummary: isSuperAdmin.value ? t('Approved') : t('Submitted for approval'),
      detail: kpi.name,
    })
  } catch (e) {
    toastWorkflowError(toast, { summary: t('Submission failed'), detail: apiDetail(e) })
  }
}
const dialogVisible = ref(false)
const editing       = ref(null)

const openAdd  = ()     => { editing.value = null;        dialogVisible.value = true }
const openEdit = (data) => { editing.value = { ...data }; dialogVisible.value = true }

const handleSubmit = async (data) => {
  try {
    if (editing.value?.id) {
      const { kpi, message } = await updateKpi(editing.value.id, data)
      if (isSuperAdmin.value) await submitKpi(kpi?.id || editing.value.id)
      toastWorkflowSuccess(toast, {
        res: { message },
        fallbackSummary: isSuperAdmin.value ? t('KPI approved') : t('KPI updated'),
        detail: kpi?.name || data?.name,
      })
    } else {
      const { kpi, message } = await createKpi(data)
      if (isSuperAdmin.value) await submitKpi(kpi?.id)
      toastWorkflowSuccess(toast, {
        res: { message },
        fallbackSummary: isSuperAdmin.value ? t('KPI approved') : t('KPI created'),
        detail: kpi?.name || data?.name,
      })
    }
    dialogVisible.value = false
  } catch (e) {
    toastWorkflowError(toast, { summary: t('Error'), detail: apiDetail(e) })
  }
}

const confirmDelete = (data) => {
  confirm.require({
    message: `${t('Delete KPI')} "${data.name}"?`,
    header: t('Confirm Delete'),
    icon: 'pi pi-exclamation-triangle',
    acceptClass: 'p-button-danger',
    accept: async () => {
      try {
        const res = await deleteKpi(data.id)
        toastWorkflowSuccess(toast, {
          res,
          fallbackSummary: t('KPI deleted'),
          detail: data.name,
        })
      } catch (e) {
        toastWorkflowError(toast, { summary: t('Error'), detail: apiDetail(e) })
      }
    },
  })
}

// ── Helpers ───────────────────────────────────────────────────────────
const perspOf = (kpi) => {
  const obj = bscObjectives.find(o => String(o.id) === String(kpi.objectiveId ?? kpi.bsc_objective_id))
  if (!obj) return null
  return PERSPECTIVES.find(p => p.value === getEffectivePerspective(obj)) ?? null
}

const objectiveName = (kpi) => {
  const o = bscObjectives.find(x => String(x.id) === String(kpi.objectiveId ?? kpi.bsc_objective_id))
  return o?.name ?? '—'
}

const isCurrency  = (kpi) => kpi.unit_of_measurement === 'Currency'
const formatVal   = (v, unit) => v == null ? '—' : unit === 'Percentage' ? `${v}%` : Number(v).toLocaleString()
const formatNum   = (v) => v != null ? Number(v).toLocaleString() : '—'

const achievedValue = (kpi) => {
  const filled = periodList(kpi).filter(p => p.actual != null && p.actual !== '')
  if (!filled.length) return null
  return filled.reduce((s, p) => s + Number(p.actual), 0)
}

const cumActualTooltip = (kpi) => {
  const a = achievedValue(kpi)
  if (a == null) return undefined
  return `${t('Cumulative actual')}: ${formatVal(a, kpi.unit_of_measurement)}`
}

const periodAchievePct = (pd) => {
  if (pd.actual == null || pd.actual === '' || !pd.target || Number(pd.target) === 0) return null
  return Math.round((Number(pd.actual) / Number(pd.target)) * 100)
}

const pctClass = (p) => {
  if (p >= 80) return 'text-emerald-600 dark:text-emerald-400'
  if (p >= 50) return 'text-amber-500 dark:text-amber-400'
  return 'text-red-500 dark:text-red-400'
}

const kpiTypeLabel = (type) => ({
  higher_is_better: t('Higher ↑'),
  lower_is_better:  t('Lower ↓'),
  milestone:        t('Milestone'),
}[type] || type || '—')

const kpiTypeIcon = (type) => ({
  higher_is_better: 'pi pi-arrow-up',
  lower_is_better:  'pi pi-arrow-down',
  milestone:        'pi pi-flag',
}[type] || 'pi pi-minus')

const kpiTypeClass = (type) => ({
  higher_is_better: 'bg-emerald-50  text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400',
  lower_is_better:  'bg-red-50      text-red-700     dark:bg-red-950/50     dark:text-red-400',
  milestone:        'bg-sky-50      text-sky-700     dark:bg-sky-950/50     dark:text-sky-400',
}[type] || 'bg-surface-100 text-surface-600 dark:bg-surface-700 dark:text-surface-300')

// ── Score ─────────────────────────────────────────────────────────────
const cumulativePct = (kpi) => cumulativePctUtil(kpi)

const autoScore = (kpi) => kpiAutoScoreUtil(kpi, scoreScale.value)

const aggregateScoreGradient = (avg) => aggGradientFn(avg, scoreScale.value)

const unitAggregateScore = computed(() =>
  unitAggFn(filteredSortedKpis.value, perspOf, PERSPECTIVES, scoreScale.value),
)

// Score circle color: green ≥ target, amber ≥ 90%, red otherwise
const scoreGradient = (kpi) => {
  const pct = cumulativePct(kpi)
  if (pct == null) return 'linear-gradient(135deg,#94a3b8,#64748b)'
  if (pct >= 100)  return 'linear-gradient(135deg,#10b981,#059669)'
  if (pct >= 90)   return 'linear-gradient(135deg,#f59e0b,#d97706)'
  return 'linear-gradient(135deg,#ef4444,#dc2626)'
}

const scoreMethodologyTooltip = computed(() => {
  const scale = scoreScale.value
  if (scale === 5) return '5 → ≥130%  |  4 → ≥115%  |  3 → ≥100%  |  2 → ≥90%  |  1 → <90%'
  return '4 → ≥115%  |  3 → ≥100%  |  2 → ≥90%  |  1 → <90%'
})

const rowScoreTooltip = (kpi) => {
  const pct = cumulativePct(kpi)
  if (pct == null) return t('Enter actuals to calculate score')
  return `${t('Achievement')}: ${pct.toFixed(1)}%\n${scoreMethodologyTooltip.value}`
}

// ── Row class ─────────────────────────────────────────────────────────
const rowClass = (node) => {
  if (node.data.type === 'perspective') return 'kpi-row-perspective'
  if (node.data.type === 'kpi')         return 'kpi-row-kpi'
  if (node.data.type === 'period')      return 'kpi-row-period'
  return ''
}

// ── Tree nodes ────────────────────────────────────────────────────────
const treeNodes = computed(() => {
  if (!props.unit) return []
  return PERSPECTIVES.map(persp => {
    const kpis = filteredSortedKpis.value.filter(kpi => perspOf(kpi)?.value === persp.value)
    if (!kpis.length) return null
    const totalWeight = kpis.reduce((s, k) => s + (k.weight ?? 0), 0)
    const perspectiveAggregate = perspectiveAggFn(kpis, scoreScale.value)
    return {
      key: `p-${persp.value}`,
      data: {
        type: 'perspective',
        persp,
        kpiCount: kpis.length,
        totalWeight,
        perspectiveAggregate,
      },
      children: kpis.map((kpi, idx) => {
        const periods = periodList(kpi)
        return {
          key: `k-${kpi.id}`,
          data: {
            type: 'kpi',
            idx: idx + 1,
            ...kpi,
            objectiveName: objectiveName(kpi),
            perspectiveAggregate,
          },
          children: periods.length
            ? periods.map((p, i) => ({
                key: `k-${kpi.id}-p${i}`,
                data: {
                  type: 'period',
                  label: p.label || p.period || `P${i + 1}`,
                  target: p.target,
                  actual: p.actual,
                  perspColor: persp.color,
                },
              }))
            : undefined,
        }
      }),
    }
  }).filter(Boolean)
})

// Auto-expand perspectives + KPI rows on data load
const expandedKeys = ref({})
watch(treeNodes, (nodes) => {
  const keys = {}
  nodes.forEach(pn => {
    keys[pn.key] = true
    pn.children?.forEach(kn => { keys[kn.key] = true })
  })
  expandedKeys.value = keys
}, { immediate: true })
</script>

<!-- ── Scoped: component-level only ──────────────────────────────── -->
<style scoped>
.th-label {
  display: inline-flex;
  align-items: center;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: #64748b;
  white-space: nowrap;
}
</style>

<!-- ── Non-scoped: TreeTable deep overrides (namespaced to .kpi-tree-wrap) -->
<style>
/* ── Table structure ───────────────────────────────────────────────── */
.kpi-tree-wrap .p-treetable-table {
  border-collapse: collapse;
  width: 100%;
  table-layout: auto;
}

/* ── Column headers ─────────────────────────────────────────────────── */
.kpi-tree-wrap .p-treetable-thead > tr > th {
  padding: 0.6rem 0.85rem;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  border-top: none;
  white-space: nowrap;
  vertical-align: middle;
}
.app-dark .kpi-tree-wrap .p-treetable-thead > tr > th {
  background: #1e293b;
  border-bottom-color: rgba(148,163,184,0.12);
  color: #94a3b8;
}
.kpi-tree-wrap .p-treetable-thead > tr > th:first-child {
  padding-left: 1rem;
}

/* ── Body cells ─────────────────────────────────────────────────────── */
.kpi-tree-wrap .p-treetable-tbody > tr > td {
  padding: 0.55rem 0.85rem;
  border-bottom: 1px solid #f1f5f9;
  vertical-align: middle;
  transition: background 0.1s;
}
.app-dark .kpi-tree-wrap .p-treetable-tbody > tr > td {
  border-bottom-color: rgba(148,163,184,0.07);
}
.kpi-tree-wrap .p-treetable-tbody > tr > td:first-child {
  padding-left: 1rem;
}

/* ── PERSPECTIVE rows ───────────────────────────────────────────────── */
.kpi-tree-wrap .kpi-row-perspective > td {
  background: #f0f4ff !important;
  border-top: 1.5px solid #c7d2fe;
  border-bottom: 1px solid #c7d2fe !important;
}
.kpi-tree-wrap .kpi-row-perspective > td:first-child {
  border-left: 3px solid #6366f1;
}
.app-dark .kpi-tree-wrap .kpi-row-perspective > td {
  background: rgba(99,102,241,0.1) !important;
  border-top-color: rgba(99,102,241,0.25) !important;
  border-bottom-color: rgba(99,102,241,0.15) !important;
}
.app-dark .kpi-tree-wrap .kpi-row-perspective > td:first-child {
  border-left-color: #818cf8;
}

/* ── KPI rows ───────────────────────────────────────────────────────── */
.kpi-tree-wrap .kpi-row-kpi > td {
  background: #ffffff;
}
.app-dark .kpi-tree-wrap .kpi-row-kpi > td {
  background: #0f172a;
}

/* ── PERIOD rows ────────────────────────────────────────────────────── */
.kpi-tree-wrap .kpi-row-period > td {
  background: #fafbff;
  border-bottom-color: #eef1fa !important;
}
.kpi-tree-wrap .kpi-row-period > td:first-child {
  border-left: 2px solid #e0e4f8;
}
.app-dark .kpi-tree-wrap .kpi-row-period > td {
  background: #080c18;
  border-bottom-color: rgba(148,163,184,0.05) !important;
}
.app-dark .kpi-tree-wrap .kpi-row-period > td:first-child {
  border-left-color: rgba(99,102,241,0.2);
}

/* ── Hover ──────────────────────────────────────────────────────────── */
.kpi-tree-wrap .p-treetable-tbody > tr:hover > td {
  background: rgba(99,102,241,0.05) !important;
}
.app-dark .kpi-tree-wrap .p-treetable-tbody > tr:hover > td {
  background: rgba(99,102,241,0.12) !important;
}

/* ── Toggler ────────────────────────────────────────────────────────── */
.kpi-tree-wrap .p-treetable-toggler {
  color: #94a3b8 !important;
  background: transparent !important;
  border: none !important;
  width: 1.4rem;
  height: 1.4rem;
  flex-shrink: 0;
}
.app-dark .kpi-tree-wrap .p-treetable-toggler {
  color: #475569 !important;
}
.kpi-tree-wrap .kpi-row-perspective .p-treetable-toggler {
  color: #6366f1 !important;
}
.app-dark .kpi-tree-wrap .kpi-row-perspective .p-treetable-toggler {
  color: #818cf8 !important;
}

/* ── Remove PrimeVue wrapper border/shadow ──────────────────────────── */
.kpi-tree-wrap .p-treetable-wrapper {
  border: none !important;
  box-shadow: none !important;
}
</style>
