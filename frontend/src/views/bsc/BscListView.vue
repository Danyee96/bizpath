<template>
  <div class="bsc-page flex min-h-screen w-full overflow-x-hidden">

    <!-- ── Left Stats Panel ── -->
    <div class="stats-panel w-72 min-h-screen bg-surface-0 dark:bg-surface-800 hidden lg:block">
      <div class="p-6 space-y-5">

        <!-- Perspective Donut -->
        <div class="bg-surface-0 dark:bg-surface-800 rounded-xl p-5 border border-surface-100 dark:border-surface-700 shadow-sm">
          <h4 class="font-semibold text-surface-800 dark:text-surface-0 mb-4 text-center text-sm">{{ t('BSC Perspectives') }}</h4>
          <div v-if="totalObjectives > 0" class="flex justify-center mb-3">
            <Chart
              :key="isDarkTheme ? 'd' : 'l'"
              type="doughnut"
              :data="perspectiveChartData"
              :options="chartOptions"
              class="w-32 h-32"
            />
          </div>
          <div v-else class="flex justify-center mb-3">
            <div class="w-28 h-28 rounded-full bg-surface-100 dark:bg-surface-700 flex items-center justify-center">
              <Clock class="w-10 h-10 text-surface-300 dark:text-surface-500" stroke-width="1.75" aria-hidden="true" />
            </div>
          </div>
          <div class="space-y-2 text-xs">
            <div
              v-for="p in PERSPECTIVES"
              :key="p.value"
              class="flex items-center gap-2 min-w-0 w-full"
            >
              <PerspectiveIcon
                :perspective-value="p.value"
                :size="14"
                :color="PERSPECTIVE_CHART_COLORS[p.value] || p.color"
              />
              <span class="text-surface-700 dark:text-surface-100 flex-1 min-w-0 truncate text-start">{{ t(p.labelKey) }}</span>
              <span class="font-semibold tabular-nums text-surface-900 dark:text-surface-50 shrink-0">{{ perspectiveCounts[p.value] || 0 }}</span>
            </div>
          </div>
          <div class="text-center mt-3 pt-3 border-t border-surface-100 dark:border-surface-700">
            <div class="text-lg font-bold text-surface-800 dark:text-surface-0">{{ totalObjectives }}</div>
            <div class="text-xs text-surface-500 dark:text-surface-400">{{ t('Total Objectives') }}</div>
          </div>
        </div>

        <!-- Levels Summary -->
        <div class="bg-surface-0 dark:bg-surface-800 rounded-xl p-4 border border-surface-100 dark:border-surface-700 shadow-sm">
          <h4 class="font-semibold text-surface-800 dark:text-surface-0 mb-3 flex items-center gap-2 text-sm">
            <i class="pi pi-sitemap text-indigo-500" style="font-size:16px"></i> {{ t('Unit Levels') }}
          </h4>
          <div class="grid grid-cols-3 gap-2">
            <div class="text-center">
              <div class="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{{ levelCounts[1] || 0 }}</div>
              <div class="text-[11px] text-surface-500 dark:text-surface-400 mt-1">{{ levelRole(1) }}</div>
            </div>
            <div class="text-center">
              <div class="text-2xl font-bold text-slate-600 dark:text-slate-400">{{ levelCounts[2] || 0 }}</div>
              <div class="text-[11px] text-surface-500 dark:text-surface-400 mt-1">{{ levelRole(2) }}</div>
            </div>
            <div class="text-center">
              <div class="text-2xl font-bold text-violet-600 dark:text-violet-400">{{ levelCounts[3] || 0 }}</div>
              <div class="text-[11px] text-surface-500 dark:text-surface-400 mt-1">{{ levelRole(3) }}</div>
            </div>
          </div>
        </div>

        <!-- KPI Score Scale Summary -->
        <div class="bg-surface-0 dark:bg-surface-800 rounded-xl p-4 border border-surface-100 dark:border-surface-700 shadow-sm">
          <h4 class="font-semibold text-surface-800 dark:text-surface-0 mb-3 flex items-center gap-2 text-sm">
            <i class="pi pi-bullseye text-blue-500" style="font-size:16px"></i> {{ t('KPI Score Scale') }}
          </h4>
          <div class="grid grid-cols-2 gap-3">
            <div class="text-center">
              <div class="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{{ scoreScale4 }}</div>
              <div class="text-xs text-surface-500 dark:text-surface-400 mt-1">{{ t('Out of 4') }}</div>
            </div>
            <div class="text-center">
              <div class="text-2xl font-bold text-amber-600 dark:text-amber-400">{{ scoreScale5 }}</div>
              <div class="text-xs text-surface-500 dark:text-surface-400 mt-1">{{ t('Out of 5') }}</div>
            </div>
          </div>
        </div>

      </div>
    </div>

    <!-- ── Main Content ── -->
    <div class="flex-1 min-h-screen min-w-0">

      <!-- Page Header -->
      <div class="px-6 py-5 border-b border-surface-200 dark:border-surface-700 bg-surface-0 dark:bg-surface-900">
        <div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 class="text-2xl font-bold text-surface-900 dark:text-surface-0">{{ t('Balanced Scorecards') }}</h1>
            <p class="text-sm text-surface-600 dark:text-surface-300">{{ t('Strategic alignment across all organizational units') }}</p>
          </div>
          <Button
            v-if="auth.hasPermission('create scorecards')"
            type="button"
            :label="t('Add Unit')"
            icon="pi pi-plus"
            class="shrink-0"
            style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%); border: none; color: #fff;"
            @click="openCreateBscDialog"
          />
        </div>

        <!-- Stat Cards -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-5">
          <div
            v-for="card in statCards"
            :key="card.label"
            class="bsc-stat-card"
          >
            <span class="bsc-stat-card__icon" :class="`bsc-stat-card__icon--${card.accent}`">
              <i :class="card.icon" />
            </span>
            <div class="bsc-stat-card__value">{{ card.value }}</div>
            <div class="bsc-stat-card__label">{{ card.label }}</div>
          </div>
        </div>
      </div>

      <!-- Filters Bar -->
      <div class="px-6 py-3 border-b border-surface-100 dark:border-surface-700 bg-surface-0/95 dark:bg-surface-900/95 backdrop-blur-md">
        <div class="flex flex-col sm:flex-row gap-3">
          <div class="flex-1">
            <IconField>
              <InputIcon class="pi pi-search" />
              <InputText v-model="searchQuery" :placeholder="t('Search units…')" class="w-full" />
            </IconField>
          </div>
          <Select v-model="filterLevel" :options="levelOptions" optionLabel="label" optionValue="value" :placeholder="t('All Levels')" class="w-full sm:w-52" />
          <Select v-model="filterStatus" :options="statusFilterOptions" optionLabel="label" optionValue="value" :placeholder="t('All statuses')" class="w-full sm:w-44" />
          <div class="flex gap-2">
            <Button icon="pi pi-th-large" :severity="viewMode === 'grid' ? 'primary' : 'secondary'" outlined @click="viewMode = 'grid'" v-tooltip.top="t('Grid view')" />
            <Button icon="pi pi-list" :severity="viewMode === 'list' ? 'primary' : 'secondary'" outlined @click="viewMode = 'list'" v-tooltip.top="t('List view')" />
          </div>
        </div>
      </div>

      <!-- Content -->
      <div class="p-6">

        <!-- Empty -->
        <div v-if="filteredUnits.length === 0" class="text-center py-16">
          <div class="w-24 h-24 rounded-full bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center mx-auto mb-4">
            <i class="pi pi-th-large text-4xl text-indigo-400"></i>
          </div>
          <h3 class="text-lg font-semibold text-surface-600 dark:text-surface-400 mb-2">{{ t('No units match your filters') }}</h3>
          <p class="text-surface-500 dark:text-surface-500 text-sm">{{ t('Try adjusting your search or filter criteria') }}</p>
        </div>

        <!-- Grid View -->
        <div v-else-if="viewMode === 'grid'" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <div
            v-for="u in filteredUnits" :key="u.id"
            class="group shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden border"
            :class="cardOuterClass(u)"
          >
            <div
              class="h-1.5 w-full"
              :class="cardStripGradientClass(u)"
            ></div>
            <div class="p-5 relative text-left">
              <div class="mb-4 flex items-start justify-between gap-3">
                <div
                  class="w-12 h-12 rounded-apple-md flex items-center justify-center shrink-0"
                  :class="cardIconRingClass(u)"
                >
                  <i class="pi pi-th-large"></i>
                </div>
                <!-- Level badge + 3-dot menu -->
                <div class="flex items-center gap-2 flex-wrap justify-end min-w-0">
                  <span class="text-xs font-semibold px-2.5 py-1 rounded-full shrink-0" :class="levelChipClassForCard(u)">{{ levelRole(u.level) }}</span>
                  <span class="text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0" :class="statusChipClass(u.status)">{{ statusLabel(u.status) }}</span>
                  <div
                    v-if="cardOverflowMenuHasActions(u)"
                    class="relative"
                    @click.stop
                  >
                    <Button icon="pi pi-ellipsis-v" text rounded size="small"
                            :class="cardKebabBtnClass(u)"
                            @click.stop="toggleCardMenu($event, u.id)" />
                    <div v-if="openMenuId === u.id"
                         class="absolute right-0 top-9 z-50 min-w-[200px] rounded-xl shadow-2xl border border-surface-100 dark:border-surface-700 bg-surface-0 dark:bg-surface-800 py-1 overflow-hidden"
                         @click.stop>
                      <button v-if="canSubmitUnit(u)"
                              class="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-surface-700 dark:text-surface-200 transition-colors"
                              :class="cardMenuHoverNeutralClass(u)"
                              @click.stop="runSubmit(u); openMenuId = null">
                        <i class="pi pi-send text-xs"></i> {{ t('Submit for approval') }}
                      </button>
                      <template v-if="canApproveReject(u)">
                        <button class="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 transition-colors"
                                @click.stop="openApproveDialog(u); openMenuId = null">
                          <i class="pi pi-check text-xs"></i> {{ t('Approve') }}
                        </button>
                        <button class="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                                @click.stop="openRejectDialog(u); openMenuId = null">
                          <i class="pi pi-times text-xs"></i> {{ t('Reject') }}
                        </button>
                      </template>
                      <template v-if="showEditDeleteInCardMenu(u)">
                        <div class="mx-3 border-t border-surface-100 dark:border-surface-700"></div>
                        <button class="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-surface-700 dark:text-surface-200 transition-colors"
                                :class="cardMenuHoverNeutralClass(u)"
                                @click.stop="openEditBscDialog(u); openMenuId = null">
                          <i class="pi pi-pencil text-xs"></i> {{ t('Edit') }}
                        </button>
                        <div class="mx-3 border-t border-surface-100 dark:border-surface-700"></div>
                        <button class="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                                @click.stop="confirmDeleteUnit(u); openMenuId = null">
                          <i class="pi pi-trash text-xs"></i> {{ t('Delete Unit') }}
                        </button>
                      </template>
                    </div>
                  </div>
                </div>
              </div>
              <h3
                class="text-base font-bold mb-1 line-clamp-2 text-left"
                :class="cardTitleClass(u)"
              >
                <span class="ltr-inline">{{ u.name }}</span>
              </h3>
              <p
                class="text-xs mb-4 flex gap-1 items-center text-left"
                :class="cardSubtitleClass(u)"
              >
                <i class="pi pi-sitemap text-[10px] shrink-0 mt-0.5"></i>
                <span class="truncate">{{ u.parentName === '—' ? u.type : u.parentName }}</span>
              </p>

              <div class="grid grid-cols-3 gap-2 mb-4">
                <div
                  v-for="stat in [
                    { label: t('Sub-units'), value: u.subUnitsCount },
                    { label: t('Objectives'), value: u.objectivesCount },
                    { label: t('KPIs'), value: u.kpisCount },
                  ]"
                  :key="stat.label"
                  class="rounded-lg p-2.5 border text-left"
                  :class="statsCellSurfaceClass(u)"
                >
                  <div
                    class="text-[11px] font-medium"
                    :class="statsLabelClass(u)"
                  >{{ stat.label }}</div>
                  <div
                    class="text-lg font-bold tabular-nums"
                    :class="statsValueClass(u)"
                  >{{ stat.value }}</div>
                </div>
              </div>

              <!-- Footer actions (aligned with SAIP StrategicPlanCard: pending approvers vs waiting; rejected submitter vs open) -->
              <template v-if="u.status === 'pending' && canApproveReject(u)">
                <div class="flex gap-2">
                  <Button
                    :label="t('Approve')"
                    icon="pi pi-check"
                    iconPos="left"
                    size="small"
                    class="flex-1"
                    severity="success"
                    @click.stop="openApproveDialog(u)"
                  />
                  <Button
                    :label="t('Reject')"
                    icon="pi pi-times"
                    iconPos="left"
                    size="small"
                    class="flex-1"
                    severity="danger"
                    outlined
                    @click.stop="openRejectDialog(u)"
                  />
                </div>
              </template>
              <div
                v-else-if="u.status === 'pending'"
                class="flex items-center justify-center gap-2 py-3 rounded-xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200/80 dark:border-amber-800/50"
              >
                <i class="pi pi-clock animate-pulse text-amber-600 dark:text-amber-400"></i>
                <span class="text-sm font-medium text-amber-800 dark:text-amber-200">{{ t('Waiting for approval') }}</span>
              </div>
              <div v-else-if="u.status === 'rejected' && canSubmitUnit(u)" class="flex flex-col gap-2">
                <Button
                  :label="t('View reject comment')"
                  icon="pi pi-comment"
                  size="small"
                  outlined
                  severity="danger"
                  class="w-full"
                  @click.stop="openViewRejectDialog(u)"
                />
                <Button
                  :label="t('Resubmit for approval')"
                  icon="pi pi-send"
                  iconPos="right"
                  size="small"
                  class="w-full"
                  style="background: linear-gradient(135deg, #b45309 0%, #92400e 100%); border: none; color: #ffffff;"
                  @click.stop="openResubmitForApproval(u)"
                />
              </div>
              <Button
                v-else
                class="w-full [&_.p-button-label]:w-full"
                :style="openBscButtonStyle(u)"
                @click.stop="goToBsc(u)"
              >
                <span class="inline-flex items-center justify-center gap-2 w-full font-semibold">
                  <ArrowRight v-if="isRtl" class="w-4 h-4 shrink-0 -scale-x-100" aria-hidden="true" />
                  <span>{{ t('Open BSC') }}</span>
                  <ArrowRight v-if="!isRtl" class="w-4 h-4 shrink-0" aria-hidden="true" />
                </span>
              </Button>
            </div>
          </div>
        </div>

        <!-- List View -->
        <div v-else class="bg-surface-0 dark:bg-surface-800 rounded-xl shadow-sm border border-surface-100 dark:border-surface-700 overflow-x-auto">
          <table class="w-full border-collapse">
            <thead>
              <tr class="bg-surface-50 dark:bg-surface-700 border-b border-surface-200 dark:border-surface-600">
                <th class="text-left py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">{{ t('#') }}</th>
                <th class="text-left py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">{{ t('Unit') }}</th>
                <th class="text-left py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">{{ t('Status') }}</th>
                <th class="text-left py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">{{ t('Level') }}</th>
                <th class="text-left py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">{{ t('Parent') }}</th>
                <th class="text-left py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">{{ t('Sub-units') }}</th>
                <th class="text-left py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">{{ t('Objectives') }}</th>
                <th class="text-left py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">{{ t('KPIs') }}</th>
                <th class="text-left py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">{{ t('Created') }}</th>
                <th class="text-center py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">{{ t('Actions') }}</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(u, idx) in filteredUnits" :key="u.id"
                class="border-b border-surface-100 dark:border-surface-700 hover:bg-surface-50 dark:hover:bg-surface-700 transition-colors"
              >
                <td class="py-3 px-4 text-sm text-surface-500">{{ idx + 1 }}</td>
                <td class="py-3 px-4">
                  <div class="flex items-center gap-2.5">
                    <div class="w-8 h-8 rounded-apple-md flex items-center justify-center flex-shrink-0" :class="cardIconRingClass(u)">
                      <i class="pi pi-th-large text-xs"></i>
                    </div>
                    <p class="text-sm font-medium text-surface-900 dark:text-surface-0 max-w-xs truncate"><span class="ltr-inline">{{ u.name }}</span></p>
                  </div>
                </td>
                <td class="py-3 px-4 whitespace-nowrap">
                  <span class="text-[11px] font-semibold px-2.5 py-1 rounded-full" :class="statusChipClass(u.status)">{{ statusLabel(u.status) }}</span>
                </td>
                <td class="py-3 px-4">
                  <span class="text-xs font-semibold px-2.5 py-1 rounded-full" :class="levelChipClass(u.level)">{{ levelRole(u.level) }}</span>
                </td>
                <td class="py-3 px-4 text-sm text-surface-700 dark:text-surface-300 max-w-xs truncate">{{ u.parentName }}</td>
                <td class="py-3 px-4">
                  <span
                    class="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold"
                    :class="listMetricSubunitsClass(u)"
                  >
                    <i class="pi pi-sitemap text-[10px]"></i>{{ u.subUnitsCount }}
                  </span>
                </td>
                <td class="py-3 px-4">
                  <span
                    class="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold"
                    :class="listMetricObjectivesClass(u)"
                  >
                    <i class="pi pi-bullseye text-[10px]"></i>{{ u.objectivesCount }}
                  </span>
                </td>
                <td class="py-3 px-4">
                  <span
                    class="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold"
                    :class="listMetricKpisClass(u)"
                  >
                    <i class="pi pi-chart-line text-[10px]"></i>{{ u.kpisCount }}
                  </span>
                </td>
                <td class="py-3 px-4 text-xs text-surface-500 dark:text-surface-400 whitespace-nowrap">{{ u.createdLabel }}</td>
                <td class="py-3 px-4 relative" @click.stop>
                  <div class="flex items-center justify-center gap-0.5 flex-wrap">
                    <Button v-if="canSubmitUnit(u)" icon="pi pi-send" severity="secondary" text rounded size="small"
                            v-tooltip.top="t('Submit for approval')" @click.stop="runSubmit(u)" />
                    <Button v-if="canApproveReject(u)" icon="pi pi-check" severity="success" text rounded size="small"
                            v-tooltip.top="t('Approve')" @click.stop="openApproveDialog(u)" />
                    <Button v-if="canApproveReject(u)" icon="pi pi-times" severity="danger" text rounded size="small"
                            v-tooltip.top="t('Reject')" @click.stop="openRejectDialog(u)" />
                    <Button v-if="u.status === 'rejected' && canSubmitUnit(u)" icon="pi pi-comment" severity="secondary" text rounded size="small"
                            v-tooltip.top="t('View reject comment')" @click.stop="openViewRejectDialog(u)" />
                    <Button icon="pi pi-arrow-right" severity="info" text rounded size="small"
                            v-tooltip.top="listOpenTooltip(u)" @click.stop="goToBsc(u)" />
                    <Button v-if="showEditDeleteInCardMenu(u)" icon="pi pi-pencil" text rounded size="small" v-tooltip.top="t('Edit')"
                            class="text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-950/40"
                            @click.stop="openEditBscDialog(u)" />
                    <Button v-if="showEditDeleteInCardMenu(u)" icon="pi pi-trash" text rounded size="small" severity="danger" v-tooltip.top="t('Delete')"
                            @click.stop="confirmDeleteUnit(u)" />
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>
    </div>
  </div>

  <!-- Approve scorecard -->
  <Dialog v-model:visible="showApproveDialog" :header="t('Approve')" modal class="w-full max-w-lg">
    <div class="space-y-4 pt-1">
      <div v-if="approveTarget">
        <p class="text-xs font-semibold uppercase tracking-wide text-surface-500 dark:text-surface-400">{{ t('Balanced Scorecard unit') }}</p>
        <div class="mt-1 flex flex-wrap items-center gap-2">
          <p class="text-lg font-semibold text-surface-900 dark:text-surface-0"><span class="ltr-inline">{{ approveTarget.name }}</span></p>
          <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full" :class="statusChipClass(approveTarget.status)">{{ statusLabel(approveTarget.status) }}</span>
        </div>
      </div>
      <BscWorkflowReviewSummary :rows="approveReviewRows" />
      <div>
        <label class="text-xs font-semibold text-surface-600 dark:text-surface-400 uppercase tracking-wide block mb-1.5">{{ t('Approval comment (optional)') }}</label>
        <Textarea v-model="approveComment" rows="3" class="w-full" autoResize />
      </div>
    </div>
    <template #footer>
      <Button :label="t('Cancel')" outlined severity="secondary" @click="showApproveDialog = false" />
      <Button :label="t('Approve')" icon="pi pi-check" :loading="savingApprove" @click="confirmApprove"
              severity="success" />
    </template>
  </Dialog>

  <!-- View rejection comment (read-only, for analysts after reject) -->
  <Dialog v-model:visible="showViewRejectDialog" :header="t('Rejection reason')" modal class="w-full max-w-lg">
    <div class="space-y-4 pt-1">
      <div v-if="viewRejectTarget">
        <p class="text-xs font-semibold uppercase tracking-wide text-surface-500 dark:text-surface-400">{{ t('Balanced Scorecard unit') }}</p>
        <div class="mt-1 flex flex-wrap items-center gap-2">
          <p class="text-lg font-semibold text-surface-900 dark:text-surface-0"><span class="ltr-inline">{{ viewRejectTarget.name }}</span></p>
          <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full" :class="statusChipClass(viewRejectTarget.status)">{{ statusLabel(viewRejectTarget.status) }}</span>
        </div>
      </div>
      <BscWorkflowReviewSummary :rows="viewRejectReviewRows" />
      <div>
        <p class="text-xs font-semibold text-surface-600 dark:text-surface-400 uppercase tracking-wide mb-1.5">{{ t('Rejection reason') }}</p>
        <p class="text-sm whitespace-pre-wrap rounded-lg bg-surface-100 dark:bg-surface-900 border border-surface-200 dark:border-surface-700 p-3 text-surface-800 dark:text-surface-100">
          {{ viewRejectTarget?.rejection_reason?.trim() ? viewRejectTarget.rejection_reason : t('No rejection comment stored.') }}
        </p>
      </div>
    </div>
    <template #footer>
      <Button :label="t('Close')" outlined severity="secondary" @click="showViewRejectDialog = false" />
    </template>
  </Dialog>

  <!-- Edit / resubmit BSC — full unit form (same dialog) -->
  <BscDialog
    v-model:visible="showBscFormDialog"
    :mode="bscFormDialogMode"
    :unit="bscFormDialogUnit"
    @submit="onBscFormDialogDone"
  />

  <!-- Reject scorecard -->
  <Dialog v-model:visible="showRejectDialog" :header="t('Reject')" modal class="w-full max-w-lg">
    <div class="space-y-4 pt-1">
      <div v-if="rejectTarget">
        <p class="text-xs font-semibold uppercase tracking-wide text-surface-500 dark:text-surface-400">{{ t('Balanced Scorecard unit') }}</p>
        <div class="mt-1 flex flex-wrap items-center gap-2">
          <p class="text-lg font-semibold text-surface-900 dark:text-surface-0"><span class="ltr-inline">{{ rejectTarget.name }}</span></p>
          <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full" :class="statusChipClass(rejectTarget.status)">{{ statusLabel(rejectTarget.status) }}</span>
        </div>
      </div>
      <BscWorkflowReviewSummary :rows="rejectReviewRows" />
      <div>
        <label class="text-xs font-semibold text-surface-600 dark:text-surface-400 uppercase tracking-wide block mb-1.5">{{ t('Rejection reason') }}</label>
        <Textarea v-model="rejectReason" rows="4" class="w-full" :placeholder="t('Describe why this scorecard is rejected.')" autoResize />
      </div>
    </div>
    <template #footer>
      <Button :label="t('Cancel')" outlined severity="secondary" @click="showRejectDialog = false" />
      <Button :label="t('Reject')" icon="pi pi-times" :loading="savingReject" :disabled="!rejectReason.trim()" @click="confirmReject"
              severity="danger" />
    </template>
  </Dialog>

</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useConfirm } from 'primevue/useconfirm'
import { useToast } from 'primevue/usetoast'
import { toastWorkflowSuccess, toastWorkflowError } from '@/utils/workflowToast'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/stores/auth'
import {
  bscUnits, bscObjectives, bscKpis, PERSPECTIVES,
  getUnit, getObjectivesByUnit, getKpisByUnit, getEffectivePerspective,
  deleteBscUnit, loadBscUnits,
  submitBscUnit, approveBscUnit, rejectBscUnit
} from '@/service/bscStore'
import { useLayout } from '@/layout/common/composables/layout'
import { bscLevelRoleLabel } from '@/utils/bscLevels.js'
import BscDialog from '@/components/bsc/BscDialog.vue'
import BscWorkflowReviewSummary from '@/components/bsc/BscWorkflowReviewSummary.vue'
import { balancedScorecardWorkflowSummaryRows } from '@/utils/bscWorkflowReview.js'
import { ArrowRight, Clock } from 'lucide-vue-next'
import PerspectiveIcon from '@/components/ui/PerspectiveIcon.vue'
import { useDirection } from '@/composables/useDirection'

const router = useRouter()
const { isDarkTheme } = useLayout()
const { isRtl } = useDirection()
const confirm = useConfirm()
const toast = useToast()
const { t } = useI18n()

const auth = useAuthStore()

/** Subsidiary User — neutral gray mission cards. Other roles use Add Unit brand gradient (#6FCE74 → #2c8f6a). */
const isSubsidiaryUserRole = computed(() => auth.hasRole('Subsidiary User'))

const searchQuery = ref('')
const filterLevel = ref(null)
const filterStatus = ref(null)
const viewMode    = ref('grid')

const levelOptions = computed(() => [
  { label: t('All Levels'), value: null },
  { label: t('BSC level Holding'), value: 1 },
  { label: t('BSC level Subsidiary'), value: 2 },
  { label: t('BSC level BU SU'), value: 3 },
])

const levelRole = (lvl) => bscLevelRoleLabel(lvl, t)

const statusFilterOptions = computed(() => [
  { label: t('All statuses'), value: null },
  { label: t('Draft'), value: 'draft' },
  { label: t('Pending'), value: 'pending' },
  { label: t('Approved'), value: 'approved' },
  { label: t('Rejected'), value: 'rejected' },
])

const enrichedUnits = computed(() => bscUnits.map(u => {
  const parent = u.parentId ? bscUnits.find(p => p.id === u.parentId) : null
  const subUnitsCount = bscUnits.filter(c => c.parentId === u.id).length
  return {
    ...u,
    parentName:      parent ? parent.name : '—',
    subUnitsCount,
    objectivesCount: getObjectivesByUnit(u.id).length,
    kpisCount:       getKpisByUnit(u.id).length,
    createdLabel:    u.created_at ? new Date(u.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : '—'
  }
}))

const filteredUnits = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return enrichedUnits.value.filter(u => {
    if (filterLevel.value != null && u.level !== filterLevel.value) return false
    if (filterStatus.value != null && u.status !== filterStatus.value) return false
    if (!q) return true
    return u.name.toLowerCase().includes(q) || (u.type || '').toLowerCase().includes(q) || (u.parentName || '').toLowerCase().includes(q)
  })
})

// ── Sidebar stats ──
const totalObjectives = computed(() => bscObjectives.length)
const totalKpis       = computed(() => bscKpis.length)

const perspectiveCounts = computed(() => {
  const counts = {}
  PERSPECTIVES.forEach(p => { counts[p.value] = 0 })
  bscObjectives.forEach(o => {
    const v = getEffectivePerspective(o)
    if (v && counts[v] != null) counts[v]++
  })
  return counts
})

const levelCounts = computed(() => {
  const counts = { 1: 0, 2: 0, 3: 0 }
  bscUnits.forEach(u => { counts[u.level] = (counts[u.level] || 0) + 1 })
  return counts
})

/** KPI score band follows unit level (holding = /4, else /5), matching KPI tabs */
function scoreBandForKpi(k) {
  const u = k.unitId != null ? getUnit(k.unitId) : null
  return u?.level === 1 ? 4 : 5
}

const scoreScale4 = computed(() => bscKpis.filter(k => scoreBandForKpi(k) === 4).length)
const scoreScale5 = computed(() => bscKpis.filter(k => scoreBandForKpi(k) === 5).length)

// ── Stat Cards (header) ──
const statCards = computed(() => [
  {
    label: t('Total Units'),
    value: bscUnits.length,
    accent: 'blue',
    icon: 'pi pi-building'
  },
  {
    label: t('Objectives'),
    value: totalObjectives.value,
    accent: 'indigo',
    icon: 'pi pi-bullseye'
  },
  {
    label: t('KPIs'),
    value: totalKpis.value,
    accent: 'green',
    icon: 'pi pi-chart-line'
  },
  {
    label: t('Perspectives'),
    value: PERSPECTIVES.length,
    accent: 'amber',
    icon: 'pi pi-compass'
  }
])

// ── Donut Chart ──
const chartOptions = ref({
  cutout: '65%',
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      enabled: true,
      backgroundColor: 'rgba(13, 14, 46, 0.95)',
      titleColor: '#fff',
      bodyColor: '#e5e7eb',
      padding: 10,
      cornerRadius: 8,
      displayColors: true,
    },
  },
  elements: {
    arc: {
      borderWidth: 2,
      hoverOffset: 8,
    },
  },
})

// Vibrant donut palette — overrides PERSPECTIVES.color for richer visuals
const PERSPECTIVE_CHART_COLORS = {
  'Financial':          '#22c55e',  // emerald
  'Customers':          '#3b82f6',  // blue
  'Internal Processes': '#f59e0b',  // amber
  'Learning & Growth':  '#a855f7'   // purple
}

const perspectiveChartData = computed(() => {
  const arcBorder = isDarkTheme.value ? '#1e2060' : '#ffffff'
  return {
    labels: PERSPECTIVES.map((p) => t(p.labelKey)),
    datasets: [
      {
        data: PERSPECTIVES.map((p) => perspectiveCounts.value[p.value] || 0),
        backgroundColor: PERSPECTIVES.map((p) => PERSPECTIVE_CHART_COLORS[p.value] || p.color),
        hoverBackgroundColor: PERSPECTIVES.map((p) => PERSPECTIVE_CHART_COLORS[p.value] || p.color),
        borderWidth: 2,
        borderColor: PERSPECTIVES.map(() => arcBorder),
      },
    ],
  }
})

// ── Helpers ──
const goToBsc = (u) => router.push(`/bsc/${u.id}`)

function cardUsesMissionCorners(u) {
  return isSubsidiaryUserRole.value || u?.level === 2
}

// Flat neutral card surface — one accent color (subsidiary: slate, else brand green), no gradient
// washes. Matches the Home/Dashboard stat-card language established across the app.
function cardOuterClass(u) {
  const cornerCls = cardUsesMissionCorners(u)
    ? 'rounded-tl-none rounded-br-none rounded-tr-[2.25rem] rounded-bl-[2.25rem]'
    : 'rounded-apple-lg'
  return `${cornerCls} bg-white dark:bg-[#15171d] border-surface-200 dark:border-white/10`
}

function cardStripGradientClass(u) {
  if (isSubsidiaryUserRole.value) {
    return 'bg-slate-400 dark:bg-slate-500'
  }
  return 'bg-[#6FCE74]'
}

function cardIconRingClass(u) {
  if (isSubsidiaryUserRole.value) {
    return 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
  }
  return 'bg-[#6FCE74]/14 dark:bg-[#6FCE74]/16 text-[#2c8f6a] dark:text-[#8fdb8f]'
}

function levelChipClassForCard(u) {
  return levelChipClass(u.level)
}

function cardTitleClass(u) {
  return 'text-surface-900 dark:text-surface-0'
}

function cardSubtitleClass(u) {
  return 'text-surface-500 dark:text-surface-400'
}

function statsCellSurfaceClass(u) {
  return 'border-surface-200 dark:border-white/10 bg-surface-50 dark:bg-white/[0.03]'
}

function statsLabelClass(u) {
  return 'text-surface-500 dark:text-surface-400'
}

function statsValueClass(u) {
  return 'text-surface-900 dark:text-surface-0'
}

function openBscButtonStyle(u) {
  if (isSubsidiaryUserRole.value) {
    return { background: 'linear-gradient(135deg, #64748b 0%, #475569 100%)', border: 'none', color: '#ffffff' }
  }
  return { background: 'linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%)', border: 'none', color: '#ffffff' }
}

function cardKebabBtnClass(u) {
  const base = 'w-8 h-8 '
  if (isSubsidiaryUserRole.value) {
    return `${base} text-surface-500 hover:bg-slate-100 dark:hover:bg-slate-800`
  }
  return `${base} text-surface-500 hover:bg-surface-100 dark:hover:bg-surface-800`
}

function cardMenuHoverNeutralClass(u) {
  if (isSubsidiaryUserRole.value) {
    return 'hover:bg-slate-100 dark:hover:bg-slate-800/80'
  }
  return 'hover:bg-surface-100 dark:hover:bg-surface-800'
}

function listMetricSubunitsClass(u) {
  if (isSubsidiaryUserRole.value) {
    return 'bg-slate-100 text-slate-800 dark:bg-slate-800/70 dark:text-slate-200 border border-slate-200/80 dark:border-slate-600/60'
  }
  return 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300'
}

function listMetricObjectivesClass(u) {
  if (isSubsidiaryUserRole.value) {
    return 'bg-slate-100 text-slate-800 dark:bg-slate-800/70 dark:text-slate-200 border border-slate-200/80 dark:border-slate-600/60'
  }
  return 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300'
}

function listMetricKpisClass(u) {
  if (isSubsidiaryUserRole.value) {
    return 'bg-slate-100 text-slate-800 dark:bg-slate-800/70 dark:text-slate-200 border border-slate-200/80 dark:border-slate-600/60'
  }
  return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
}

/** List row “open” icon: pending rows still navigate to the unit; tooltip clarifies state */
const listOpenTooltip = (u) => {
  if (u?.status === 'pending') return t('Waiting for approval')
  return t('Open BSC')
}

const levelChipClass = (lvl) => ({
  1: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300',
  2: 'bg-slate-200 text-slate-800 dark:bg-slate-700/90 dark:text-slate-100 border border-slate-300/70 dark:border-slate-600',
  3: 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300'
}[lvl] || 'bg-surface-100 text-surface-600')

const statusChipClass = (s) => {
  const key = s || 'approved'
  const map = {
    draft: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
    pending: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200',
    approved: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200',
    rejected: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200',
  }
  return map[key] || 'bg-surface-100 text-surface-600 dark:bg-surface-400'
}

const statusLabel = (s) => {
  const key = s || 'approved'
  const labels = { draft: 'Draft', pending: 'Pending', approved: 'Approved', rejected: 'Rejected' }
  return labels[key] ? t(labels[key]) : key
}

const canSubmitUnit = (u) => {
  if (!u?.status || !['draft', 'rejected'].includes(u.status)) return false
  if (auth.hasPermission('edit scorecards')) return true
  return u.created_by != null && String(auth.user?.id) === String(u.created_by)
}

const canApproveReject = (u) =>
  !!(u && auth.hasPermission('approve scorecards') && u.status === 'pending')

function apiDetail(e) {
  if (e == null) return t('Something went wrong')
  if (typeof e === 'string') return e
  return e.message || e.response?.data?.message || t('Something went wrong')
}
const openMenuId = ref(null)
const toggleCardMenu = (e, id) => {
  e.stopPropagation()
  openMenuId.value = openMenuId.value === id ? null : id
}
// Close menu when clicking outside
if (typeof window !== 'undefined') {
  window.addEventListener('click', () => { openMenuId.value = null })
}

/** Edit / Delete only when not locked by workflow — not pending (awaiting approval) or approved */
const showEditDeleteInCardMenu = (u) =>
  !!(u && u.status !== 'approved' && u.status !== 'pending')

/** Hide ⋮ when the dropdown would have no items (e.g. approved unit, viewer-only). */
function cardOverflowMenuHasActions(u) {
  return !!(
    u &&
    (canSubmitUnit(u) || canApproveReject(u) || showEditDeleteInCardMenu(u))
  )
}

const showBscFormDialog = ref(false)
const bscFormDialogMode = ref('resubmit')
const bscFormDialogUnit = ref(null)

const openCreateBscDialog = () => {
  bscFormDialogMode.value = 'create'
  bscFormDialogUnit.value = null
  showBscFormDialog.value = true
}

const openEditBscDialog = (u) => {
  bscFormDialogMode.value = 'edit'
  bscFormDialogUnit.value = u
  showBscFormDialog.value = true
}

const openResubmitForApproval = (u) => {
  bscFormDialogMode.value = 'resubmit'
  bscFormDialogUnit.value = u
  showBscFormDialog.value = true
}

const onBscFormDialogDone = async () => {
  await loadBscUnits(true)
  bscFormDialogUnit.value = null
}

const showApproveDialog = ref(false)
const approveTarget = ref(null)
const approveComment = ref('')
const savingApprove = ref(false)
const showRejectDialog = ref(false)
const rejectTarget = ref(null)
const rejectReason = ref('')
const savingReject = ref(false)
const showViewRejectDialog = ref(false)
const viewRejectTarget = ref(null)

const approveReviewRows = computed(() =>
  balancedScorecardWorkflowSummaryRows(approveTarget.value, { t, levelRole }),
)

const rejectReviewRows = computed(() =>
  balancedScorecardWorkflowSummaryRows(rejectTarget.value, { t, levelRole }),
)

const viewRejectReviewRows = computed(() =>
  balancedScorecardWorkflowSummaryRows(viewRejectTarget.value, { t, levelRole }),
)

const openViewRejectDialog = (u) => {
  viewRejectTarget.value = u
  showViewRejectDialog.value = true
}

const openApproveDialog = (u) => {
  approveTarget.value = u
  approveComment.value = ''
  showApproveDialog.value = true
}

const confirmApprove = async () => {
  if (!approveTarget.value) return
  savingApprove.value = true
  try {
    const res = await approveBscUnit(approveTarget.value.id, {
      approval_comment: approveComment.value.trim() || undefined,
    })
    toastWorkflowSuccess(toast, {
      res,
      fallbackSummary: t('Approved'),
      detail: approveTarget.value?.name,
    })
    showApproveDialog.value = false
    await loadBscUnits(true)
  } catch (e) {
    toastWorkflowError(toast, { summary: t('Approval failed'), detail: apiDetail(e) })
  } finally {
    savingApprove.value = false
  }
}

const openRejectDialog = (u) => {
  rejectTarget.value = u
  rejectReason.value = ''
  showRejectDialog.value = true
}

const confirmReject = async () => {
  const reason = rejectReason.value.trim()
  if (!reason || !rejectTarget.value) return
  savingReject.value = true
  try {
    const res = await rejectBscUnit(rejectTarget.value.id, { rejection_reason: reason })
    toastWorkflowSuccess(toast, {
      res,
      fallbackSummary: t('Rejected'),
      detail: rejectTarget.value?.name,
    })
    showRejectDialog.value = false
    await loadBscUnits(true)
  } catch (e) {
    toastWorkflowError(toast, { summary: t('Rejection failed'), detail: apiDetail(e) })
  } finally {
    savingReject.value = false
  }
}

const runSubmit = async (u) => {
  try {
    const res = await submitBscUnit(u.id)
    toastWorkflowSuccess(toast, {
      res,
      fallbackSummary: t('Submitted for approval'),
      detail: u?.name,
    })
    await loadBscUnits(true)
  } catch (e) {
    toastWorkflowError(toast, { summary: t('Submission failed'), detail: apiDetail(e) })
  }
}

const confirmDeleteUnit = (u) => {
  confirm.require({
    message: `Delete "${u.name}"? This will also remove all its objectives and KPIs.`,
    header: 'Delete BSC Unit',
    icon: 'pi pi-exclamation-triangle',
    acceptClass: 'p-button-danger',
    accept: async () => {
      try {
        const res = await deleteBscUnit(u.id)
        toastWorkflowSuccess(toast, {
          res,
          fallbackSummary: t('Unit deleted'),
          detail: u.name,
        })
      } catch (e) {
        toastWorkflowError(toast, { summary: t('Error'), detail: e?.message || t('Delete failed') })
      }
    }
  })
}

// ── Load from API on mount ──
onMounted(async () => {
  try {
    await loadBscUnits()
  } catch (e) {
    toastWorkflowError(toast, { summary: t('Error'), detail: t('Failed to load scorecards') })
  }
})
</script>

<style scoped>
/* Flat neutral stat tiles — matches Home/Dashboard's stat-card language (muted icon chip,
   soft shadow, no per-card gradient fill). */
.bsc-stat-card {
  padding: 1rem;
  border-radius: var(--radius-lg);
  border: 1px solid var(--surface-200, #e5e7eb);
  background: #ffffff;
  box-shadow: var(--shadow-sm);
}

.bsc-stat-card__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: var(--radius-md);
  font-size: 1rem;
  margin-bottom: 0.75rem;
}

.bsc-stat-card__icon--blue   { background: rgba(59, 130, 246, 0.12); color: #2563eb; }
.bsc-stat-card__icon--indigo { background: rgba(99, 102, 241, 0.12); color: #4f46e5; }
.bsc-stat-card__icon--green  { background: rgba(111, 206, 116, 0.14); color: #2c8f6a; }
.bsc-stat-card__icon--amber  { background: rgba(245, 158, 11, 0.14); color: #b45309; }

.bsc-stat-card__value {
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.01em;
  font-variant-numeric: tabular-nums;
  color: var(--surface-900, #0f172a);
}

.bsc-stat-card__label {
  margin-top: 0.2rem;
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--surface-500, #64748b);
}
</style>

<!-- Unscoped: see HomeView.vue for why ":global(.app-dark) .foo" needs a plain <style> block here too. -->
<style>
.app-dark .bsc-stat-card {
  background: #15171d;
  border-color: rgba(255, 255, 255, 0.08);
}
.app-dark .bsc-stat-card__icon--blue   { background: rgba(59, 130, 246, 0.18); color: #93c5fd; }
.app-dark .bsc-stat-card__icon--indigo { background: rgba(99, 102, 241, 0.18); color: #a5b4fc; }
.app-dark .bsc-stat-card__icon--green  { background: rgba(111, 206, 116, 0.16); color: #8fdb8f; }
.app-dark .bsc-stat-card__icon--amber  { background: rgba(245, 158, 11, 0.18); color: #fcd34d; }
.app-dark .bsc-stat-card__value { color: #f5f5f7; }
.app-dark .bsc-stat-card__label { color: #9ca3af; }
</style>
