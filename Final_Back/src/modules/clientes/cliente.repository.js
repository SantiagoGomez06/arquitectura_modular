const { getPool } = require('../../config/db');

class ClienteRepository {
  async findAll({ page, limit, search }) {
    const pool = getPool();
    const offset = (page - 1) * limit;
    const params = [];
    let where = 'WHERE activo = true';

    if (search) {
      params.push(`%${search}%`);
      const idx = params.length;
      where += ` AND (nombre ILIKE $${idx} OR documento ILIKE $${idx} OR telefono ILIKE $${idx})`;
    }

    const countResult = await pool.query(
      `SELECT COUNT(*)::int AS total FROM clientes ${where}`,
      params
    );

    params.push(limit, offset);
    const dataResult = await pool.query(
      `SELECT id, nombre, telefono, documento, activo, created_at AS "createdAt"
       FROM clientes ${where}
       ORDER BY nombre ASC
       LIMIT $${params.length - 1} OFFSET $${params.length}`,
      params
    );

    return {
      data: dataResult.rows,
      total: countResult.rows[0].total,
      page,
      limit,
    };
  }

  async findById(id) {
    const pool = getPool();
    const { rows } = await pool.query(
      `SELECT id, nombre, telefono, documento, activo, created_at AS "createdAt"
       FROM clientes WHERE id = $1`,
      [id]
    );
    return rows[0] || null;
  }

  async findByDocumento(documento, excludeId = null) {
    const pool = getPool();
    const params = [documento];
    let sql = 'SELECT id FROM clientes WHERE documento = $1';
    if (excludeId) {
      params.push(excludeId);
      sql += ' AND id != $2';
    }
    const { rows } = await pool.query(sql, params);
    return rows[0] || null;
  }

  async create({ nombre, telefono, documento }) {
    const pool = getPool();
    const { rows } = await pool.query(
      `INSERT INTO clientes (nombre, telefono, documento)
       VALUES ($1, $2, $3)
       RETURNING id, nombre, telefono, documento, activo, created_at AS "createdAt"`,
      [nombre, telefono, documento]
    );
    return rows[0];
  }

  async update(id, { nombre, telefono, documento }) {
    const pool = getPool();
    const { rows } = await pool.query(
      `UPDATE clientes SET nombre = $1, telefono = $2, documento = $3
       WHERE id = $4 AND activo = true
       RETURNING id, nombre, telefono, documento, activo, created_at AS "createdAt"`,
      [nombre, telefono, documento, id]
    );
    return rows[0] || null;
  }

  async desactivar(id) {
    const pool = getPool();
    const { rows } = await pool.query(
      `UPDATE clientes SET activo = false WHERE id = $1 AND activo = true
       RETURNING id`,
      [id]
    );
    return rows[0] || null;
  }

  async findBicicletasByClienteId(clienteId) {
    const pool = getPool();
    const { rows } = await pool.query(
      `SELECT id, cliente_id AS "clienteId", marca, modelo, tipo
       FROM bicicletas WHERE cliente_id = $1
       ORDER BY marca ASC`,
      [clienteId]
    );
    return rows;
  }
}

module.exports = new ClienteRepository();
