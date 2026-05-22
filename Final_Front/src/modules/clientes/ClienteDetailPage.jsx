import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getCliente, desactivarCliente } from '../../services/clienteService'
import { useApi } from '../../hooks/useApi'
import PageHeader from '../../components/PageHeader'
import Table from '../../components/Table'
import Button from '../../components/Button'
import Spinner from '../../components/Spinner'
import Modal from '../../components/Modal'
import EmptyState from '../../components/EmptyState'

export default function ClienteDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { execute, loading } = useApi()
  const [cliente, setCliente] = useState(null)
  const [bicicletas, setBicicletas] = useState([])
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [loadingDetail, setLoadingDetail] = useState(true)
  const [loadError, setLoadError] = useState(null)

  const load = async () => {
    setLoadingDetail(true)
    setLoadError(null)
    try {
      const { cliente: c, bicicletas: bikes } = await getCliente(id)
      if (!c?.id) {
        throw new Error('Cliente no encontrado')
      }
      setCliente(c)
      setBicicletas(Array.isArray(bikes) ? bikes : [])
    } catch (err) {
      setCliente(null)
      setBicicletas([])
      setLoadError(
        err.response?.data?.message || err.message || 'No se pudo cargar el cliente'
      )
    } finally {
      setLoadingDetail(false)
    }
  }

  useEffect(() => {
    load()
  }, [id])

  const handleDesactivar = async () => {
    try {
      await execute(() => desactivarCliente(id), {
        successMessage: 'Cliente desactivado',
      })
      navigate('/clientes')
    } catch {
      /* handled */
    }
  }

  if (loadingDetail) {
    return (
      <div className="flex justify-center py-16">
        <Spinner />
      </div>
    )
  }

  if (loadError || !cliente) {
    return (
      <div className="mx-auto max-w-md text-center py-16">
        <p className="text-red-400 mb-4">{loadError || 'Cliente no encontrado'}</p>
        <Link to="/clientes">
          <Button variant="secondary">Volver a clientes</Button>
        </Link>
      </div>
    )
  }

  const bikeColumns = [
    { key: 'marca', label: 'Marca' },
    { key: 'modelo', label: 'Modelo' },
    { key: 'tipo', label: 'Tipo' },
    {
      key: 'actions',
      label: '',
      render: (row) => (
        <div className="flex gap-3">
          <Link
            to={`/clientes/${id}/bicicletas/${row.id}/editar`}
            className="text-sm text-gray-400 hover:text-gray-200"
          >
            Editar
          </Link>
          <Link
            to={`/bicicletas/${row.id}/servicios`}
            className="text-sm text-accent-400 hover:text-accent-300"
          >
            Historial clínico →
          </Link>
        </div>
      ),
    },
  ]

  return (
    <div>
      <PageHeader
        title={cliente.nombre}
        subtitle={`Doc. ${cliente.documento} · ${cliente.telefono}`}
        actions={
          <>
            <Link to={`/clientes/${id}/editar`}>
              <Button variant="secondary">Editar</Button>
            </Link>
            <Button variant="danger" onClick={() => setConfirmOpen(true)}>
              Desactivar
            </Button>
          </>
        }
      />

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-gray-200">
            Bicicletas ({bicicletas.length})
          </h2>
          <Link to={`/clientes/${id}/bicicletas/nueva`}>
            <Button size="sm">+ Agregar bicicleta</Button>
          </Link>
        </div>

        {bicicletas.length === 0 ? (
          <EmptyState
            icon="🚲"
            title="Sin bicicletas"
            description="Registra la primera bicicleta de este cliente."
            action={
              <Link to={`/clientes/${id}/bicicletas/nueva`}>
                <Button>Agregar bicicleta</Button>
              </Link>
            }
          />
        ) : (
          <Table columns={bikeColumns} data={bicicletas} />
        )}
      </section>

      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Desactivar cliente"
        footer={
          <>
            <Button variant="secondary" onClick={() => setConfirmOpen(false)}>
              Cancelar
            </Button>
            <Button variant="danger" disabled={loading} onClick={handleDesactivar}>
              Confirmar
            </Button>
          </>
        }
      >
        <p className="text-gray-400">
          El cliente <strong className="text-gray-200">{cliente.nombre}</strong> quedará
          inactivo. Esta acción no elimina sus datos ni historial.
        </p>
      </Modal>
    </div>
  )
}
