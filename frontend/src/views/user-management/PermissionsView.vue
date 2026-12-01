<template>
  <div class="permissions-page flex min-h-screen w-full overflow-x-hidden">

    <!-- ── Stats Sidebar ── -->
    <div class="w-72 min-h-screen bg-surface-0 dark:bg-surface-800 border-r border-surface-200 dark:border-surface-700 hidden lg:block flex-shrink-0">
      <div class="p-6 space-y-5">

        <!-- Permissions by module -->
        <div class="rounded-xl p-5 border border-surface-100 dark:border-surface-700 shadow-sm">
          <h4 class="font-semibold text-surface-800 dark:text-surface-0 mb-4 text-center text-sm">{{ t('um_perms_by_module') }}</h4>
          <div class="space-y-2 text-xs">
            <div v-for="mod in modules" :key="mod.label" class="flex items-center gap-2">
              <div class="w-3 h-3 rounded-full flex-shrink-0" :style="`background:${mod.color}`"></div>
              <span class="text-surface-600 dark:text-surface-300 flex-1 truncate">{{ translateModuleLabel(t, mod.label) }}</span>
              <span class="font-semibold text-surface-700 dark:text-surface-200">{{ permCountByModule(mod.label) }}</span>
            </div>
          </div>
        </div>

        <!-- Overview -->
        <div class="rounded-xl p-4 border border-surface-100 dark:border-surface-700 shadow-sm">
          <h4 class="text-sm font-semibold text-surface-700 dark:text-surface-200 mb-3 flex items-center gap-2">
            <i class="pi pi-key text-indigo-500"></i> {{ t('um_sidebar_overview') }}
          </h4>
          <div class="space-y-3">
            <div class="flex justify-between text-sm"><span class="text-surface-500">{{ t('um_perms_sidebar_total') }}</span><span class="font-bold text-indigo-600">{{ permissions.length }}</span></div>
            <div class="flex justify-between text-sm"><span class="text-surface-500">{{ t('um_perms_sidebar_modules') }}</span><span class="font-bold text-emerald-600">{{ modules.length }}</span></div>
            <div class="flex justify-between text-sm"><span class="text-surface-500">{{ t('um_perms_sidebar_roles_covered') }}</span><span class="font-bold text-blue-600">{{ localizedRoleHeaders.length }}</span></div>
            <div class="flex justify-between text-sm"><span class="text-surface-500">{{ t('um_perms_sidebar_avg') }}</span><span class="font-bold text-amber-600">{{ Math.round(permissions.length / localizedRoleHeaders.length) }}</span></div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="rounded-xl p-4 border border-surface-100 dark:border-surface-700 shadow-sm">
          <h4 class="text-sm font-semibold text-surface-700 dark:text-surface-200 mb-3 flex items-center gap-2">
            <i class="pi pi-bolt text-amber-500"></i> {{ t('um_quick_actions') }}
          </h4>
          <div class="space-y-1">
            <button class="w-full text-left text-xs px-3 py-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-700 text-surface-600 dark:text-surface-300 flex items-center gap-2 transition-colors"
                    type="button"
                    @click="$router.push('/roles')">
              <i class="pi pi-shield text-indigo-400"></i> {{ t('um_manage_roles') }}
            </button>
            <button v-if="authStore.hasRole('Super Admin')" class="w-full text-left text-xs px-3 py-2 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-surface-600 dark:text-surface-300 flex items-center gap-2 transition-colors"
                    type="button"
                    @click="openCreate">
              <i class="pi pi-plus text-indigo-500"></i> {{ t('um_add_permission') }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- ── Main Content ── -->
    <div class="flex-1 min-w-0">

      <!-- Header -->
      <div class="px-6 py-5 border-b border-surface-200 dark:border-surface-700 bg-surface-0 dark:bg-surface-900">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div class="flex items-start gap-4">
            <div class="w-1 self-stretch rounded-full" style="background: linear-gradient(180deg, #6FCE74 0%, #123C3F 100%);"></div>
            <div>
              <h1 class="text-2xl font-bold text-surface-900 dark:text-surface-0">{{ t('um_perms_title') }}</h1>
              <p class="text-sm text-surface-500">{{ t('um_perms_subtitle') }}</p>
            </div>
          </div>
          <Button v-if="authStore.hasRole('Super Admin')" :label="t('um_add_permission')" icon="pi pi-plus" @click="openCreate"
                  style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%); border: none; color: #fff;" />
        </div>

        <!-- Stat Cards -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-5">
          <div v-for="card in statCards" :key="card.label" class="p-4 rounded-xl text-white shadow-md" :style="`background:${card.bg}`">
            <div class="text-2xl font-bold">{{ card.value }}</div>
            <div class="text-sm opacity-90">{{ card.label }}</div>
          </div>
        </div>
      </div>

      <!-- Filters -->
      <div class="px-6 py-3 border-b border-surface-100 dark:border-surface-700 bg-surface-0/95 dark:bg-surface-900/95">
        <div class="flex flex-col sm:flex-row gap-3">
          <div class="flex-1">
            <IconField>
              <InputIcon class="pi pi-search" />
              <InputText v-model="searchQuery" :placeholder="t('um_search_perms_main')" class="w-full" />
            </IconField>
          </div>
          <Select v-model="filterModule" :options="moduleOptions" optionLabel="label" optionValue="value"
                  :placeholder="t('um_filter_all_modules')" class="w-full sm:w-52" />
        </div>
      </div>

      <!-- Permission Groups -->
      <div class="p-6 space-y-8">
        <div v-for="mod in visibleModules" :key="mod.label"
             class="bg-surface-0 dark:bg-surface-800 rounded-xl shadow-sm border border-surface-100 dark:border-surface-700 overflow-hidden">

          <!-- Module Header -->
          <div class="flex items-center gap-3 px-5 py-3 border-b border-surface-100 dark:border-surface-700"
               :style="`background:${mod.color}10; border-left:4px solid ${mod.color};`">
            <i :class="mod.icon" :style="`color:${mod.color}`" class="text-base"></i>
            <h3 class="text-sm font-bold text-surface-800 dark:text-surface-0">{{ translateModuleLabel(t, mod.label) }}</h3>
            <span class="text-xs text-surface-400 ml-auto">{{ t('um_permissions_count', { n: filteredByModule(mod.label).length }) }}</span>
          </div>

          <!-- Permission rows -->
          <div class="overflow-x-auto">
            <table class="w-full border-collapse">
              <thead>
                <tr class="bg-surface-50 dark:bg-surface-700/50 border-b border-surface-100 dark:border-surface-700">
                  <th class="text-left py-2.5 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide w-60">{{ t('um_col_permission') }}</th>
                  <th class="text-left py-2.5 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide w-52">{{ t('um_col_description') }}</th>
                  <th v-for="role in localizedRoleHeaders" :key="role.key"
                      class="py-2.5 px-3 text-center text-xs font-semibold uppercase tracking-wide whitespace-nowrap cursor-help"
                      v-tooltip.top="roleColumnTooltip(role)"
                      :style="`color:${role.color}`">
                    {{ role.label }}
                  </th>
                  <th class="py-2.5 px-3 text-center text-xs font-semibold text-surface-500 uppercase tracking-wide">{{ t('um_col_actions') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="filteredByModule(mod.label).length === 0">
                  <td :colspan="3 + localizedRoleHeaders.length" class="py-8 text-center text-surface-400 text-sm italic">
                    {{ t('um_no_permissions_match') }}
                  </td>
                </tr>
                <tr v-for="perm in filteredByModule(mod.label)" :key="perm.id"
                    class="border-b border-surface-50 dark:border-surface-700 hover:bg-surface-50 dark:hover:bg-surface-700/40 transition-colors group">
                  <td class="py-3 px-4">
                    <div class="flex items-center gap-2">
                      <i class="pi pi-key text-[11px]" :style="`color:${mod.color}`"></i>
                      <span class="text-sm font-semibold text-surface-900 dark:text-surface-100 capitalize">{{ translatePermissionName(t, perm.name) }}</span>
                    </div>
                  </td>
                  <td class="py-3 px-4 text-xs text-surface-500 dark:text-surface-400 max-w-[200px]">{{ translatePermissionDescription(t, perm.description, perm) }}</td>
                  <td v-for="role in localizedRoleHeaders" :key="role.key" class="py-3 px-3 text-center">
                    <i v-if="perm.roles.includes(role.key)"
                       class="pi pi-check-circle text-base" :style="`color:${mod.color}`"></i>
                    <i v-else class="pi pi-minus text-surface-300 dark:text-surface-600"></i>
                  </td>
                  <td class="py-3 px-3">
                    <div v-if="authStore.hasRole('Super Admin')" class="flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button icon="pi pi-pencil" text rounded size="small" severity="secondary"
                              v-tooltip.top="t('Edit')" @click="openEdit(perm)" />
                      <Button icon="pi pi-trash" text rounded size="small" severity="danger"
                              v-tooltip.top="t('Delete')" @click="deletePerm(perm)" />
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Add / Edit Dialog -->
  <Dialog v-model:visible="showDialog" :header="editingPerm ? t('um_dialog_edit_permission') : t('um_dialog_add_permission')" modal class="w-full max-w-lg">
    <div class="space-y-4 pt-2">
      <div>
        <label class="text-xs font-semibold text-surface-600 uppercase tracking-wide block mb-1.5">{{ t('um_label_permission_name') }}</label>
        <InputText v-model="form.name" :placeholder="t('um_placeholder_perm_name')" class="w-full" />
        <p class="text-xs text-surface-400 mt-1">{{ t('um_perm_name_hint') }}</p>
      </div>
      <div>
        <label class="text-xs font-semibold text-surface-600 uppercase tracking-wide block mb-1.5">{{ t('um_label_description') }}</label>
        <Textarea v-model="form.description" rows="2" class="w-full"
                  :placeholder="t('um_placeholder_perm_desc')" />
      </div>
      <div>
        <label class="text-xs font-semibold text-surface-600 uppercase tracking-wide block mb-1.5">{{ t('um_field_module') }} *</label>
        <Select v-model="form.module" :options="modules" optionLabel="label" optionValue="label"
                :placeholder="t('um_placeholder_select_module')" class="w-full">
          <template #option="{ option }">
            <div class="flex items-center gap-2">
              <i :class="option.icon" :style="`color:${option.color}`"></i>
              <span>{{ translateModuleLabel(t, option.label) }}</span>
            </div>
          </template>
        </Select>
      </div>
      <div>
        <label class="text-xs font-semibold text-surface-600 uppercase tracking-wide block mb-2">{{ t('um_label_assign_roles') }}</label>
        <div class="grid grid-cols-2 gap-2 p-3 rounded-lg bg-surface-50 dark:bg-surface-700 border border-surface-100 dark:border-surface-600">
          <label v-for="role in localizedRoleHeaders" :key="role.key"
                 class="flex items-center gap-2 cursor-pointer text-sm hover:text-indigo-600 transition-colors">
            <Checkbox v-model="form.roles" :value="role.key" />
            <span class="font-medium leading-tight" :style="`color:${role.color}`" v-tooltip.top="role.dbRoleName">{{ translateRoleDisplayName(t, role.key) }}</span>
          </label>
        </div>
      </div>
    </div>
    <template #footer>
      <Button :label="t('um_cancel')" outlined severity="secondary" @click="showDialog = false" />
      <Button :label="editingPerm ? t('um_save_changes') : t('um_add_permission')" icon="pi pi-check" @click="savePerm"
              style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%); border: none; color: #fff;" />
    </template>
  </Dialog>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/stores/auth'
import {
  roleHeaders as roleHeadersSeed,
  permissionRows as permissionRowsSeed,
} from './permissionsMatrix.js'
import {
  translateModuleLabel,
  translatePermissionName,
  translatePermissionDescription,
  translateRoleColumn,
  translateRoleDisplayName,
} from '@/utils/userManagementTranslate.js'

const router = useRouter()
const { t } = useI18n()
const authStore = useAuthStore()

const localizedRoleHeaders = computed(() =>
  roleHeadersSeed.map((r) => ({
    ...r,
    label: translateRoleColumn(t, r.key),
    fullLabel: translateRoleDisplayName(t, r.key),
  })),
)

const roleColumnTooltip = (role) =>
  `${translateRoleDisplayName(t, role.key)} · ${role.dbRoleName}`

const searchQuery  = ref('')
const filterModule = ref(null)

const showDialog  = ref(false)
const editingPerm = ref(null)
const form = ref({ name: '', description: '', module: null, roles: [] })

// ── Modules — mapped to actual BSC system features ──────────────────────────
const modules = [
  { label: 'Balanced Scorecards', icon: 'pi pi-th-large',    color: '#6FCE74' },
  { label: 'Objectives',          icon: 'pi pi-bullseye',    color: '#8b5cf6' },
  { label: 'KPI Management',      icon: 'pi pi-chart-line',  color: '#10b981' },
  { label: 'Reports & Analytics', icon: 'pi pi-file-export', color: '#3b82f6' },
  { label: 'User Management',     icon: 'pi pi-users',       color: '#f59e0b' },
  { label: 'Roles & Permissions', icon: 'pi pi-shield',      color: '#ec4899' },
  { label: 'System Configuration',icon: 'pi pi-sliders-h',   color: '#f97316' },
  { label: 'Dashboard',           icon: 'pi pi-chart-bar',   color: '#0ea5e9' },
]

const permissions = reactive(permissionRowsSeed.map((row) => ({ ...row, roles: [...row.roles] })))

// ── Helpers ─────────────────────────────────────────────────────────────────
const permCountByModule = (label) => permissions.filter(p => p.module === label).length

const filteredByModule = (label) => {
  const q = searchQuery.value.trim().toLowerCase()
  return permissions.filter(p => {
    if (p.module !== label) return false
    if (!q) return true
    return p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
  })
}

const visibleModules = computed(() => {
  if (filterModule.value) return modules.filter(m => m.label === filterModule.value)
  if (searchQuery.value.trim()) return modules.filter(m => filteredByModule(m.label).length > 0)
  return modules
})

const moduleOptions = computed(() => [
  { label: t('um_filter_all_modules'), value: null },
  ...modules.map((m) => ({
    label: translateModuleLabel(t, m.label),
    value: m.label,
  })),
])

const statCards = computed(() => [
  {
    label: t('um_stat_total_perms'),
    value: permissions.length,
    bg: 'linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%)',
  },
  {
    label: t('um_stat_modules'),
    value: modules.length,
    bg: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
  },
  {
    label: t('um_stat_roles_covered'),
    value: localizedRoleHeaders.value.length,
    bg: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
  },
  {
    label: t('um_stat_avg_role'),
    value:
      localizedRoleHeaders.value.length > 0
        ? Math.round(permissions.length / localizedRoleHeaders.value.length)
        : 0,
    bg: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
  },
])

// ── Dialog helpers ────────────────────────────────────────────────────────────
const openCreate = () => {
  editingPerm.value = null
  form.value = { name: '', description: '', module: null, roles: [] }
  showDialog.value = true
}
const openEdit = (perm) => {
  editingPerm.value = perm
  form.value = { name: perm.name, description: perm.description, module: perm.module, roles: [...perm.roles] }
  showDialog.value = true
}
const savePerm = () => {
  if (!form.value.name.trim() || !form.value.module) return
  if (editingPerm.value) {
    Object.assign(editingPerm.value, { ...form.value })
  } else {
    const maxId = permissions.reduce((m, p) => Math.max(m, p.id), 0)
    permissions.push({ id: maxId + 1, ...form.value })
  }
  showDialog.value = false
}
const deletePerm = (perm) => {
  const idx = permissions.findIndex(p => p.id === perm.id)
  if (idx >= 0) permissions.splice(idx, 1)
}
</script>
