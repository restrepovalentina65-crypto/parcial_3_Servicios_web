const { Router } = require('express');
const personasCtrl = require('../controllers/personas.controller');

const router = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Persona:
 *       type: object
 *       properties:
 *         Id:
 *           type: integer
 *           description: El ID autogenerado de la persona
 *         Nombre:
 *           type: string
 *           description: El nombre de la persona
 *         Apellido:
 *           type: string
 *           description: El apellido de la persona
 *         Edad:
 *           type: integer
 *           description: La edad de la persona
 *         Correo:
 *           type: string
 *           description: El correo electrónico de la persona
 *         VendedorId:
 *           type: integer
 *           description: El ID del vendedor asociado (opcional)
 *         VendedorNombre:
 *           type: string
 *           description: El nombre del vendedor asociado (retornado en listas y búsquedas)
 *       required:
 *         - Nombre
 *         - Apellido
 *         - Edad
 *         - Correo
 *       example:
 *         Nombre: Juan
 *         Apellido: Perez
 *         Edad: 30
 *         Correo: juan.perez@example.com
 *         VendedorId: 1
 */

/**
 * @swagger
 * /api/personas:
 *   get:
 *     summary: Obtiene la lista de todas las personas
 *     tags: [Personas]
 *     responses:
 *       200:
 *         description: Lista de personas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Persona'
 */
router.get('/personas', personasCtrl.getAll);

/**
 * @swagger
 * /api/personas/{id}:
 *   get:
 *     summary: Obtiene una persona por su Id
 *     tags: [Personas]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: El Id de la persona
 *     responses:
 *       200:
 *         description: La persona encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Persona'
 *       404:
 *         description: Persona no encontrada
 */
router.get('/personas/:id', personasCtrl.getById);

/**
 * @swagger
 * /api/personas:
 *   post:
 *     summary: Crea una nueva persona
 *     tags: [Personas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - Nombre
 *               - Apellido
 *               - Edad
 *               - Correo
 *             properties:
 *               Nombre:
 *                 type: string
 *               Apellido:
 *                 type: string
 *               Edad:
 *                 type: integer
 *               Correo:
 *                 type: string
 *               VendedorId:
 *                 type: integer
 *                 description: ID del vendedor a asignar (opcional)
 *     responses:
 *       201:
 *         description: Persona creada exitosamente
 */
router.post('/personas', personasCtrl.create);

/**
 * @swagger
 * /api/personas/{id}:
 *   put:
 *     summary: Actualiza una persona existente
 *     tags: [Personas]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: El Id de la persona a actualizar
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - Nombre
 *               - Apellido
 *               - Edad
 *               - Correo
 *             properties:
 *               Nombre:
 *                 type: string
 *               Apellido:
 *                 type: string
 *               Edad:
 *                 type: integer
 *               Correo:
 *                 type: string
 *               VendedorId:
 *                 type: integer
 *                 description: ID del nuevo vendedor a asignar (opcional, null para desasignar)
 *     responses:
 *       200:
 *         description: Persona actualizada correctamente
 *       404:
 *         description: Persona no encontrada
 */
router.put('/personas/:id', personasCtrl.update);

/**
 * @swagger
 * /api/personas/{id}:
 *   delete:
 *     summary: Elimina una persona por su Id
 *     tags: [Personas]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: El Id de la persona a eliminar
 *     responses:
 *       200:
 *         description: Persona eliminada correctamente
 *       404:
 *         description: Persona no encontrada
 */
router.delete('/personas/:id', personasCtrl.delete);

/**
 * @swagger
 * /api/persona/vendedores:
 *   get:
 *     summary: Obtiene la lista de todos los vendedores
 *     tags: [Vendedores]
 *     responses:
 *       200:
 *         description: Lista de vendedores
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   Id:
 *                     type: integer
 *                   Nombre:
 *                     type: string
 */
router.get('/persona/vendedores', personasCtrl.getVendedores);

module.exports = router;
