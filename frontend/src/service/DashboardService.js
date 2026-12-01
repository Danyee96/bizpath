import apiClient from './api.js'

/**
 * GET /api/dashboard — aggregated KPIs, perspectives, charts (scoped by tab & filters).
 *
 * @param {{ tab?: string, period_scope?: string, period?: string, balanced_scorecard_id?: number }} params
 */
export async function fetchDashboard(params = {}) {
  const res = await apiClient.get('dashboard', { params })
  const body = res.data
  if (body.success === false) {
    throw new Error(body.message || 'Dashboard request failed')
  }
  return body.data
}

export default { fetchDashboard }
