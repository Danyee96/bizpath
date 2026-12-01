<template>
  <div class="col-span-8 tasks-notifications-section">
    <Card
      class="home-tasks-card rounded-2xl border animate-fade-in
             border-surface-200 bg-white shadow-[0_12px_40px_-14px_rgba(13,14,46,0.08),0_4px_16px_-6px_rgba(111, 206, 116,0.06)]
             dark:border-[#6FCE74]/22 dark:bg-gradient-to-b dark:from-[#163f3f] dark:to-[#0d0f32]
             dark:shadow-[0_14px_48px_-10px_rgba(0,0,0,0.52),0_0_0_1px_rgba(111, 206, 116,0.12)]"
    >
      <template #content>
        <div class="p-3 sm:p-4 lg:p-6 flex flex-col flex-1">
          <div class="card-header mb-4 lg:mb-6">
            <h2 class="text-base sm:text-lg lg:text-xl font-bold tasks-title mb-4">{{
              t('Balanced Scorecard snapshot')
            }}</h2>

            <div class="tab-navigation" role="tablist">
              <button
                v-for="tab in tabDefs"
                :key="tab.key"
                type="button"
                role="tab"
                :aria-selected="activeTab === tab.key"
                :class="['tab-button', { active: activeTab === tab.key }]"
                @click="activeTab = tab.key"
              >
                {{ tab.label }}
              </button>
            </div>
          </div>

          <div class="flex-1 overflow-y-auto modern-scrollbar min-h-[200px]">
            <!-- KPI actuals -->
            <div v-if="activeTab === 'kpis'" class="space-y-3">
              <p v-if="!kpiRows.length" class="empty-kpis-hint py-12 text-center text-sm">
                {{ t('No KPIs with actuals for this period yet.') }}
              </p>
              <div
                v-for="row in kpiRows"
                :key="row.id"
                class="activity-item task-item kpi-snapshot-card rounded-xl border transition-colors duration-200
                       bg-white border-surface-200
                       hover:border-indigo-300 hover:bg-indigo-50/40
                       dark:bg-[#151746]/95 dark:border-white/[0.08]
                       dark:hover:border-[#6366f1]/45 dark:hover:bg-[#181a52]/95"
              >
                <div class="flex gap-3 w-full min-w-0">
                  <div
                    class="activity-indicator activity-indicator--kpi shrink-0 shadow-inner mt-0.5"
                    aria-hidden="true"
                  >
                    <i class="pi pi-chart-line text-white text-xs"></i>
                  </div>
                  <div class="activity-content min-w-0 flex-1 flex flex-col gap-0">
                    <div
                      class="flex flex-wrap items-start justify-between gap-x-3 gap-y-2"
                    >
                      <div class="min-w-0 flex-1 space-y-1">
                        <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <h4 class="activity-title text-surface-900 dark:text-surface-0 break-words">
                            {{ row.title }}
                          </h4>
                          <span
                            v-if="row.perspective"
                            class="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wide
                                   bg-indigo-50 text-indigo-800 ring-1 ring-indigo-100
                                   dark:bg-indigo-950/55 dark:text-indigo-200 dark:ring-indigo-800/60"
                          >
                            {{ perspectiveChipLabel(row.perspective) }}
                          </span>
                          <span
                            v-if="row.has_actual === false"
                            class="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-medium
                                   bg-surface-100 text-surface-600 ring-1 ring-surface-200
                                   dark:bg-surface-800/80 dark:text-surface-400 dark:ring-surface-600"
                          >
                            {{ t('Awaiting actual') }}
                          </span>
                        </div>
                        <p class="activity-description text-[13px] leading-snug">{{ row.desc }}</p>
                      </div>
                      <div class="flex shrink-0 flex-wrap items-center justify-end gap-2">
                        <span
                          class="text-[11px] font-semibold uppercase tracking-wide px-2.5 py-1 rounded-lg whitespace-nowrap
                                 bg-indigo-50 text-indigo-800 ring-1 ring-indigo-100/90
                                 dark:bg-[#2c8f6a]/25 dark:text-[#e0e7ff] dark:ring-[#6FCE74]/35"
                        >
                          {{ row.period_label || '—' }}
                        </span>
                        <RouterLink
                          v-if="row.balanced_scorecard_id"
                          :to="{ name: 'bsc-detail', params: { unitId: row.balanced_scorecard_id } }"
                          class="nav-chip text-[11px] font-semibold px-3 py-2 rounded-lg transition-colors inline-flex items-center justify-center
                                 border border-transparent text-white hover:opacity-95 shadow-sm"
                          style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%);"
                        >
                          {{ t('View') }}
                        </RouterLink>
                      </div>
                    </div>

                    <dl
                      class="mt-3 pt-3 w-full border-t border-surface-200 dark:border-surface-600/70 grid grid-cols-2 gap-x-4 gap-y-2 text-[11px] sm:text-xs"
                    >
                      <div class="min-w-0 text-center sm:text-start">
                        <dt class="text-surface-500 dark:text-surface-400 font-medium mb-0.5">{{ t('Baseline') }}</dt>
                        <dd class="font-semibold tabular-nums text-surface-900 dark:text-surface-50">{{ row.baseline ?? '—' }}</dd>
                      </div>
                      <div class="min-w-0 text-center sm:text-start">
                        <dt class="text-surface-500 dark:text-surface-400 font-medium mb-0.5">{{ t('Annual Target') }}</dt>
                        <dd class="font-semibold tabular-nums text-surface-900 dark:text-surface-50">{{ row.annual_target ?? '—' }}</dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <!-- Notifications -->
            <div v-if="activeTab === 'notifications'" class="space-y-3">
              <template v-if="notificationsLoading">
                <div v-for="s in 5" :key="'nsk-' + s" class="activity-item rounded-xl border border-surface-200 dark:border-[#ffffff]/[0.08] p-4 flex gap-3">
                  <Skeleton shape="circle" size="2.125rem" class="shrink-0" />
                  <div class="flex-1 space-y-2 min-w-0">
                    <Skeleton width="55%" height="0.875rem" />
                    <Skeleton width="100%" height="0.75rem" />
                    <Skeleton width="35%" height="0.65rem" />
                  </div>
                </div>
              </template>
              <template v-else-if="!notifications.length">
                <p class="empty-kpis-hint py-12 text-center text-sm">{{ t('No notifications yet.') }}</p>
              </template>
              <template v-else>
                <div
                  v-for="notification in notifications.slice(0, 8)"
                  :key="notification.id"
                  class="activity-item notification-item rounded-xl border transition-colors duration-200
                         bg-white dark:bg-[#151746]/95
                         border-surface-200 dark:border-[#ffffff]/[0.08]
                         hover:border-amber-300/80 dark:hover:border-amber-500/35 dark:hover:bg-[#181a52]/95"
                >
                  <div class="activity-indicator notification shrink-0 shadow-inner" aria-hidden="true">
                    <i class="pi pi-bell text-white text-xs"></i>
                  </div>
                  <div class="activity-content min-w-0 flex-1">
                    <div class="flex flex-wrap items-start justify-between gap-2 mb-1">
                      <h4 class="activity-title text-surface-900 dark:text-surface-0">{{ notification.title }}</h4>
                      <span class="activity-time whitespace-nowrap">{{ notification.time }}</span>
                    </div>
                    <p class="activity-description mb-2">{{ notification.desc }}</p>
                    <span
                      class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium"
                      :class="notificationBadgeClass(notification)"
                    >
                      {{ notificationBadgeLabel(notification) }}
                    </span>
                  </div>
                </div>
              </template>
            </div>
          </div>
        </div>
      </template>
    </Card>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import Card from 'primevue/card'
import Skeleton from 'primevue/skeleton'
import { PERSPECTIVES } from '@/service/bscStore'

const { t } = useI18n()

function perspectiveChipLabel(raw) {
  if (raw == null || raw === '') return ''
  const p = PERSPECTIVES.find((x) => x.value === raw)
  return p ? t(p.labelKey) : String(raw)
}

const props = defineProps({
  /** KPI rows from GET /api/home (baseline & annual target for snapshot cards). */
  tasks: {
    type: Array,
    default: () => [],
  },
  notifications: {
    type: Array,
    default: () => [],
  },
  /** While home payload is loading — skeleton on Notifications tab */
  notificationsLoading: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['task-updated', 'notification-read', 'view-all-notifications'])

const activeTab = ref('kpis')

const tabDefs = computed(() => [
  { key: 'kpis', label: t("Today's KPIs") },
  { key: 'notifications', label: t('Notifications') },
])

const kpiRows = computed(() =>
  Array.isArray(props.tasks) ? props.tasks.slice(0, 10) : [],
)

function notificationBadgeLabel(n) {
  if (n?.source === 'workflow' && n?.event_type) {
    const et = String(n.event_type).toLowerCase()
    if (et.includes('rejected')) return t('Rejected')
    if (et.includes('pending')) return t('Pending approval')
    if (et.includes('approved')) return t('Approved')
    if (et.includes('deleted') || et.includes('delete')) return t('Deleted')
    if (et.includes('updated') || et.includes('update')) return t('Updated')
    if (et.includes('created') || et.includes('create')) return t('Created')
    return t('BSC update')
  }
  return t('Insight')
}

function notificationBadgeClass(n) {
  if (n?.source !== 'workflow' || !n?.event_type) {
    return 'bg-surface-100 text-surface-600 dark:bg-surface-800 dark:text-surface-300'
  }
  const et = String(n.event_type).toLowerCase()
  if (et.includes('rejected') || et.includes('deleted') || et.includes('delete')) {
    return 'bg-red-100 text-red-800 dark:bg-red-950/50 dark:text-red-200'
  }
  if (et.includes('pending')) {
    return 'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-100'
  }
  if (et.includes('approved')) {
    return 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-100'
  }
  return 'bg-indigo-100 text-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-100'
}
</script>

<style scoped>
.home-tasks-card {
  transition: box-shadow var(--duration-base) var(--ease-standard);
}

.home-tasks-card:hover {
  box-shadow: var(--shadow-md);
}

:deep(.p-card) {
  border: none;
  box-shadow: none;
  background: transparent;
}

.tasks-title {
  color: var(--theme-text-primary);
}

.card-header {
  border-bottom: 1px solid var(--theme-border-light);
  padding-bottom: 1rem;
}

.tab-navigation {
  display: flex;
  gap: 4px;
  background-color: var(--theme-bg-secondary);
  border-radius: 10px;
  padding: 4px;
}

.tab-button {
  flex: 1;
  padding: 10px 16px;
  border: none;
  background: transparent;
  color: var(--theme-text-secondary);
  font-weight: 500;
  font-size: 14px;
  border-radius: 8px;
  transition:
    background 0.2s ease,
    color 0.2s ease;
  cursor: pointer;
  text-align: center;
}

.tab-button:hover {
  color: var(--theme-text-primary);
  background-color: var(--theme-bg-hover);
}

.tab-button.active {
  background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%);
  color: white;
  font-weight: 600;
}

.empty-kpis-hint {
  color: var(--theme-text-secondary);
}

/* KPI snapshot — metrics grid spans full card width under divider */
.activity-item.task-item.kpi-snapshot-card {
  flex-direction: column;
  align-items: stretch;
}

.activity-item.task-item.kpi-snapshot-card > .flex {
  align-items: flex-start;
}

/* Recent activity rows — same elevation language as home stat cards */
.activity-item {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.875rem 1rem;
  box-shadow: var(--shadow-xs);
  transition:
    border-color var(--duration-fast) var(--ease-standard),
    box-shadow var(--duration-fast) var(--ease-standard),
    background-color var(--duration-fast) var(--ease-standard);
}

.activity-item:hover {
  box-shadow: var(--shadow-sm);
}

.activity-indicator {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.activity-indicator--kpi {
  background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
}

.activity-indicator.notification {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
}

.activity-title {
  font-weight: 600;
  font-size: 14px;
  margin: 0;
}

.activity-time {
  font-size: 12px;
  color: var(--theme-text-secondary);
}

.activity-description {
  font-size: 13px;
  margin: 0;
  line-height: 1.45;
  color: var(--theme-text-secondary);
}

.modern-scrollbar {
  scrollbar-width: thin;
  scrollbar-color: var(--theme-border-medium) transparent;
}

.modern-scrollbar::-webkit-scrollbar {
  width: 5px;
}

.modern-scrollbar::-webkit-scrollbar-thumb {
  background: var(--theme-border-medium);
  border-radius: 10px;
}

.animate-fade-in {
  animation: fadeInUp 0.55s ease-out;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

:deep(.p-card-content) {
  padding: 0 !important;
}

@media (max-width: 640px) {
  .activity-item {
    flex-wrap: wrap;
  }

  .nav-chip {
    width: 100%;
    text-align: center;
    margin-top: 8px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .animate-fade-in {
    animation: none;
  }

  .home-tasks-card:hover {
    transform: none;
  }

  .activity-item:hover {
    transform: none;
  }
}
</style>
