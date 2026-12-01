<template>
  <div class="rounded-2xl overflow-hidden bg-surface-0 dark:bg-surface-800 shadow-sm border border-surface-200 dark:border-surface-700">
    <!-- Header -->
    <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 p-6 border-b border-surface-100 dark:border-surface-700">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl flex items-center justify-center" style="background: linear-gradient(135deg, #1a4f4f 0%, #6FCE74 100%);">
          <i class="pi pi-th-large text-white"></i>
        </div>
        <div>
          <h2 class="text-xl font-bold text-surface-900 dark:text-surface-0">{{ t('org_cards_heading') }}</h2>
          <p class="text-surface-500 dark:text-surface-400 text-sm">{{ t('org_cards_subheading') }}</p>
        </div>
      </div>
    </div>

    <div class="p-6">
      <!-- Loading -->
      <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="n in 6" :key="n" class="rounded-xl p-6 bg-surface-50 dark:bg-surface-900">
          <div class="flex items-center gap-4 mb-4">
            <Skeleton width="4rem" height="4rem" borderRadius="50%" />
            <div class="flex-1">
              <Skeleton width="70%" height="1.25rem" class="mb-2" />
              <Skeleton width="50%" height="1rem" />
            </div>
          </div>
          <Skeleton width="100%" height="6rem" />
        </div>
      </div>

      <!-- Cards -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="unit in cardData"
          :key="unit.id"
          class="unit-card rounded-2xl bg-surface-0 dark:bg-surface-900 shadow hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden"
          @click="$emit('view-unit-details', unit)"
        >
          <!-- Card Top Bar -->
          <div class="h-1.5 w-full" style="background: linear-gradient(90deg, #6FCE74 0%, #2c8f6a 100%);"></div>

          <!-- Card Header -->
          <div class="p-6 pb-4">
            <div class="flex items-center gap-4">
              <div class="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg" :class="getAvatarClass(unit.type)">
                <i :class="getUnitIcon(unit.type)" class="text-white text-xl"></i>
              </div>
              <div class="flex-1">
                <h3 class="text-lg font-bold text-surface-900 dark:text-surface-0">{{ unit.name }}</h3>
                <div class="flex items-center gap-2 mt-1 flex-wrap">
                  <span class="inline-block px-2 py-0.5 rounded-full text-xs font-medium" :class="getTagClass(unit.type)">{{ unit.type }}</span>
                  <span class="text-xs text-surface-400">{{ t('Level {n}', { n: unit.level }) }}</span>
                  <span
                    class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wide"
                    :class="badgeClass(unit.status)"
                  >
                    {{ workflowLabel(unit.status) }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Card Body -->
          <div class="px-6 pb-6 space-y-4">
            <!-- Manager -->
            <div class="flex items-center justify-between p-3 bg-surface-50 dark:bg-surface-800 rounded-xl">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-full bg-gradient-to-r from-slate-600 to-slate-800 flex items-center justify-center text-white text-xs font-bold">
                  {{ getInitials(unit.manager) }}
                </div>
                <div>
                  <div class="text-sm font-semibold text-surface-900 dark:text-surface-0">{{ unit.manager }}</div>
                  <span class="text-xs text-surface-500">{{ t('org_card_department_head') }}</span>
                </div>
              </div>
            </div>

            <!-- Stats -->
            <div class="grid grid-cols-2 gap-3">
              <div class="text-center p-3 bg-indigo-50 dark:bg-indigo-950 rounded-xl">
                <div class="flex items-center justify-center gap-1 mb-1">
                  <i class="pi pi-users text-indigo-600 text-sm"></i>
                  <span class="text-lg font-bold text-indigo-700 dark:text-indigo-300">{{ unit.employeeCount }}</span>
                </div>
                <span class="text-xs text-indigo-500 font-medium uppercase tracking-wide">{{ t('org_stat_employees') }}</span>
              </div>
              <div class="text-center p-3 bg-blue-50 dark:bg-blue-950 rounded-xl">
                <div class="flex items-center justify-center gap-1 mb-1">
                  <i class="pi pi-sitemap text-blue-600 text-sm"></i>
                  <span class="text-lg font-bold text-blue-700 dark:text-blue-300">{{ unit.subUnits || 0 }}</span>
                </div>
                <span class="text-xs text-blue-500 font-medium uppercase tracking-wide">{{ t('Sub-units') }}</span>
              </div>
            </div>

            <!-- BSC Stats -->
            <div class="grid grid-cols-2 gap-3">
              <div class="text-center p-3 bg-violet-50 dark:bg-violet-950 rounded-xl">
                <div class="flex items-center justify-center gap-1 mb-1">
                  <i class="pi pi-bullseye text-violet-600 text-sm"></i>
                  <span class="text-lg font-bold text-violet-700 dark:text-violet-300">{{ unit.objectivesCount || 0 }}</span>
                </div>
                <span class="text-xs text-violet-500 font-medium uppercase tracking-wide">{{ t('Objectives') }}</span>
              </div>
              <div class="text-center p-3 bg-emerald-50 dark:bg-emerald-950 rounded-xl">
                <div class="flex items-center justify-center gap-1 mb-1">
                  <i class="pi pi-chart-line text-emerald-600 text-sm"></i>
                  <span class="text-lg font-bold text-emerald-700 dark:text-emerald-300">{{ unit.kpisCount || 0 }}</span>
                </div>
                <span class="text-xs text-emerald-500 font-medium uppercase tracking-wide">{{ t('KPIs') }}</span>
              </div>
            </div>

            <!-- Actions -->
            <div class="flex gap-2 justify-end pt-2 border-t border-surface-100 dark:border-surface-700">
              <Button icon="pi pi-eye" severity="info" text rounded size="small" v-tooltip.top="t('tooltip_view_details')" @click.stop="$emit('view-unit-details', unit)" />
              <Button icon="pi pi-th-large" severity="help" text rounded size="small" v-tooltip.top="t('tooltip_view_bsc')" @click.stop="$emit('view-bsc', unit)" />
              <Button icon="pi pi-pencil" severity="warning" text rounded size="small" v-tooltip.top="t('tooltip_edit_unit')" @click.stop="$emit('edit-unit', unit)" />
              <Button icon="pi pi-plus" severity="success" text rounded size="small" v-tooltip.top="t('tooltip_add_sub_unit')" @click.stop="$emit('add-sub-unit', unit)" />
            </div>
          </div>
        </div>
      </div>

      <!-- Empty -->
      <div v-if="!loading && !cardData.length" class="text-center py-16 px-4">
        <i class="pi pi-building text-6xl text-surface-300 dark:text-surface-600 mb-4 block"></i>
        <h3 class="text-xl font-semibold text-surface-600 dark:text-surface-400">{{ emptyTitle }}</h3>
        <p class="text-surface-500 dark:text-surface-400 text-sm mt-2 max-w-md mx-auto">
          {{ emptySubtitle }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import {
  bscUnits,
  getObjectivesByUnit,
  getKpisByUnit,
  unitsVisibleOnOrganizationStructure,
  bscWorkflowStatusBadgeClass,
} from '@/service/bscStore'

const props = defineProps({
  searchQuery: { type: String, default: '' },
  selectedDepartments: { type: Array, default: () => [] },
  statusFilter: { type: String, default: 'all' },
  loading: { type: Boolean, default: false }
})

defineEmits(['view-unit-details', 'edit-unit', 'add-sub-unit', 'view-bsc'])

const { t } = useI18n()

const visibleOrgUnits = computed(() => unitsVisibleOnOrganizationStructure(bscUnits))

function workflowLabel(status) {
  const s = status ?? 'approved'
  const map = {
    approved: 'Approved',
    pending: 'Pending approval',
    draft: 'Draft',
    rejected: 'Rejected',
  }
  const key = map[s]
  return key ? t(key) : String(s)
}

function badgeClass(status) {
  return bscWorkflowStatusBadgeClass(status ?? 'approved')
}

const cardData = computed(() => {
  const q = props.searchQuery?.trim().toLowerCase()
  const sf = props.statusFilter
  const pool = visibleOrgUnits.value
  return pool
    .map(u => ({
      ...u,
      subUnits: pool.filter(c => c.parentId === u.id).length,
      objectivesCount: getObjectivesByUnit(u.id).length,
      kpisCount: getKpisByUnit(u.id).length
    }))
    .filter(u => {
      if (sf !== 'all' && (u.status || 'approved') !== sf) return false
      return !q || u.name.toLowerCase().includes(q) || (u.manager || '').toLowerCase().includes(q) || (u.type || '').toLowerCase().includes(q)
    })
})

const emptyTitle = computed(() => {
  if (!visibleOrgUnits.value.length) return t('org_cards_empty_none')
  return props.statusFilter !== 'all' ? t('org_cards_empty_status') : t('org_cards_empty_search')
})

const emptySubtitle = computed(() => {
  if (!visibleOrgUnits.value.length) {
    return t('org_cards_empty_hint_none')
  }
  return t('org_cards_empty_hint_filter')
})

const getInitials = (name) => name?.split(' ').map(n => n[0]).join('').toUpperCase() || '?'
const getUnitIcon = (type) => ({ Executive: 'pi pi-crown', Sector: 'pi pi-building', Department: 'pi pi-users', Team: 'pi pi-user' }[type] || 'pi pi-circle')
const getAvatarClass = (type) => ({
  Executive: 'bg-gradient-to-r from-indigo-700 to-blue-600',
  Sector: 'bg-gradient-to-r from-blue-600 to-indigo-600',
  Department: 'bg-gradient-to-r from-blue-500 to-cyan-500',
  Team: 'bg-gradient-to-r from-emerald-500 to-teal-500'
}[type] || 'bg-gradient-to-r from-slate-500 to-slate-700')
const getTagClass = (type) => ({
  Executive: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200',
  Sector: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  Department: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-200',
  Team: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200'
}[type] || 'bg-surface-100 text-surface-700 dark:bg-surface-800 dark:text-surface-300')
</script>

<style scoped>
.unit-card { position: relative; }
.unit-card:hover { transform: translateY(-3px); }
</style>
