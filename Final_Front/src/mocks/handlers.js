/**
 * Handlers mock — activos con VITE_USE_MOCK=true.
 * Simulan la API REST que implementará el backend.
 */

const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms))

const users = [
  {
    id: 1,
    email: 'admin@tallerpro.com',
    password: '1234',
    nombre: 'Ana Administradora',
    rol: 'administrador',
  },
  {
    id: 2,
    email: 'mecanico@tallerpro.com',
    password: '1234',
    nombre: 'Carlos Mecánico',
    rol: 'mecanico',
  },
]

let clientes = [
  {
    id: 1,
    nombre: 'Juan Pérez',
    telefono: '3001234567',
    documento: '1234567890',
    activo: true,
    createdAt: '2025-01-10T10:00:00Z',
  },
  {
    id: 2,
    nombre: 'María Gómez',
    telefono: '3109876543',
    documento: '9876543210',
    activo: true,
    createdAt: '2025-02-15T14:30:00Z',
  },
  {
    id: 3,
    nombre: 'Pedro Ramírez',
    telefono: '3205551234',
    documento: '1122334455',
    activo: false,
    createdAt: '2024-11-20T09:00:00Z',
  },
]

let bicicletas = [
  {
    id: 1,
    clienteId: 1,
    marca: 'Trek',
    modelo: 'Marlin 7',
    tipo: 'Montaña',
  },
  {
    id: 2,
    clienteId: 1,
    marca: 'Specialized',
    modelo: 'Allez',
    tipo: 'Ruta',
  },
  {
    id: 3,
    clienteId: 2,
    marca: 'Giant',
    modelo: 'Escape 3',
    tipo: 'Urbana',
  },
]

let servicios = [
  {
    id: 1,
    bicicletaId: 1,
    tipoServicio: 'Mantenimiento general',
    manoObra: 80000,
    estado: 'finalizado',
    fecha: '2025-03-01T10:00:00Z',
    repuestos: [
      { id: 1, nombre: 'Pastillas de freno', precio: 45000, cantidad: 1 },
      { id: 2, nombre: 'Cadena', precio: 65000, cantidad: 1 },
    ],
  },
  {
    id: 2,
    bicicletaId: 1,
    tipoServicio: 'Alineación de ruedas',
    manoObra: 35000,
    estado: 'en_proceso',
    fecha: '2025-05-10T09:00:00Z',
    repuestos: [],
  },
  {
    id: 3,
    bicicletaId: 3,
    tipoServicio: 'Cambio de cadena',
    manoObra: 40000,
    estado: 'pendiente',
    fecha: '2025-05-15T11:00:00Z',
    repuestos: [{ id: 3, nombre: 'Cadena KMC', precio: 55000, cantidad: 1 }],
  },
]

let nextClienteId = 4
let nextBicicletaId = 4
let nextServicioId = 4
let nextRepuestoId = 4

const matchId = (a, b) => String(a) === String(b)

function calcularTotal(servicio) {
  const manoObra = Number(servicio.costoManoObra ?? servicio.manoObra) || 0
  const repuestos = (servicio.repuestos || []).reduce(
    (sum, r) => sum + r.precio * r.cantidad,
    0
  )
  return manoObra + repuestos
}

function generateToken(user) {
  return `mock-jwt-${user.id}-${user.rol}-${Date.now()}`
}

export const mockHandlers = {
  async login({ email, password }) {
    await delay()
    const user = users.find(
      (u) => u.email === email && u.password === password
    )
    if (!user) {
      const err = new Error('Credenciales inválidas')
      err.status = 401
      throw err
    }
    const { password: _, ...safeUser } = user
    return {
      token: generateToken(user),
      user: safeUser,
    }
  },

  async getClientes({ page = 1, limit = 10, search = '', activo }) {
    await delay()
    let filtered = [...clientes]
    if (activo !== undefined) {
      filtered = filtered.filter((c) => c.activo === activo)
    } else {
      filtered = filtered.filter((c) => c.activo)
    }
    if (search) {
      const q = search.toLowerCase()
      filtered = filtered.filter(
        (c) =>
          c.nombre.toLowerCase().includes(q) ||
          c.documento.includes(q)
      )
    }
    const total = filtered.length
    const start = (page - 1) * limit
    const data = filtered.slice(start, start + limit)
    return { data, total, page, limit, totalPages: Math.ceil(total / limit) }
  },

  async getCliente(id) {
    await delay()
    const cliente = clientes.find((c) => matchId(c.id, id))
    if (!cliente) {
      const err = new Error('Cliente no encontrado')
      err.status = 404
      throw err
    }
    return cliente
  },

  async createCliente(payload) {
    await delay()
    const nuevo = {
      id: nextClienteId++,
      ...payload,
      activo: true,
      createdAt: new Date().toISOString(),
    }
    clientes.push(nuevo)
    return nuevo
  },

  async updateCliente(id, payload) {
    await delay()
    const idx = clientes.findIndex((c) => matchId(c.id, id))
    if (idx === -1) {
      const err = new Error('Cliente no encontrado')
      err.status = 404
      throw err
    }
    clientes[idx] = { ...clientes[idx], ...payload }
    return clientes[idx]
  },

  async desactivarCliente(id) {
    await delay()
    const idx = clientes.findIndex((c) => matchId(c.id, id))
    if (idx === -1) {
      const err = new Error('Cliente no encontrado')
      err.status = 404
      throw err
    }
    clientes[idx].activo = false
    return clientes[idx]
  },

  async getBicicletasByCliente(clienteId) {
    await delay()
    return bicicletas.filter((b) => matchId(b.clienteId, clienteId))
  },

  async createBicicleta(payload) {
    await delay()
    const nueva = { id: nextBicicletaId++, ...payload }
    bicicletas.push(nueva)
    return nueva
  },

  async updateBicicleta(id, payload) {
    await delay()
    const idx = bicicletas.findIndex((b) => matchId(b.id, id))
    if (idx === -1) {
      const err = new Error('Bicicleta no encontrada')
      err.status = 404
      throw err
    }
    bicicletas[idx] = { ...bicicletas[idx], ...payload }
    return bicicletas[idx]
  },

  async getBicicleta(id) {
    await delay()
    const b = bicicletas.find((x) => matchId(x.id, id))
    if (!b) {
      const err = new Error('Bicicleta no encontrada')
      err.status = 404
      throw err
    }
    return b
  },

  async getServiciosByBicicleta(bicicletaId, { desde, hasta } = {}) {
    await delay()
    let list = servicios
      .filter((s) => matchId(s.bicicletaId, bicicletaId))
      .map((s) => ({ ...s, costoTotal: calcularTotal(s) }))
      .sort((a, b) => new Date(b.fecha) - new Date(a.fecha))

    if (desde) {
      list = list.filter((s) => s.fecha >= desde)
    }
    if (hasta) {
      list = list.filter((s) => s.fecha <= hasta + 'T23:59:59Z')
    }
    return list
  },

  async createServicio(payload) {
    await delay()
    const costoManoObra = payload.costoManoObra ?? payload.manoObra ?? 0
    const nuevo = {
      id: nextServicioId++,
      ...payload,
      costoManoObra,
      manoObra: costoManoObra,
      estado: payload.estado || 'pendiente',
      fecha: new Date().toISOString(),
      repuestos: [],
    }
    servicios.push(nuevo)
    return { ...nuevo, costoTotal: calcularTotal(nuevo) }
  },

  async addRepuesto(servicioId, repuesto) {
    await delay()
    const idx = servicios.findIndex((s) => matchId(s.id, servicioId))
    if (idx === -1) {
      const err = new Error('Servicio no encontrado')
      err.status = 404
      throw err
    }
    const nuevoRepuesto = { id: nextRepuestoId++, ...repuesto }
    servicios[idx].repuestos.push(nuevoRepuesto)
    return { ...servicios[idx], costoTotal: calcularTotal(servicios[idx]) }
  },

  async updateEstadoServicio(id, estado) {
    await delay()
    const idx = servicios.findIndex((s) => matchId(s.id, id))
    if (idx === -1) {
      const err = new Error('Servicio no encontrado')
      err.status = 404
      throw err
    }
    servicios[idx].estado = estado
    return { ...servicios[idx], costoTotal: calcularTotal(servicios[idx]) }
  },

  async getDashboardResumen(mes, anio) {
    await delay()
    const m = Number(mes) || new Date().getMonth() + 1
    const y = Number(anio) || new Date().getFullYear()

    const serviciosMes = servicios.filter((s) => {
      const d = new Date(s.fecha)
      return d.getMonth() + 1 === m && d.getFullYear() === y
    })

    const ingresos = serviciosMes.reduce((sum, s) => sum + calcularTotal(s), 0)
    const costoRepuestos = serviciosMes.reduce(
      (sum, s) =>
        sum +
        (s.repuestos || []).reduce((r, rep) => r + rep.precio * rep.cantidad, 0),
      0
    )
    const utilidad = ingresos - costoRepuestos * 0.6

    const porMes = [
      { mes: 'Ene', servicios: 12, ingresos: 2400000 },
      { mes: 'Feb', servicios: 15, ingresos: 3100000 },
      { mes: 'Mar', servicios: 18, ingresos: 3800000 },
      { mes: 'Abr', servicios: 14, ingresos: 2900000 },
      { mes: 'May', servicios: serviciosMes.length || 8, ingresos: ingresos || 2200000 },
      { mes: 'Jun', servicios: 10, ingresos: 2000000 },
    ]

    const tiposCount = {}
    servicios.forEach((s) => {
      tiposCount[s.tipoServicio] = (tiposCount[s.tipoServicio] || 0) + 1
    })
    const tipoMasFrecuente =
      Object.entries(tiposCount).sort((a, b) => b[1] - a[1])[0]?.[0] ||
      'Mantenimiento general'

    return {
      mes: m,
      anio: y,
      serviciosPorMes: porMes,
      ingresosMensuales: porMes.map((p) => ({
        mes: p.mes,
        ingresos: p.ingresos,
      })),
      utilidadMensual: utilidad,
      ingresosMesActual: ingresos,
      serviciosMesActual: serviciosMes.length,
      tipoServicioMasFrecuente: tipoMasFrecuente,
    }
  },

  async getReportePdf(mes, anio) {
    await delay(500)
    const text = `Reporte TallerPro - ${mes}/${anio}`
    return new Blob([text], { type: 'application/pdf' })
  },
}
