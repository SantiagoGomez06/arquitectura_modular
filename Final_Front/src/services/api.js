import axios from 'axios'

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
})

let getToken = () => null
let onUnauthorized = () => {}

export function setupApiInterceptors({ getAccessToken, handleUnauthorized }) {
  getToken = getAccessToken
  onUnauthorized = handleUnauthorized

  api.interceptors.request.use((config) => {
    const token = getToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  })

  api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401 && !USE_MOCK) {
        onUnauthorized()
      }
      return Promise.reject(error)
    }
  )
}

export { USE_MOCK }
