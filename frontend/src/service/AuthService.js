import BaseApiService from './BaseApiService.js'

const TOKEN_KEY = 'auth_token'
const USER_DATA_KEY = 'user_data'

/**
 * Authentication API Service
 */
class AuthService extends BaseApiService {
  constructor() {
    super('auth')
  }

  async login(credentials) {
    try {
      const payload = {
        email: credentials.email || credentials.login,
        password: credentials.password
      }

      const response = await this.post(payload, 'login')

      if (response.success && response.data?.token) {
        this.setAuthData(response.data.token, response.data.user)
        window.dispatchEvent(new CustomEvent('auth:login', { detail: { user: response.data.user } }))
      }

      return response
    } catch (error) {
      this.clearAuthData()
      throw error
    }
  }

  async logout() {
    try {
      const token = this.getToken()
      if (token) {
        try {
          await this.post({}, 'logout')
        } catch (e) {
          console.warn('Logout API call failed, continuing with local logout:', e.message)
        }
      }
      return { success: true, message: 'Logged out successfully' }
    } finally {
      this.clearAuthData()
      window.dispatchEvent(new CustomEvent('auth:logout', { detail: { reason: 'manual', source: 'authService' } }))
    }
  }

  async getCurrentUser() {
    return this.get('me')
  }

  isAuthenticated() {
    return !!(this.getToken() && this.getUserData())
  }

  getToken() {
    return localStorage.getItem(TOKEN_KEY)
  }

  getUserData() {
    try {
      const data = localStorage.getItem(USER_DATA_KEY)
      return data ? JSON.parse(data) : null
    } catch {
      return null
    }
  }

  setAuthData(token, user) {
    localStorage.setItem(TOKEN_KEY, token)
    localStorage.setItem(USER_DATA_KEY, JSON.stringify(user))
  }

  clearAuthData() {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_DATA_KEY)
  }

  updateUserData(userData) {
    localStorage.setItem(USER_DATA_KEY, JSON.stringify(userData))
  }
}

export default new AuthService()
