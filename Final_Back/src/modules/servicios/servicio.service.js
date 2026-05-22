const servicioRepository = require('./servicio.repository');
const repuestoRepository = require('./repuesto.repository');
const bicicletaService = require('../bicicletas/bicicleta.service');
const CostoManoObra = require('../../domain/strategies/CostoManoObra');
const CostoRepuestos = require('../../domain/strategies/CostoRepuestos');
const DashboardLogger = require('../../domain/observers/DashboardLogger');
const NotificacionEstado = require('../../domain/observers/NotificacionEstado');
const AppError = require('../../utils/AppError');

class ServicioFacade {
  constructor(service) {
    this.service = service;
  }

  async registrarServicio(dto) {
    await bicicletaService.verificarActiva(dto.bicicletaId);
    return this.service.crearServicio(dto);
  }

  async cerrarServicio(id, estado) {
    return this.service.cambiarEstado(id, estado);
  }

  async agregarRepuesto(servicioId, repuestoDto) {
    return this.service.agregarRepuesto(servicioId, repuestoDto);
  }
}

class ServicioService {
  constructor() {
    this.costoManoObra = new CostoManoObra();
    this.costoRepuestos = new CostoRepuestos();
    this.observers = [new DashboardLogger(), new NotificacionEstado()];
    this.facade = new ServicioFacade(this);
  }

  calcularCostoTotal(servicioData) {
    const manoObra = this.costoManoObra.calcular(servicioData);
    const repuestos = this.costoRepuestos.calcular(servicioData);
    return {
      costoManoObra: manoObra,
      costoRepuestos: repuestos,
      costoTotal: manoObra + repuestos,
    };
  }

  async recalcularConRepuestos(servicio) {
    const repuestos = await repuestoRepository.findByServicioId(servicio.id);
    const costos = this.calcularCostoTotal({
      costoManoObra: servicio.costoManoObra,
      tiempoHoras: 1,
      repuestos,
    });
    return servicioRepository.updateCostos(servicio.id, {
      costoRepuestos: costos.costoRepuestos,
      costoTotal: costos.costoTotal,
    });
  }

  notificarObservers(servicio, estadoAnterior, estadoNuevo) {
    for (const observer of this.observers) {
      observer.actualizar(servicio, estadoAnterior, estadoNuevo);
    }
  }

  async listarPorBicicleta(bicicletaId, query) {
    await bicicletaService.verificarActiva(bicicletaId);
    const data = await servicioRepository.findByBicicletaId(bicicletaId, {
      desde: query.desde || null,
      hasta: query.hasta || null,
    });
    return { data };
  }

  async crearServicio(dto) {
    const costos = this.calcularCostoTotal({
      costoManoObra: dto.costoManoObra,
      tiempoHoras: 1,
      repuestos: [],
    });
    const servicio = await servicioRepository.create({
      bicicletaId: dto.bicicletaId,
      tipoServicio: dto.tipoServicio,
      costoManoObra: dto.costoManoObra,
      descripcion: dto.descripcion,
      costoTotal: costos.costoTotal,
    });
    return { servicio };
  }

  async agregarRepuesto(servicioId, repuestoDto) {
    const servicio = await servicioRepository.findById(servicioId);
    if (!servicio) {
      throw new AppError('Servicio no encontrado', 404);
    }
    const repuesto = await repuestoRepository.create({
      servicioId,
      ...repuestoDto,
    });
    const actualizado = await servicioRepository.recalcularCostosDesdeRepuestos(servicioId);
    return { repuesto, costoTotal: actualizado.costoTotal };
  }

  async cambiarEstado(id, estado) {
    const actual = await servicioRepository.findById(id);
    if (!actual) {
      throw new AppError('Servicio no encontrado', 404);
    }
    const estadoAnterior = actual.estado;
    const servicio = await servicioRepository.updateEstado(id, estado);
    this.notificarObservers(
      { ...servicio, clienteTelefono: actual.clienteTelefono },
      estadoAnterior,
      estado
    );
    return { servicio };
  }
}

const servicioService = new ServicioService();

module.exports = servicioService;
module.exports.ServicioFacade = ServicioFacade;
