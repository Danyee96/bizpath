<template>
  <div class="rounded-2xl overflow-hidden bg-surface-0 dark:bg-surface-800 shadow-sm border border-surface-200 dark:border-surface-700">
    <div class="flex items-center gap-3 p-6 border-b border-surface-100 dark:border-surface-700">
      <div class="w-10 h-10 rounded-xl flex items-center justify-center" style="background: linear-gradient(135deg, #1a4f4f 0%, #6FCE74 100%);">
        <i class="pi pi-table text-white"></i>
      </div>
      <div>
        <h2 class="text-xl font-bold text-surface-900 dark:text-surface-0">{{ t('org_table_heading') }}</h2>
        <p class="text-surface-500 dark:text-surface-400 text-sm">{{ t('org_table_subheading') }}</p>
      </div>
    </div>

    <div class="p-6">
      <TreeTable :value="tableData" class="org-tree-table" :loading="loading" stripedRows>
        <Column field="name" :header="t('org_col_organization_unit')" expander style="min-width:280px">
          <template #body="slotProps">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-lg flex items-center justify-center" :class="getAvatarClass(slotProps.node.data.type)">
                <i :class="getIcon(slotProps.node.data.type)" class="text-white text-xs"></i>
              </div>
              <div>
                <span class="font-semibold text-surface-900 dark:text-surface-0">{{ slotProps.node.data.name }}</span>
                <div class="flex items-center gap-1 mt-0.5">
                  <span class="inline-block px-1.5 py-0.5 rounded-full text-xs" :class="getTagClass(slotProps.node.data.type)">{{ slotProps.node.data.type }}</span>
                </div>
              </div>
            </div>
          </template>
        </Column>

        <Column field="manager" :header="t('org_col_manager')" style="min-width:180px">
          <template #body="slotProps">
            <div class="flex items-center gap-2">
              <div class="w-7 h-7 rounded-full bg-gradient-to-r from-slate-600 to-slate-800 flex items-center justify-center text-white text-xs font-bold">
                {{ getInitials(slotProps.node.data.manager) }}
              </div>
              <span class="text-sm text-surface-700 dark:text-surface-300">{{ slotProps.node.data.manager }}</span>
            </div>
          </template>
        </Column>

        <Column field="employeeCount" :header="t('org_col_team_size')" style="min-width:120px">
          <template #body="slotProps">
            <div class="flex items-center gap-2">
              <i class="pi pi-users text-indigo-500 text-sm"></i>
              <span class="font-semibold text-surface-900 dark:text-surface-0">{{ slotProps.node.data.employeeCount }}</span>
            </div>
          </template>
        </Column>

        <Column field="level" :header="t('Level')" style="min-width:120px">
          <template #body="slotProps">
            <div class="flex items-center gap-1.5">
              <div v-for="n in slotProps.node.data.level" :key="n" class="w-2 h-2 rounded-full" :style="`opacity: ${n / slotProps.node.data.level}; background: #6FCE74;`"></div>
              <span class="ml-1 text-sm text-surface-600 dark:text-surface-400">{{ t('Level {n}', { n: slotProps.node.data.level }) }}</span>
            </div>
          </template>
        </Column>

        <Column field="workflowStatus" :header="t('org_col_bsc_status')" style="min-width:140px">
          <template #body="slotProps">
            <span
              class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wide"
              :class="workflowBadgeClass(slotProps.node.data.workflowStatus)"
            >
              {{ workflowLabel(slotProps.node.data.workflowStatus) }}
            </span>
          </template>
        </Column>

        <Column field="objectivesCount" :header="t('Objectives')" style="min-width:120px">
          <template #body="slotProps">
            <span class="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300">
              <i class="pi pi-bullseye text-[10px]"></i>{{ slotProps.node.data.objectivesCount || 0 }}
            </span>
          </template>
        </Column>

        <Column field="kpisCount" :header="t('KPIs')" style="min-width:100px">
          <template #body="slotProps">
            <span class="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
              <i class="pi pi-chart-line text-[10px]"></i>{{ slotProps.node.data.kpisCount || 0 }}
            </span>
          </template>
        </Column>

        <Column :header="t('org_col_actions')" style="min-width:120px; text-align:right">
          <template #body="slotProps">
            <div class="flex items-center justify-end gap-1">
              <Button icon="pi pi-eye" severity="info" text rounded size="small" v-tooltip.top="t('tooltip_view_details')" @click="$emit('view-unit-details', slotProps.node.data)" />
              <Button icon="pi pi-th-large" severity="help" text rounded size="small" v-tooltip.top="t('tooltip_view_bsc')" @click="$emit('view-bsc', slotProps.node.data)" />
              <Button icon="pi pi-pencil" severity="warning" text rounded size="small" v-tooltip.top="t('Edit')" @click="$emit('edit-unit', slotProps.node.data)" />
              <Button icon="pi pi-plus" severity="success" text rounded size="small" v-tooltip.top="t('tooltip_add_sub_unit')" @click="$emit('add-sub-unit', slotProps.node.data)" />
            </div>
          </template>
        </Column>
      </TreeTable>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import TreeTable from 'primevue/treetable'
import Column from 'primevue/column'
import {
  bscUnits,
  getObjectivesByUnit,
  getKpisByUnit,
  unitsVisibleOnOrganizationStructure,
  bscWorkflowStatusBadgeClass,
} from '@/service/bscStore'

const props = defineProps({
  loading: { type: Boolean, default: false },
  statusFilter: { type: String, default: 'all' },
})

defineEmits(['view-unit-details', 'edit-unit', 'add-sub-unit', 'view-bsc'])

const { t } = useI18n()

const visibleUnits = computed(() => unitsVisibleOnOrganizationStructure(bscUnits))

/** Include ancestors when filtering so pending rows stay attached under approved holding */
const poolFilteredForTree = computed(() => {
  const pool = visibleUnits.value
  const f = props.statusFilter
  if (!f || f === 'all') return pool

  const includeIds = new Set()
  pool.forEach((u) => {
    if ((u.status ?? 'approved') !== f) return
    includeIds.add(String(u.id))
    let pid = u.parentId
    while (pid != null && pid !== '') {
      includeIds.add(String(pid))
      const p = pool.find((x) => String(x.id) === String(pid))
      pid = p?.parentId ?? null
    }
  })
  return pool.filter((u) => includeIds.has(String(u.id)))
})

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

function workflowBadgeClass(status) {
  return bscWorkflowStatusBadgeClass(status ?? 'approved')
}

const buildNode = (unit) => {
  const pool = poolFilteredForTree.value
  const children = pool.filter((c) => c.parentId === unit.id).map(buildNode)
  return {
    key: unit.id,
    data: {
      id: unit.id,
      name: unit.name,
      type: unit.type,
      manager: unit.manager,
      employeeCount: unit.employeeCount,
      level: unit.level,
      workflowStatus: unit.status ?? 'approved',
      objectivesCount: getObjectivesByUnit(unit.id).length,
      kpisCount: getKpisByUnit(unit.id).length,
    },
    ...(children.length ? { children } : {}),
  }
}

const tableData = computed(() => poolFilteredForTree.value.filter((u) => !u.parentId).map(buildNode))

const getInitials = (name) => name?.split(' ').map(n => n[0]).join('').toUpperCase() || '?'
const getIcon = (type) => ({ Executive: 'pi pi-crown', Sector: 'pi pi-building', Department: 'pi pi-users', Team: 'pi pi-user' }[type] || 'pi pi-circle')
const getAvatarClass = (type) => ({
  Executive: 'bg-gradient-to-r from-indigo-700 to-blue-600',
  Sector: 'bg-gradient-to-r from-blue-600 to-indigo-600',
  Department: 'bg-gradient-to-r from-cyan-500 to-blue-500',
  Team: 'bg-gradient-to-r from-emerald-500 to-teal-500'
}[type] || 'bg-gradient-to-r from-slate-500 to-slate-700')
const getTagClass = (type) => ({
  Executive: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200',
  Sector: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  Department: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-200',
  Team: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200'
}[type] || 'bg-surface-100 text-surface-700')
</script>
