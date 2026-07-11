import { Router } from 'express';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from '../config/swagger.config';
import { APP_ROUTES } from '../constants';
import healthRouter from './health.routes';
import exampleRouter from './example.routes';

const router = Router();

router.use(APP_ROUTES.SWAGGER_DOCS, swaggerUi.serve, swaggerUi.setup(swaggerSpec));
router.use(healthRouter);
router.use(exampleRouter);

export default router;
