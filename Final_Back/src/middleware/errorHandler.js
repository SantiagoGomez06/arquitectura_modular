const AppError = require('../utils/AppError');

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  console.error(err);

  const statusCode = err.statusCode || 500;
  const isDev = process.env.NODE_ENV !== 'production';

  const body = {
    message: err.isOperational ? err.message : 'Error interno del servidor',
  };

  if (isDev && err.stack) {
    body.stack = err.stack;
  }

  res.status(statusCode).json(body);
};

module.exports = errorHandler;
