import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import AuthService from '@/service/AuthService.js'

/** Match Laravel Spatie permission names — any grants entry to Home / Dashboard routes. */
export const DASHBOARD_VIEW_PERMISSIONS = [
  'executive dashboard',
  'subsidiary dashboard',
  'kpi dashboard',
]

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(null)
  const loading = ref(false)
  const error = ref(null)
  const isLoggingOut = ref(false)

  const isAuthenticated = computed(() => {
    return !!(token.value && token.value.trim() && user.value && user.value.email)
  })

  const userFullName = computed(() => {
    if (!user.value) return ''
    return user.value.full_name || `${user.value.first_name || ''} ${user.value.last_name || ''}`.trim()
  })

  const userRoles = computed(() => user.value?.roles || [])
  const userPermissions = computed(() => user.value?.permissions || [])

  const initializeAuth = async () => {
    const storedToken = AuthService.getToken()
    const storedUser = AuthService.getUserData()
    if (storedToken && storedUser) {
      token.value = storedToken
      user.value = storedUser
      // Reload user so `permissions` includes role-derived grants (Spatie direct permissions alone are empty for most users)
      try {
        const res = await AuthService.getCurrentUser()
        const payload = res?.data ?? res
        const next = payload?.success !== false && payload?.data != null ? payload.data : null
        if (next && typeof next === 'object' && (next.email || next.id)) {
          user.value = next
          AuthService.updateUserData(next)
        }
      } catch {
        // keep cached user; 401 clears storage in api interceptor
      }
    }
  }

  const login = async (credentials) => {
    loading.value = true
    error.value = null
    try {
      const response = await AuthService.login(credentials)
      if (response.success && response.data) {
        token.value = response.data.token
        user.value = response.data.user
        return response
      } else {
        throw new Error(response.message || 'Login failed')
      }
    } catch (err) {
      error.value = err.message || 'Login failed'
      throw err
    } finally {
      loading.value = false
    }
  }

  const logout = async () => {
    if (isLoggingOut.value) return
    isLoggingOut.value = true
    loading.value = true
    try {
      await AuthService.logout()
    } catch (err) {
      console.warn('Logout error:', err.message)
    } finally {
      token.value = null
      user.value = null
      error.value = null
      loading.value = false
      isLoggingOut.value = false
    }
  }

  const hasRole = (role) => userRoles.value.some(r => r.name === role || r.id === role)
  const hasAnyRole = (roles) => roles.some(r => hasRole(r))
  const hasPermission = (perm) => userPermissions.value.some(p => p.name === perm || p.id === perm)
  const hasAnyPermission = (perms) => perms.some((p) => hasPermission(p))

  // Listen for auth events from API interceptors
  if (typeof window !== 'undefined') {
    window.addEventListener('auth:logout', (event) => {
      if (!isLoggingOut.value && event.detail?.reason === 'unauthorized') {
        token.value = null
        user.value = null
        error.value = null
      }
    })
  }

  return {
    user, token, loading, error,
    isAuthenticated, userFullName, userRoles, userPermissions,
    initializeAuth, login, logout, hasRole, hasAnyRole, hasPermission, hasAnyPermission
  }
})
