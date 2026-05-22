const { Router } = require('express');
const rateLimit = require('express-rate-limit');
const { body } = require('express-validator');
const { login } = require('./auth.controller');
const { validate } = require('../../middleware/validate');

const router = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { message: 'Demasiados intentos de inicio de sesión. Intenta más tarde.' },
  standardHeaders: true,
  legacyHeaders: false,
});

router.post(
  '/login',
  loginLimiter,
  [
    body('email').isEmail().withMessage('Email inválido'),
    body('password').notEmpty().withMessage('Contraseña requerida'),
  ],
  validate,
  login
);

module.exports = router;
