const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const swaggerUI = require('swagger-ui-express');
const swaggerJsDoc = require('swagger-jsdoc');
const personasRoutes = require('./routes/personas.routes');

const app = express();

// Configuracion Swagger
const swaggerSpec = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Personas API',
      version: '1.0.0',
      description: 'API REST para gestionar Personas',
    },
    servers: [
      {
        url: 'http://localhost:3000',
      },
    ],
  },
  apis: ['./src/routes/*.js'],
};

// Middlewares
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Documentación
app.use('/api-docs', swaggerUI.serve, swaggerUI.setup(swaggerJsDoc(swaggerSpec)));

// Rutas
app.use('/api', personasRoutes);

module.exports = app;
