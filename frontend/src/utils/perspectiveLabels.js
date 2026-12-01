/**
 * Translate BSC perspective metadata from {@link PERSPECTIVES} using vue-i18n keys.
 */
export function translatePerspective(t, p) {
  if (!p) return '—'
  if (p.labelKey) return t(p.labelKey)
  return p.label ?? ''
}
