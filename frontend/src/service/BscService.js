import BaseApiService from './BaseApiService.js'

/**
 * Balanced Scorecard API Service
 * Endpoints: /api/balanced-scorecards
 */
class BscService extends BaseApiService {
  constructor() {
    super('balanced-scorecards')
  }

  /** GET /api/balanced-scorecards — flat list of all units */
  async getAll(filters = {}) {
    try {
      const res = await super.getAll(filters)
      return res
    } catch (err) {
      throw this.handleError(err)
    }
  }

  /** GET /api/balanced-scorecards/{id} */
  async getById(id) {
    try {
      return await super.getById(id)
    } catch (err) {
      throw this.handleError(err)
    }
  }

  /** GET /api/balanced-scorecards/parent-options — approved parents for create/edit */
  async getParentOptions() {
    try {
      return await this.get('parent-options')
    } catch (err) {
      throw this.handleError(err)
    }
  }

  /**
   * POST /api/balanced-scorecards
   * @param {{ name: string, parent_id: number|null, as_draft?: boolean }} payload
   */
  async create(payload) {
    try {
      const body = {
        name: payload.name,
        parent_id: payload.parent_id ?? null,
      }
      if (payload.as_draft === true) body.as_draft = true
      return await super.create(body)
    } catch (err) {
      throw this.handleError(err)
    }
  }

  /** POST /api/balanced-scorecards/{id}/submit */
  async submit(id) {
    try {
      return await super.post({}, `${id}/submit`)
    } catch (err) {
      throw this.handleError(err)
    }
  }

  /** POST /api/balanced-scorecards/{id}/approve */
  async approve(id, payload = {}) {
    try {
      return await super.post(payload, `${id}/approve`)
    } catch (err) {
      throw this.handleError(err)
    }
  }

  /** POST /api/balanced-scorecards/{id}/reject */
  async reject(id, payload) {
    try {
      return await super.post(payload, `${id}/reject`)
    } catch (err) {
      throw this.handleError(err)
    }
  }

  /** PUT /api/balanced-scorecards/{id} */
  async update(id, payload) {
    try {
      return await super.update(id, payload)
    } catch (err) {
      throw this.handleError(err)
    }
  }

  /** DELETE /api/balanced-scorecards/{id} */
  async remove(id) {
    try {
      return await super.remove(id)
    } catch (err) {
      throw this.handleError(err)
    }
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// BSC Objectives  →  /api/bsc-objectives
// Fields: balanced_scorecard_id, name, description, perspective
// ─────────────────────────────────────────────────────────────────────────────
class BscObjectiveService extends BaseApiService {
  constructor() {
    super('bsc-objectives')
  }

  /**
   * GET /api/bsc-objectives
   * @param {{ balanced_scorecard_id?: number, perspective?: string }} filters
   */
  async getAll(filters = {}) {
    try { return await super.getAll(filters) }
    catch (err) { throw this.handleError(err) }
  }

  async getById(id) {
    try { return await super.getById(id) }
    catch (err) { throw this.handleError(err) }
  }

  /**
   * POST /api/bsc-objectives
   * @param {{ balanced_scorecard_id, name, description?, perspective }} data
   */
  async create(data) {
    try {
      const payload = {
        balanced_scorecard_id: data.balanced_scorecard_id,
        name:                  data.name,
        description:           data.description || null,
        perspective:           data.perspective,
      }
      if (data.parent_objective_id != null) {
        payload.parent_objective_id = data.parent_objective_id
      }
      if (data.as_draft === true) payload.as_draft = true
      return await super.create(payload)
    } catch (err) { throw this.handleError(err) }
  }

  /**
   * PUT /api/bsc-objectives/{id}
   */
  async update(id, data) {
    try {
      const body = {}
      if (Object.prototype.hasOwnProperty.call(data, 'name')) body.name = data.name
      if (Object.prototype.hasOwnProperty.call(data, 'description')) body.description = data.description
      if (Object.prototype.hasOwnProperty.call(data, 'perspective')) body.perspective = data.perspective
      if (Object.prototype.hasOwnProperty.call(data, 'parent_objective_id')) {
        body.parent_objective_id = data.parent_objective_id
      }
      return await super.update(id, body)
    } catch (err) { throw this.handleError(err) }
  }

  /** POST /api/bsc-objectives/{id}/submit */
  async submit(id) {
    try {
      return await super.post({}, `${id}/submit`)
    } catch (err) { throw this.handleError(err) }
  }

  /** POST /api/bsc-objectives/{id}/approve */
  async approve(id, payload = {}) {
    try {
      return await super.post(payload, `${id}/approve`)
    } catch (err) { throw this.handleError(err) }
  }

  /** POST /api/bsc-objectives/{id}/reject */
  async reject(id, payload) {
    try {
      return await super.post(payload, `${id}/reject`)
    } catch (err) { throw this.handleError(err) }
  }

  async remove(id) {
    try { return await super.remove(id) }
    catch (err) { throw this.handleError(err) }
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// BSC KPIs  →  /api/bsc-kpis
// Fields mirror BscKpiFormDialog form exactly
// ─────────────────────────────────────────────────────────────────────────────
class BscKpiService extends BaseApiService {
  constructor() {
    super('bsc-kpis')
  }

  /**
   * GET /api/bsc-kpis
   * @param {{ balanced_scorecard_id?: number, bsc_objective_id?: number, measurement_frequency?: string }} filters
   */
  async getAll(filters = {}) {
    try { return await super.getAll(filters) }
    catch (err) { throw this.handleError(err) }
  }

  async getById(id) {
    try { return await super.getById(id) }
    catch (err) { throw this.handleError(err) }
  }

  /** GET /api/bsc-kpis/{id}/performance-detail — quarterly + annual breakdown (dashboard scoring). */
  async getPerformanceDetail(id, params = {}) {
    try {
      return await this.get(`${id}/performance-detail`, params)
    } catch (err) {
      throw this.handleError(err)
    }
  }

  /**
   * POST /api/bsc-kpis
   * Accepts the raw form object from BscKpiFormDialog.
   */
  async create(form, opts = {}) {
    try {
      const payload = this._toPayload(form)
      if (opts.as_draft === true) payload.as_draft = true
      return await super.create(payload)
    } catch (err) { throw this.handleError(err) }
  }

  /**
   * PUT /api/bsc-kpis/{id}
   * @param {{ intent?: 'definition'|'measurements' }} [opts]
   */
  async update(id, form, opts = {}) {
    try {
      if (opts.intent === 'measurements') {
        return await super.update(id, {
          intent: 'measurements',
          period_targets: form.periodTargets ?? form.period_targets ?? [],
        })
      }
      return await super.update(id, this._toPayload(form))
    } catch (err) { throw this.handleError(err) }
  }

  /** POST /api/bsc-kpis/{id}/submit — KPI definition */
  async submit(id) {
    try {
      return await super.post({}, `${id}/submit`)
    } catch (err) { throw this.handleError(err) }
  }

  async approve(id, payload = {}) {
    try {
      return await super.post(payload, `${id}/approve`)
    } catch (err) { throw this.handleError(err) }
  }

  async reject(id, payload) {
    try {
      return await super.post(payload, `${id}/reject`)
    } catch (err) { throw this.handleError(err) }
  }

  /** Measurement actuals / scores workflow */
  async submitMeasurements(id) {
    try {
      return await super.post({}, `${id}/submit-measurements`)
    } catch (err) { throw this.handleError(err) }
  }

  async approveMeasurements(id, payload = {}) {
    try {
      return await super.post(payload, `${id}/approve-measurements`)
    } catch (err) { throw this.handleError(err) }
  }

  async rejectMeasurements(id, payload) {
    try {
      return await super.post(payload, `${id}/reject-measurements`)
    } catch (err) { throw this.handleError(err) }
  }

  async listAttachments(kpiId) {
    try { return await super.get(`${kpiId}/attachments`) }
    catch (err) { throw this.handleError(err) }
  }

  async uploadAttachment(kpiId, file) {
    try {
      const fd = new FormData()
      fd.append('file', file)
      return await super.post(fd, `${kpiId}/attachments`, { headers: { 'Content-Type': 'multipart/form-data' } })
    } catch (err) { throw this.handleError(err) }
  }

  async deleteAttachment(kpiId, attachmentId) {
    try {
      const apiClient = (await import('./api.js')).default
      const response = await apiClient.delete(`bsc-kpis/${kpiId}/attachments/${attachmentId}`)
      return this.handleResponse(response)
    } catch (err) { throw this.handleError(err) }
  }

  async remove(id) {
    try { return await super.remove(id) }
    catch (err) { throw this.handleError(err) }
  }

  /**
   * Map BscKpiFormDialog form → API payload.
   * Handles both camelCase (dialog) and snake_case (edit mode) field names.
   */
  _toPayload(form) {
    return {
      bsc_objective_id:      form.objectiveId      ?? form.bsc_objective_id,
      name:                  form.name,
      description:           form.description       || null,
      kpi_type:              form.kpi_type,
      measurement_frequency: form.measurement_frequency,
      unit_of_measurement:   form.unit_of_measurement,
      weight:                form.weight            ?? null,
      baseline:              form.baseline          ?? null,
      final_target:          form.final_target,
      period_targets:        form.periodTargets     ?? form.period_targets     ?? [],
      quarter_scores:        form.quarterScores     ?? form.quarter_scores     ?? {},
    }
  }
}

export default new BscService()
export const bscObjectiveService = new BscObjectiveService()
export const bscKpiService       = new BscKpiService()

// ── Action Plans ─────────────────────────────────────────────────────────────

class BscActionPlanService extends BaseApiService {
  constructor() {
    super('bsc-action-plans')
  }

  /** GET /api/bsc-action-plans?bsc_kpi_id=X&balanced_scorecard_id=Y */
  async getAll(filters = {}) {
    try { return await super.getAll(filters) }
    catch (err) { throw this.handleError(err) }
  }

  /** POST /api/bsc-action-plans */
  async create(data) {
    try { return await super.create(data) }
    catch (err) { throw this.handleError(err) }
  }

  /** GET /api/bsc-action-plans/{id} */
  async getById(id) {
    try { return await super.getById(id) }
    catch (err) { throw this.handleError(err) }
  }

  /** PUT /api/bsc-action-plans/{id} */
  async update(id, data) {
    try { return await super.update(id, data) }
    catch (err) { throw this.handleError(err) }
  }

  /** DELETE /api/bsc-action-plans/{id} */
  async remove(id) {
    try { return await super.remove(id) }
    catch (err) { throw this.handleError(err) }
  }

  /** POST /api/bsc-action-plans/{id}/submit */
  async submit(id) {
    try { return await super.post({}, `${id}/submit`) }
    catch (err) { throw this.handleError(err) }
  }

  /** POST /api/bsc-action-plans/{id}/approve */
  async approve(id, payload = {}) {
    try { return await super.post(payload, `${id}/approve`) }
    catch (err) { throw this.handleError(err) }
  }

  /** POST /api/bsc-action-plans/{id}/reject */
  async reject(id, payload) {
    try { return await super.post(payload, `${id}/reject`) }
    catch (err) { throw this.handleError(err) }
  }
}

export const bscActionPlanService = new BscActionPlanService()

