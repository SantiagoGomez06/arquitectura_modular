require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');

const authRouter = require('./modules/auth/auth.router');
const clienteRouter = require('./modules/clientes/cliente.router');
const bicicletaRouter = require('./modules/bicicletas/bicicleta.router');
const servicioRouter = require('./modules/servicios/servicio.router');
const dashboardRouter = require('./modules/dashboard/dashboard.router');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
  })
);
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/auth', authRouter);
app.use('/api/clientes', clienteRouter);
app.use('/api', bicicletaRouter);
app.use('/api', servicioRouter);
app.use('/api/dashboard', dashboardRouter);

app.use(errorHandler);

module.exports = app;
