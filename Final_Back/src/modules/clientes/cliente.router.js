const { Router } = require('express');
const { body, param, query } = require('express-validator');
const { authenticate } = require('../../middleware/auth');
const { validate } = require('../../middleware/validate');
const {
  listar,
  obtener,
  crear,
  actualizar,
  desactivar,
} = require('./cliente.controller');

const router = Router();

router.use(authenticate);

const clienteBodyRules = [
  body('nombre').trim().isLength({ min: 2, max: 100 }).withMessage('Nombre entre 2 y 100 caracteres'),
  body('telefono').trim().isLength({ min: 7, max: 15 }).withMessage('Teléfono entre 7 y 15 caracteres'),
  body('documento').trim().isLength({ min: 5, max: 20 }).withMessage('Documento entre 5 y 20 caracteres'),
];

router.get(
  '/',
  [
    query('page').optional().isInt({ min: 1 }),
    query('limit').optional().isInt({ min: 1, max: 100 }),
    query('search').optional().isString(),
  ],
  validate,
  listar
);

router.get('/:id', [param('id').isUUID()], validate, obtener);

router.post('/', clienteBodyRules, validate, crear);

router.put('/:id', [param('id').isUUID(), ...clienteBodyRules], validate, actualizar);

router.patch('/:id/desactivar', [param('id').isUUID()], validate, desactivar);

module.exports = router;
