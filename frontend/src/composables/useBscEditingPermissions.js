import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth'

/**
 * Central BSC permission gate.
 *
 * Role → Permission mapping (mirrors RoleAndPermissionSeeder.php):
 *
 * Super Admin
 *   → full unrestricted access, bypasses status locks
 *
 * Performance Coordinator / Power User (BU/SU/Subsidiary)
 *   → edit scorecards, create kpis, edit kpis, manage action plans
 *   → can edit KPI definitions + actuals + action plans; CANNOT approve
 *
 * Data Contributor
 *   → enter kpi actuals, upload kpi attachments
 *   → Update KPI tab only (actuals + upload); NO Objectives / KPIs / Action Plan tabs
 *
 * Manager Approver / OSM Manager / System Administrator
 *   → approve scorecards — view all tabs, approve/reject; no create/edit
 *
 * Viewer Executive / Subsidiary User / Holding Group User
 *   → view scorecards, view kpis — read-only on Objectives + KPIs tabs only
 */

const SUPER_ADMIN_ROLES = ['Super Admin']

export function useBscEditingPermissions () {
  const auth = useAuthStore()

  // ── Identity flags ──────────────────────────────────────────────────────────

  /** Bypasses all status restrictions; sees every tab and action. */
  const isSuperAdmin = computed(() =>
    SUPER_ADMIN_ROLES.some(r => auth.hasRole(r))
  )

  /**
   * Performance Coordinator / Power User:
   * manages KPI definitions, action plans, and submits for approval.
   */
  const isCoordinator = computed(() =>
    isSuperAdmin.value ||
    auth.hasPermission('edit scorecards') ||
    auth.hasPermission('create kpis')
  )

  /**
   * Data Contributor: enters actuals + uploads docs only.
   * Explicitly NOT coordinator and NOT super admin.
   */
  const isContributor = computed(() =>
    !isSuperAdmin.value &&
    !isCoordinator.value &&
    (auth.hasPermission('enter kpi actuals') || auth.hasPermission('upload kpi attachments'))
  )

  /** Anyone with `approve scorecards`. */
  const isApprover = computed(() => auth.hasPermission('approve scorecards'))

  // ── Tab visibility ──────────────────────────────────────────────────────────

  /** Objectives tab — hidden for contributors */
  const canSeeObjectivesTab = computed(() =>
    isSuperAdmin.value || isCoordinator.value || isApprover.value ||
    auth.hasPermission('view scorecards')
  )

  /** KPIs definition tab — hidden for contributors */
  const canSeeKpisTab = computed(() =>
    isSuperAdmin.value || isCoordinator.value || isApprover.value ||
    auth.hasPermission('view kpis')
  )

  /** Update KPI tab — coordinator (full edit) + contributor (actuals + upload only) */
  const canSeeUpdateKpiTab = computed(() =>
    isSuperAdmin.value || isCoordinator.value || isContributor.value
  )

  /** Action Plan tab — coordinator + approver; NOT contributor */
  const canSeeActionPlanTab = computed(() =>
    isSuperAdmin.value ||
    auth.hasPermission('manage action plans') ||
    auth.hasPermission('approve scorecards')
  )

  // ── Write actions ───────────────────────────────────────────────────────────

  /** Can create/edit Objectives */
  const canAddObjective = computed(() => isSuperAdmin.value || isCoordinator.value)

  /** Can create KPI definitions */
  const canAddKpi = computed(() => isSuperAdmin.value || auth.hasPermission('create kpis'))

  /** Can edit KPI definition fields (name, weight, targets, frequency) */
  const canEditKpiDefinition = computed(() => isSuperAdmin.value || auth.hasPermission('edit kpis'))

  /** Can enter KPI actuals (measurements) */
  const canEnterActuals = computed(() =>
    isSuperAdmin.value || isCoordinator.value || auth.hasPermission('enter kpi actuals')
  )

  /** Can upload supporting documents — Contributor and Super Admin only */
  const canUploadAttachments = computed(() =>
    isSuperAdmin.value || auth.hasPermission('upload kpi attachments')
  )

  /** Can create/edit/delete action plans */
  const canManageActionPlans = computed(() =>
    isSuperAdmin.value || auth.hasPermission('manage action plans')
  )

  return {
    // identities
    isSuperAdmin,
    isCoordinator,
    isContributor,
    isApprover,
    // tab visibility
    canSeeObjectivesTab,
    canSeeKpisTab,
    canSeeUpdateKpiTab,
    canSeeActionPlanTab,
    // write actions
    canAddObjective,
    canAddKpi,
    canEditKpiDefinition,
    canEnterActuals,
    canUploadAttachments,
    canManageActionPlans,
  }
}
