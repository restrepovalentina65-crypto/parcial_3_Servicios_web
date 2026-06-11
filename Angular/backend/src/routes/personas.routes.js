const { Router } = require('express');
const personasCtrl = require('../controllers/personas.controller');

const router = Router();

// Rutas de personas
router.get('/personas', personasCtrl.getAll);
router.get('/personas/:id', personasCtrl.getById);
router.post('/personas', personasCtrl.create);
router.put('/personas/:id', personasCtrl.update);
router.delete('/personas/:id', personasCtrl.delete);

// Nueva ruta para obtener el catálogo de vendedores
router.get('/persona/vendedores', personasCtrl.getVendedores);

module.exports = router;
