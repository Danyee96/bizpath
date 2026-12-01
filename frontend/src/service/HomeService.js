import apiClient from './api.js'

/**
 * GET /api/home — profile, welcome metrics, BSC summary stats, tasks, notifications.
 */
export async function fetchHome() {
  const res = await apiClient.get('home')
  const body = res.data
  if (body.success === false) {
    throw new Error(body.message || 'Home request failed')
  }
  return body.data
}

export default { fetchHome }
