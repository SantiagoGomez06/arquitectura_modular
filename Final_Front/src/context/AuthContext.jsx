import { createContext, useReducer, useEffect, useCallback } from 'react'
import { login as loginApi } from '../services/authService'
import { setupApiInterceptors } from '../services/api'

const initialState = {
  user: null,
  token: null,
  loading: true,
}

function authReducer(state, action) {
  switch (action.type) {
    case 'LOGIN_SUCCESS':
      return { user: action.payload.user, token: action.payload.token, loading: false }
    case 'LOGOUT':
      return { user: null, token: null, loading: false }
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    default:
      return state
  }
}

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState)

  const logout = useCallback(() => {
    dispatch({ type: 'LOGOUT' })
  }, [])

  const login = useCallback(async (credentials) => {
    const { token, user } = await loginApi(credentials)
    dispatch({ type: 'LOGIN_SUCCESS', payload: { token, user } })
    return user
  }, [])

  useEffect(() => {
    setupApiInterceptors({
      getAccessToken: () => state.token,
      handleUnauthorized: logout,
    })
  }, [state.token, logout])

  useEffect(() => {
    dispatch({ type: 'SET_LOADING', payload: false })
  }, [])

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
