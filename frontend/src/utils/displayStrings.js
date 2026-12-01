/**
 * Normalize titles shown inline with RTL layouts: strip invisible directional marks,
 * NFC-normalize, collapse whitespace (avoids bogus glyphs after Latin+digits).
 */
export function normalizeMixedDisplayText(text) {
  if (text == null || typeof text !== 'string') return ''
  let s = text.replace(/[\u200E\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, '').trim()
  try {
    s = s.normalize('NFC')
  } catch (_) {
    /* ignore */
  }
  return s.replace(/\s+/g, ' ')
}
