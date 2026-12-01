<template>
  <div class="roles-page flex min-h-screen w-full overflow-x-hidden">

    <!-- ── Stats Sidebar ── -->
    <div class="w-72 min-h-screen bg-surface-0 dark:bg-surface-800 border-r border-surface-200 dark:border-surface-700 hidden lg:block flex-shrink-0">
      <div class="p-6 space-y-5">

        <!-- Role distribution chart -->
        <div class="rounded-xl p-5 border border-surface-100 dark:border-surface-700 shadow-sm">
          <h4 class="font-semibold text-surface-800 dark:text-surface-0 mb-4 text-center text-sm">{{ t('um_role_distribution') }}</h4>
          <div class="flex justify-center mb-3">
            <Chart type="doughnut" :data="roleChartData" :options="chartOptions" class="w-32 h-32" />
          </div>
          <div class="space-y-2 text-xs">
            <div v-for="cat in roleCategories" :key="cat.label" class="flex items-center gap-2">
              <div class="w-3 h-3 rounded-full flex-shrink-0" :style="`background:${cat.color}`"></div>
              <span class="text-surface-600 dark:text-surface-300 flex-1">{{ cat.label }}</span>
              <span class="font-semibold text-surface-700 dark:text-surface-200">{{ cat.count }}</span>
            </div>
          </div>
        </div>

        <!-- Overview -->
        <div class="rounded-xl p-4 border border-surface-100 dark:border-surface-700 shadow-sm">
          <h4 class="text-sm font-semibold text-surface-700 dark:text-surface-200 mb-3 flex items-center gap-2">
            <i class="pi pi-shield text-indigo-500"></i> {{ t('um_sidebar_overview') }}
          </h4>
          <div class="space-y-3">
            <div class="flex justify-between text-sm"><span class="text-surface-500">{{ t('um_roles_sidebar_total_roles') }}</span>   <span class="font-bold text-indigo-600">{{ roles.length }}</span></div>
            <div class="flex justify-between text-sm"><span class="text-surface-500">{{ t('um_cat_active') }}</span>        <span class="font-bold text-emerald-600">{{ roles.filter(r => r.status === 'active').length }}</span></div>
            <div class="flex justify-between text-sm"><span class="text-surface-500">{{ t('um_roles_sidebar_system') }}</span>  <span class="font-bold text-amber-600">{{ roles.filter(r => r.type === 'system').length }}</span></div>
            <div class="flex justify-between text-sm"><span class="text-surface-500">{{ t('um_roles_sidebar_custom') }}</span>  <span class="font-bold text-blue-600">{{ roles.filter(r => r.type === 'custom').length }}</span></div>
            <div class="flex justify-between text-sm"><span class="text-surface-500">{{ t('um_roles_sidebar_total_users') }}</span>   <span class="font-bold text-surface-700 dark:text-surface-200">{{ roles.reduce((s, r) => s + r.userCount, 0) }}</span></div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div v-if="canMutateRolesCatalog || canNavigateToPermissionsIam" class="rounded-xl p-4 border border-surface-100 dark:border-surface-700 shadow-sm">
          <h4 class="text-sm font-semibold text-surface-700 dark:text-surface-200 mb-3 flex items-center gap-2">
            <i class="pi pi-bolt text-amber-500"></i> {{ t('um_quick_actions') }}
          </h4>
          <div class="space-y-1">
            <button v-if="canMutateRolesCatalog" class="w-full text-left text-xs px-3 py-2 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-surface-600 dark:text-surface-300 flex items-center gap-2 transition-colors"
                    type="button"
                    @click="openCreate">
              <i class="pi pi-plus text-indigo-500"></i> {{ t('um_new_role') }}
            </button>
            <button v-if="canNavigateToPermissionsIam" class="w-full text-left text-xs px-3 py-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-700 text-surface-600 dark:text-surface-300 flex items-center gap-2 transition-colors"
                    type="button"
                    @click="$router.push('/permissions')">
              <i class="pi pi-key text-surface-400"></i> {{ t('um_manage_permissions') }}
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
              <h1 class="text-2xl font-bold text-surface-900 dark:text-surface-0">{{ t('um_roles_title') }}</h1>
              <p class="text-sm text-surface-500">{{ t('um_roles_subtitle') }}</p>
            </div>
          </div>
          <Button v-if="canMutateRolesCatalog" :label="t('um_create_role_btn')" icon="pi pi-plus" @click="openCreate"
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
              <InputText v-model="searchQuery" :placeholder="t('um_search_roles_placeholder')" class="w-full" />
            </IconField>
          </div>
          <Select v-model="filterType"   :options="typeOptions"   optionLabel="label" optionValue="value" :placeholder="t('um_filter_all_types')"   class="w-full sm:w-44" />
          <Select v-model="filterStatus" :options="statusOptions" optionLabel="label" optionValue="value" :placeholder="t('um_filter_all_status')"  class="w-full sm:w-40" />
        </div>
      </div>

      <!-- Roles Table -->
      <div class="p-6">
        <div class="bg-surface-0 dark:bg-surface-800 rounded-xl shadow-sm border border-surface-100 dark:border-surface-700 overflow-x-auto">
          <table class="w-full border-collapse">
            <thead>
              <tr class="bg-surface-50 dark:bg-surface-700 border-b border-surface-200 dark:border-surface-600">
                <th class="text-left py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">{{ t('um_col_role') }}</th>
                <th class="text-left py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">{{ t('um_col_description') }}</th>
                <th class="text-left py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide min-w-[220px]">{{ t('um_col_key_permissions') }}</th>
                <th class="text-left py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">{{ t('um_col_type') }}</th>
                <th class="text-center py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">{{ t('um_col_users') }}</th>
                <th class="text-center py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">{{ t('um_col_actions') }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="filteredRoles.length === 0">
                <td colspan="6" class="py-16 text-center text-surface-400 italic">{{ t('um_no_roles_filters') }}</td>
              </tr>
              <tr v-for="role in filteredRoles" :key="role.id"
                  class="border-b border-surface-100 dark:border-surface-700 hover:bg-indigo-50/40 dark:hover:bg-surface-700/60 transition-colors group">

                <!-- Role name + badge -->
                <td class="py-4 px-4">
                  <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                         :style="`background:${role.color}20; border:1px solid ${role.color}50;`">
                      <i :class="role.icon" :style="`color:${role.color}`" class="text-sm"></i>
                    </div>
                    <div>
                      <div class="text-sm font-bold text-surface-900 dark:text-surface-100">{{ localizedRoleName(role) }}</div>
                      <div class="text-[10px] text-surface-400 dark:text-surface-500 font-medium mt-0.5">{{ role.dbRoleName }}</div>
                      <span class="text-[11px] px-2 py-0.5 rounded-full font-medium"
                            :class="role.status === 'active'
                              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
                              : 'bg-surface-100 text-surface-500 dark:bg-surface-700 dark:text-surface-400'">
                        {{ formatRoleStatus(role.status) }}
                      </span>
                    </div>
                  </div>
                </td>

                <!-- Description -->
                <td class="py-4 px-4 text-sm text-surface-600 dark:text-surface-300 max-w-[180px]">{{ localizedRoleDescription(role) }}</td>

                <!-- Key permissions -->
                <td class="py-4 px-4 min-w-[220px]">
                  <ul class="space-y-1">
                    <li v-for="perm in role.permissions" :key="perm"
                        class="flex items-start gap-1.5 text-xs text-surface-600 dark:text-surface-300">
                      <span class="inline-block w-2 h-2 rounded-full mt-0.5 flex-shrink-0" :style="`background:${role.color}`"></span>
                      {{ translatePermissionName(t, perm) }}
                    </li>
                  </ul>
                </td>

                <!-- Type badge -->
                <td class="py-4 px-4">
                  <span class="text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap"
                        :class="role.type === 'system'
                          ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'
                          : 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300'">
                    {{ formatRoleType(role.type) }}
                  </span>
                </td>

                <!-- User count -->
                <td class="py-4 px-4 text-center text-sm font-bold text-surface-700 dark:text-surface-200">{{ role.userCount }}</td>

                <!-- Actions -->
                <td class="py-4 px-4">
                  <div class="flex items-center justify-center gap-1">
                    <Button icon="pi pi-eye"    text rounded size="small" severity="info"      v-tooltip.top="t('View')"               @click="viewRole(role)" />
                    <Button v-if="canMutateRolesCatalog" icon="pi pi-pencil" text rounded size="small" severity="secondary"  v-tooltip.top="t('Edit')"               @click="editRole(role)" />
                    <Button v-if="canMutateRolesCatalog" icon="pi pi-key"    text rounded size="small" style="color:#6FCE74" v-tooltip.top="t('um_tooltip_assign_perms')" @click="openPermissions(role)" />
                    <Button v-if="canMutateRolesCatalog && role.type !== 'system'" icon="pi pi-trash" text rounded size="small" severity="danger"
                            v-tooltip.top="t('Delete')" @click="deleteRole(role)" />
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- ── Create / Edit Dialog ── -->
    <Dialog v-model:visible="showDialog" :header="editingRole ? t('um_dialog_edit_role') : t('um_dialog_create_role')" modal class="w-full max-w-lg">
      <div class="space-y-4 pt-2">
        <div>
          <label class="text-xs font-semibold text-surface-600 uppercase tracking-wide block mb-1.5">{{ t('um_label_role_name') }}</label>
          <InputText v-model="form.name" :placeholder="t('um_placeholder_role_name')" class="w-full" />
        </div>
        <div>
          <label class="text-xs font-semibold text-surface-600 uppercase tracking-wide block mb-1.5">{{ t('um_label_description') }}</label>
          <Textarea v-model="form.description" rows="3" class="w-full" :placeholder="t('um_placeholder_role_desc')" />
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="text-xs font-semibold text-surface-600 uppercase tracking-wide block mb-1.5">{{ t('um_label_type') }}</label>
            <Select v-model="form.type" :options="roleTypeSelectOptions" optionLabel="label" optionValue="value" class="w-full" />
          </div>
          <div>
            <label class="text-xs font-semibold text-surface-600 uppercase tracking-wide block mb-1.5">{{ t('um_label_status') }}</label>
            <Select v-model="form.status" :options="roleStatusSelectOptions" optionLabel="label" optionValue="value" class="w-full" />
          </div>
        </div>
      </div>
      <template #footer>
        <Button :label="t('um_cancel')" outlined severity="secondary" @click="showDialog = false" />
        <Button :label="editingRole ? t('um_save_changes') : t('um_create_role_btn')" icon="pi pi-check" @click="saveRole"
                style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%); border: none; color: #fff;" />
      </template>
    </Dialog>

    <!-- ── View Dialog ── -->
    <Dialog v-model:visible="showViewDialog" :header="viewingRole ? localizedRoleName(viewingRole) : ''" modal class="w-full max-w-xl">
      <div v-if="viewingRole" class="space-y-5 pt-2">
        <div class="flex items-center gap-4 p-4 rounded-xl"
             :style="`background:${viewingRole.color}12; border:1px solid ${viewingRole.color}30;`">
          <div class="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
               :style="`background:${viewingRole.color}25;`">
            <i :class="viewingRole.icon" :style="`color:${viewingRole.color};font-size:1.5rem`"></i>
          </div>
          <div class="min-w-0">
            <h3 class="text-lg font-bold text-surface-900 dark:text-surface-0">{{ localizedRoleName(viewingRole) }}</h3>
            <p class="text-sm text-surface-500">{{ localizedRoleDescription(viewingRole) }}</p>
            <div class="flex gap-2 mt-2">
              <span class="text-xs px-2 py-0.5 rounded-full font-semibold bg-emerald-100 text-emerald-700">{{ formatRoleStatus(viewingRole.status) }}</span>
              <span class="text-xs px-2 py-0.5 rounded-full font-semibold"
                    :class="viewingRole.type === 'system' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'">
                {{ formatRoleType(viewingRole.type) }}
              </span>
            </div>
          </div>
        </div>

        <div>
          <h4 class="text-xs font-bold uppercase tracking-wide text-surface-500 mb-2">{{ t('um_view_key_permissions') }}</h4>
          <ul class="space-y-2 columns-2">
            <li v-for="perm in viewingRole.permissions" :key="perm"
                class="flex items-center gap-2 text-sm text-surface-700 dark:text-surface-200">
              <i class="pi pi-check-circle text-emerald-500 flex-shrink-0"></i> {{ translatePermissionName(t, perm) }}
            </li>
          </ul>
        </div>

        <div class="flex items-center gap-4 p-3 bg-surface-50 dark:bg-surface-700 rounded-lg">
          <div>
            <div class="text-xs text-surface-500">{{ t('um_view_role_type') }}</div>
            <div class="text-sm font-semibold text-surface-800 dark:text-surface-100">{{ formatRoleType(viewingRole.type) }}</div>
          </div>
          <div class="ms-auto text-right">
            <div class="text-xs text-surface-500">{{ t('um_view_users_assigned') }}</div>
            <div class="text-sm font-bold text-surface-800 dark:text-surface-100">{{ viewingRole.userCount }}</div>
          </div>
        </div>
      </div>
      <template #footer>
        <Button :label="t('um_close')" outlined @click="showViewDialog = false" />
        <Button :label="t('um_edit_role_btn')" icon="pi pi-pencil"
                @click="() => { showViewDialog = false; editRole(viewingRole) }"
                style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%); border: none; color: #fff;" />
      </template>
    </Dialog>

    <!-- ── Assign Permissions Dialog ── -->
    <Dialog v-model:visible="showPermDialog" :header="permRole ? t('um_label_assign_perms_title', { name: localizedRoleName(permRole) }) : ''" modal class="w-full max-w-2xl">
      <div v-if="permRole" class="pt-2 space-y-4">

        <!-- Role badge -->
        <div class="flex items-center gap-3 p-3 rounded-xl"
             :style="`background:${permRole.color}12; border:1px solid ${permRole.color}30;`">
          <div class="w-9 h-9 rounded-lg flex items-center justify-center" :style="`background:${permRole.color}25;`">
            <i :class="permRole.icon" :style="`color:${permRole.color}`"></i>
          </div>
          <div>
            <div class="text-sm font-bold text-surface-900 dark:text-surface-100">{{ localizedRoleName(permRole) }}</div>
            <div class="text-xs text-surface-500">{{ localizedRoleDescription(permRole) }}</div>
          </div>
          <div class="ms-auto text-right">
            <div class="text-xs text-surface-400">{{ t('um_selected') }}</div>
            <div class="text-lg font-bold" :style="`color:${permRole.color}`">{{ selectedPerms.length }}</div>
          </div>
        </div>

        <!-- Permission search -->
        <IconField>
          <InputIcon class="pi pi-search" />
          <InputText v-model="permSearch" :placeholder="t('um_search_perms_placeholder')" class="w-full" />
        </IconField>

        <!-- Permission groups -->
        <div class="space-y-3 max-h-[50vh] overflow-y-auto pr-1">
          <div v-for="grp in visiblePermGroups" :key="grp.label"
               class="rounded-xl border border-surface-100 dark:border-surface-700 overflow-hidden">
            <div class="flex items-center gap-2 px-4 py-2.5 cursor-pointer select-none"
                 :style="`background:${grp.color}10; border-left:3px solid ${grp.color};`"
                 @click="toggleGroup(grp)">
              <i :class="grp.icon" :style="`color:${grp.color}`" class="text-sm"></i>
              <span class="text-sm font-semibold text-surface-700 dark:text-surface-200 flex-1">{{ translateModuleLabel(t, grp.label) }}</span>
              <span class="text-xs text-surface-400">
                {{ grp.permissions.filter(p => selectedPerms.includes(p)).length }}/{{ grp.permissions.length }}
              </span>
              <i class="pi pi-angle-down text-xs text-surface-400"></i>
            </div>
            <div class="divide-y divide-surface-50 dark:divide-surface-700">
              <label v-for="perm in grp.permissions" :key="perm"
                     class="flex items-center gap-3 px-4 py-2.5 hover:bg-surface-50 dark:hover:bg-surface-700/50 cursor-pointer transition-colors">
                <Checkbox v-model="selectedPerms" :value="perm" />
                <span class="text-sm text-surface-700 dark:text-surface-200">{{ translatePermissionName(t, perm) }}</span>
              </label>
            </div>
          </div>
        </div>

        <!-- Bulk actions -->
        <div class="flex gap-2 pt-1">
          <button type="button" class="text-xs text-indigo-600 hover:underline" @click="selectAllPerms">{{ t('um_select_all') }}</button>
          <span class="text-surface-300">|</span>
          <button type="button" class="text-xs text-surface-400 hover:underline" @click="selectedPerms = []">{{ t('um_clear') }}</button>
        </div>
      </div>
      <template #footer>
        <Button :label="t('um_cancel')" outlined severity="secondary" @click="showPermDialog = false" />
        <Button :label="t('um_save_permissions')" icon="pi pi-check" :loading="permSaving" :disabled="permSaving"
                @click="savePermissions"
                style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%); border: none; color: #fff;" />
      </template>
    </Dialog>
  </div>
</template>

<script setup>
import { ref, computed, reactive, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useToast } from 'primevue/usetoast'
import { useAuthStore } from '@/stores/auth'
import RoleService from '@/service/RoleService.js'
import { SETTINGS_NAV_ROLE_GROUPS } from '@/layout/main/menu.js'
import { ROLE_CATALOG } from './roleCatalog.js'
import {
  permissionNamesForRoleKey,
  matrixLabelsFromLaravelSlugs,
  permissionIdsFromMatrixLabels,
} from './permissionsMatrix.js'
import {
  translatePermissionName,
  translateModuleLabel,
  translateRoleDisplayName,
  translateRoleDescription,
} from '@/utils/userManagementTranslate.js'

const { t } = useI18n()
const toast = useToast()
const authStore = useAuthStore()

/** Laravel permission slug → DB id (from GET roles-permissions). */
const slugToPermissionId = ref(new Map())

function unwrapApiArray(res) {
  if (!res?.success) return null
  const d = res.data
  if (Array.isArray(d)) return d
  if (Array.isArray(d?.data)) return d.data
  return null
}

async function hydrateRolesFromApi() {
  try {
    const [rolesRes, permsRes] = await Promise.all([
      RoleService.getAllRoles(),
      RoleService.getAllPermissions(),
    ])

    const permList = unwrapApiArray(permsRes)
    if (permList) {
      const m = new Map()
      for (const p of permList) {
        if (p?.name != null && p?.id != null) {
          m.set(String(p.name).trim().toLowerCase(), p.id)
        }
      }
      slugToPermissionId.value = m
    }

    const apiRoles = unwrapApiArray(rolesRes)
    if (!apiRoles) {
      toast.add({
        severity: 'warn',
        summary: t('um_toast_roles_sync_title'),
        detail: t('um_toast_roles_sync_detail'),
        life: 5000,
      })
      return
    }

    const byName = new Map(apiRoles.map((r) => [r.name, r]))
    for (const role of roles) {
      const api = byName.get(role.dbRoleName)
      if (!api) continue
      role.apiRoleId = api.id
      if (typeof api.userCount === 'number') role.userCount = api.userCount
      if (api.description != null && String(api.description).trim() !== '') {
        role.description = api.description
      }
      if (api.status != null) {
        const s = String(api.status).toLowerCase()
        role.status = s === 'inactive' ? 'inactive' : 'active'
      }
      if (Array.isArray(api.permissions)) {
        const slugs = api.permissions
          .map((p) => (p && typeof p === 'object' && p.name != null ? p.name : p))
          .filter(Boolean)
        role.permissions = matrixLabelsFromLaravelSlugs(slugs)
      }
    }
  } catch (err) {
    console.error('hydrateRolesFromApi:', err)
    toast.add({
      severity: 'error',
      summary: t('Error'),
      detail: t('um_toast_roles_sync_failed'),
      life: 5000,
    })
  }
}

onMounted(() => {
  hydrateRolesFromApi()
})

/** Settings → Permissions nav — Super Admin & System Administrator only (matches sidebar). */
const canNavigateToPermissionsIam = computed(() =>
  authStore.hasAnyRole(SETTINGS_NAV_ROLE_GROUPS.permissions),
)

/** Role catalog mutations — Super Admin only (matches API RoleController store/update/destroy). */
const canMutateRolesCatalog = computed(() => authStore.hasRole('Super Admin'))

function localizedRoleName(role) {
  if (!role) return ''
  if (role.matrixRoleKey) return translateRoleDisplayName(t, role.matrixRoleKey)
  return role.name
}

function localizedRoleDescription(role) {
  if (!role) return ''
  if (role.matrixRoleKey) return translateRoleDescription(t, role.matrixRoleKey)
  return role.description ?? ''
}

function formatRoleType(type) {
  return type === 'system' ? t('um_type_system') : t('um_type_custom')
}

function formatRoleStatus(status) {
  return status === 'active' ? t('um_status_active') : t('um_status_inactive')
}

function roleRowFromCatalog(def) {
  return {
    id: def.id,
    apiRoleId: null,
    matrixRoleKey: def.matrixKey,
    dbRoleName: def.dbRoleName,
    name: def.displayName,
    type: def.type,
    status: def.status,
    userCount: def.userCount,
    icon: def.icon,
    color: def.color,
    description: def.description,
    permissions: permissionNamesForRoleKey(def.matrixKey),
  }
}

// ── Roles: built from ROLE_CATALOG (one logical role per matrix column; slash titles are display aliases) ──
const roles = reactive(ROLE_CATALOG.map(roleRowFromCatalog))

// ── Filters ──────────────────────────────────────────────────────────────────
const searchQuery  = ref('')
const filterType   = ref(null)
const filterStatus = ref(null)

const typeOptions = computed(() => [
  { label: t('um_filter_all_types'), value: null },
  { label: t('um_type_system'), value: 'system' },
  { label: t('um_type_custom'), value: 'custom' },
])
const statusOptions = computed(() => [
  { label: t('um_filter_all_status'), value: null },
  { label: t('um_status_active'), value: 'active' },
  { label: t('um_status_inactive'), value: 'inactive' },
])

const roleTypeSelectOptions = computed(() => [
  { label: t('um_type_system'), value: 'system' },
  { label: t('um_type_custom'), value: 'custom' },
])

const roleStatusSelectOptions = computed(() => [
  { label: t('um_status_active'), value: 'active' },
  { label: t('um_status_inactive'), value: 'inactive' },
])

const filteredRoles = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return roles.filter(r => {
    if (filterType.value   && r.type   !== filterType.value)   return false
    if (filterStatus.value && r.status !== filterStatus.value) return false
    if (!q) return true
    const dn = (r.dbRoleName || '').toLowerCase()
    return r.name.toLowerCase().includes(q) || r.description.toLowerCase().includes(q) || dn.includes(q)
  })
})

// ── Sidebar computed ──────────────────────────────────────────────────────────
const roleCategories = computed(() => [
  { label: t('um_cat_system_roles'), color: '#f59e0b', count: roles.filter(r => r.type === 'system').length },
  { label: t('um_cat_custom_roles'), color: '#3b82f6', count: roles.filter(r => r.type === 'custom').length },
  { label: t('um_cat_active'), color: '#10b981', count: roles.filter(r => r.status === 'active').length },
  { label: t('um_cat_inactive'), color: '#94a3b8', count: roles.filter(r => r.status === 'inactive').length },
])

const roleChartData = computed(() => ({
  labels: [t('um_chart_system'), t('um_chart_custom')],
  datasets: [{
    data: [roles.filter(r => r.type === 'system').length, roles.filter(r => r.type === 'custom').length],
    backgroundColor: ['#f59e0b', '#3b82f6'],
    borderWidth: 0,
  }],
}))

const chartOptions = {
  cutout: '60%', responsive: true, maintainAspectRatio: false,
  plugins: { legend: { display: false } }, elements: { arc: { borderWidth: 0 } }
}

const statCards = computed(() => [
  { label: t('um_stat_total_roles'), value: roles.length,                                  bg: 'linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%)' },
  { label: t('um_stat_system_roles'), value: roles.filter(r => r.type === 'system').length, bg: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' },
  { label: t('um_stat_custom_roles'), value: roles.filter(r => r.type === 'custom').length, bg: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)' },
  { label: t('um_stat_total_users_sum'), value: roles.reduce((s, r) => s + r.userCount, 0),   bg: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' },
])

// ── Create / Edit Dialog ──────────────────────────────────────────────────────
const showDialog  = ref(false)
const editingRole = ref(null)
const form = reactive({ name: '', description: '', type: 'custom', status: 'active' })

const openCreate = () => {
  editingRole.value = null
  Object.assign(form, { name: '', description: '', type: 'custom', status: 'active' })
  showDialog.value = true
}
const editRole = (role) => {
  editingRole.value = role
  Object.assign(form, { name: role.name, description: role.description, type: role.type, status: role.status })
  showDialog.value = true
}
const saveRole = () => {
  if (!form.name.trim()) return
  const payload = {
    name: form.name.trim(),
    description: form.description?.trim() ?? '',
    type: form.type,
    status: form.status,
  }
  if (editingRole.value) {
    if (editingRole.value.matrixRoleKey) {
      Object.assign(editingRole.value, payload)
    } else {
      Object.assign(editingRole.value, { ...payload, dbRoleName: form.name.trim() })
    }
  } else {
    roles.push({
      id: Date.now(),
      matrixRoleKey: null,
      dbRoleName: form.name.trim(),
      ...payload,
      permissions: [],
      userCount: 0,
      icon: 'pi pi-shield',
      color: '#6FCE74',
    })
  }
  showDialog.value = false
}
const deleteRole = (role) => {
  const idx = roles.findIndex(r => r.id === role.id)
  if (idx >= 0) roles.splice(idx, 1)
}

// ── View Dialog ───────────────────────────────────────────────────────────────
const showViewDialog = ref(false)
const viewingRole    = ref(null)
const viewRole = (role) => { viewingRole.value = role; showViewDialog.value = true }

// ── Assign Permissions Dialog ─────────────────────────────────────────────────
const showPermDialog = ref(false)
const permRole       = ref(null)
const permSearch     = ref('')
const selectedPerms  = ref([])

const allPermGroups = [
  { label: 'Balanced Scorecards', icon: 'pi pi-th-large',    color: '#6FCE74',
    permissions: ['View Scorecards', 'Create Scorecard', 'Edit Scorecard', 'Delete Scorecard'] },
  { label: 'Objectives',          icon: 'pi pi-bullseye',    color: '#8b5cf6',
    permissions: ['View Objectives', 'Create Objective', 'Edit Objective', 'Delete Objective'] },
  { label: 'KPI Management',      icon: 'pi pi-chart-line',  color: '#10b981',
    permissions: ['View KPIs', 'Create KPI', 'Edit KPI', 'Delete KPI', 'Enter KPI Actuals', 'Approve KPI Data', 'Add Commentary', 'Reopen Period'] },
  { label: 'Reports & Analytics', icon: 'pi pi-file-export', color: '#3b82f6',
    permissions: ['View Reports', 'Export Reports', 'Generate Report', 'View Analytics'] },
  { label: 'User Management',     icon: 'pi pi-users',       color: '#f59e0b',
    permissions: ['View Users', 'Create User', 'Edit User', 'Delete User', 'Assign Roles', 'Reset Password'] },
  { label: 'Roles & Permissions', icon: 'pi pi-shield',      color: '#ec4899',
    permissions: ['View Roles', 'Create Role', 'Edit Role', 'Delete Role', 'Assign Permissions'] },
  { label: 'System Configuration',icon: 'pi pi-sliders-h',   color: '#f97316',
    permissions: ['Org Hierarchy Setup', 'System Settings', 'Integration Settings', 'View Audit Logs'] },
  { label: 'Dashboard',           icon: 'pi pi-chart-bar',   color: '#0ea5e9',
    permissions: ['Executive Dashboard', 'Subsidiary / BU Dashboard', 'KPI Detail Dashboard'] },
]

const visiblePermGroups = computed(() => {
  const q = permSearch.value.trim().toLowerCase()
  if (!q) return allPermGroups
  return allPermGroups
    .map(g => ({ ...g, permissions: g.permissions.filter(p => p.toLowerCase().includes(q)) }))
    .filter(g => g.permissions.length > 0)
})

const openPermissions = (role) => {
  permRole.value      = role
  selectedPerms.value = [...role.permissions]
  permSearch.value    = ''
  showPermDialog.value = true
}
const toggleGroup = (grp) => {
  const all = grp.permissions.every(p => selectedPerms.value.includes(p))
  if (all) {
    selectedPerms.value = selectedPerms.value.filter(p => !grp.permissions.includes(p))
  } else {
    const toAdd = grp.permissions.filter(p => !selectedPerms.value.includes(p))
    selectedPerms.value = [...selectedPerms.value, ...toAdd]
  }
}
const selectAllPerms = () => {
  selectedPerms.value = allPermGroups.flatMap(g => g.permissions)
}

const permSaving = ref(false)

const savePermissions = async () => {
  const role = permRole.value
  if (!role) return

  if (!role.apiRoleId) {
    toast.add({
      severity: 'error',
      summary: t('Error'),
      detail: t('um_toast_roles_sync_detail'),
      life: 5000,
    })
    return
  }

  if (!slugToPermissionId.value?.size) {
    toast.add({
      severity: 'error',
      summary: t('Error'),
      detail: t('um_toast_permission_catalog_unavailable'),
      life: 5000,
    })
    return
  }
  permSaving.value = true
  try {
    const ids = permissionIdsFromMatrixLabels(selectedPerms.value, slugToPermissionId.value)
    const res = await RoleService.updateRole(role.apiRoleId, {
      name: role.dbRoleName,
      description: role.description ?? '',
      status: role.status === 'active' ? 'Active' : 'Inactive',
      permissions: ids,
    })

    if (res?.success === false) {
      toast.add({
        severity: 'error',
        summary: t('Error'),
        detail: res.message || t('um_toast_role_permissions_failed'),
        life: 5000,
      })
      return
    }

    role.permissions = [...selectedPerms.value]
    showPermDialog.value = false
    toast.add({
      severity: 'success',
      summary: t('Success'),
      detail: t('um_toast_role_permissions_saved'),
      life: 3000,
    })

    const names = authStore.user?.roles?.map((r) => r.name) ?? []
    if (names.includes(role.dbRoleName)) {
      try {
        await authStore.initializeAuth()
      } catch {
        /* ignore */
      }
    }
  } catch (err) {
    toast.add({
      severity: 'error',
      summary: t('Error'),
      detail: err?.response?.data?.message || err?.message || t('um_toast_role_permissions_failed'),
      life: 5000,
    })
  } finally {
    permSaving.value = false
  }
}
</script>
