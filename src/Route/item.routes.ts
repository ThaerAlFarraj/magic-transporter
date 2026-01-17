import { Router } from 'express';
import { container } from 'tsyringe';
import { ItemController } from '../Controller/item.controller';

const router = Router();
const itemController = container.resolve(ItemController);

/**
 * @swagger
 * components:
 *   schemas:
 *     Item:
 *       type: object
 *       required:
 *         - name
 *         - weight
 *       properties:
 *         name:
 *           type: string
 *           description: Name of the Magic Item
 *         weight:
 *           type: number
 *           description: Weight of the item
 *         isLoaded:
 *           type: boolean
 *           description: Whether the item is currently loaded
 */

/**
 * @swagger
 * /api/items:
 *   post:
 *     summary: Create a new Magic Item
 *     tags: [Items]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - weight
 *             properties:
 *               name:
 *                 type: string
 *               weight:
 *                 type: number
 *     responses:
 *       201:
 *         description: Item created successfully
 *       400:
 *         description: Invalid input
 */
router.post('/', itemController.createItem);

/**
 * @swagger
 * /api/items:
 *   get:
 *     summary: Get all Magic Items
 *     tags: [Items]
 *     responses:
 *       200:
 *         description: List of all items
 */
router.get('/', itemController.getAllItems);

/**
 * @swagger
 * /api/items/available:
 *   get:
 *     summary: Get all available (not loaded) items
 *     tags: [Items]
 *     responses:
 *       200:
 *         description: List of available items
 */
router.get('/available', itemController.getAvailableItems);

/**
 * @swagger
 * /api/items/{id}:
 *   get:
 *     summary: Get a Magic Item by ID
 *     tags: [Items]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Item details
 *       404:
 *         description: Item not found
 */
router.get('/:id', itemController.getItemById);

export default router;