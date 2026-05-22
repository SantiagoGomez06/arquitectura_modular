-- Migration: 001_initial_schema
-- Fecha: 2026-05-21
-- Descripción: Esquema inicial completo de TallerPro

-- TallerPro — Esquema PostgreSQL definitivo (idempotente)
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS pg_trgm;

CREATE TABLE IF NOT EXISTS usuarios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  rol VARCHAR(20) NOT NULL CHECK (rol IN ('mecanico', 'administrador')),
  activo BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS clientes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre VARCHAR(100) NOT NULL,
  telefono VARCHAR(15) NOT NULL,
  documento VARCHAR(20) UNIQUE NOT NULL,
  activo BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS bicicletas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cliente_id UUID NOT NULL REFERENCES clientes(id),
  marca VARCHAR(80) NOT NULL,
  modelo VARCHAR(80) NOT NULL,
  tipo VARCHAR(20) NOT NULL CHECK (
    tipo IN ('montaña', 'ruta', 'urbana', 'bmx', 'electrica', 'otra')
  ),
  activo BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS servicios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  bicicleta_id UUID NOT NULL REFERENCES bicicletas(id),
  tipo_servicio VARCHAR(255) NOT NULL,
  costo_mano_obra DECIMAL(12, 2) NOT NULL DEFAULT 0,
  descripcion TEXT,
  estado VARCHAR(20) NOT NULL DEFAULT 'pendiente' CHECK (
    estado IN ('pendiente', 'en_proceso', 'finalizado')
  ),
  costo_repuestos DECIMAL(12, 2) NOT NULL DEFAULT 0,
  costo_total DECIMAL(12, 2) NOT NULL DEFAULT 0,
  fecha TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS repuestos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  servicio_id UUID NOT NULL REFERENCES servicios(id) ON DELETE CASCADE,
  nombre VARCHAR(255) NOT NULL,
  precio DECIMAL(12, 2) NOT NULL CHECK (precio > 0),
  cantidad INTEGER NOT NULL CHECK (cantidad > 0)
);

ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS activo BOOLEAN NOT NULL DEFAULT true;
ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT NOW();
ALTER TABLE bicicletas ADD COLUMN IF NOT EXISTS activo BOOLEAN NOT NULL DEFAULT true;
ALTER TABLE bicicletas ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT NOW();
ALTER TABLE servicios ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

CREATE INDEX IF NOT EXISTS idx_servicios_fecha ON servicios(fecha);
CREATE INDEX IF NOT EXISTS idx_servicios_bicicleta ON servicios(bicicleta_id);
CREATE INDEX IF NOT EXISTS idx_clientes_documento ON clientes(documento);
CREATE INDEX IF NOT EXISTS idx_servicios_fecha_mes ON servicios(DATE_TRUNC('month', fecha));
CREATE INDEX IF NOT EXISTS idx_clientes_nombre ON clientes USING gin(nombre gin_trgm_ops);

CREATE OR REPLACE FUNCTION trigger_set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS set_updated_at_servicios ON servicios;
CREATE TRIGGER set_updated_at_servicios
BEFORE UPDATE ON servicios
FOR EACH ROW EXECUTE FUNCTION trigger_set_updated_at();

DROP VIEW IF EXISTS vista_metricas_mensuales;
CREATE VIEW vista_metricas_mensuales AS
SELECT
  DATE_TRUNC('month', s.fecha) AS mes,
  COUNT(s.id) AS total_servicios,
  SUM(s.costo_total) AS ingresos_totales,
  SUM(s.costo_mano_obra) AS total_mano_obra,
  SUM(s.costo_repuestos) AS total_repuestos,
  SUM(s.costo_total) - SUM(s.costo_repuestos) AS utilidad_neta
FROM servicios s
WHERE s.estado = 'finalizado'
GROUP BY DATE_TRUNC('month', s.fecha)
ORDER BY mes DESC;

DROP VIEW IF EXISTS vista_servicios_frecuentes;
CREATE VIEW vista_servicios_frecuentes AS
SELECT
  tipo_servicio,
  COUNT(*) AS total
FROM servicios
GROUP BY tipo_servicio
ORDER BY total DESC;
