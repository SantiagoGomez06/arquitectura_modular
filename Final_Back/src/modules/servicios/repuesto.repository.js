const { getPool } = require('../../config/db');

class RepuestoRepository {
  async findByServicioId(servicioId) {
    const pool = getPool();
    const { rows } = await pool.query(
      `SELECT id, servicio_id AS "servicioId", nombre, precio, cantidad
       FROM repuestos WHERE servicio_id = $1`,
      [servicioId]
    );
    return rows;
  }

  async create({ servicioId, nombre, precio, cantidad }) {
    const pool = getPool();
    const { rows } = await pool.query(
      `INSERT INTO repuestos (servicio_id, nombre, precio, cantidad)
       VALUES ($1, $2, $3, $4)
       RETURNING id, servicio_id AS "servicioId", nombre, precio, cantidad`,
      [servicioId, nombre, precio, cantidad]
    );
    return rows[0];
  }
}

module.exports = new RepuestoRepository();
