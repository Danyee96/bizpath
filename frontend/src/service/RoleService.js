import BaseApiService from './BaseApiService.js'
import apiClient from './api.js'

/**
 * Role API Service
 * Handles all role-related API operations
 */
class RoleService extends BaseApiService {
  constructor() {
    super('roles') // Laravel API endpoint
  }

  /**
   * Get all permissions 
   * Note: This endpoint is /api/roles-permissions (not under /api/roles/)
   * @returns {Promise} API response with permissions list
   */
  async getAllPermissions() {
    try {
      // Use apiClient directly since this endpoint is at the root level
      const response = await apiClient.get('roles-permissions')
      return this.handleResponse(response)
    } catch (error) {
      throw this.handleError(error)
    }
  }

  /**
   * Create new permission
   * @param {object} permissionData - Permission data
   * @returns {Promise} API response with created permission
   */
  async createPermission(permissionData) {
    try {
      const payload = {
        name: permissionData.name
      }
      
      const response = await apiClient.post('permissions', payload)
      return this.handleResponse(response)
    } catch (error) {
      throw this.handleError(error)
    }
  }

  /**
   * Get all roles with optional filters
   * @param {object} filters - Optional filters
   * @returns {Promise} API response with roles list
   */
  async getAllRoles(filters = {}) {
    return this.getAll(filters)
  }

  /**
   * Get single role by ID
   * @param {string|number} id - Role ID
   * @returns {Promise} API response with role data
   */
  async getRole(id) {
    return this.getById(id)
  }

  /**
   * Create new role
   * @param {object} roleData - Role data
   * @returns {Promise} API response with created role
   */
  async createRole(roleData) {
    const payload = {
      name: roleData.name,
      description: roleData.description,
      status: roleData.status || 'Active',
      permissions: roleData.permissions || []
    }
    
    return this.create(payload)
  }

  /**
   * Update existing role
   * @param {string|number} id - Role ID
   * @param {object} roleData - Updated role data
   * @returns {Promise} API response with updated role
   */
  async updateRole(id, roleData) {
    const payload = {
      name: roleData.name,
      description: roleData.description,
      status: roleData.status,
      permissions: roleData.permissions || []
    }
    
    return this.update(id, payload)
  }

  /**
   * Delete role
   * @param {string|number} id - Role ID
   * @returns {Promise} API response
   */
  async deleteRole(id) {
    return this.remove(id)
  }

  /**
   * Search roles
   * @param {string} query - Search query
   * @returns {Promise} API response with matching roles
   */
  async searchRoles(query) {
    return this.get('', { search: query })
  }

  /**
   * Get roles by status
   * @param {string} status - Role status
   * @returns {Promise} API response with filtered roles
   */
  async getRolesByStatus(status) {
    return this.get('', { status })
  }

  /**
   * Toggle role status
   * @param {string|number} id - Role ID
   * @returns {Promise} API response
   */
  async toggleStatus(id) {
    return this.patch(id, {}, 'toggle-status')
  }

  /**
   * Assign permissions to role
   * @param {string|number} roleId - Role ID
   * @param {array} permissionIds - Array of permission IDs
   * @returns {Promise} API response
   */
  async assignPermissions(roleId, permissionIds) {
    const payload = { permission_ids: permissionIds }
    return this.post(payload, `${roleId}/assign-permissions`)
  }

  /**
   * Remove permissions from role
   * @param {string|number} roleId - Role ID
   * @param {array} permissionIds - Array of permission IDs
   * @returns {Promise} API response
   */
  async removePermissions(roleId, permissionIds) {
    const payload = { permission_ids: permissionIds }
    return this.post(payload, `${roleId}/remove-permissions`)
  }

  /**
   * Get role with its permissions
   * @param {string|number} id - Role ID
   * @returns {Promise} API response with role and permissions
   */
  async getRoleWithPermissions(id) {
    return this.get(`${id}/permissions`)
  }

  /**
   * Get role with its users
   * @param {string|number} id - Role ID
   * @returns {Promise} API response with role and users
   */
  async getRoleWithUsers(id) {
    return this.get(`${id}/users`)
  }

  /**
   * Duplicate role
   * @param {string|number} id - Role ID to duplicate
   * @param {object} newData - Optional new data for the duplicated role
   * @returns {Promise} API response with duplicated role
   */
  async duplicateRole(id, newData = {}) {
    const payload = {
      name_suffix: newData.nameSuffix || ' (Copy)',
      ...newData
    }
    return this.post(payload, `${id}/duplicate`)
  }

  /**
   * Bulk delete roles
   * @param {array} roleIds - Array of role IDs
   * @returns {Promise} API response
   */
  async bulkDelete(roleIds) {
    const payload = { role_ids: roleIds }
    return this.post(payload, 'bulk-delete')
  }

  /**
   * Get available roles for assignment (simple list)
   * @returns {Promise} API response with simple roles list
   */
  async getRolesForSelection() {
    return this.get('', { format: 'simple' })
  }
}

// Create and export singleton instance
const roleService = new RoleService()
export default roleService

// Also export the class
export { RoleService }