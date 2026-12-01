import BaseApiService from './BaseApiService.js'

class UserService extends BaseApiService {
  constructor() {
    super('users')
  }

  async getUsers(params = {})         { return this.get('', params) }
  async getUser(id)                   { return this.get(id) }
  async createUser(data)              { return this.post(data) }
  async updateUser(id, data)          { return this.put(id, data) }
  async deleteUser(id)                { return this.delete(id) }
  async resetUserPassword(id)         { return this.post({}, `${id}/reset-password`) }
  async toggleUserStatus(id)          { return this.patch(id, {}, 'toggle-status') }
  async getUsersForDropdown()         { return this.get('dropdown') }
  async assignRoles(userId, roleIds)  { return this.post({ role_ids: roleIds }, `${userId}/assign-roles`) }
  async removeRoles(userId, roleIds)  { return this.post({ role_ids: roleIds }, `${userId}/remove-roles`) }
  async bulkDeleteUsers(ids)          { return this.post({ user_ids: ids }, 'bulk-delete') }
}

export default new UserService()
