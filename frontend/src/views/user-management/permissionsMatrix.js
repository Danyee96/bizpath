/** Shared roles × permissions matrix (RolesView + PermissionsView). */

import { ROLE_CATALOG } from './roleCatalog.js'

/** Compact column titles; full UI titles + DB names live on each header object */
export const ALL_ROLE_KEYS = ROLE_CATALOG.map((r) => r.matrixKey)

export const roleHeaders = ROLE_CATALOG.map((r) => ({
  key: r.matrixKey,
  label: r.matrixColumnLabel,
  fullLabel: r.displayName,
  dbRoleName: r.dbRoleName,
  color: r.color,
}))

export const permissionRows = [
  { id: 1, module: 'Balanced Scorecards', name: 'View Scorecards', description: 'View all BSC scorecards and units', roles: ALL_ROLE_KEYS, laravelName: 'view scorecards' },
  { id: 2, module: 'Balanced Scorecards', name: 'Create Scorecard', description: 'Create new balanced scorecard units', roles: ['super_admin', 'osm_mgr', 'osm_analyst', 'sysadmin'], laravelName: 'create scorecards' },
  { id: 3, module: 'Balanced Scorecards', name: 'Edit Scorecard', description: 'Rename and configure scorecard units', roles: ['super_admin', 'osm_mgr', 'osm_analyst', 'sysadmin', 'coord'], laravelName: 'edit scorecards' },
  { id: 4, module: 'Balanced Scorecards', name: 'Delete Scorecard', description: 'Permanently remove scorecard units', roles: ['super_admin', 'osm_mgr', 'sysadmin'], laravelName: 'delete scorecards' },
  { id: 5, module: 'Objectives', name: 'View Objectives', description: 'View strategic objectives for any unit', roles: ALL_ROLE_KEYS, laravelName: 'view scorecards' },
  { id: 6, module: 'Objectives', name: 'Create Objective', description: 'Add new objectives to a scorecard', roles: ['super_admin', 'osm_mgr', 'osm_analyst', 'coord'], laravelName: 'edit scorecards' },
  { id: 7, module: 'Objectives', name: 'Edit Objective', description: 'Modify objective name and description', roles: ['super_admin', 'osm_mgr', 'osm_analyst', 'coord'], laravelName: 'edit scorecards' },
  { id: 8, module: 'Objectives', name: 'Delete Objective', description: 'Remove an objective and its linked KPIs', roles: ['super_admin', 'osm_mgr', 'osm_analyst'], laravelName: 'edit scorecards' },
  { id: 9, module: 'KPI Management', name: 'View KPIs', description: 'View KPI definitions and period targets', roles: ALL_ROLE_KEYS, laravelName: 'view kpis' },
  { id: 10, module: 'KPI Management', name: 'Create KPI', description: 'Define new KPI indicators', roles: ['super_admin', 'osm_mgr', 'osm_analyst', 'coord'], laravelName: 'create kpis' },
  { id: 11, module: 'KPI Management', name: 'Edit KPI', description: 'Modify KPI settings and annual targets', roles: ['super_admin', 'osm_mgr', 'osm_analyst', 'coord'], laravelName: 'edit kpis' },
  { id: 12, module: 'KPI Management', name: 'Delete KPI', description: 'Remove KPI from a scorecard', roles: ['super_admin', 'osm_mgr', 'osm_analyst'], laravelName: 'edit kpis' },
  { id: 13, module: 'KPI Management', name: 'Enter KPI Actuals', description: 'Enter or upload actual values for periods', roles: ['super_admin', 'osm_mgr', 'osm_analyst', 'coord', 'contributor', 'approver'], laravelName: 'enter kpi actuals' },
  { id: 14, module: 'KPI Management', name: 'Approve KPI Data', description: 'Approve or reject submitted KPI actuals', roles: ['super_admin', 'osm_mgr', 'approver'], laravelName: 'approve scorecards' },
  { id: 15, module: 'KPI Management', name: 'Add Commentary', description: 'Add notes and comments to KPI records', roles: ['super_admin', 'osm_mgr', 'osm_analyst', 'coord', 'approver'], laravelName: 'add commentary' },
  { id: 16, module: 'KPI Management', name: 'Reopen Period', description: 'Unlock a closed KPI reporting period', roles: ['super_admin', 'osm_mgr'], laravelName: 'reopen periods' },
  { id: 17, module: 'Reports & Analytics', name: 'View Reports', description: 'Access generated performance reports', roles: ['super_admin', 'osm_mgr', 'osm_analyst', 'coord', 'approver', 'viewer', 'holding_user'], laravelName: 'view reports' },
  { id: 18, module: 'Reports & Analytics', name: 'Export Reports', description: 'Download reports as PDF or Excel', roles: ['super_admin', 'osm_mgr', 'osm_analyst', 'viewer', 'holding_user'], laravelName: 'export reports' },
  { id: 19, module: 'Reports & Analytics', name: 'Generate Report', description: 'Create new performance reports', roles: ['super_admin', 'osm_mgr', 'osm_analyst', 'coord'], laravelName: 'generate reports' },
  { id: 20, module: 'Reports & Analytics', name: 'View Analytics', description: 'Access advanced analytics dashboards', roles: ['super_admin', 'osm_mgr', 'osm_analyst', 'viewer', 'holding_user'], laravelName: 'view analytics' },
  { id: 21, module: 'User Management', name: 'View Users', description: 'View the list of system users', roles: ['super_admin', 'sysadmin'], laravelName: 'view users' },
  { id: 22, module: 'User Management', name: 'Create User', description: 'Add new users to the system', roles: ['super_admin', 'sysadmin'], laravelName: 'create users' },
  { id: 23, module: 'User Management', name: 'Edit User', description: 'Modify user account details', roles: ['super_admin', 'sysadmin'], laravelName: 'edit users' },
  { id: 24, module: 'User Management', name: 'Delete User', description: 'Remove a user from the system', roles: ['super_admin', 'sysadmin'], laravelName: 'delete users' },
  { id: 25, module: 'User Management', name: 'Assign Roles', description: "Assign or change a user's role (incl. delegate approvers)", roles: ['super_admin', 'sysadmin'], laravelName: 'assign roles' },
  { id: 26, module: 'User Management', name: 'Reset Password', description: 'Trigger a password reset for any user', roles: ['super_admin', 'sysadmin'], laravelName: 'edit users' },
  { id: 27, module: 'Roles & Permissions', name: 'View Roles', description: 'View role definitions and their permissions', roles: ['super_admin', 'osm_mgr', 'sysadmin'], laravelName: 'view roles' },
  { id: 28, module: 'Roles & Permissions', name: 'Create Role', description: 'Define new system or custom roles', roles: ['super_admin', 'sysadmin'], laravelName: 'create roles' },
  { id: 29, module: 'Roles & Permissions', name: 'Edit Role', description: 'Modify role name and assigned permissions', roles: ['super_admin', 'sysadmin'], laravelName: 'edit roles' },
  { id: 30, module: 'Roles & Permissions', name: 'Delete Role', description: 'Remove a custom role from the system', roles: ['super_admin', 'sysadmin'], laravelName: 'delete roles' },
  { id: 31, module: 'Roles & Permissions', name: 'Assign Permissions', description: 'Grant or revoke permissions from a role', roles: ['super_admin', 'sysadmin'], laravelName: 'edit roles' },
  { id: 32, module: 'System Configuration', name: 'Org Hierarchy Setup', description: 'Configure organizational hierarchy', roles: ['super_admin', 'sysadmin'], laravelName: 'org hierarchy setup' },
  { id: 33, module: 'System Configuration', name: 'System Settings', description: 'Manage global application settings', roles: ['super_admin', 'sysadmin'], laravelName: 'system settings' },
  { id: 34, module: 'System Configuration', name: 'Integration Settings', description: 'Configure API and data integrations', roles: ['super_admin', 'sysadmin'], laravelName: 'integration settings' },
  { id: 35, module: 'System Configuration', name: 'View Audit Logs', description: 'View system-wide activity audit trail', roles: ['super_admin', 'osm_mgr', 'sysadmin'], laravelName: 'view audit logs' },
  { id: 36, module: 'Dashboard', name: 'Executive Dashboard', description: 'View holding-level executive dashboard', roles: ['super_admin', 'osm_mgr', 'osm_analyst', 'sysadmin', 'viewer', 'holding_user'], laravelName: 'executive dashboard' },
  { id: 37, module: 'Dashboard', name: 'Subsidiary / BU Dashboard', description: 'View subsidiary or business unit dashboard', roles: ALL_ROLE_KEYS, laravelName: 'subsidiary dashboard' },
  { id: 38, module: 'Dashboard', name: 'KPI Detail Dashboard', description: 'Drill into KPI-level detail on the dashboard', roles: ['super_admin', 'osm_mgr', 'osm_analyst', 'sysadmin', 'coord', 'approver', 'subsidiary_user'], laravelName: 'kpi dashboard' },
]

/** Permission labels granted to a matrix column role key */
export function permissionNamesForRoleKey(roleKey) {
  return permissionRows.filter((p) => p.roles.includes(roleKey)).map((p) => p.name)
}

/** Expand Laravel permission slugs → matrix checkbox labels (multiple labels may share one slug). */
export function matrixLabelsFromLaravelSlugs(slugs) {
  const slugSet = new Set(slugs.map((s) => String(s).trim().toLowerCase()))
  const labels = []
  for (const row of permissionRows) {
    if (!row.laravelName) continue
    if (slugSet.has(row.laravelName.toLowerCase())) labels.push(row.name)
  }
  return labels
}

/** Selected matrix labels → Spatie permission IDs for PUT /roles/:id */
export function permissionIdsFromMatrixLabels(selectedLabels, slugToIdMap) {
  const ids = new Set()
  const map = slugToIdMap instanceof Map ? slugToIdMap : new Map(Object.entries(slugToIdMap))
  for (const label of selectedLabels) {
    const row = permissionRows.find((r) => r.name === label)
    if (!row?.laravelName) continue
    const id = map.get(row.laravelName.toLowerCase())
    if (id != null) ids.add(id)
  }
  return [...ids]
}
