import { CorsOptions } from 'cors';
import config from './index';
import { ForbiddenError } from '../common/errors';
import { COMMON_MESSAGES } from '../constants/messages';

const validateOrigin = (
  origin: string | undefined,
  callback: (err: Error | null, allow?: boolean) => void
): void => {
  if (!origin) {
    return callback(null, true);
  }

  const allowedOrigins = config.cors.origins;

  if (allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
    callback(null, true);
  } else {
    callback(new ForbiddenError(COMMON_MESSAGES.CORS_ORIGIN_NOT_ALLOWED));
  }
};

export const corsOptions: CorsOptions = {
  origin: validateOrigin,
  credentials: true,
};

export default corsOptions;
