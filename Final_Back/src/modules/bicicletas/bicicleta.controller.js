const bicicletaService = require('./bicicleta.service');

const listarPorCliente = async (req, res, next) => {
  try {
    const result = await bicicletaService.listarPorCliente(req.params.clienteId);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

const obtener = async (req, res, next) => {
  try {
    const result = await bicicletaService.obtener(req.params.id);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

const crear = async (req, res, next) => {
  try {
    const result = await bicicletaService.crear(req.body);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
};

const actualizar = async (req, res, next) => {
  try {
    const result = await bicicletaService.actualizar(req.params.id, req.body);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

module.exports = { listarPorCliente, obtener, crear, actualizar };
