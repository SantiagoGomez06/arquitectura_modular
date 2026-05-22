const { getPool } = require('../../config/db');

class DashboardRepository {
  async metricasMensuales() {
    const pool = getPool();
    const { rows } = await pool.query(
      `SELECT mes,
              total_servicios AS "totalServicios",
              ingresos_totales::float AS "ingresosTotales",
              total_mano_obra::float AS "totalManoObra",
              total_repuestos::float AS "totalRepuestos",
              utilidad_neta::float AS "utilidadNeta"
       FROM vista_metricas_mensuales`
    );
    return rows;
  }

  async serviciosFrecuentes() {
    const pool = getPool();
    const { rows } = await pool.query(
      `SELECT tipo_servicio AS "tipoServicio", total::int AS total
       FROM vista_servicios_frecuentes`
    );
    return rows;
  }

  async serviciosPorMesAnio(anio) {
    const pool = getPool();
    const { rows } = await pool.query(
      `SELECT EXTRACT(MONTH FROM fecha)::int AS mes,
              COUNT(*)::int AS cantidad
       FROM servicios
       WHERE EXTRACT(YEAR FROM fecha) = $1
       GROUP BY EXTRACT(MONTH FROM fecha)
       ORDER BY mes`,
      [anio]
    );
    return rows;
  }

  async ingresosMensualesAnio(anio) {
    const pool = getPool();
    const { rows } = await pool.query(
      `SELECT EXTRACT(MONTH FROM mes)::int AS mes,
              ingresos_totales::float AS ingresos
       FROM vista_metricas_mensuales
       WHERE EXTRACT(YEAR FROM mes) = $1
       ORDER BY mes`,
      [anio]
    );
    return rows;
  }

  async utilidadMensualAnio(anio) {
    const pool = getPool();
    const { rows } = await pool.query(
      `SELECT EXTRACT(MONTH FROM mes)::int AS mes,
              utilidad_neta::float AS utilidad
       FROM vista_metricas_mensuales
       WHERE EXTRACT(YEAR FROM mes) = $1
       ORDER BY mes`,
      [anio]
    );
    return rows;
  }

  async servicioMasFrecuenteMes(mes, anio) {
    const pool = getPool();
    const { rows } = await pool.query(
      `SELECT tipo_servicio AS "tipoServicio", COUNT(*)::int AS total
       FROM servicios
       WHERE EXTRACT(MONTH FROM fecha) = $1 AND EXTRACT(YEAR FROM fecha) = $2
       GROUP BY tipo_servicio
       ORDER BY total DESC
       LIMIT 1`,
      [mes, anio]
    );
    return rows[0] || null;
  }
}

module.exports = new DashboardRepository();
