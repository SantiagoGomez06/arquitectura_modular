const ICostoStrategy = require('./ICostoStrategy');

class CostoRepuestos extends ICostoStrategy {
  calcular(servicioData) {
    const repuestos = servicioData.repuestos || [];
    return repuestos.reduce(
      (sum, r) => sum + Number(r.precio) * Number(r.cantidad),
      0
    );
  }
}

module.exports = CostoRepuestos;
