import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import compression from 'compression';

import requestLogger from './middlewares/logger.middleware';
import rateLimitMiddleware from './middlewares/rate-limit.middleware';
import errorHandler from './middlewares/error.middleware';
import { NotFoundError } from './common/errors';
import router from './routes';
import corsOptions from './config/cors.config';
import config from './config';
import { APP_LIMITS, COMMON_MESSAGES } from './constants';

const app = express();

if (config.server.trustProxy > 0) {
  app.set('trust proxy', config.server.trustProxy);
}

app.use(helmet());
app.use(cors(corsOptions));
app.use(requestLogger);
app.use(rateLimitMiddleware);
app.use(express.json({ limit: APP_LIMITS.BODY_PARSER_JSON_LIMIT }));
app.use(express.urlencoded({ extended: true, limit: APP_LIMITS.BODY_PARSER_URLENCODED_LIMIT }));
app.use(cookieParser());
app.use(compression());

app.use(router);

app.use((req: Request, res: Response, next: NextFunction) => {
  next(new NotFoundError(COMMON_MESSAGES.ROUTE_NOT_FOUND.replace('{url}', req.originalUrl)));
});

app.use(errorHandler);

export default app;
