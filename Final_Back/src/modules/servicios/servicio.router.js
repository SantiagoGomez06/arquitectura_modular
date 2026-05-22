const { Router } = require('express');
const { body, param, query } = require('express-validator');
const { authenticate } = require('../../middleware/auth');
const { validate } = require('../../middleware/validate');
const {
  listarPorBicicleta,
  crear,
  agregarRepuesto,
  cambiarEstado,
} = require('./servicio.controller');

const ESTADOS = ['pendiente', 'en_proceso', 'finalizado'];

const router = Router();

router.use(authenticate);

router.get(
  '/bicicletas/:bicicletaId/servicios',
  [
    param('bicicletaId').isUUID(),
    query('desde').optional().isISO8601(),
    query('hasta').optional().isISO8601(),
  ],
  validate,
  listarPorBicicleta
);

router.post(
  '/servicios',
  [
    body('bicicletaId').isUUID(),
    body('tipoServicio').trim().notEmpty(),
    body('costoManoObra').isFloat({ min: 0 }),
    body('descripcion').optional().isString(),
  ],
  validate,
  crear
);

router.post(
  '/servicios/:id/repuestos',
  [
    param('id').isUUID(),
    body('nombre').trim().notEmpty(),
    body('precio').isFloat({ gt: 0 }),
    body('cantidad').isInt({ gt: 0 }),
  ],
  validate,
  agregarRepuesto
);

router.patch(
  '/servicios/:id/estado',
  [param('id').isUUID(), body('estado').isIn(ESTADOS)],
  validate,
  cambiarEstado
);

module.exports = router;
