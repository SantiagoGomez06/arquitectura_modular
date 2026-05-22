const IServicioObserver = require('./IServicioObserver');

class NotificacionEstado extends IServicioObserver {
  actualizar(servicio, estadoAnterior, estadoNuevo) {
    const contacto = servicio.clienteTelefono || 'sin teléfono';
    console.log(
      `[SMTP placeholder] Contacto: ${contacto} | Servicio #${servicio.id} cambió de "${estadoAnterior}" a "${estadoNuevo}"`
    );
  }
}

module.exports = NotificacionEstado;
