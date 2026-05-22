import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { useApi } from '../../hooks/useApi'
import Input from '../../components/Input'
import Button from '../../components/Button'
import Spinner from '../../components/Spinner'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const { login } = useAuth()
  const { loading, execute } = useApi()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/clientes'

  const validate = () => {
    const next = {}
    if (!email.trim()) next.email = 'El correo es obligatorio'
    else if (!/\S+@\S+\.\S+/.test(email)) next.email = 'Correo inválido'
    if (!password) next.password = 'La contraseña es obligatoria'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    try {
      const user = await execute(() => login({ email, password }), {
        successMessage: 'Bienvenido a TallerPro',
      })
      const dest = user.rol === 'administrador' ? from : '/clientes'
      navigate(dest, { replace: true })
    } catch {
      /* toast handled in useApi */
    }
  }

  return (
    <div className="w-full max-w-md">
      <div className="mb-8 lg:hidden">
        <span className="font-display text-2xl font-bold text-accent-500">TallerPro</span>
      </div>
      <h1 className="font-display text-3xl font-bold text-gray-100">Iniciar sesión</h1>
      <p className="mt-2 text-sm text-gray-500">
        Accede con tu cuenta de administrador o mecánico.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <Input
          label="Correo electrónico"
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="admin@tallerpro.com"
          error={errors.email}
          autoComplete="email"
        />
        <Input
          label="Contraseña"
          type="password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••"
          error={errors.password}
          autoComplete="current-password"
        />
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? <Spinner size="sm" /> : 'Entrar'}
        </Button>
      </form>

      
    </div>
  )
}
