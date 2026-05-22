class ICostoStrategy {
  calcular(servicioData) {
    throw new Error('calcular() debe ser implementado por la estrategia');
  }
}

module.exports = ICostoStrategy;
