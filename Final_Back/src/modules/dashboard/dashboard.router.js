const { Router } = require('express');
const { query } = require('express-validator');
const { authenticate } = require('../../middleware/auth');
const { requireRole } = require('../../middleware/role');
const { validate } = require('../../middleware/validate');
const { resumen, reportePdf } = require('./dashboard.controller');

const router = Router();

router.use(authenticate, requireRole('administrador'));

const periodoRules = [
  query('mes').isInt({ min: 1, max: 12 }),
  query('anio').isInt({ min: 2000, max: 2100 }),
];

router.get('/resumen', periodoRules, validate, resumen);
router.get('/reporte/pdf', periodoRules, validate, reportePdf);

module.exports = router;
