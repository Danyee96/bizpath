import apiClient from './api.js'

/**
 * Base API Service
 * All service classes extend this for standard CRUD operations
 */
export class BaseApiService {
  constructor(endpoint) {
    this.endpoint = endpoint
  }

  async get(path = '', params = {}) {
    const url = path ? `${this.endpoint}/${path}` : this.endpoint
    const response = await apiClient.get(url, { params })
    return this.handleResponse(response)
  }

  async post(data = {}, path = '') {
    const url = path ? `${this.endpoint}/${path}` : this.endpoint
    const config = (typeof FormData !== 'undefined' && data instanceof FormData)
      ? { headers: { 'Content-Type': 'multipart/form-data' } }
      : {}
    const response = await apiClient.post(url, data, config)
    return this.handleResponse(response)
  }

  async put(id, data = {}) {
    const response = await apiClient.put(`${this.endpoint}/${id}`, data)
    return this.handleResponse(response)
  }

  async patch(id, data = {}, path = '') {
    const url = path ? `${this.endpoint}/${id}/${path}` : `${this.endpoint}/${id}`
    const response = await apiClient.patch(url, data)
    return this.handleResponse(response)
  }

  async delete(id) {
    const response = await apiClient.delete(`${this.endpoint}/${id}`)
    return this.handleResponse(response)
  }

  async getAll(filters = {}) { return this.get('', filters) }
  async getById(id)           { return this.get(id) }
  async create(data)          { return this.post(data) }
  async update(id, data)      { return this.put(id, data) }
  async remove(id)            { return this.delete(id) }

  handleResponse(response) {
    return response.data ?? response
  }

  handleError(error) {
    if (!error.response) {
      return { success: false, message: error.message || 'Network error', errors: {}, status: 0 }
    }
    const { status, data } = error.response
    return {
      success: false,
      message: data?.message || 'An error occurred',
      errors: data?.errors || {},
      status,
      data: data || null
    }
  }
}

export default BaseApiService
