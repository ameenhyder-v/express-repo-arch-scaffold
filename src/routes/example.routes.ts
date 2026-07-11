import { Router } from 'express';
import { APP_ROUTES } from '../constants';
import asyncHandler from '../middlewares/async.middleware';
import container from '../config/inversify.config';
import TYPES from '../constants/types';
import IExampleController from '../controllers/interfaces/example-controller.interface';

const router = Router();
const exampleController = container.get<IExampleController>(TYPES.IExampleController);

/**
 * @openapi
 * /api/example:
 *   get:
 *     summary: Example scaffold endpoint
 *     description: Demonstrates the full repository-based request flow without a database.
 *     tags:
 *       - Example
 *     security: []
 *     responses:
 *       200:
 *         description: Example resource returned successfully
 */
router.get(
  APP_ROUTES.EXAMPLE,
  asyncHandler((req, res) => exampleController.getExample(req, res))
);

export default router;
