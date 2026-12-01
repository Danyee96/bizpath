import { permissionRows } from '@/views/user-management/permissionsMatrix.js'

/** Module labels shared by PermissionsView + assign dialog */
export const UM_MODULE_I18N = {
  'Balanced Scorecards': 'um_mod_balanced_scorecards',
  Objectives: 'um_mod_objectives',
  'KPI Management': 'um_mod_kpi_management',
  'Reports & Analytics': 'um_mod_reports_analytics',
  'User Management': 'um_mod_user_management',
  'Roles & Permissions': 'um_mod_roles_permissions',
  'System Configuration': 'um_mod_system_configuration',
  Dashboard: 'um_mod_dashboard',
}

const permByName = Object.fromEntries(permissionRows.map((r) => [r.name, r]))

export function translateModuleLabel(t, label) {
  const k = UM_MODULE_I18N[label]
  return k ? t(k) : label
}

export function translatePermissionName(t, name) {
  const row = permByName[name]
  return row ? t(`um_perm_${row.id}_name`) : name
}

export function translatePermissionDescription(t, description, rowHint) {
  if (rowHint?.id != null) return t(`um_perm_${rowHint.id}_desc`)
  const row = permissionRows.find((r) => r.description === description)
  return row ? t(`um_perm_${row.id}_desc`) : description
}

/** Matrix column short label (PermissionsView header) */
export function translateRoleColumn(t, matrixKey) {
  if (!matrixKey) return ''
  return t(`um_role_col_${matrixKey}`)
}

/** Full role display name (Roles list, tooltips) */
export function translateRoleDisplayName(t, matrixKey) {
  if (!matrixKey) return ''
  return t(`um_role_full_${matrixKey}`)
}

/** Role description in view dialog */
export function translateRoleDescription(t, matrixKey) {
  if (!matrixKey) return ''
  return t(`um_role_desc_${matrixKey}`)
}
