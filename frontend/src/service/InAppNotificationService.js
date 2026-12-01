import apiClient from './api.js'

/**
 * GET /api/notifications/summary — unread badge count.
 */
export async function fetchNotificationsSummary() {
  const res = await apiClient.get('notifications/summary')
  const body = res.data
  if (body.success === false) {
    throw new Error(body.message || 'Notifications summary failed')
  }
  return body.data
}

/**
 * GET /api/notifications — inbox | general | archived.
 */
export async function fetchNotifications(scope = 'inbox') {
  const res = await apiClient.get('notifications', { params: { scope } })
  const body = res.data
  if (body.success === false) {
    throw new Error(body.message || 'Notifications failed')
  }
  return body.data
}

export async function markNotificationRead(id) {
  const res = await apiClient.post(`notifications/${id}/read`)
  const body = res.data
  if (body.success === false) {
    throw new Error(body.message || 'Mark read failed')
  }
}

export async function markAllNotificationsRead() {
  const res = await apiClient.post('notifications/read-all')
  const body = res.data
  if (body.success === false) {
    throw new Error(body.message || 'Mark all read failed')
  }
}

export async function archiveNotification(id) {
  const res = await apiClient.post(`notifications/${id}/archive`)
  const body = res.data
  if (body.success === false) {
    throw new Error(body.message || 'Archive failed')
  }
}

export default {
  fetchNotificationsSummary,
  fetchNotifications,
  markNotificationRead,
  markAllNotificationsRead,
  archiveNotification,
}
