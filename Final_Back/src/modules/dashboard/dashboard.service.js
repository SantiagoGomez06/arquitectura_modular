const dashboardRepository = require('./dashboard.repository');

class DashboardService {
  async obtenerResumen(mes, anio) {
    const mesNum = parseInt(mes, 10);
    const anioNum = parseInt(anio, 10);

    const [serviciosPorMes, ingresosMensuales, utilidadMensual, masFrecuente] =
      await Promise.all([
        dashboardRepository.serviciosPorMesAnio(anioNum),
        dashboardRepository.ingresosMensualesAnio(anioNum),
        dashboardRepository.utilidadMensualAnio(anioNum),
        dashboardRepository.servicioMasFrecuenteMes(mesNum, anioNum),
      ]);

    return {
      serviciosPorMes,
      ingresosMensuales,
      utilidadMensual,
      servicioMasFrecuente: masFrecuente?.tipoServicio || null,
    };
  }

  async obtenerDatosReporte(mes, anio) {
    const { getPool } = require('../../config/db');
    const pool = getPool();
    const { rows } = await pool.query(
      `SELECT s.id, s.tipo_servicio AS "tipoServicio", s.estado,
              s.costo_total AS "costoTotal", s.fecha,
              c.nombre AS "clienteNombre", b.marca, b.modelo
       FROM servicios s
       JOIN bicicletas b ON b.id = s.bicicleta_id
       JOIN clientes c ON c.id = b.cliente_id
       WHERE EXTRACT(MONTH FROM s.fecha) = $1 AND EXTRACT(YEAR FROM s.fecha) = $2
       ORDER BY s.fecha DESC`,
      [parseInt(mes, 10), parseInt(anio, 10)]
    );
    return { mes, anio, servicios: rows };
  }
}

module.exports = new DashboardService();
