const { Router } = require('express');
const { body, param } = require('express-validator');
const { authenticate } = require('../../middleware/auth');
const { validate } = require('../../middleware/validate');
const { listarPorCliente, obtener, crear, actualizar } = require('./bicicleta.controller');

const TIPOS_BICICLETA = ['montaña', 'ruta', 'urbana', 'bmx', 'electrica', 'otra'];

const router = Router();

router.use(authenticate);

const bicicletaBodyRules = [
  body('marca').trim().isLength({ min: 2, max: 80 }),
  body('modelo').trim().isLength({ min: 2, max: 80 }),
  body('tipo').isIn(TIPOS_BICICLETA),
];

router.get(
  '/clientes/:clienteId/bicicletas',
  [param('clienteId').isUUID()],
  validate,
  listarPorCliente
);

router.get(
  '/bicicletas/:id',
  [param('id').isUUID()],
  validate,
  obtener
);

router.post(
  '/bicicletas',
  [
    body('clienteId').isUUID(),
    ...bicicletaBodyRules,
  ],
  validate,
  crear
);

router.put(
  '/bicicletas/:id',
  [param('id').isUUID(), ...bicicletaBodyRules],
  validate,
  actualizar
);

module.exports = router;
