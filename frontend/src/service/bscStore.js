// Shared mock data store for BSC (Balanced Scorecard) feature
// In production, replace with API calls.

import { reactive } from 'vue'

// ── Units — populated from API by loadBscUnits() ──
// level: 1 = Holding (root), 2 = Sector, 3 = Department/Team
export const bscUnits = reactive([])

// ── Perspectives (BSC standard 4) ──
export const PERSPECTIVES = [
  {
    labelKey: 'perspective_financial',
    label: 'Financial',
    value: 'Financial',
    color: '#10b981',
    icon: 'pi pi-wallet',
  },
  {
    labelKey: 'perspective_customers',
    label: 'Customers',
    value: 'Customers',
    color: '#3b82f6',
    icon: 'pi pi-users',
  },
  {
    labelKey: 'perspective_internal_processes',
    label: 'Internal Processes',
    value: 'Internal Processes',
    color: '#f59e0b',
    icon: 'pi pi-cog',
  },
  {
    labelKey: 'perspective_learning_growth',
    label: 'Learning & Growth',
    value: 'Learning & Growth',
    color: '#8b5cf6',
    icon: 'pi pi-book',
  },
]

// ── Objectives — populated from API by loadObjectives(unitId) ──
export const bscObjectives = reactive([])

// ── KPIs — populated from API by loadKpis(unitId) ──
export const bscKpis = reactive([])

// ── Helpers ──
export const getUnit = (id) =>
  id == null ? undefined : bscUnits.find(u => String(u.id) === String(id))

export const getUnitsByLevel = (level) => bscUnits.filter(u => u.level === level)

export const getObjectivesByUnit = (unitId) =>
  bscObjectives.filter(o => String(o.unitId) === String(unitId))

export const getKpisByUnit = (unitId) => bscKpis.filter(k => String(k.unitId) === String(unitId))

export const getKpisByObjective = (objectiveId) => bscKpis.filter(k => k.objectiveId === objectiveId)

/** Returns objectives of the parent unit — used for Level 2/3 parent dropdown */
export const getParentObjectives = (unitId) => {
  const unit = getUnit(unitId)
  if (!unit || !unit.parentId) return []
  return getObjectivesByUnit(unit.parentId)
}

/** Walks up the chain to find the perspective (for Level 2/3 inheriting via parent objective) */
export const getEffectivePerspective = (objective) => {
  if (!objective) return null
  if (objective.perspective) return objective.perspective
  if (objective.parentObjectiveId) {
    const parent = bscObjectives.find(o => o.id === objective.parentObjectiveId)
    return getEffectivePerspective(parent)
  }
  return null
}

export const getPerspective = (value) => PERSPECTIVES.find(p => p.value === value)

/** Sum of KPI weights linked directly to one objective (for dropdown labels). */
export const getUsedKpiWeightForObjective = (objectiveId, excludeKpiId = null) => {
  if (objectiveId == null) return 0
  return bscKpis
    .filter(k =>
      String(k.objectiveId ?? k.bsc_objective_id) === String(objectiveId) &&
      (excludeKpiId == null || String(k.id) !== String(excludeKpiId)) &&
      k.weight != null
    )
    .reduce((sum, k) => sum + Number(k.weight), 0)
}

/**
 * Returns the total KPI weight already assigned to a given perspective within a BSC unit.
 * Pass excludeKpiId to exclude the KPI being edited (avoid double-counting).
 */
export const getUsedPerspectiveWeight = (unitId, perspective, excludeKpiId = null) => {
  const objectiveIds = new Set(
    bscObjectives
      .filter(o => String(o.unitId) === String(unitId) && o.perspective === perspective)
      .map(o => String(o.id))
  )
  return bscKpis
    .filter(k =>
      objectiveIds.has(String(k.objectiveId ?? k.bsc_objective_id)) &&
      (excludeKpiId == null || String(k.id) !== String(excludeKpiId)) &&
      k.weight != null
    )
    .reduce((sum, k) => sum + Number(k.weight), 0)
}

// ──────────────────────────────────────────────────────────────────────
// API loader — replaces bscUnits with data from /api/balanced-scorecards
// ──────────────────────────────────────────────────────────────────────
import BscService, { bscObjectiveService, bscKpiService, bscActionPlanService } from './BscService'
import { normalizeMixedDisplayText } from '@/utils/displayStrings'

const TYPE_BY_LEVEL = {
  1: 'Holding',
  2: 'Subsidiary',
  3: 'BU (business unit) / SU (sub unit)',
}

function _mapUnit(r) {
  const rawName = r.name ?? ''
  const cleanName = normalizeMixedDisplayText(typeof rawName === 'string' ? rawName : String(rawName))
  return {
    id: r.id,
    name: cleanName !== '' ? cleanName : rawName,
    level: r.level,
    parentId: r.parent_id ?? null,
    type: r.type || TYPE_BY_LEVEL[r.level] || 'Unit',
    creator_name: r.creator_name ?? null,
    /** Prefer explicit manager label from API; otherwise creator name as accountable owner */
    manager: r.manager_name ?? r.creator_name ?? '—',
    employeeCount: 0,
    status: r.status ?? 'approved',
    created_by: r.created_by ?? null,
    created_at: r.created_at,
    submitted_at: r.submitted_at ?? null,
    submitted_by: r.submitted_by ?? null,
    rejection_reason: r.rejection_reason ?? null,
    approval_comment: r.approval_comment ?? null,
    approver_name: r.approver_name ?? null,
    rejector_name: r.rejector_name ?? null,
    creator_name: r.creator_name ?? null,
    submitter_name: r.submitter_name ?? null,
    approved_at: r.approved_at ?? null,
    rejected_at: r.rejected_at ?? null,
    updated_at: r.updated_at ?? null,
  }
}

let _loadPromise = null

export const loadBscUnits = async (force = false) => {
  if (_loadPromise && !force) return _loadPromise
  _loadPromise = (async () => {
    try {
      const res = await BscService.getAll()
      const raw = res?.data
      const rows = Array.isArray(raw)
        ? raw
        : Array.isArray(raw?.data)
          ? raw.data
          : []
      if (rows.length === 0 && res?.success === false) {
        console.warn('[bscStore] balanced-scorecards list rejected:', res?.message || res)
      }
      bscUnits.splice(0, bscUnits.length, ...rows.map(r => _mapUnit(r)))
      return bscUnits
    } catch (e) {
      console.error('[bscStore] Failed to load BSC units from API:', e?.message || e)
      return bscUnits
    } finally {
      setTimeout(() => { _loadPromise = null }, 0)
    }
  })()
  return _loadPromise
}

/**
 * Loads a single scorecard by id into `bscUnits` (GET /balanced-scorecards/:id).
 * Use for the detail screen so we do not wait for the full list (faster reload / deep links).
 */
export async function ensureBscUnitLoaded(id, opts = {}) {
  const force = opts.force === true
  const sid = id == null ? '' : String(id)
  if (!sid) return null
  if (!force) {
    const existing = getUnit(sid)
    if (existing) return existing
  }
  try {
    const res = await BscService.getById(sid)
    const row = res?.data
    if (!row) return null
    const mapped = _mapUnit(row)
    const ix = bscUnits.findIndex(u => String(u.id) === String(mapped.id))
    if (ix >= 0) Object.assign(bscUnits[ix], mapped)
    else bscUnits.push(mapped)
    return mapped
  } catch (e) {
    console.error('[bscStore] ensureBscUnitLoaded failed:', e?.message || e)
    return null
  }
}

export const createBscUnit = async (data) => {
  const res = await BscService.create({
    name: data.name,
    parent_id: data.parent_id ?? null,
    as_draft: data.as_draft === true,
  })
  const r = res.data
  const unit = _mapUnit(r)
  bscUnits.push(unit)
  return { unit, message: res.message }
}

export const updateBscUnit = async (id, data) => {
  const res = await BscService.update(id, data)
  const r = res.data
  const idx = bscUnits.findIndex(u => String(u.id) === String(id))
  if (idx >= 0) Object.assign(bscUnits[idx], _mapUnit(r))
  return { unit: bscUnits[idx], message: res.message }
}

export const submitBscUnit = async (id) => {
  const res = await BscService.submit(id)
  const r = res?.data
  const idx = bscUnits.findIndex(u => String(u.id) === String(id))
  if (idx >= 0 && r) Object.assign(bscUnits[idx], _mapUnit(r))
  return res
}

export const approveBscUnit = async (id, payload = {}) => {
  const res = await BscService.approve(id, payload)
  const r = res?.data
  const idx = bscUnits.findIndex(u => String(u.id) === String(id))
  if (idx >= 0 && r) Object.assign(bscUnits[idx], _mapUnit(r))
  return res
}

export const rejectBscUnit = async (id, payload) => {
  const res = await BscService.reject(id, payload)
  const r = res?.data
  const idx = bscUnits.findIndex(u => String(u.id) === String(id))
  if (idx >= 0 && r) Object.assign(bscUnits[idx], _mapUnit(r))
  return res
}

export const deleteBscUnit = async (id) => {
  const res = await BscService.remove(id)
  const idx = bscUnits.findIndex(u => String(u.id) === String(id))
  if (idx >= 0) bscUnits.splice(idx, 1)
  return res
}

/** BSC workflow states returned by API — ancestors must be approved; self may be any of these on org chart */
export const ORG_STRUCTURE_SELF_STATUSES = ['approved', 'pending', 'draft', 'rejected']

/**
 * Units shown on Organizational Structure (cards / chart / table): each unit may be draft /
 * pending / rejected / approved as long as every ancestor up to root is approved (pending
 * subsidiaries appear under approved holding/sectors so analysts see submit-for-approval state).
 *
 * @param {Array<{ id: unknown, parentId?: unknown|null, status?: string }>} [sourceUnits]
 */
export function unitsVisibleOnOrganizationStructure(sourceUnits = bscUnits) {
  const list = Array.isArray(sourceUnits) ? [...sourceUnits] : [...sourceUnits]
  const byId = (id) => list.find(u => String(u.id) === String(id))

  return list.filter((u) => {
    const status = u.status ?? 'approved'
    if (!ORG_STRUCTURE_SELF_STATUSES.includes(status)) return false

    let pid = u.parentId
    while (pid != null && pid !== '') {
      const p = byId(pid)
      if (!p) return false
      if ((p.status ?? 'approved') !== 'approved') return false
      pid = p.parentId
    }
    return true
  })
}

/** Tailwind classes for small workflow pill on org chart / cards */
export function bscWorkflowStatusBadgeClass(status) {
  const s = status ?? 'approved'
  if (s === 'approved') {
    return 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 border border-emerald-500/25'
  }
  if (s === 'pending') {
    return 'bg-amber-500/18 text-amber-950 dark:text-amber-100 border border-amber-500/45'
  }
  if (s === 'draft') {
    return 'bg-slate-500/15 text-slate-800 dark:text-slate-200 border border-slate-500/25'
  }
  if (s === 'rejected') {
    return 'bg-red-500/15 text-red-900 dark:text-red-100 border border-red-500/35'
  }
  return 'bg-surface-100 text-surface-700 dark:bg-surface-800 dark:text-surface-300'
}

// ──────────────────────────────────────────────────────────────────────
// Objectives API  →  load + CRUD
// ──────────────────────────────────────────────────────────────────────

/**
 * Load objectives for a BSC unit from the API and merge into the reactive store.
 * Replaces any existing objectives for that unit.
 */
export const loadObjectives = async (balancedScorecardId) => {
  try {
    const res = await bscObjectiveService.getAll({ balanced_scorecard_id: balancedScorecardId })
    const rows = res?.data || []
    // Remove existing objectives for this unit then add fresh ones
    for (let i = bscObjectives.length - 1; i >= 0; i--) {
      if (String(bscObjectives[i].unitId) === String(balancedScorecardId)) {
        bscObjectives.splice(i, 1)
      }
    }
    rows.forEach(r => {
      bscObjectives.push(_mapObjective(r))
    })
    return rows
  } catch (e) {
    console.error('[bscStore] loadObjectives failed:', e?.message || e)
    return []
  }
}

export const createObjective = async (data) => {
  const res = await bscObjectiveService.create(data)
  const obj = _mapObjective(res.data)
  bscObjectives.push(obj)
  return { objective: obj, message: res.message }
}

export const updateObjective = async (id, data) => {
  const res = await bscObjectiveService.update(id, data)
  const updated = _mapObjective(res.data)
  const idx = bscObjectives.findIndex(o => String(o.id) === String(id))
  if (idx >= 0) Object.assign(bscObjectives[idx], updated)
  return { objective: updated, message: res.message }
}

export const submitObjective = async (id) => {
  const res = await bscObjectiveService.submit(id)
  const mapped = _mapObjective(res.data)
  const idx = bscObjectives.findIndex(o => String(o.id) === String(id))
  if (idx >= 0) Object.assign(bscObjectives[idx], mapped)
  return res
}

export const approveObjective = async (id, payload = {}) => {
  const res = await bscObjectiveService.approve(id, payload)
  const mapped = _mapObjective(res.data)
  const idx = bscObjectives.findIndex(o => String(o.id) === String(id))
  if (idx >= 0) Object.assign(bscObjectives[idx], mapped)
  return res
}

export const rejectObjective = async (id, payload) => {
  const res = await bscObjectiveService.reject(id, payload)
  const mapped = _mapObjective(res.data)
  const idx = bscObjectives.findIndex(o => String(o.id) === String(id))
  if (idx >= 0) Object.assign(bscObjectives[idx], mapped)
  return res
}

export const deleteObjective = async (id) => {
  const res = await bscObjectiveService.remove(id)
  const idx = bscObjectives.findIndex(o => String(o.id) === String(id))
  if (idx >= 0) bscObjectives.splice(idx, 1)
  // Remove orphaned KPIs
  for (let i = bscKpis.length - 1; i >= 0; i--) {
    if (String(bscKpis[i].objectiveId) === String(id)) bscKpis.splice(i, 1)
  }
  return res
}

function _mapObjective(r) {
  return {
    id:               r.id,
    unitId:           r.balanced_scorecard_id,
    name:             r.name,
    description:      r.description || '',
    perspective:      r.perspective,
    parentObjectiveId: r.parent_objective_id ?? null,
    status:           r.status ?? 'approved',
    created_by:       r.created_by ?? null,
    submitted_at:     r.submitted_at ?? null,
    rejection_reason: r.rejection_reason ?? null,
    approval_comment: r.approval_comment ?? null,
    creator_name:     r.creator_name ?? null,
    submitter_name:   r.submitter_name ?? null,
    rejector_name:    r.rejector_name ?? null,
    weight:           null,
    progress:         0,
    updated_at:       r.updated_at ?? null,
    created_at:       r.created_at ?? null,
  }
}

// ──────────────────────────────────────────────────────────────────────
// KPIs API  →  load + CRUD
// ──────────────────────────────────────────────────────────────────────

export const loadKpis = async (balancedScorecardId) => {
  try {
    const res = await bscKpiService.getAll({ balanced_scorecard_id: balancedScorecardId })
    const payload = res?.data
    const rows = Array.isArray(payload)
      ? payload
      : payload && Array.isArray(payload.data)
        ? payload.data
        : []
    // Remove existing KPIs for this unit then replace with fresh API data
    for (let i = bscKpis.length - 1; i >= 0; i--) {
      const k = bscKpis[i]
      const kUnitId = k.unitId ?? bscObjectives.find(o => String(o.id) === String(k.objectiveId))?.unitId
      if (String(kUnitId) === String(balancedScorecardId)) {
        bscKpis.splice(i, 1)
      }
    }
    rows.forEach((r) => {
      const mapped = _mapKpi(r)
      // Listing is scoped by balanced_scorecard_id — ensure unitId matches even if objective stub was omitted.
      if (mapped.unitId == null && balancedScorecardId != null) {
        mapped.unitId = balancedScorecardId
      }
      bscKpis.push(mapped)
    })
    return rows
  } catch (e) {
    console.error('[bscStore] loadKpis failed:', e?.message || e)
    return []
  }
}

export const createKpi = async (form, opts = {}) => {
  const res = await bscKpiService.create(form, opts)
  const kpi = _mapKpi(res.data)
  bscKpis.push(kpi)
  return { kpi, message: res.message }
}

export const updateKpi = async (id, form, opts = {}) => {
  const res = await bscKpiService.update(id, form, opts)
  const updated = _mapKpi(res.data)
  const idx = bscKpis.findIndex(k => String(k.id) === String(id))
  if (idx >= 0) Object.assign(bscKpis[idx], updated)
  return { kpi: updated, message: res.message }
}

export const submitKpi = async (id) => {
  const res = await bscKpiService.submit(id)
  const mapped = _mapKpi(res.data)
  const idx = bscKpis.findIndex(k => String(k.id) === String(id))
  if (idx >= 0) Object.assign(bscKpis[idx], mapped)
  return res
}

export const approveKpi = async (id, payload = {}) => {
  const res = await bscKpiService.approve(id, payload)
  const mapped = _mapKpi(res.data)
  const idx = bscKpis.findIndex(k => String(k.id) === String(id))
  if (idx >= 0) Object.assign(bscKpis[idx], mapped)
  return res
}

export const rejectKpi = async (id, payload) => {
  const res = await bscKpiService.reject(id, payload)
  const mapped = _mapKpi(res.data)
  const idx = bscKpis.findIndex(k => String(k.id) === String(id))
  if (idx >= 0) Object.assign(bscKpis[idx], mapped)
  return res
}

export const submitKpiMeasurements = async (id) => {
  const res = await bscKpiService.submitMeasurements(id)
  const mapped = _mapKpi(res.data)
  const idx = bscKpis.findIndex(k => String(k.id) === String(id))
  if (idx >= 0) Object.assign(bscKpis[idx], mapped)
  return res
}

export const approveKpiMeasurements = async (id, payload = {}) => {
  const res = await bscKpiService.approveMeasurements(id, payload)
  const mapped = _mapKpi(res.data)
  const idx = bscKpis.findIndex(k => String(k.id) === String(id))
  if (idx >= 0) Object.assign(bscKpis[idx], mapped)
  return res
}

export const rejectKpiMeasurements = async (id, payload) => {
  const res = await bscKpiService.rejectMeasurements(id, payload)
  const mapped = _mapKpi(res.data)
  const idx = bscKpis.findIndex(k => String(k.id) === String(id))
  if (idx >= 0) Object.assign(bscKpis[idx], mapped)
  return res
}

export const listKpiAttachments = async (kpiId) => {
  const res = await bscKpiService.listAttachments(kpiId)
  return res?.attachments ?? []
}

export const uploadKpiAttachment = async (kpiId, file) => {
  const res = await bscKpiService.uploadAttachment(kpiId, file)
  return res?.attachment ?? res
}

export const deleteKpiAttachment = async (kpiId, attachmentId) => {
  return await bscKpiService.deleteAttachment(kpiId, attachmentId)
}

export const deleteKpi = async (id) => {
  const res = await bscKpiService.remove(id)
  const idx = bscKpis.findIndex(k => String(k.id) === String(id))
  if (idx >= 0) bscKpis.splice(idx, 1)
  return res
}

function _mapKpi(r) {
  // unitId = the BSC unit this KPI belongs to.
  // Primary source: r.objective.balanced_scorecard_id (API now includes this).
  // Fallback: look up via already-loaded bscObjectives in the store.
  const unitId =
    r.objective?.balanced_scorecard_id ??
    bscObjectives.find(o => String(o.id) === String(r.bsc_objective_id))?.unitId ??
    null

  return {
    id:                   r.id,
    unitId,
    objectiveId:          r.bsc_objective_id,
    name:                 r.name,
    description:          r.description || '',
    status:               r.status ?? 'approved',
    created_by:           r.created_by ?? null,
    submitted_at:         r.submitted_at ?? null,
    submitted_by:         r.submitted_by ?? null,
    rejection_reason:     r.rejection_reason ?? null,
    approval_comment:     r.approval_comment ?? null,
    creator_name:         r.creator_name ?? null,
    submitter_name:       r.submitter_name ?? null,
    rejector_name:        r.rejector_name ?? null,
    approver_name:        r.approver_name ?? null,
    measurements_status:  r.measurements_status ?? 'approved',
    measurements_rejection_reason: r.measurements_rejection_reason ?? null,
    measurements_approval_comment: r.measurements_approval_comment ?? null,
    measurements_submitted_at: r.measurements_submitted_at ?? null,
    measurements_submitter_name: r.measurements_submitter_name ?? null,
    measurements_rejector_name: r.measurements_rejector_name ?? null,
    measurements_approver_name: r.measurements_approver_name ?? null,
    kpi_type:             r.kpi_type,
    measurement_frequency: r.measurement_frequency,
    unit_of_measurement:  r.unit_of_measurement,
    weight:               r.weight != null ? Number(r.weight) : null,
    baseline:             r.baseline != null ? Number(r.baseline) : null,
    final_target:         r.final_target != null ? Number(r.final_target) : null,
    periodTargets:        Array.isArray(r.period_targets) ? r.period_targets : [],
    quarterScores:        r.quarter_scores && typeof r.quarter_scores === 'object' ? r.quarter_scores : {},
    score:                null,
    updated_at:           r.updated_at ?? null,
    created_at:           r.created_at ?? null,
  }
}

// ── Action Plans ─────────────────────────────────────────────────────────────

/** Reactive list — populated by loadActionPlans() */
export const bscActionPlans = reactive([])

function _mapActionPlan(r) {
  return {
    id:               r.id,
    actionId:         r.action_id,
    commentaryId:     r.commentary_id,
    kpiId:            r.bsc_kpi_id,
    kpiName:          r.kpi_name ?? null,
    description:      r.description ?? '',
    owner:            r.owner ?? '',
    assignDate:       r.assign_date ?? null,
    dueDate:          r.due_date ?? null,
    priority:         r.priority ?? 'medium',
    approvalStatus:   r.approval_status ?? 'draft',
    approvalComment:  r.approval_comment ?? null,
    rejectionReason:  r.rejection_reason ?? null,
    submittedAt:      r.submitted_at ?? null,
    approvedAt:       r.approved_at ?? null,
    rejectedAt:       r.rejected_at ?? null,
    createdBy:        r.created_by ?? null,
    submittedBy:      r.submitted_by ?? null,
    approvedBy:       r.approved_by ?? null,
    rejectedBy:       r.rejected_by ?? null,
    creator:          r.creator ?? null,
    submitter:        r.submitter ?? null,
    approver:         r.approver ?? null,
    rejector:         r.rejector ?? null,
    createdAt:        r.created_at ?? null,
    updatedAt:        r.updated_at ?? null,
    _ts:              r.created_at ? new Date(r.created_at).getTime() : Date.now(),
  }
}

/**
 * Load action plans from the API.
 * @param {object} filters  e.g. { balanced_scorecard_id, bsc_kpi_id, approval_status }
 */
export const loadActionPlans = async (filters = {}) => {
  try {
    const res = await bscActionPlanService.getAll(filters)
    const raw = res?.data
    const rows = Array.isArray(raw) ? raw : Array.isArray(raw?.data) ? raw.data : []
    bscActionPlans.splice(0, bscActionPlans.length, ...rows.map(r => _mapActionPlan(r)))
    return bscActionPlans
  } catch (e) {
    console.error('[bscStore] loadActionPlans failed:', e?.message || e)
    return bscActionPlans
  }
}

export const createActionPlan = async (form) => {
  const res = await bscActionPlanService.create(form)
  const plan = _mapActionPlan(res?.data ?? res)
  bscActionPlans.unshift(plan)
  return plan
}

export const updateActionPlan = async (id, form) => {
  const res = await bscActionPlanService.update(id, form)
  const updated = _mapActionPlan(res?.data ?? res)
  const idx = bscActionPlans.findIndex(p => String(p.id) === String(id))
  if (idx >= 0) bscActionPlans.splice(idx, 1, updated)
  return updated
}

export const deleteActionPlan = async (id) => {
  const res = await bscActionPlanService.remove(id)
  const idx = bscActionPlans.findIndex(p => String(p.id) === String(id))
  if (idx >= 0) bscActionPlans.splice(idx, 1)
  return res
}

export const submitActionPlan = async (id) => {
  const res = await bscActionPlanService.submit(id)
  const updated = _mapActionPlan(res?.data ?? res)
  const idx = bscActionPlans.findIndex(p => String(p.id) === String(id))
  if (idx >= 0) bscActionPlans.splice(idx, 1, updated)
  return updated
}

export const approveActionPlan = async (id, payload = {}) => {
  const res = await bscActionPlanService.approve(id, payload)
  const updated = _mapActionPlan(res?.data ?? res)
  const idx = bscActionPlans.findIndex(p => String(p.id) === String(id))
  if (idx >= 0) bscActionPlans.splice(idx, 1, updated)
  return updated
}

export const rejectActionPlan = async (id, payload) => {
  const res = await bscActionPlanService.reject(id, payload)
  const updated = _mapActionPlan(res?.data ?? res)
  const idx = bscActionPlans.findIndex(p => String(p.id) === String(id))
  if (idx >= 0) bscActionPlans.splice(idx, 1, updated)
  return updated
}
