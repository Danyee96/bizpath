import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAuthStore, DASHBOARD_VIEW_PERMISSIONS } from '@/stores/auth'

/** Bottom Settings nav — visibility by Laravel role name (`roles.name`), not Spatie permission grants. */
export const SETTINGS_NAV_ROLE_GROUPS = {
  users: ['Super Admin', 'System Administrator'],
  roles: ['Super Admin', 'OSM Manager', 'System Administrator'],
  permissions: ['Super Admin', 'System Administrator'],
}

/**
 * Route permissions — align with `router/index.js` `meta.permission` / `meta.permissionsAny`.
 * Items may use `permissionsAny` for “any one grants access” (e.g. dashboard views).
 */
function menuItemVisible(auth, it) {
  if (it.permissionsAny?.length) {
    return auth.hasAnyPermission(it.permissionsAny)
  }
  if (it.permission) {
    return auth.hasPermission(it.permission)
  }
  return true
}

function buildMainSections(t, auth) {
  const sections = [
    {
      sepLabel: t('Dashboards'),
      items: [
        { label: t('Home'), icon: 'pi pi-fw pi-home', to: '/', permissionsAny: DASHBOARD_VIEW_PERMISSIONS },
        { label: t('Dashboard'), icon: 'pi pi-fw pi-chart-bar', to: '/dashboard', permissionsAny: DASHBOARD_VIEW_PERMISSIONS },
      ],
    },
    {
      sepLabel: t('Organization'),
      items: [
        { label: t('Structure'), icon: 'pi pi-fw pi-sitemap', to: '/organization', permission: 'org hierarchy setup' },
      ],
    },
    {
      sepLabel: t('BSC'),
      items: [
        { label: t('Balanced Scorecards'), icon: 'pi pi-fw pi-th-large', to: '/bsc', permission: 'view scorecards' },
      ],
    },
  ]

  const out = []
  for (const section of sections) {
    const visible = section.items.filter((it) => menuItemVisible(auth, it))
    if (visible.length === 0) continue
    out.push({ separator: true, label: section.sepLabel })
    out.push(...visible)
  }
  return out
}

function buildBottomMenuItems(t, auth) {
  const adminItems = [
    { label: t('Users'), icon: 'pi pi-fw pi-users', to: '/profile/list', roles: SETTINGS_NAV_ROLE_GROUPS.users },
    { label: t('Roles'), icon: 'pi pi-fw pi-shield', to: '/roles', roles: SETTINGS_NAV_ROLE_GROUPS.roles },
    { label: t('Permissions'), icon: 'pi pi-fw pi-lock', to: '/permissions', roles: SETTINGS_NAV_ROLE_GROUPS.permissions },
  ]

  const visibleAdmin = adminItems.filter((it) => !it.roles?.length || auth.hasAnyRole(it.roles))

  const out = [{ separator: true, label: t('Settings') }]
  out.push(...visibleAdmin)
  out.push({ label: t('Logout'), icon: 'pi pi-fw pi-sign-out', action: 'logout' })
  return out
}

export const useMenu = () => {
  const { t } = useI18n()
  const auth = useAuthStore()

  const menuItems = computed(() => buildMainSections(t, auth))

  const bottomMenuItems = computed(() => buildBottomMenuItems(t, auth))

  return { menuItems, bottomMenuItems }
}

// Keep static exports for any legacy imports (no permission filtering)
export const bottomMenu = [
  { separator: true, label: 'Settings' },
  { label: 'Users', icon: 'pi pi-fw pi-users', to: '/profile/list' },
  { label: 'Roles', icon: 'pi pi-fw pi-shield', to: '/roles' },
  { label: 'Permissions', icon: 'pi pi-fw pi-lock', to: '/permissions' },
  { label: 'Logout', icon: 'pi pi-fw pi-sign-out', action: 'logout' },
]

export default [
  { separator: true, label: 'Dashboards' },
  { label: 'Home', icon: 'pi pi-fw pi-home', to: '/' },
  { label: 'Dashboard', icon: 'pi pi-fw pi-chart-bar', to: '/dashboard' },
  { separator: true, label: 'Organization' },
  { label: 'Structure', icon: 'pi pi-fw pi-sitemap', to: '/organization' },
  { separator: true, label: 'BSC' },
  { label: 'Balanced Scorecards', icon: 'pi pi-fw pi-th-large', to: '/bsc' },
]
