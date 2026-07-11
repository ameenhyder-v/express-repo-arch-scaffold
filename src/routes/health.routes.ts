import { Router } from 'express';
import { APP_ROUTES } from '../constants';
import asyncHandler from '../middlewares/async.middleware';
import container from '../config/inversify.config';
import TYPES from '../constants/types';
import IHealthController from '../controllers/interfaces/health-controller.interface';

const router = Router();
const healthController = container.get<IHealthController>(TYPES.IHealthController);

/**
 * @openapi
 * /api/health:
 *   get:
 *     summary: System Health Check
 *     tags:
 *       - System
 *     security: []
 *     responses:
 *       200:
 *         description: Server is running and healthy
 */
router.get(
  APP_ROUTES.HEALTH_CHECK,
  asyncHandler((req, res) => healthController.check(req, res))
);

export default router;
