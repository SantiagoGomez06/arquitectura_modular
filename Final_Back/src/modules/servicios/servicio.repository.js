const { getPool } = require('../../config/db');

class ServicioRepository {
  async findByBicicletaId(bicicletaId, { desde, hasta }) {
    const pool = getPool();
    const params = [bicicletaId];
    let sql = `
      SELECT s.id, s.bicicleta_id AS "bicicletaId", s.tipo_servicio AS "tipoServicio",
             s.costo_mano_obra AS "costoManoObra", s.descripcion, s.estado,
             s.costo_repuestos AS "costoRepuestos", s.costo_total AS "costoTotal",
             s.fecha,
             COALESCE(
               (
                 SELECT json_agg(
                   json_build_object(
                     'id', r.id,
                     'servicioId', r.servicio_id,
                     'nombre', r.nombre,
                     'precio', r.precio::float,
                     'cantidad', r.cantidad
                   )
                   ORDER BY r.nombre
                 )
                 FROM repuestos r
                 WHERE r.servicio_id = s.id
               ),
               '[]'::json
             ) AS repuestos
      FROM servicios s WHERE s.bicicleta_id = $1`;
    let idx = 2;

    if (desde) {
      sql += ` AND fecha >= $${idx}`;
      params.push(desde);
      idx += 1;
    }
    if (hasta) {
      sql += ` AND fecha <= $${idx}`;
      params.push(hasta);
      idx += 1;
    }

    sql += ' ORDER BY fecha DESC';
    const { rows } = await pool.query(sql, params);
    return rows;
  }

  async findById(id) {
    const pool = getPool();
    const { rows } = await pool.query(
      `SELECT s.id, s.bicicleta_id AS "bicicletaId", s.tipo_servicio AS "tipoServicio",
              s.costo_mano_obra AS "costoManoObra", s.descripcion, s.estado,
              s.costo_repuestos AS "costoRepuestos", s.costo_total AS "costoTotal",
              s.fecha, c.telefono AS "clienteTelefono", c.nombre AS "clienteNombre"
       FROM servicios s
       JOIN bicicletas b ON b.id = s.bicicleta_id
       JOIN clientes c ON c.id = b.cliente_id
       WHERE s.id = $1`,
      [id]
    );
    return rows[0] || null;
  }

  async create({ bicicletaId, tipoServicio, costoManoObra, descripcion, costoTotal }) {
    const pool = getPool();
    const { rows } = await pool.query(
      `INSERT INTO servicios (bicicleta_id, tipo_servicio, costo_mano_obra, descripcion, costo_total)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, bicicleta_id AS "bicicletaId", tipo_servicio AS "tipoServicio",
                 costo_mano_obra AS "costoManoObra", descripcion, estado,
                 costo_repuestos AS "costoRepuestos", costo_total AS "costoTotal", fecha`,
      [bicicletaId, tipoServicio, costoManoObra, descripcion || null, costoTotal]
    );
    return rows[0];
  }

  async updateCostos(id, { costoRepuestos, costoTotal }) {
    const pool = getPool();
    const { rows } = await pool.query(
      `UPDATE servicios SET costo_repuestos = $1, costo_total = $2
       WHERE id = $3
       RETURNING id, bicicleta_id AS "bicicletaId", tipo_servicio AS "tipoServicio",
                 costo_mano_obra AS "costoManoObra", descripcion, estado,
                 costo_repuestos AS "costoRepuestos", costo_total AS "costoTotal", fecha`,
      [costoRepuestos, costoTotal, id]
    );
    return rows[0] || null;
  }

  async recalcularCostosDesdeRepuestos(id) {
    const pool = getPool();
    const { rows } = await pool.query(
      `UPDATE servicios
       SET costo_repuestos = (
         SELECT COALESCE(SUM(precio * cantidad), 0) FROM repuestos WHERE servicio_id = $1
       ),
       costo_total = costo_mano_obra + (
         SELECT COALESCE(SUM(precio * cantidad), 0) FROM repuestos WHERE servicio_id = $1
       )
       WHERE id = $1
       RETURNING id, bicicleta_id AS "bicicletaId", tipo_servicio AS "tipoServicio",
                 costo_mano_obra AS "costoManoObra", descripcion, estado,
                 costo_repuestos AS "costoRepuestos", costo_total AS "costoTotal", fecha`,
      [id]
    );
    return rows[0] || null;
  }

  async updateEstado(id, estado) {
    const pool = getPool();
    const { rows } = await pool.query(
      `UPDATE servicios SET estado = $1 WHERE id = $2
       RETURNING id, bicicleta_id AS "bicicletaId", tipo_servicio AS "tipoServicio",
                 costo_mano_obra AS "costoManoObra", descripcion, estado,
                 costo_repuestos AS "costoRepuestos", costo_total AS "costoTotal", fecha`,
      [estado, id]
    );
    return rows[0] || null;
  }
}

module.exports = new ServicioRepository();
