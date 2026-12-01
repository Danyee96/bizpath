/**
 * Balanced Scorecard hierarchy labels (aligned with backend BalancedScorecard type).
 */
export function bscLevelRoleLabel(level, t) {
  const lv = Number(level)
  if (!Number.isFinite(lv)) return '—'
  if (lv === 1) return t('BSC level Holding')
  if (lv === 2) return t('BSC level Subsidiary')
  if (lv === 3) return t('BSC level BU SU')
  return t('Level {n}', { n: lv })
}
