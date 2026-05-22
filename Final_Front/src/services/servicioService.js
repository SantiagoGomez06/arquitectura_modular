import { api, USE_MOCK } from './api'
import { mockHandlers } from '../mocks/handlers'
import {
  unwrapList,
  unwrapEntity,
  normalizeServicio,
  normalizeEstado,
} from '../utils/apiHelpers'

/**
 * GET /api/bicicletas/:bicicletaId/servicios?desde=&hasta=
 */
export async function getServiciosByBicicleta(bicicletaId, params = {}) {
  if (USE_MOCK) {
    const list = await mockHandlers.getServiciosByBicicleta(bicicletaId, params)
    return list.map(normalizeServicio)
  }
  const { data } = await api.get(`/bicicletas/${bicicletaId}/servicios`, { params })
  return unwrapList(data).map(normalizeServicio)
}

/**
 * POST /api/servicios
 * Body: { bicicletaId, tipoServicio, costoManoObra, descripcion? }
 */
export async function createServicio(payload) {
  const costoManoObra = payload.costoManoObra ?? payload.manoObra
  if (USE_MOCK) {
    const created = await mockHandlers.createServicio({
      ...payload,
      manoObra: costoManoObra,
      costoManoObra,
    })
    return normalizeServicio(created)
  }
  const { data } = await api.post('/servicios', {
    bicicletaId: payload.bicicletaId,
    tipoServicio: payload.tipoServicio,
    costoManoObra,
    descripcion: payload.descripcion,
  })
  return normalizeServicio(unwrapEntity(data, ['servicio']))
}

/**
 * POST /api/servicios/:id/repuestos
 */
export async function addRepuesto(servicioId, repuesto) {
  if (USE_MOCK) {
    const updated = await mockHandlers.addRepuesto(servicioId, repuesto)
    return normalizeServicio(updated)
  }
  const { data } = await api.post(`/servicios/${servicioId}/repuestos`, repuesto)
  return data
}

/**
 * PATCH /api/servicios/:id/estado
 */
export async function updateEstadoServicio(id, estado) {
  const apiEstado = normalizeEstado(estado)
  if (USE_MOCK) {
    const updated = await mockHandlers.updateEstadoServicio(id, apiEstado)
    return normalizeServicio(updated)
  }
  const { data } = await api.patch(`/servicios/${id}/estado`, { estado: apiEstado })
  return normalizeServicio(unwrapEntity(data, ['servicio']))
}
