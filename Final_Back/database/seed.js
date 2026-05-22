require('dotenv').config();
const bcrypt = require('bcrypt');
const { getPool } = require('../src/config/db');

const USUARIOS = [
  { nombre: 'Administrador', email: 'admin@tallerpro.com', password: 'Admin1234', rol: 'administrador' },
  { nombre: 'Mecánico Demo', email: 'mecanico@tallerpro.com', password: 'Meca1234', rol: 'mecanico' },
];

async function seed() {
  const pool = getPool();
  for (const u of USUARIOS) {
    const hash = await bcrypt.hash(u.password, 12);
    await pool.query(
      `INSERT INTO usuarios (nombre, email, password, rol)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (email) DO UPDATE SET password = EXCLUDED.password`,
      [u.nombre, u.email, hash, u.rol]
    );
    console.log(`Usuario listo: ${u.email} / ${u.password}`);
  }
  await pool.end();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
