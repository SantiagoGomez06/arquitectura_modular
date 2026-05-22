class IServicioObserver {
  actualizar(servicio, estadoAnterior, estadoNuevo) {
    throw new Error('actualizar() debe ser implementado por el observer');
  }
}

module.exports = IServicioObserver;
