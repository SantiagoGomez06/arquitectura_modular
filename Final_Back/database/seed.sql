BEGIN;

TRUNCATE repuestos, servicios, bicicletas, clientes, usuarios RESTART IDENTITY CASCADE;

-- Usuarios (bcrypt saltRounds 12 — generados con database/hash-passwords.js)
INSERT INTO usuarios (id, nombre, email, password, rol) VALUES
  ('a0000001-0000-4000-8000-000000000001', 'Administrador', 'admin@tallerpro.com',
   '$2b$12$6OSXQ.C.RlAaVHknPwJhEOukU1hhzObcYCztPcrWFNnutrw4Zywiy', 'administrador'),
  ('a0000002-0000-4000-8000-000000000002', 'Mecánico Demo', 'mecanico@tallerpro.com',
   '$2b$12$iu0VpwiUamjfJoKiugtf8e4OvYgD0fZrrQ0bDpTtTvhNRicmJgzpS', 'mecanico');

-- Clientes
INSERT INTO clientes (id, nombre, telefono, documento) VALUES
  ('c0000001-0000-4000-8000-000000000001', 'Laura Méndez', '3001234567', '1098765432'),
  ('c0000002-0000-4000-8000-000000000002', 'Carlos Ríos', '3109876543', '1087654321'),
  ('c0000003-0000-4000-8000-000000000003', 'Ana Torres', '3205554433', '1076543210');

-- Bicicletas (2 por cliente)
INSERT INTO bicicletas (id, cliente_id, marca, modelo, tipo) VALUES
  ('b0000001-0000-4000-8000-000000000001', 'c0000001-0000-4000-8000-000000000001', 'Trek', 'Marlin 7', 'montaña'),
  ('b0000002-0000-4000-8000-000000000002', 'c0000001-0000-4000-8000-000000000001', 'Specialized', 'Allez', 'ruta'),
  ('b0000003-0000-4000-8000-000000000003', 'c0000002-0000-4000-8000-000000000002', 'Giant', 'Escape 3', 'urbana'),
  ('b0000004-0000-4000-8000-000000000004', 'c0000002-0000-4000-8000-000000000002', 'Mongoose', 'Legion', 'bmx'),
  ('b0000005-0000-4000-8000-000000000005', 'c0000003-0000-4000-8000-000000000003', 'Cannondale', 'Tesoro', 'electrica'),
  ('b0000006-0000-4000-8000-000000000006', 'c0000003-0000-4000-8000-000000000003', 'Scott', 'Scale 970', 'montaña');

-- Servicios: últimos 4 meses (feb–may 2026), ≥2 finalizados/mes + pendiente y en_proceso
INSERT INTO servicios (id, bicicleta_id, tipo_servicio, costo_mano_obra, descripcion, estado, costo_repuestos, costo_total, fecha) VALUES
  -- Febrero 2026 (finalizados)
  ('s0000001-0000-4000-8000-000000000001', 'b0000001-0000-4000-8000-000000000001', 'Ajuste de frenos', 45000, 'Pastillas y cable', 'finalizado', 35000, 80000, '2026-02-05 10:00:00+00'),
  ('s0000002-0000-4000-8000-000000000002', 'b0000003-0000-4000-8000-000000000003', 'Cambio de cadena', 30000, NULL, 'finalizado', 42000, 72000, '2026-02-18 14:30:00+00'),
  -- Marzo 2026
  ('s0000003-0000-4000-8000-000000000003', 'b0000002-0000-4000-8000-000000000002', 'Mantenimiento general', 80000, 'Revisión completa', 'finalizado', 55000, 135000, '2026-03-08 09:15:00+00'),
  ('s0000004-0000-4000-8000-000000000004', 'b0000004-0000-4000-8000-000000000004', 'Reparación de llanta', 25000, 'Parche y inflado', 'finalizado', 15000, 40000, '2026-03-22 16:00:00+00'),
  -- Abril 2026
  ('s0000005-0000-4000-8000-000000000005', 'b0000005-0000-4000-8000-000000000005', 'Revisión batería e-bike', 120000, 'Diagnóstico eléctrico', 'finalizado', 95000, 215000, '2026-04-10 11:00:00+00'),
  ('s0000006-0000-4000-8000-000000000006', 'b0000006-0000-4000-8000-000000000006', 'Centrado de ruedas', 40000, NULL, 'finalizado', 0, 40000, '2026-04-25 13:45:00+00'),
  -- Mayo 2026 (finalizados + activos)
  ('s0000007-0000-4000-8000-000000000007', 'b0000001-0000-4000-8000-000000000001', 'Lubricación y ajuste', 35000, 'Cadena y transmisión', 'finalizado', 28000, 63000, '2026-05-03 08:30:00+00'),
  ('s0000008-0000-4000-8000-000000000008', 'b0000002-0000-4000-8000-000000000002', 'Cambio de neumáticos', 50000, 'Ruta 700x25', 'finalizado', 180000, 230000, '2026-05-12 15:20:00+00'),
  ('s0000009-0000-4000-8000-000000000009', 'b0000003-0000-4000-8000-000000000003', 'Alineación de dirección', 60000, 'Pendiente de repuestos', 'pendiente', 0, 60000, '2026-05-15 10:00:00+00'),
  ('s0000010-0000-4000-8000-000000000010', 'b0000005-0000-4000-8000-000000000005', 'Cambio de pastillas', 45000, 'En taller', 'en_proceso', 32000, 77000, '2026-05-18 12:00:00+00');

-- Repuestos (1–3 por servicio finalizado; costos ya reflejados en servicios)
INSERT INTO repuestos (servicio_id, nombre, precio, cantidad) VALUES
  ('s0000001-0000-4000-8000-000000000001', 'Pastillas V-Brake', 18000, 1),
  ('s0000001-0000-4000-8000-000000000001', 'Cable de freno', 8500, 1),
  ('s0000001-0000-4000-8000-000000000001', 'Fundas cable', 8500, 1),
  ('s0000002-0000-4000-8000-000000000002', 'Cadena 8v', 42000, 1),
  ('s0000003-0000-4000-8000-000000000003', 'Kit rodamientos', 25000, 1),
  ('s0000003-0000-4000-8000-000000000003', 'Grasa cerámica', 15000, 2),
  ('s0000004-0000-4000-8000-000000000004', 'Parche autoadhesivo', 8000, 1),
  ('s0000004-0000-4000-8000-000000000004', 'Cámara 20"', 7000, 1),
  ('s0000005-0000-4000-8000-000000000005', 'Conector batería', 45000, 1),
  ('s0000005-0000-4000-8000-000000000005', 'Fusible 30A', 5000, 10),
  ('s0000007-0000-4000-8000-000000000007', 'Lubricante cadena', 28000, 1),
  ('s0000008-0000-4000-8000-000000000008', 'Neumático delantero', 95000, 1),
  ('s0000008-0000-4000-8000-000000000008', 'Neumático trasero', 85000, 1);

COMMIT;
