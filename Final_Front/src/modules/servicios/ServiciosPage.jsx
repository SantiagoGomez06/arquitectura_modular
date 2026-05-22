import { useEffect, useState, useCallback } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  getServiciosByBicicleta,
  createServicio,
  addRepuesto,
  updateEstadoServicio,
} from '../../services/servicioService'
import { getBicicleta } from '../../services/bicicletaService'
import { useApi } from '../../hooks/useApi'
import {
  ESTADO_BADGE,
  ESTADO_LABELS,
  ESTADO_NEXT,
  TIPOS_SERVICIO,
} from '../../utils/constants'
import { formatDateTime } from '../../utils/formatDate'
import { formatCurrency } from '../../utils/formatCurrency'
import PageHeader from '../../components/PageHeader'
import Button from '../../components/Button'
import Input from '../../components/Input'
import Select from '../../components/Select'
import Badge from '../../components/Badge'
import Modal from '../../components/Modal'
import Spinner from '../../components/Spinner'
import EmptyState from '../../components/EmptyState'

export default function ServiciosPage() {
  const { bicicletaId } = useParams()
  const { loading, execute } = useApi()
  const [bicicleta, setBicicleta] = useState(null)
  const [servicios, setServicios] = useState([])
  const [filtros, setFiltros] = useState({ desde: '', hasta: '' })
  const [fetching, setFetching] = useState(true)

  const [nuevoOpen, setNuevoOpen] = useState(false)
  const [repuestoOpen, setRepuestoOpen] = useState(null)
  const [nuevoForm, setNuevoForm] = useState({
    tipoServicio: TIPOS_SERVICIO[0],
    costoManoObra: '',
  })
  const [repuestoForm, setRepuestoForm] = useState({
    nombre: '',
    precio: '',
    cantidad: '1',
  })

  const load = useCallback(async () => {
    setFetching(true)
    try {
      const [bike, list] = await Promise.all([
        getBicicleta(bicicletaId),
        getServiciosByBicicleta(bicicletaId, {
          desde: filtros.desde || undefined,
          hasta: filtros.hasta || undefined,
        }),
      ])
      setBicicleta(bike)
      setServicios(Array.isArray(list) ? list : [])
    } catch {
      setServicios([])
    } finally {
      setFetching(false)
    }
  }, [bicicletaId, filtros])

  useEffect(() => {
    load()
  }, [load])

  const handleCrearServicio = async (e) => {
    e.preventDefault()
    if (!nuevoForm.costoManoObra) return
    try {
      await execute(
        () =>
          createServicio({
            bicicletaId,
            tipoServicio: nuevoForm.tipoServicio,
            costoManoObra: Number(nuevoForm.costoManoObra),
          }),
        { successMessage: 'Servicio registrado' }
      )
      setNuevoOpen(false)
      setNuevoForm({ tipoServicio: TIPOS_SERVICIO[0], costoManoObra: '' })
      load()
    } catch {
      /* handled */
    }
  }

  const handleAddRepuesto = async (e) => {
    e.preventDefault()
    if (!repuestoOpen) return
    try {
      await execute(
        () =>
          addRepuesto(repuestoOpen, {
            nombre: repuestoForm.nombre,
            precio: Number(repuestoForm.precio),
            cantidad: Number(repuestoForm.cantidad),
          }),
        { successMessage: 'Repuesto agregado' }
      )
      setRepuestoOpen(null)
      setRepuestoForm({ nombre: '', precio: '', cantidad: '1' })
      load()
    } catch {
      /* handled */
    }
  }

  const handleCambiarEstado = async (servicio) => {
    const next = ESTADO_NEXT[servicio.estado]
    if (!next) return
    try {
      await execute(() => updateEstadoServicio(servicio.id, next), {
        successMessage: `Estado: ${ESTADO_LABELS[next]}`,
      })
      load()
    } catch {
      /* handled */
    }
  }

  if (fetching && !bicicleta) {
    return (
      <div className="flex justify-center py-16">
        <Spinner />
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        title="Historia clínica"
        subtitle={
          bicicleta
            ? `${bicicleta.marca} ${bicicleta.modelo} · ${bicicleta.tipo}`
            : ''
        }
        actions={
          <>
            <Link to={`/clientes/${bicicleta?.clienteId}`}>
              <Button variant="secondary">← Cliente</Button>
            </Link>
            <Button onClick={() => setNuevoOpen(true)}>+ Nuevo servicio</Button>
          </>
        }
      />

      <div className="mb-6 flex flex-wrap gap-3 rounded-xl border border-surface-600 bg-surface-800 p-4">
        <Input
          label="Desde"
          type="date"
          value={filtros.desde}
          onChange={(e) => setFiltros((f) => ({ ...f, desde: e.target.value }))}
        />
        <Input
          label="Hasta"
          type="date"
          value={filtros.hasta}
          onChange={(e) => setFiltros((f) => ({ ...f, hasta: e.target.value }))}
        />
        <div className="flex items-end">
          <Button variant="secondary" onClick={load}>
            Filtrar
          </Button>
        </div>
      </div>

      {fetching ? (
        <div className="flex justify-center py-12">
          <Spinner />
        </div>
      ) : servicios.length === 0 ? (
        <EmptyState
          icon="🔩"
          title="Sin servicios"
          description="Registra el primer servicio para esta bicicleta."
          action={<Button onClick={() => setNuevoOpen(true)}>Nuevo servicio</Button>}
        />
      ) : (
        <div className="space-y-4">
          {servicios.map((s) => (
            <article
              key={s.id}
              className="rounded-xl border border-surface-600 bg-surface-800 p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg font-semibold text-gray-100">
                    {s.tipoServicio}
                  </h3>
                  <p className="text-sm text-gray-500">{formatDateTime(s.fecha)}</p>
                </div>
                <Badge variant={ESTADO_BADGE[s.estado] || 'neutral'}>
                  {ESTADO_LABELS[s.estado] || s.estado}
                </Badge>
              </div>

              <div className="mt-4 grid gap-2 text-sm sm:grid-cols-3">
                <p>
                  <span className="text-gray-500">Mano de obra:</span>{' '}
                  {formatCurrency(s.costoManoObra)}
                </p>
                <p>
                  <span className="text-gray-500">Repuestos:</span>{' '}
                  {(s.repuestos || []).length}
                </p>
                <p className="font-semibold text-accent-400">
                  Total: {formatCurrency(s.costoTotal)}
                </p>
              </div>

              {(s.repuestos || []).length > 0 && (
                <ul className="mt-3 space-y-1 border-t border-surface-600 pt-3 text-sm text-gray-400">
                  {s.repuestos.map((r) => (
                    <li key={r.id}>
                      {r.nombre} × {r.cantidad} —{' '}
                      {formatCurrency(r.precio * r.cantidad)}
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-4 flex flex-wrap gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => {
                    setRepuestoOpen(s.id)
                    setRepuestoForm({ nombre: '', precio: '', cantidad: '1' })
                  }}
                >
                  + Repuesto
                </Button>
                {ESTADO_NEXT[s.estado] && (
                  <Button
                    size="sm"
                    onClick={() => handleCambiarEstado(s)}
                    disabled={loading}
                  >
                    → {ESTADO_LABELS[ESTADO_NEXT[s.estado]]}
                  </Button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      <Modal
        open={nuevoOpen}
        onClose={() => setNuevoOpen(false)}
        title="Nuevo servicio"
        footer={
          <>
            <Button variant="secondary" onClick={() => setNuevoOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleCrearServicio} disabled={loading}>
              Registrar
            </Button>
          </>
        }
      >
        <form className="space-y-3" onSubmit={handleCrearServicio}>
          <Select
            label="Tipo de servicio"
            value={nuevoForm.tipoServicio}
            onChange={(e) =>
              setNuevoForm((f) => ({ ...f, tipoServicio: e.target.value }))
            }
            options={TIPOS_SERVICIO}
          />
          <Input
            label="Costo mano de obra (COP)"
            type="number"
            min="0"
            value={nuevoForm.costoManoObra}
            onChange={(e) =>
              setNuevoForm((f) => ({ ...f, costoManoObra: e.target.value }))
            }
            required
          />
        </form>
      </Modal>

      <Modal
        open={Boolean(repuestoOpen)}
        onClose={() => setRepuestoOpen(null)}
        title="Agregar repuesto"
        footer={
          <>
            <Button variant="secondary" onClick={() => setRepuestoOpen(null)}>
              Cancelar
            </Button>
            <Button onClick={handleAddRepuesto} disabled={loading}>
              Agregar
            </Button>
          </>
        }
      >
        <form className="space-y-3" onSubmit={handleAddRepuesto}>
          <Input
            label="Nombre"
            value={repuestoForm.nombre}
            onChange={(e) =>
              setRepuestoForm((f) => ({ ...f, nombre: e.target.value }))
            }
            required
          />
          <Input
            label="Precio unitario"
            type="number"
            min="0"
            value={repuestoForm.precio}
            onChange={(e) =>
              setRepuestoForm((f) => ({ ...f, precio: e.target.value }))
            }
            required
          />
          <Input
            label="Cantidad"
            type="number"
            min="1"
            value={repuestoForm.cantidad}
            onChange={(e) =>
              setRepuestoForm((f) => ({ ...f, cantidad: e.target.value }))
            }
            required
          />
        </form>
      </Modal>
    </div>
  )
}
