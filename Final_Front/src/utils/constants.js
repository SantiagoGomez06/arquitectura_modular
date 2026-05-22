export const ROLES = {
  ADMIN: 'administrador',
  MECANICO: 'mecanico',
}

/** Valores del backend / PostgreSQL */
export const ESTADOS_SERVICIO = {
  PENDIENTE: 'pendiente',
  EN_PROCESO: 'en_proceso',
  FINALIZADO: 'finalizado',
}

export const ESTADO_LABELS = {
  pendiente: 'Pendiente',
  en_proceso: 'En proceso',
  finalizado: 'Finalizado',
}

export const ESTADO_BADGE = {
  pendiente: 'warning',
  en_proceso: 'info',
  finalizado: 'success',
}

export const ESTADO_NEXT = {
  pendiente: ESTADOS_SERVICIO.EN_PROCESO,
  en_proceso: ESTADOS_SERVICIO.FINALIZADO,
}

/** Valores alineados con el CHECK de PostgreSQL y express-validator del backend */
export const TIPOS_BICICLETA = [
  { value: 'montaña', label: 'Montaña' },
  { value: 'ruta', label: 'Ruta' },
  { value: 'urbana', label: 'Urbana' },
  { value: 'bmx', label: 'BMX' },
  { value: 'electrica', label: 'Eléctrica' },
  { value: 'otra', label: 'Otra' },
]

export const TIPOS_SERVICIO = [
  'Mantenimiento general',
  'Cambio de cadena',
  'Alineación de ruedas',
  'Frenos',
  'Transmisión',
  'Suspensión',
  'Pintura / estética',
  'Otro',
]
