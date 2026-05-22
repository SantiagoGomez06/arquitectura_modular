const ICostoStrategy = require('./ICostoStrategy');

class CostoManoObra extends ICostoStrategy {
  calcular(servicioData) {
    const tarifa = Number(servicioData.costoManoObra) || 0;
    const tiempo = Number(servicioData.tiempoHoras) || 1;
    return tarifa * tiempo;
  }
}

module.exports = CostoManoObra;
