import { rateLimit } from 'req-guard-lite';
import config from './index';
import { HttpStatus } from '../constants/http-status.constant';
import { RATE_LIMIT_MESSAGES } from '../constants/messages';

/**
 * Global rate limiter using req-guard-lite (in-memory store by default).
 * @see https://www.npmjs.com/package/req-guard-lite
 */
export const createGlobalRateLimiter = () =>
  rateLimit({
    windowMs: config.rateLimit.windowMs,
    max: config.rateLimit.max,
    message: RATE_LIMIT_MESSAGES.TOO_MANY_REQUESTS,
    statusCode: HttpStatus.TOO_MANY_REQUESTS,
  });

export default createGlobalRateLimiter;
