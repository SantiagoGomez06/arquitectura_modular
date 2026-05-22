import { api, USE_MOCK } from './api'
import { mockHandlers } from '../mocks/handlers'

/**
 * POST /api/auth/login
 * Body: { email, password }
 * Response: { token, user: { id, email, nombre, rol } }
 */
export async function login(credentials) {
  if (USE_MOCK) {
    return mockHandlers.login(credentials)
  }
  const { data } = await api.post('/auth/login', credentials)
  return {
    token: data.token ?? data.accessToken,
    user: data.user,
  }
}
