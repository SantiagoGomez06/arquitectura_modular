const servicioService = require('./servicio.service');

const listarPorBicicleta = async (req, res, next) => {
  try {
    const result = await servicioService.listarPorBicicleta(
      req.params.bicicletaId,
      req.query
    );
    res.json(result);
  } catch (err) {
    next(err);
  }
};

const crear = async (req, res, next) => {
  try {
    const result = await servicioService.facade.registrarServicio(req.body);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
};

const agregarRepuesto = async (req, res, next) => {
  try {
    const result = await servicioService.facade.agregarRepuesto(
      req.params.id,
      req.body
    );
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
};

const cambiarEstado = async (req, res, next) => {
  try {
    const result = await servicioService.facade.cerrarServicio(
      req.params.id,
      req.body.estado
    );
    res.json(result);
  } catch (err) {
    next(err);
  }
};

module.exports = { listarPorBicicleta, crear, agregarRepuesto, cambiarEstado };
