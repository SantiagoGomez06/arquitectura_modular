import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  getBicicleta,
  createBicicleta,
  updateBicicleta,
} from '../../services/bicicletaService'
import { getCliente } from '../../services/clienteService'
import { useApi } from '../../hooks/useApi'
import { TIPOS_BICICLETA } from '../../utils/constants'
import PageHeader from '../../components/PageHeader'
import Input from '../../components/Input'
import Select from '../../components/Select'
import Button from '../../components/Button'
import Spinner from '../../components/Spinner'

export default function BicicletaFormPage() {
  const { clienteId, id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()
  const { loading, execute } = useApi()
  const [clienteNombre, setClienteNombre] = useState('')
  const [form, setForm] = useState({ marca: '', modelo: '', tipo: TIPOS_BICICLETA[0].value })
  const [errors, setErrors] = useState({})
  const [fetching, setFetching] = useState(true)

  useEffect(() => {
    const load = async () => {
      const { cliente } = await getCliente(clienteId)
      setClienteNombre(cliente.nombre)
      if (isEdit) {
        const b = await getBicicleta(id)
        setForm({ marca: b.marca, modelo: b.modelo, tipo: b.tipo })
      }
      setFetching(false)
    }
    load()
  }, [clienteId, id, isEdit])

  const validate = () => {
    const next = {}
    if (!form.marca.trim()) next.marca = 'Requerido'
    if (!form.modelo.trim()) next.modelo = 'Requerido'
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
        await execute(() => updateBicicleta(id, form), {
          successMessage: 'Bicicleta actualizada',
        })
      } else {
        await execute(
          () => createBicicleta({ ...form, clienteId }),
          { successMessage: 'Bicicleta registrada' }
        )
      }
      navigate(`/clientes/${clienteId}`)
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
        title={isEdit ? 'Editar bicicleta' : 'Nueva bicicleta'}
        subtitle={`Cliente: ${clienteNombre}`}
      />
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-xl border border-surface-600 bg-surface-800 p-6"
      >
        <Input
          label="Marca"
          name="marca"
          value={form.marca}
          onChange={handleChange}
          error={errors.marca}
        />
        <Input
          label="Modelo"
          name="modelo"
          value={form.modelo}
          onChange={handleChange}
          error={errors.modelo}
        />
        <Select
          label="Tipo"
          name="tipo"
          value={form.tipo}
          onChange={handleChange}
          options={TIPOS_BICICLETA}
        />
        <div className="flex gap-2 pt-2">
          <Button type="submit" disabled={loading}>
            {loading ? 'Guardando...' : 'Guardar'}
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={() => navigate(`/clientes/${clienteId}`)}
          >
            Cancelar
          </Button>
        </div>
      </form>
    </div>
  )
}
