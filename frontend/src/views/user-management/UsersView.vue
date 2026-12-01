<template>
  <div class="users-page flex min-h-screen w-full overflow-x-hidden">

    <!-- ── Stats Sidebar ── -->
    <div class="w-72 min-h-screen bg-surface-0 dark:bg-surface-800 border-r border-surface-200 dark:border-surface-700 hidden lg:block flex-shrink-0">
      <div class="p-6 space-y-5">

        <!-- User distribution chart -->
        <div class="rounded-xl p-5 border border-surface-100 dark:border-surface-700 shadow-sm">
          <h4 class="font-semibold text-surface-800 dark:text-surface-0 mb-4 text-center text-sm">{{ t('um_user_distribution') }}</h4>
          <div class="flex justify-center mb-3">
            <Chart type="doughnut" :data="userChartData" :options="chartOptions" class="w-32 h-32" />
          </div>
          <div class="space-y-2 text-xs">
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 rounded-full flex-shrink-0" style="background:#10b981"></div>
              <span class="text-surface-600 dark:text-surface-300 flex-1">{{ t('um_stat_active') }}</span>
              <span class="font-semibold text-surface-700 dark:text-surface-200">{{ activeUsersCount }}</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 rounded-full flex-shrink-0" style="background:#94a3b8"></div>
              <span class="text-surface-600 dark:text-surface-300 flex-1">{{ t('um_stat_inactive') }}</span>
              <span class="font-semibold text-surface-700 dark:text-surface-200">{{ inactiveUsersCount }}</span>
            </div>
          </div>
        </div>

        <!-- Overview -->
        <div class="rounded-xl p-4 border border-surface-100 dark:border-surface-700 shadow-sm">
          <h4 class="text-sm font-semibold text-surface-700 dark:text-surface-200 mb-3 flex items-center gap-2">
            <i class="pi pi-users text-indigo-500"></i> {{ t('um_sidebar_overview') }}
          </h4>
          <div class="space-y-3">
            <div class="flex justify-between text-sm"><span class="text-surface-500">{{ t('um_stat_total_users') }}</span>  <span class="font-bold text-indigo-600">{{ totalUsers }}</span></div>
            <div class="flex justify-between text-sm"><span class="text-surface-500">{{ t('um_stat_active') }}</span>       <span class="font-bold text-emerald-600">{{ activeUsersCount }}</span></div>
            <div class="flex justify-between text-sm"><span class="text-surface-500">{{ t('um_stat_inactive') }}</span>     <span class="font-bold text-surface-400">{{ inactiveUsersCount }}</span></div>
          </div>
        </div>

        <!-- Roles breakdown -->
        <div class="rounded-xl p-4 border border-surface-100 dark:border-surface-700 shadow-sm">
          <h4 class="text-sm font-semibold text-surface-700 dark:text-surface-200 mb-3 flex items-center gap-2">
            <i class="pi pi-shield text-amber-500"></i> {{ t('um_sidebar_by_role') }}
          </h4>
          <div class="space-y-2 text-xs max-h-36 overflow-y-auto">
            <div v-for="role in roleBreakdown" :key="role.name" class="flex items-center gap-2">
              <div class="w-2 h-2 rounded-full flex-shrink-0" style="background:#6FCE74"></div>
              <span class="text-surface-600 dark:text-surface-300 flex-1 truncate">{{ role.display_name || role.name }}</span>
              <span class="font-semibold text-surface-700 dark:text-surface-200">{{ role.count }}</span>
            </div>
            <div v-if="roleBreakdown.length === 0" class="text-surface-400 italic">{{ t('Loading...') }}</div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="rounded-xl p-4 border border-surface-100 dark:border-surface-700 shadow-sm">
          <h4 class="text-sm font-semibold text-surface-700 dark:text-surface-200 mb-3 flex items-center gap-2">
            <i class="pi pi-bolt text-amber-500"></i> Quick Actions
          </h4>
          <div class="space-y-1">
            <button class="w-full text-left text-xs px-3 py-2 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-surface-600 dark:text-surface-300 flex items-center gap-2 transition-colors"
                    @click="openCreateDialog">
              <i class="pi pi-plus text-indigo-500"></i> {{ t('um_add_user') }}
            </button>
            <button class="w-full text-left text-xs px-3 py-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-700 text-surface-600 dark:text-surface-300 flex items-center gap-2 transition-colors"
                    @click="$router.push('/roles')">
              <i class="pi pi-shield text-surface-400"></i> {{ t('um_manage_roles') }}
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
              <h1 class="text-2xl font-bold text-surface-900 dark:text-surface-0">{{ t('um_users_title') }}</h1>
              <p class="text-sm text-surface-500">{{ t('um_users_subtitle') }}</p>
            </div>
          </div>
          <Button :label="t('um_add_user')" icon="pi pi-plus" @click="openCreateDialog"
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
              <InputText v-model="searchQuery" :placeholder="t('um_search_users_placeholder')" class="w-full" />
            </IconField>
          </div>
          <Select v-model="selectedRole"   :options="roleOptions"   optionLabel="label" optionValue="value" :placeholder="t('um_filter_all_roles')"   class="w-full sm:w-48" />
          <Select v-model="selectedStatus" :options="statusOptions" optionLabel="label" optionValue="value" :placeholder="t('um_filter_all_status')"  class="w-full sm:w-40" />
        </div>
      </div>

      <!-- Users Table -->
      <div class="p-6">
        <div class="bg-surface-0 dark:bg-surface-800 rounded-xl shadow-sm border border-surface-100 dark:border-surface-700 overflow-x-auto">
          <table class="w-full border-collapse">
            <thead>
              <tr class="bg-surface-50 dark:bg-surface-700 border-b border-surface-200 dark:border-surface-600">
                <th class="text-left py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">{{ t('um_col_user') }}</th>
                <th class="text-left py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">{{ t('um_col_phone') }}</th>
                <th class="text-left py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">{{ t('um_col_role') }}</th>
                <th class="text-left py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">{{ t('um_col_status') }}</th>
                <th class="text-left py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">{{ t('um_col_joined') }}</th>
                <th class="text-center py-3 px-4 text-xs font-semibold text-surface-600 dark:text-surface-300 uppercase tracking-wide">{{ t('um_col_actions') }}</th>
              </tr>
            </thead>
            <tbody>
              <!-- Loading state -->
              <tr v-if="loading">
                <td colspan="6" class="py-16 text-center text-surface-400">
                  <i class="pi pi-spin pi-spinner text-2xl text-indigo-500 mb-2 block"></i>
                  {{ t('um_loading_users') }}
                </td>
              </tr>

              <!-- Empty state -->
              <tr v-else-if="filteredUsers.length === 0">
                <td colspan="6" class="py-16 text-center">
                  <i class="pi pi-users text-4xl text-surface-300 dark:text-surface-600 mb-3 block"></i>
                  <p class="text-surface-500 text-sm">{{ t('um_no_users_filters') }}</p>
                </td>
              </tr>

              <tr v-for="user in filteredUsers" :key="user.id"
                  class="border-b border-surface-100 dark:border-surface-700 hover:bg-indigo-50/40 dark:hover:bg-surface-700/60 transition-colors group">

                <!-- User avatar + name -->
                <td class="py-4 px-4">
                  <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold text-white"
                         style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%);">
                      {{ getUserInitials(user) }}
                    </div>
                    <div>
                      <div class="text-sm font-bold text-surface-900 dark:text-surface-100">{{ getUserFullName(user) }}</div>
                      <div class="text-xs text-surface-500 dark:text-surface-400">{{ user.email }}</div>
                    </div>
                  </div>
                </td>

                <!-- Phone -->
                <td class="py-4 px-4 text-sm text-surface-700 dark:text-surface-300">
                  {{ user.phone || '—' }}
                </td>

                <!-- Role badge -->
                <td class="py-4 px-4">
                  <span class="text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap"
                        :class="getRoleClass(user)">
                    {{ getUserRoleLabel(user) }}
                  </span>
                </td>

                <!-- Status badge -->
                <td class="py-4 px-4">
                  <span class="text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap inline-flex items-center gap-1"
                        :class="user.status === 'active'
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
                          : 'bg-surface-100 text-surface-500 dark:bg-surface-700 dark:text-surface-400'">
                    <span class="w-1.5 h-1.5 rounded-full inline-block"
                          :class="user.status === 'active' ? 'bg-emerald-500' : 'bg-surface-400'"></span>
                    {{ formatUserStatus(user.status) }}
                  </span>
                </td>

                <!-- Join date -->
                <td class="py-4 px-4 text-sm text-surface-500 dark:text-surface-400 whitespace-nowrap">
                  {{ formatJoinDate(user.created_at) }}
                </td>

                <!-- Actions -->
                <td class="py-4 px-4">
                  <div class="flex items-center justify-center gap-1">
                    <Button icon="pi pi-pencil" text rounded size="small" severity="secondary"
                            v-tooltip.top="t('um_tooltip_edit')" @click="editUser(user)" />
                    <Button icon="pi pi-key" text rounded size="small" style="color:#6FCE74"
                            v-tooltip.top="t('um_tooltip_reset_password')" @click="resetPassword(user)" />
                    <Button icon="pi pi-trash" text rounded size="small" severity="danger"
                            v-tooltip.top="t('um_tooltip_delete')" @click="confirmDelete(user)" />
                  </div>
                </td>
              </tr>
            </tbody>
          </table>

          <!-- Pagination row -->
          <div v-if="!loading && filteredUsers.length > 0"
               class="flex items-center justify-between px-4 py-3 border-t border-surface-100 dark:border-surface-700 text-xs text-surface-500">
            <span>{{ t('um_showing_users', { shown: filteredUsers.length, total: totalUsers }) }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- ── Create / Edit User Dialog ── -->
    <Dialog v-model:visible="userDialog" :header="editMode ? t('um_dialog_edit_user') : t('um_dialog_add_user')" modal class="w-full max-w-lg">
      <div class="space-y-4 pt-2">
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="text-xs font-semibold text-surface-600 uppercase tracking-wide block mb-1.5">{{ t('um_label_first_name') }}</label>
            <InputText v-model="userForm.first_name" class="w-full"
                       :class="{ 'p-invalid': submitted && !userForm.first_name.trim() }" />
            <small v-if="submitted && !userForm.first_name.trim()" class="text-red-500 text-xs">{{ t('um_required') }}</small>
          </div>
          <div>
            <label class="text-xs font-semibold text-surface-600 uppercase tracking-wide block mb-1.5">{{ t('um_label_last_name') }}</label>
            <InputText v-model="userForm.last_name" class="w-full"
                       :class="{ 'p-invalid': submitted && !userForm.last_name.trim() }" />
            <small v-if="submitted && !userForm.last_name.trim()" class="text-red-500 text-xs">{{ t('um_required') }}</small>
          </div>
        </div>

        <div>
          <label class="text-xs font-semibold text-surface-600 uppercase tracking-wide block mb-1.5">{{ t('um_label_email') }}</label>
          <InputText v-model="userForm.email" type="email" class="w-full"
                     :class="{ 'p-invalid': submitted && !isValidEmail(userForm.email) }" />
          <small v-if="submitted && !isValidEmail(userForm.email)" class="text-red-500 text-xs">{{ t('um_valid_email') }}</small>
        </div>

        <div>
          <label class="text-xs font-semibold text-surface-600 uppercase tracking-wide block mb-1.5">{{ t('um_label_phone') }}</label>
          <InputText v-model="userForm.phone" :placeholder="t('um_phone_placeholder')" maxlength="10" class="w-full"
                     :class="{ 'p-invalid': submitted && !isValidPhone(userForm.phone) }"
                     @keypress="onPhoneKeypress" />
          <small v-if="submitted && !isValidPhone(userForm.phone)" class="text-red-500 text-xs">
            {{ t('um_phone_rule') }}
          </small>
        </div>

        <div>
          <label class="text-xs font-semibold text-surface-600 uppercase tracking-wide block mb-1.5">{{ t('um_label_role') }}</label>
          <Select v-model="userForm.role" :options="rolesForSelect" optionLabel="display_name" optionValue="name"
                  :placeholder="t('um_placeholder_select_role')" class="w-full"
                  :class="{ 'p-invalid': submitted && !userForm.role }" />
          <small v-if="submitted && !userForm.role" class="text-red-500 text-xs">{{ t('um_role_required') }}</small>
        </div>

        <div v-if="canAssignDataScope">
          <label class="text-xs font-semibold text-surface-600 uppercase tracking-wide block mb-1.5">{{ t('um_label_data_scope_unit') }}</label>
          <Select v-model="userForm.balanced_scorecard_unit_id" :options="dataScopeUnitOptions" optionLabel="label" optionValue="value"
                  :placeholder="t('um_placeholder_data_scope_none')" class="w-full" showClear filter
                  :loading="loadingBscUnits" />
        </div>

        <div v-if="!editMode">
          <label class="text-xs font-semibold text-surface-600 uppercase tracking-wide block mb-1.5">{{ t('um_label_password') }}</label>
          <Password v-model="userForm.password" class="w-full"
                    :inputClass="submitted && userForm.password.length < 8 ? 'w-full p-invalid' : 'w-full'"
                    toggleMask :feedback="false" :placeholder="t('um_placeholder_password_min')" />
          <small v-if="submitted && userForm.password.length < 8" class="text-red-500 text-xs">
            {{ t('um_password_min') }}
          </small>
        </div>

        <div v-if="editMode">
          <label class="text-xs font-semibold text-surface-600 uppercase tracking-wide block mb-1.5">{{ t('um_label_status') }}</label>
          <Select v-model="userForm.status" :options="userStatusOptions" optionLabel="label" optionValue="value" class="w-full" />
        </div>
      </div>
      <template #footer>
        <Button :label="t('um_cancel')" outlined severity="secondary" @click="closeDialog" />
        <Button :label="editMode ? t('um_save_changes') : t('um_create_user')" icon="pi pi-check"
                @click="saveUser" :loading="saving"
                style="background: linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%); border: none; color: #fff;" />
      </template>
    </Dialog>

    <!-- ── Delete Confirmation Dialog ── -->
    <Dialog v-model:visible="deleteDialog" :header="t('um_confirm_deletion')" modal class="w-full max-w-md">
      <div class="flex items-center gap-4 pt-2">
        <div class="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center flex-shrink-0">
          <i class="pi pi-exclamation-triangle text-xl text-red-500"></i>
        </div>
        <p class="text-surface-700 dark:text-surface-200 text-sm">
          {{ t('um_delete_user_confirm', { name: getUserFullName(selectedUser) }) }}
        </p>
      </div>
      <template #footer>
        <Button :label="t('um_cancel')" outlined severity="secondary" @click="deleteDialog = false" />
        <Button :label="t('um_delete_user')" icon="pi pi-trash" severity="danger" @click="deleteUser" :loading="deleting" />
      </template>
    </Dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useToast } from 'primevue/usetoast'
import { useAuthStore } from '@/stores/auth'
import UserService from '@/service/UserService'
import RoleService from '@/service/RoleService'
import BscService from '@/service/BscService'
import { dbRoleNameToMatrixKey } from './roleCatalog.js'
import { translateRoleDisplayName } from '@/utils/userManagementTranslate.js'

const router = useRouter()
const toast  = useToast()
const authStore = useAuthStore()
const { t, locale } = useI18n()

/** Matches backend UserDataScopeService::UNRESTRICTED_ROLE_NAMES — only these roles assign others’ data scope. */
const DATA_SCOPE_ASSIGN_ROLES = ['Super Admin', 'OSM Manager', 'System Administrator']
const canAssignDataScope = computed(() => authStore.hasAnyRole(DATA_SCOPE_ASSIGN_ROLES))

const bscUnitsFlat = ref([])
const loadingBscUnits = ref(false)

const dataScopeUnitOptions = computed(() => [
  ...bscUnitsFlat.value.map((u) => ({
    label: u.level != null ? `${u.name} (L${u.level})` : (u.name ?? `#${u.id}`),
    value: u.id,
  })),
])

// ── State ────────────────────────────────────────────────────────────────────
const loading  = ref(true)
const saving   = ref(false)
const deleting = ref(false)
const submitted = ref(false)

const users = ref([])
const roles = ref([])

const searchQuery    = ref('')
const selectedRole   = ref(null)
const selectedStatus = ref(null)

const userDialog   = ref(false)
const deleteDialog = ref(false)
const editMode     = ref(false)
const selectedUser = ref(null)

const totalUsersApi    = ref(0)
const activeUsersApi   = ref(0)
const inactiveUsersApi = ref(0)

const emptyForm = () => ({
  first_name: '', last_name: '', email: '',
  phone: '', password: '', role: '', status: 'active',
  balanced_scorecard_unit_id: null,
})
const userForm = ref(emptyForm())

// ── Computed — stats ─────────────────────────────────────────────────────────
const totalUsers = computed(() => totalUsersApi.value || users.value.length)

const activeUsersCount = computed(() =>
  activeUsersApi.value || users.value.filter(u => u.status === 'active').length
)
const inactiveUsersCount = computed(() =>
  inactiveUsersApi.value || users.value.filter(u => u.status !== 'active').length
)

const userChartData = computed(() => ({
  labels: [t('um_stat_active'), t('um_stat_inactive')],
  datasets: [{
    data: [activeUsersCount.value, inactiveUsersCount.value],
    backgroundColor: ['#10b981', '#94a3b8'],
    borderWidth: 0,
  }]
}))

const chartOptions = {
  cutout: '60%', responsive: true, maintainAspectRatio: false,
  plugins: { legend: { display: false } }, elements: { arc: { borderWidth: 0 } }
}

const statCards = computed(() => [
  { label: t('um_stat_total_users'), value: totalUsers.value, bg: 'linear-gradient(135deg, #6FCE74 0%, #2c8f6a 100%)' },
  { label: t('um_stat_active'), value: activeUsersCount.value, bg: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' },
  { label: t('um_stat_inactive'), value: inactiveUsersCount.value, bg: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' },
  { label: t('um_stat_roles_count'), value: roles.value.length, bg: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)' },
])

const roleBreakdown = computed(() => {
  return roles.value.map(role => ({
    ...role,
    count: users.value.filter(u =>
      u.roles && Array.isArray(u.roles) && u.roles.some(r => r.name === role.name)
    ).length
  }))
})

// ── Computed — filters ────────────────────────────────────────────────────────
const rolesForSelect = computed(() =>
  roles.value.map((r) => ({
    ...r,
    display_name:
      dbRoleNameToMatrixKey[r.name]
        ? translateRoleDisplayName(t, dbRoleNameToMatrixKey[r.name])
        : r.display_name || r.name,
  })),
)

const roleOptions = computed(() => [
  { label: t('um_filter_all_roles'), value: null },
  ...roles.value.map((r) => ({
    label:
      dbRoleNameToMatrixKey[r.name]
        ? translateRoleDisplayName(t, dbRoleNameToMatrixKey[r.name])
        : r.display_name || r.name,
    value: r.name,
  })),
])

const statusOptions = computed(() => [
  { label: t('um_filter_all_status'), value: null },
  { label: t('um_status_active'), value: 'active' },
  { label: t('um_status_inactive'), value: 'inactive' },
])

const userStatusOptions = computed(() => [
  { label: t('um_status_active'), value: 'active' },
  { label: t('um_status_inactive'), value: 'inactive' },
])

const filteredUsers = computed(() => {
  if (loading.value) return []
  let list = [...users.value]

  if (searchQuery.value.trim()) {
    const q = searchQuery.value.trim().toLowerCase()
    list = list.filter(u =>
      `${u.first_name} ${u.last_name}`.toLowerCase().includes(q) ||
      (u.email  || '').toLowerCase().includes(q) ||
      (u.phone  || '').includes(q)
    )
  }

  if (selectedRole.value) {
    list = list.filter(u =>
      u.roles && Array.isArray(u.roles) && u.roles.some(r => r.name === selectedRole.value)
    )
  }

  if (selectedStatus.value) {
    list = list.filter(u => u.status === selectedStatus.value)
  }

  return list
})

// ── Helpers ───────────────────────────────────────────────────────────────────
const getUserInitials = (user) => {
  if (!user) return '?'
  return `${(user.first_name || '').charAt(0)}${(user.last_name || '').charAt(0)}`.toUpperCase() || '?'
}

const getUserFullName = (user) => {
  if (!user) return t('um_unknown_user')
  return `${user.first_name || ''} ${user.last_name || ''}`.trim() || t('um_unknown_user')
}

const getUserRoleLabel = (user) => {
  if (!user?.roles?.length) return t('um_no_role')
  const r = user.roles[0]
  const mk = dbRoleNameToMatrixKey[r.name]
  if (mk) return translateRoleDisplayName(t, mk)
  return r.display_name || r.name || t('um_no_role')
}

const formatUserStatus = (status) =>
  status === 'active' ? t('um_status_active') : t('um_status_inactive')

const roleColorMap = {
  'super-admin': 'bg-[#123C3F]/10 text-[#123C3F] dark:bg-indigo-900/40 dark:text-indigo-300',
  'osm-manager': 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300',
  'osm-analyst': 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  'admin':       'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  'coordinator': 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
  'contributor': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  'approver':    'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300',
  'viewer':      'bg-surface-100 text-surface-600 dark:bg-surface-700 dark:text-surface-300',
}

const getRoleClass = (user) => {
  const roleName = (user.roles?.[0]?.name || '').toLowerCase()
  return roleColorMap[roleName] || 'bg-surface-100 text-surface-600 dark:bg-surface-700 dark:text-surface-300'
}

const formatJoinDate = (dateString) => {
  if (!dateString) return '—'
  try {
    const loc = locale.value === 'ar' ? 'ar-SA' : 'en-US'
    return new Date(dateString).toLocaleDateString(loc, { year: 'numeric', month: 'short', day: 'numeric' })
  } catch {
    return '—'
  }
}

const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v || '')
const isValidPhone = (v) => /^05[0-9]{8}$/.test(v || '')
const onPhoneKeypress = (e) => {
  if (e.charCode < 48 || e.charCode > 57 || (userForm.value.phone || '').length >= 10) e.preventDefault()
}

// ── Data loading ──────────────────────────────────────────────────────────────
const loadUsers = async () => {
  loading.value = true
  try {
    const response = await UserService.getUsers()
    if (response?.success) {
      const data = Array.isArray(response.data)
        ? response.data
        : (response.data?.users ?? [])

      users.value = data.map(u => ({
        id: u.id ?? null,
        first_name: u.first_name ?? '',
        last_name:  u.last_name  ?? '',
        email:      u.email      ?? '',
        phone:      u.phone      ?? '',
        status:     u.status     ?? 'active',
        balanced_scorecard_unit_id: u.balanced_scorecard_unit_id ?? null,
        roles:      Array.isArray(u.roles) ? u.roles : [],
        created_at: u.created_at ?? null,
      }))

      const stats = response.statistics || {}
      totalUsersApi.value    = stats.total_users    || data.length
      activeUsersApi.value   = stats.active_users   || 0
      inactiveUsersApi.value = stats.inactive_users || 0
    } else {
      users.value = []
    }
  } catch (err) {
    console.error('Failed to load users:', err)
    users.value = []
    toast.add({ severity: 'error', summary: t('Error'), detail: t('um_toast_load_users_failed'), life: 3000 })
  } finally {
    loading.value = false
  }
}

const loadBscUnitsForDataScope = async () => {
  if (!canAssignDataScope.value) return
  loadingBscUnits.value = true
  try {
    const res = await BscService.getAll()
    const raw = Array.isArray(res?.data) ? res.data : []
    bscUnitsFlat.value = raw
  } catch (err) {
    console.error('Failed to load BSC units:', err)
    bscUnitsFlat.value = []
  } finally {
    loadingBscUnits.value = false
  }
}

const loadRoles = async () => {
  try {
    const response = await RoleService.getAllRoles()
    if (response?.success) {
      const data = Array.isArray(response.data)
        ? response.data
        : (response.data?.data ?? [])

      roles.value = data.map(r => ({
        id:           r.id ?? null,
        name:         r.name         ?? 'unknown',
        display_name: r.display_name ?? r.name ?? 'Unknown Role',
      }))
    } else {
      roles.value = []
    }
  } catch (err) {
    console.error('Failed to load roles:', err)
    roles.value = []
  }
}

// ── Dialog helpers ────────────────────────────────────────────────────────────
const openCreateDialog = async () => {
  editMode.value  = false
  submitted.value = false
  selectedUser.value = null
  userForm.value  = emptyForm()
  userDialog.value = true
  await loadBscUnitsForDataScope()
}

const editUser = async (user) => {
  editMode.value  = true
  submitted.value = false
  selectedUser.value = user
  userForm.value = {
    first_name: user.first_name ?? '',
    last_name:  user.last_name  ?? '',
    email:      user.email      ?? '',
    phone:      user.phone      ?? '',
    password:   '',
    role:       user.roles?.[0]?.name ?? '',
    status:     user.status ?? 'active',
    balanced_scorecard_unit_id: user.balanced_scorecard_unit_id ?? null,
  }
  userDialog.value = true
  await loadBscUnitsForDataScope()
}

const closeDialog = () => {
  userDialog.value  = false
  submitted.value   = false
  selectedUser.value = null
  userForm.value    = emptyForm()
}

const saveUser = async () => {
  submitted.value = true

  const valid =
    userForm.value.first_name.trim() &&
    userForm.value.last_name.trim()  &&
    isValidEmail(userForm.value.email) &&
    isValidPhone(userForm.value.phone) &&
    userForm.value.role &&
    (editMode.value || userForm.value.password.length >= 8)

  if (!valid) {
    toast.add({ severity: 'error', summary: t('um_toast_validation_title'), detail: t('um_toast_validation_detail'), life: 3000 })
    return
  }

  saving.value = true
  try {
    const payload = {
      first_name: userForm.value.first_name,
      last_name:  userForm.value.last_name,
      email:      userForm.value.email,
      phone:      userForm.value.phone,
      role:       userForm.value.role,
      status:     userForm.value.status,
    }
    if (!editMode.value) payload.password = userForm.value.password
    if (canAssignDataScope.value) {
      payload.balanced_scorecard_unit_id = userForm.value.balanced_scorecard_unit_id ?? null
    }

    const response = editMode.value
      ? await UserService.updateUser(selectedUser.value.id, payload)
      : await UserService.createUser(payload)

    if (response.success) {
      toast.add({
        severity: 'success',
        summary: t('Success'),
        detail: editMode.value ? t('um_toast_user_updated') : t('um_toast_user_created'),
        life: 3000,
      })
      await loadUsers()
      closeDialog()
    }
  } catch (err) {
    console.error('Failed to save user:', err)
    toast.add({ severity: 'error', summary: t('Error'), detail: err.message || t('um_toast_save_failed'), life: 3000 })
  } finally {
    saving.value = false
  }
}

const confirmDelete = (user) => {
  selectedUser.value = user
  deleteDialog.value = true
}

const deleteUser = async () => {
  deleting.value = true
  try {
    const response = await UserService.deleteUser(selectedUser.value.id)
    if (response.success) {
      toast.add({ severity: 'success', summary: t('Success'), detail: t('um_toast_user_deleted'), life: 3000 })
      await loadUsers()
    }
    deleteDialog.value = false
  } catch (err) {
    console.error('Failed to delete user:', err)
    toast.add({ severity: 'error', summary: t('Error'), detail: err.message || t('um_toast_delete_failed'), life: 3000 })
  } finally {
    deleting.value = false
  }
}

const resetPassword = async (user) => {
  try {
    const response = await UserService.resetUserPassword(user.id)
    if (response.success) {
      toast.add({
        severity: 'info',
        summary: t('um_toast_reset_title'),
        detail: t('um_toast_reset_detail', { email: user.email }),
        life: 4000,
      })
    }
  } catch (err) {
    console.error('Failed to reset password:', err)
    toast.add({ severity: 'error', summary: t('Error'), detail: err.message || t('um_toast_reset_failed'), life: 3000 })
  }
}

// ── Lifecycle ─────────────────────────────────────────────────────────────────
onMounted(async () => {
  try {
    await Promise.all([loadUsers(), loadRoles()])
  } catch (err) {
    console.error('Initialization error:', err)
  }
})
</script>
