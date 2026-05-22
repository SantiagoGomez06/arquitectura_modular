import { api, USE_MOCK } from './api'
import { mockHandlers } from '../mocks/handlers'
import { normalizeDashboardResumen } from '../utils/apiHelpers'

/**
 * GET /api/dashboard/resumen?mes=&anio=
 */
export async function getDashboardResumen(mes, anio) {
  if (USE_MOCK) {
    const raw = await mockHandlers.getDashboardResumen(mes, anio)
    return normalizeDashboardResumen(raw, mes, anio)
  }
  const { data } = await api.get('/dashboard/resumen', {
    params: { mes, anio },
  })
  return normalizeDashboardResumen(data, mes, anio)
}

/**
 * GET /api/dashboard/reporte/pdf?mes=&anio=
 */
export async function downloadReportePdf(mes, anio) {
  if (USE_MOCK) {
    return mockHandlers.getReportePdf(mes, anio)
  }
  const { data } = await api.get('/dashboard/reporte/pdf', {
    params: { mes, anio },
    responseType: 'blob',
  })
  return data
}
