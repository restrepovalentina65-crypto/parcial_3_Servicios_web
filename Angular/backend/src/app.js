const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const personasRoutes = require('./routes/personas.routes');

const app = express();

// Middlewares
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Rutas
app.use('/api', personasRoutes);

module.exports = app;
