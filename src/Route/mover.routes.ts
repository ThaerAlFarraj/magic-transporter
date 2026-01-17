import { Router } from 'express';
import { container } from 'tsyringe';
import { MoverController } from '../Controller/mover.controller';

const router = Router();
const moverController = container.resolve(MoverController);

/**
 * @swagger
 * components:
 *   schemas:
 *     Mover:
 *       type: object
 *       required:
 *         - name
 *         - weightLimit
 *       properties:
 *         name:
 *           type: string
 *           description: Name of the Magic Mover
 *         weightLimit:
 *           type: number
 *           description: Maximum weight the mover can carry
 *         questState:
 *           type: string
 *           enum: [resting, loading, on-mission]
 *           description: Current state of the mover
 *         currentLoad:
 *           type: number
 *           description: Current weight being carried
 *         missionsCompleted:
 *           type: number
 *           description: Total missions completed
 */

/**
 * @swagger
 * /api/movers:
 *   post:
 *     summary: Create a new Magic Mover
 *     tags: [Movers]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - weightLimit
 *             properties:
 *               name:
 *                 type: string
 *               weightLimit:
 *                 type: number
 *     responses:
 *       201:
 *         description: Mover created successfully
 *       400:
 *         description: Invalid input
 */
router.post('/createmover', moverController.createMover);

/**
 * @swagger
 * /api/movers:
 *   get:
 *     summary: Get all Magic Movers
 *     tags: [Movers]
 *     responses:
 *       200:
 *         description: List of all movers
 */
router.get('/', moverController.getAllMovers);

/**
 * @swagger
 * /api/movers/top-performers:
 *   get:
 *     summary: Get top performing movers by missions completed
 *     tags: [Movers]
 *     responses:
 *       200:
 *         description: List of movers sorted by missions completed
 */
router.get('/top-performers', moverController.getTopPerformers);

/**
 * @swagger
 * /api/movers/{id}:
 *   get:
 *     summary: Get a Magic Mover by ID
 *     tags: [Movers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Mover details
 *       404:
 *         description: Mover not found
 */
router.get('/:id', moverController.getMoverById);

/**
 * @swagger
 * /api/movers/{id}/load:
 *   post:
 *     summary: Load items onto a Magic Mover
 *     tags: [Movers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - itemIds
 *             properties:
 *               itemIds:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       200:
 *         description: Items loaded successfully
 *       400:
 *         description: Cannot load items
 */
router.post('/:id/load', moverController.loadItems);

/**
 * @swagger
 * /api/movers/{id}/start-mission:
 *   post:
 *     summary: Start a mission
 *     tags: [Movers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Mission started
 *       400:
 *         description: Cannot start mission
 */
router.post('/:id/start-mission', moverController.startMission);

/**
 * @swagger
 * /api/movers/{id}/end-mission:
 *   post:
 *     summary: End a mission and unload all items
 *     tags: [Movers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Mission ended
 *       400:
 *         description: Cannot end mission
 */
router.post('/:id/end-mission', moverController.endMission);

export default router;