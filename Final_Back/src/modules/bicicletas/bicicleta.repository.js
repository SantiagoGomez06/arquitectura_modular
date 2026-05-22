const { getPool } = require('../../config/db');

class BicicletaRepository {
  async findByClienteId(clienteId) {
    const pool = getPool();
    const { rows } = await pool.query(
      `SELECT id, cliente_id AS "clienteId", marca, modelo, tipo
       FROM bicicletas WHERE cliente_id = $1
       ORDER BY marca ASC`,
      [clienteId]
    );
    return rows;
  }

  async findById(id) {
    const pool = getPool();
    const { rows } = await pool.query(
      `SELECT b.id, b.cliente_id AS "clienteId", b.marca, b.modelo, b.tipo,
              c.activo AS "clienteActivo", c.nombre AS "clienteNombre"
       FROM bicicletas b
       JOIN clientes c ON c.id = b.cliente_id
       WHERE b.id = $1`,
      [id]
    );
    return rows[0] || null;
  }

  async create({ clienteId, marca, modelo, tipo }) {
    const pool = getPool();
    const { rows } = await pool.query(
      `INSERT INTO bicicletas (cliente_id, marca, modelo, tipo)
       VALUES ($1, $2, $3, $4)
       RETURNING id, cliente_id AS "clienteId", marca, modelo, tipo`,
      [clienteId, marca, modelo, tipo]
    );
    return rows[0];
  }

  async update(id, { marca, modelo, tipo }) {
    const pool = getPool();
    const { rows } = await pool.query(
      `UPDATE bicicletas SET marca = $1, modelo = $2, tipo = $3
       WHERE id = $4
       RETURNING id, cliente_id AS "clienteId", marca, modelo, tipo`,
      [marca, modelo, tipo, id]
    );
    return rows[0] || null;
  }

  async clienteActivo(clienteId) {
    const pool = getPool();
    const { rows } = await pool.query(
      'SELECT id FROM clientes WHERE id = $1 AND activo = true',
      [clienteId]
    );
    return rows.length > 0;
  }
}

module.exports = new BicicletaRepository();
