import { useState, useCallback } from 'react'
import toast from 'react-hot-toast'

export function useApi() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const execute = useCallback(async (apiFn, { successMessage, errorMessage } = {}) => {
    setLoading(true)
    setError(null)
    try {
      const result = await apiFn()
      if (successMessage) toast.success(successMessage)
      return result
    } catch (err) {
      const validationErrors = err.response?.data?.errors
      const msg =
        (Array.isArray(validationErrors) &&
          validationErrors.map((e) => e.msg).join('. ')) ||
        err.response?.data?.message ||
        errorMessage ||
        (err.response?.status
          ? `Error ${err.response.status}: solicitud rechazada`
          : err.message) ||
        'Ocurrió un error'
      setError(msg)
      toast.error(msg)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  return { loading, error, execute }
}
