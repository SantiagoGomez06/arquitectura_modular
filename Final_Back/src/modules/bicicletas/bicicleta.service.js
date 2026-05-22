const bicicletaRepository = require('./bicicleta.repository');
const clienteRepository = require('../clientes/cliente.repository');
const AppError = require('../../utils/AppError');

class BicicletaService {
  async listarPorCliente(clienteId) {
    const cliente = await clienteRepository.findById(clienteId);
    if (!cliente) {
      throw new AppError('Cliente no encontrado', 404);
    }
    const data = await bicicletaRepository.findByClienteId(clienteId);
    return { data };
  }

  async obtener(id) {
    const bicicleta = await bicicletaRepository.findById(id);
    if (!bicicleta) {
      throw new AppError('Bicicleta no encontrada', 404);
    }
    return { bicicleta };
  }

  async crear(data) {
    const activo = await bicicletaRepository.clienteActivo(data.clienteId);
    if (!activo) {
      throw new AppError('Cliente no existe o está inactivo', 400);
    }
    const bicicleta = await bicicletaRepository.create(data);
    return { bicicleta };
  }

  async actualizar(id, data) {
    const bicicleta = await bicicletaRepository.update(id, data);
    if (!bicicleta) {
      throw new AppError('Bicicleta no encontrada', 404);
    }
    return { bicicleta };
  }

  async verificarActiva(bicicletaId) {
    const bicicleta = await bicicletaRepository.findById(bicicletaId);
    if (!bicicleta) {
      throw new AppError('Bicicleta no encontrada', 404);
    }
    if (!bicicleta.clienteActivo) {
      throw new AppError('El cliente de esta bicicleta está inactivo', 400);
    }
    return bicicleta;
  }
}

module.exports = new BicicletaService();
