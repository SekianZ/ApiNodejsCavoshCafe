const express = require('express');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const apiRouter = require('./routes'); // index de rutas

const app = express();

// Seguridad y utilidades
app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// Rate limit (ajústalo según tu caso)
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

// Rutas de la API
app.use('/api', apiRouter);

// 404 JSON
app.use((req, res, next) => {
  res.status(404).json({ error: 'Not Found', path: req.originalUrl });
});

// Manejo de errores centralizado
app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({
    error: err.name || 'Error',
    message: err.message || 'Internal Server Error',
    stack: req.app.get('env') === 'development' ? err.stack : undefined
  });
});

module.exports = app;