/**
 * KpiMeasurementService — shim for legacy KpiMeasurementUpdateView.vue.
 * Delegates to the bsc-kpis API via BaseApiService.
 */
import BaseApiService from './BaseApiService.js'

class _KpiMeasurementsApi extends BaseApiService {
  constructor() {
    super('bsc-kpis')
  }

  /**
   * GET /api/bsc-kpis/{kpiId}/measurement-form?year=YYYY
   * Returns { kpi, period_slots } for the update form.
   */
  getMeasurementForm(kpiId, params = {}) {
    return this.get(`${kpiId}/measurement-form`, params)
  }

  /**
   * PUT /api/bsc-kpis/{kpi_id}  (intent=measurements)
   * Saves / updates a single period actual value.
   */
  saveMeasurement({ kpi_id, period_key, period_label, period_year, target, achieved, notes, status }) {
    return this.put(kpi_id, {
      intent: 'measurements',
      period_targets: [{ period: period_key, label: period_label, target, actual: achieved }],
      status,
    })
  }

  /**
   * POST /api/bsc-kpis/{measurementId}/attachments
   */
  uploadAttachment(measurementId, file) {
    const fd = new FormData()
    fd.append('file', file)
    return this.post(fd, `${measurementId}/attachments`)
  }

  /**
   * DELETE /api/bsc-kpis/{measurementId}/attachments/{index}
   */
  removeAttachment(measurementId, index) {
    return this.delete(`${measurementId}/attachments/${index}`)
  }
}

const KpiMeasurementService = new _KpiMeasurementsApi()
export default KpiMeasurementService
