import { defineStore } from 'pinia'
import { ref } from 'vue'
import { fetchNotificationsSummary } from '@/service/InAppNotificationService.js'

export const useNotificationsStore = defineStore('notifications', () => {
  const unreadCount = ref(0)

  async function refreshSummary() {
    try {
      const data = await fetchNotificationsSummary()
      unreadCount.value = Number(data?.unread_count ?? 0)
    } catch {
      unreadCount.value = 0
    }
  }

  function bumpUnread(delta) {
    unreadCount.value = Math.max(0, unreadCount.value + delta)
  }

  return {
    unreadCount,
    refreshSummary,
    bumpUnread,
  }
})
