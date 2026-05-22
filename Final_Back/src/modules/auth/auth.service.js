const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { getPool } = require('../../config/db');
const AppError = require('../../utils/AppError');

class AuthService {
  async login(email, password) {
    const pool = getPool();
    const { rows } = await pool.query(
      `SELECT id, nombre, email, password, rol
       FROM usuarios WHERE email = $1`,
      [email]
    );

    if (rows.length === 0) {
      throw new AppError('Credenciales inválidas', 401);
    }

    const user = rows[0];
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      throw new AppError('Credenciales inválidas', 401);
    }

    const accessToken = jwt.sign(
      { id: user.id, nombre: user.nombre, rol: user.rol },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '8h' }
    );

    return {
      token: accessToken,
      user: { id: user.id, email: user.email, nombre: user.nombre, rol: user.rol },
    };
  }
}

module.exports = new AuthService();
