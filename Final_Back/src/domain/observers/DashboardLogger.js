const IServicioObserver = require('./IServicioObserver');

class DashboardLogger extends IServicioObserver {
  actualizar(servicio, estadoAnterior, estadoNuevo) {
    console.log(
      `[Dashboard] Servicio ${servicio.id}: ${estadoAnterior} → ${estadoNuevo}`
    );
  }
}

module.exports = DashboardLogger;
