import { RequestHandler } from 'express';
import config from '../config';
import createGlobalRateLimiter from '../config/rate-limit.config';

const noopRateLimiter: RequestHandler = (_req, _res, next) => next();

/**
 * Applies global IP-based rate limiting when RATE_LIMIT_ENABLED=true.
 * Uses req-guard-lite with the default in-memory store.
 */
export const rateLimitMiddleware: RequestHandler = config.rateLimit.enabled
  ? createGlobalRateLimiter()
  : noopRateLimiter;

export default rateLimitMiddleware;
