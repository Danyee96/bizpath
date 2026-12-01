/** Period rows for BSC KPI actuals/targets (store uses periodTargets). */
export function periodList(kpi) {
  return kpi.periodTargets || kpi.period_targets || []
}

export function cumulativePct(kpi) {
  const filled = periodList(kpi).filter(
    p => p.actual != null && p.actual !== '' && p.target != null && Number(p.target) !== 0,
  )
  if (!filled.length) return null
  const sA = filled.reduce((s, p) => s + Number(p.actual), 0)
  const sT = filled.reduce((s, p) => s + Number(p.target), 0)
  if (sT === 0) return null
  return kpi.kpi_type === 'lower_is_better' ? (sT / sA) * 100 : (sA / sT) * 100
}

export function scoreFromPct(pct, scale) {
  if (scale === 5) {
    if (pct >= 130) return 5
    if (pct >= 115) return 4
    if (pct >= 100) return 3
    if (pct >= 90) return 2
    return 1
  }
  if (pct >= 115) return 4
  if (pct >= 100) return 3
  if (pct >= 90) return 2
  return 1
}

export function autoScore(kpi, scoreScale) {
  const pct = cumulativePct(kpi)
  return pct == null ? null : scoreFromPct(pct, scoreScale)
}

/** Mean of KPI scores in a perspective (only KPIs with a computed score). */
export function perspectiveAggregateScore(kpis, scoreScale) {
  const vals = kpis.map(k => autoScore(k, scoreScale)).filter(s => s != null && Number.isFinite(Number(s)))
  if (!vals.length) return null
  return vals.reduce((a, b) => a + b, 0) / vals.length
}

/** Unit score = average of perspective scores that have ≥1 scored KPI. */
export function unitAggregateScore(kpisFiltered, perspOf, perspectives, scoreScale) {
  const parts = []
  for (const persp of perspectives) {
    const kpis = kpisFiltered.filter(kpi => perspOf(kpi)?.value === persp.value)
    if (!kpis.length) continue
    const ps = perspectiveAggregateScore(kpis, scoreScale)
    if (ps != null) parts.push(ps)
  }
  if (!parts.length) return null
  return parts.reduce((a, b) => a + b, 0) / parts.length
}

export function formatAvgScore(avg) {
  return avg == null
    ? '—'
    : (Math.round(avg * 10) / 10).toLocaleString(undefined, {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      })
}

/** Gradient pill for averaged 1–5 / 1–4 scores. */
export function aggregateScoreGradient(avg, scoreScale) {
  if (avg == null) return 'linear-gradient(135deg,#94a3b8,#64748b)'
  const hi = scoreScale >= 5 ? 4 : 3
  const mid = scoreScale >= 5 ? 3 : 2
  if (avg >= hi) return 'linear-gradient(135deg,#10b981,#059669)'
  if (avg >= mid) return 'linear-gradient(135deg,#f59e0b,#d97706)'
  return 'linear-gradient(135deg,#ef4444,#dc2626)'
}

/** Per-perspective aggregates for quick row lookup (key = perspective value). */
export function perspectiveScoresByValue(kpisFiltered, perspOf, perspectives, scoreScale) {
  const map = {}
  for (const persp of perspectives) {
    const kpis = kpisFiltered.filter(kpi => perspOf(kpi)?.value === persp.value)
    if (!kpis.length) continue
    map[persp.value] = perspectiveAggregateScore(kpis, scoreScale)
  }
  return map
}
