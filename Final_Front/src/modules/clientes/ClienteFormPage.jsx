import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  getCliente,
  createCliente,
  updateCliente,
} from '../../services/clienteService'
import { useApi } from '../../hooks/useApi'
import PageHeader from '../../components/PageHeader'
import Input from '../../components/Input'
import Button from '../../components/Button'
import Spinner from '../../components/Spinner'

export default function ClienteFormPage() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()
  const { loading, execute } = useApi()
  const [form, setForm] = useState({ nombre: '', telefono: '', documento: '' })
  const [errors, setErrors] = useState({})
  const [fetching, setFetching] = useState(isEdit)

  useEffect(() => {
    if (!isEdit) return
    getCliente(id)
      .then(({ cliente }) =>
        setForm({
          nombre: cliente.nombre,
          telefono: cliente.telefono,
          documento: cliente.documento,
        })
      )
      .finally(() => setFetching(false))
  }, [id, isEdit])

  const validate = () => {
    const next = {}
    if (!form.nombre.trim()) next.nombre = 'Requerido'
    if (!form.documento.trim()) next.documento = 'Requerido'
    if (!form.telefono.trim()) next.telefono = 'Requerido'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    try {
      if (isEdit) {
        await execute(() => updateCliente(id, form), {
          successMessage: 'Cliente actualizado',
        })
      } else {
        await execute(() => createCliente(form), {
          successMessage: 'Cliente creado',
        })
      }
      navigate('/clientes')
    } catch {
      /* handled */
    }
  }

  if (fetching) {
    return (
      <div className="flex justify-center py-16">
        <Spinner />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-lg">
      <PageHeader
        title={isEdit ? 'Editar cliente' : 'Nuevo cliente'}
        subtitle={isEdit ? 'Actualiza los datos del cliente' : 'Registra un nuevo cliente'}
      />
      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-surface-600 bg-surface-800 p-6">
        <Input
          label="Nombre completo"
          name="nombre"
          value={form.nombre}
          onChange={handleChange}
          error={errors.nombre}
        />
        <Input
          label="Documento"
          name="documento"
          value={form.documento}
          onChange={handleChange}
          error={errors.documento}
        />
        <Input
          label="Teléfono"
          name="telefono"
          type="tel"
          value={form.telefono}
          onChange={handleChange}
          error={errors.telefono}
        />
        <div className="flex gap-2 pt-2">
          <Button type="submit" disabled={loading}>
            {loading ? 'Guardando...' : 'Guardar'}
          </Button>
          <Button type="button" variant="secondary" onClick={() => navigate(-1)}>
            Cancelar
          </Button>
        </div>
      </form>
    </div>
  )
}
