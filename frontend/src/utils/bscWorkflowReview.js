/** Format ISO timestamps for approve/reject review panels */
export function formatWorkflowDateTime(iso) {
  if (!iso) return '—'
  try {
    const d = new Date(iso)
    if (Number.isNaN(d.getTime())) return '—'
    return d.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
  } catch {
    return '—'
  }
}

/**
 * Rows for balanced scorecard approve/reject dialogs (list + detail).
 *
 * @param {object|null} u — enriched unit with parentName optional
 * @param {{ t: (key: string) => string, levelRole: (level: number) => string }} ctx
 * @returns {Array<{ label: string, value: string }>}
 */
export function balancedScorecardWorkflowSummaryRows(u, { t, levelRole }) {
  if (!u) return []
  const lvl = u.level != null ? levelRole(u.level) : ''
  const levelLine = [lvl, u.type].filter(Boolean).join(' · ') || '—'
  const owner = (u.creator_name && String(u.creator_name).trim()) || '—'
  const submittedBy =
    (u.submitter_name && String(u.submitter_name).trim()) ||
    (u.creator_name && String(u.creator_name).trim()) ||
    '—'

  return [
    { label: t('Parent organization'), value: u.parentName ?? '—' },
    { label: t('Level'), value: levelLine },
    { label: t('Owner'), value: owner },
    { label: t('Submitted by'), value: submittedBy },
    { label: t('Created'), value: formatWorkflowDateTime(u.created_at) },
    { label: t('Submission date'), value: formatWorkflowDateTime(u.submitted_at) },
    { label: t('Last updated'), value: formatWorkflowDateTime(u.updated_at) },
  ]
}

function ownerAndSubmittedBy(o) {
  const owner = (o.creator_name && String(o.creator_name).trim()) || '—'
  const submittedBy =
    (o.submitter_name && String(o.submitter_name).trim()) ||
    (o.creator_name && String(o.creator_name).trim()) ||
    '—'
  return { owner, submittedBy }
}

/**
 * Objective approve/reject dialogs.
 *
 * @param {object|null} o
 * @param {{ t: Function, unitName?: string, perspectiveLabel?: string, linkedObjectiveLabel?: string }} ctx
 */
export function workflowObjectiveSummaryRows(o, ctx) {
  const { t } = ctx
  if (!o) return []
  const { owner, submittedBy } = ownerAndSubmittedBy(o)
  const persp = ctx.perspectiveLabel ?? o.perspective ?? '—'
  return [
    ...(ctx.unitName ? [{ label: t('Balanced Scorecard unit'), value: ctx.unitName }] : []),
    ...(ctx.linkedObjectiveLabel ? [{ label: t('Linked parent objective'), value: ctx.linkedObjectiveLabel }] : []),
    { label: t('Perspective'), value: persp },
    { label: t('Owner'), value: owner },
    { label: t('Submitted by'), value: submittedBy },
    { label: t('Created'), value: formatWorkflowDateTime(o.created_at) },
    { label: t('Submission date'), value: formatWorkflowDateTime(o.submitted_at) },
    { label: t('Last updated'), value: formatWorkflowDateTime(o.updated_at) },
  ]
}

/**
 * KPI definition approve/reject dialogs.
 */
export function workflowKpiDefinitionSummaryRows(kpi, ctx) {
  const { t } = ctx
  if (!kpi) return []
  const { owner, submittedBy } = ownerAndSubmittedBy(kpi)
  return [
    ...(ctx.unitName ? [{ label: t('Balanced Scorecard unit'), value: ctx.unitName }] : []),
    ...(ctx.objectiveName ? [{ label: t('Objective'), value: ctx.objectiveName }] : []),
    { label: t('Owner'), value: owner },
    { label: t('Submitted by'), value: submittedBy },
    { label: t('Created'), value: formatWorkflowDateTime(kpi.created_at) },
    { label: t('Submission date'), value: formatWorkflowDateTime(kpi.submitted_at) },
    { label: t('Last updated'), value: formatWorkflowDateTime(kpi.updated_at) },
  ]
}

/**
 * KPI measurements (actuals) approve/reject dialogs.
 */
export function workflowKpiMeasurementsSummaryRows(kpi, ctx) {
  const { t } = ctx
  if (!kpi) return []
  const owner = (kpi.creator_name && String(kpi.creator_name).trim()) || '—'
  const msBy =
    (kpi.measurements_submitter_name && String(kpi.measurements_submitter_name).trim()) ||
    owner
  const defLabel = ctx.definitionStatusLabel ?? kpi.status ?? '—'
  return [
    ...(ctx.unitName ? [{ label: t('Balanced Scorecard unit'), value: ctx.unitName }] : []),
    ...(ctx.objectiveName ? [{ label: t('Objective'), value: ctx.objectiveName }] : []),
    { label: t('KPI definition status'), value: defLabel },
    { label: t('Owner'), value: owner },
    { label: t('Measurements submitted by'), value: msBy },
    { label: t('Measurements submission date'), value: formatWorkflowDateTime(kpi.measurements_submitted_at) },
    { label: t('Last updated'), value: formatWorkflowDateTime(kpi.updated_at) },
  ]
}
