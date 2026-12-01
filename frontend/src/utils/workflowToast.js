/**
 * Laravel-style JSON envelopes from BaseApiService: { message?, data?, success? }
 */
export function getApiMessage(res, fallback = '') {
  if (res == null || typeof res !== 'object') return fallback
  const m = res.message
  if (typeof m === 'string' && m.trim()) return m.trim()
  return fallback
}

export function toastWorkflowSuccess(toast, { res = null, fallbackSummary = '', detail = '', life } = {}) {
  const summary = getApiMessage(res, fallbackSummary)
  toast.add({
    severity: 'success',
    summary,
    ...(detail ? { detail } : {}),
    life: life ?? (detail ? 4200 : 3800),
    closable: true,
  })
}

export function toastWorkflowWarn(toast, { summary = '', detail = '', life = 4800 } = {}) {
  toast.add({
    severity: 'warn',
    summary,
    ...(detail ? { detail } : {}),
    life,
    closable: true,
  })
}

export function toastWorkflowError(toast, { summary = '', detail = '', life = 4500 } = {}) {
  toast.add({
    severity: 'error',
    summary,
    ...(detail ? { detail } : {}),
    life,
    closable: true,
  })
}
