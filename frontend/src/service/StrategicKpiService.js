/**
 * StrategicKpiService — thin shim over bscStore functions.
 *
 * KpiFormView.vue (legacy strategic KPI form) imports this service.
 * All calls are delegated to the centralised bscStore / BscService layer
 * which uses the `bsc-kpis` API endpoints.
 */
import { createKpi, updateKpi, submitKpi } from '@/service/bscStore'
import { bscKpiService } from '@/service/BscService'

const StrategicKpiService = {
  /** Create a new KPI definition */
  createKpi: (payload) => createKpi(payload),

  /** Update an existing KPI definition */
  updateKpi: (id, payload) => updateKpi(id, payload),

  /** Fetch a single KPI by id */
  getKpi: (id) => bscKpiService.getById(id),

  /** Submit a KPI definition for approval */
  submitForApproval: (id) => submitKpi(id),
}

export default StrategicKpiService
