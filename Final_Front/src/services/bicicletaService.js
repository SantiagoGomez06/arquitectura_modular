import { api, USE_MOCK } from './api'
import { mockHandlers } from '../mocks/handlers'
import { unwrapList, unwrapEntity } from '../utils/apiHelpers'

/**
 * GET /api/clientes/:clienteId/bicicletas
 */
export async function getBicicletasByCliente(clienteId) {
  if (USE_MOCK) return mockHandlers.getBicicletasByCliente(clienteId)
  const { data } = await api.get(`/clientes/${clienteId}/bicicletas`)
  return unwrapList(data)
}

/**
 * GET /api/bicicletas/:id  (detalle — backend puede exponerlo)
 */
export async function getBicicleta(id) {
  if (USE_MOCK) return mockHandlers.getBicicleta(id)
  const { data } = await api.get(`/bicicletas/${id}`)
  return unwrapEntity(data, ['bicicleta'])
}

/**
 * POST /api/bicicletas
 * Body: { clienteId, marca, modelo, tipo }
 */
export async function createBicicleta(payload) {
  if (USE_MOCK) return mockHandlers.createBicicleta(payload)
  const { data } = await api.post('/bicicletas', payload)
  return unwrapEntity(data, ['bicicleta'])
}

/**
 * PUT /api/bicicletas/:id
 */
export async function updateBicicleta(id, payload) {
  if (USE_MOCK) return mockHandlers.updateBicicleta(id, payload)
  const { data } = await api.put(`/bicicletas/${id}`, payload)
  return unwrapEntity(data, ['bicicleta'])
}
