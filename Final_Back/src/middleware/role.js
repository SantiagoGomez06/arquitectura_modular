const AppError = require('../utils/AppError');

const requireRole = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.rol)) {
    return next(new AppError('No tienes permiso para esta acción', 403));
  }
  next();
};

module.exports = { requireRole };
