import { api, USE_MOCK } from './api'
import { mockHandlers } from '../mocks/handlers'
import { unwrapEntity, unwrapList } from '../utils/apiHelpers'

/**
 * GET /api/clientes?page=&limit=&search=
 * Response: { data, total, page, limit, totalPages }
 */
export async function getClientes(params = {}) {
  if (USE_MOCK) return mockHandlers.getClientes(params)
  const { data } = await api.get('/clientes', { params })
  return data
}

/**
 * GET /api/clientes/:id
 */
export async function getCliente(id) {
  if (USE_MOCK) {
    const cliente = await mockHandlers.getCliente(id)
    const bicicletas = await mockHandlers.getBicicletasByCliente(id)
    return { cliente, bicicletas }
  }
  const { data } = await api.get(`/clientes/${id}`)
  return {
    cliente: unwrapEntity(data, ['cliente']),
    bicicletas: unwrapList(data.bicicletas ?? data),
  }
}

/**
 * POST /api/clientes
 * Body: { nombre, telefono, documento }
 */
export async function createCliente(payload) {
  if (USE_MOCK) return mockHandlers.createCliente(payload)
  const { data } = await api.post('/clientes', payload)
  return unwrapEntity(data, ['cliente'])
}

/**
 * PUT /api/clientes/:id
 */
export async function updateCliente(id, payload) {
  if (USE_MOCK) return mockHandlers.updateCliente(id, payload)
  const { data } = await api.put(`/clientes/${id}`, payload)
  return unwrapEntity(data, ['cliente'])
}

/**
 * PATCH /api/clientes/:id/desactivar
 */
export async function desactivarCliente(id) {
  if (USE_MOCK) return mockHandlers.desactivarCliente(id)
  const { data } = await api.patch(`/clientes/${id}/desactivar`)
  return data
}
