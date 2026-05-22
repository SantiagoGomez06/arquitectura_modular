/** Extrae un array de respuestas { data: [] } o similares */
export function unwrapList(payload) {
  if (Array.isArray(payload)) return payload
  if (payload?.data && Array.isArray(payload.data)) return payload.data
  if (payload?.bicicletas && Array.isArray(payload.bicicletas)) return payload.bicicletas
  return []
}

/** Extrae una entidad anidada: { cliente }, { bicicleta }, { servicio }, etc. */
export function unwrapEntity(payload, keys = []) {
  if (!payload || typeof payload !== 'object') return payload
  for (const key of keys) {
    if (payload[key] != null) return payload[key]
  }
  return payload
}

const MESES_CORTO = [
  '',
  'Ene',
  'Feb',
  'Mar',
  'Abr',
  'May',
  'Jun',
  'Jul',
  'Ago',
  'Sep',
  'Oct',
  'Nov',
  'Dic',
]

/** Normaliza estado API (en_proceso) y legacy mock (en proceso) */
export function normalizeEstado(estado) {
  if (estado === 'en proceso') return 'en_proceso'
  return estado
}

/** Servicio unificado para la UI (mock + API real) */
export function normalizeServicio(raw) {
  if (!raw) return raw
  const estado = normalizeEstado(raw.estado)
  const costoManoObra = raw.costoManoObra ?? raw.manoObra ?? 0
  const repuestos = Array.isArray(raw.repuestos) ? raw.repuestos : []
  const costoRepuestos =
    raw.costoRepuestos ??
    repuestos.reduce((sum, r) => sum + Number(r.precio) * Number(r.cantidad), 0)
  const costoTotal =
    raw.costoTotal ?? costoManoObra + costoRepuestos

  return {
    ...raw,
    estado,
    costoManoObra,
    manoObra: costoManoObra,
    costoRepuestos,
    costoTotal,
    repuestos,
  }
}

/** Adapta resumen del dashboard (backend) al formato de la UI */
export function normalizeDashboardResumen(raw, mes, anio) {
  const serviciosPorMes = (raw.serviciosPorMes || []).map((row) => ({
    mes: MESES_CORTO[row.mes] || String(row.mes),
    servicios: row.cantidad ?? row.servicios ?? 0,
  }))

  const ingresosMensuales = (raw.ingresosMensuales || []).map((row) => ({
    mes: MESES_CORTO[row.mes] || String(row.mes),
    ingresos: Number(row.ingresos) || 0,
  }))

  const utilidadMensualArr = raw.utilidadMensual || []
  const utilidadMes = utilidadMensualArr.find((u) => u.mes === mes)
  const serviciosMes = (raw.serviciosPorMes || []).find((s) => s.mes === mes)
  const ingresosMes = (raw.ingresosMensuales || []).find((i) => i.mes === mes)

  return {
    serviciosMesActual: serviciosMes?.cantidad ?? raw.serviciosMesActual ?? 0,
    ingresosMesActual: ingresosMes?.ingresos ?? raw.ingresosMesActual ?? 0,
    utilidadMensual: utilidadMes?.utilidad ?? raw.utilidadMensual ?? 0,
    tipoServicioMasFrecuente:
      raw.servicioMasFrecuente ??
      raw.tipoServicioMasFrecuente ??
      '—',
    serviciosPorMes,
    ingresosMensuales,
  }
}
