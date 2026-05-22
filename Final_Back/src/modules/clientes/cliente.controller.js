const clienteService = require('./cliente.service');

const listar = async (req, res, next) => {
  try {
    const result = await clienteService.listar(req.query);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

const obtener = async (req, res, next) => {
  try {
    const result = await clienteService.obtenerPorId(req.params.id);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

const crear = async (req, res, next) => {
  try {
    const result = await clienteService.crear(req.body);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
};

const actualizar = async (req, res, next) => {
  try {
    const result = await clienteService.actualizar(req.params.id, req.body);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

const desactivar = async (req, res, next) => {
  try {
    const result = await clienteService.desactivar(req.params.id);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

module.exports = { listar, obtener, crear, actualizar, desactivar };
