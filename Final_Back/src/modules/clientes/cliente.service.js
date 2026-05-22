const clienteRepository = require('./cliente.repository');
const AppError = require('../../utils/AppError');

class ClienteService {
  async listar(query) {
    const page = Math.max(1, parseInt(query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(query.limit, 10) || 10));
    const search = query.search?.trim() || '';
    return clienteRepository.findAll({ page, limit, search });
  }

  async obtenerPorId(id) {
    const cliente = await clienteRepository.findById(id);
    if (!cliente) {
      throw new AppError('Cliente no encontrado', 404);
    }
    const bicicletas = await clienteRepository.findBicicletasByClienteId(id);
    return { cliente, bicicletas };
  }

  async crear(data) {
    const existente = await clienteRepository.findByDocumento(data.documento);
    if (existente) {
      throw new AppError('El documento ya está registrado', 409);
    }
    const cliente = await clienteRepository.create(data);
    return { cliente };
  }

  async actualizar(id, data) {
    const duplicado = await clienteRepository.findByDocumento(data.documento, id);
    if (duplicado) {
      throw new AppError('El documento ya está registrado', 409);
    }
    const cliente = await clienteRepository.update(id, data);
    if (!cliente) {
      throw new AppError('Cliente no encontrado o inactivo', 404);
    }
    return { cliente };
  }

  async desactivar(id) {
    const result = await clienteRepository.desactivar(id);
    if (!result) {
      throw new AppError('Cliente no encontrado o ya desactivado', 404);
    }
    return { message: 'Cliente desactivado' };
  }
}

module.exports = new ClienteService();
