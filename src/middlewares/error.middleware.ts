import { Request, Response, NextFunction, ErrorRequestHandler } from 'express';
import { ZodError } from 'zod';
import { BaseError } from '../common/errors';
import { sendError } from '../common/http/api-response.util';
import { COMMON_MESSAGES } from '../constants/messages';
import { HttpStatus, HttpStatusCode } from '../constants/http-status.constant';
import config from '../config';
import logger from '../utils/logger';

export const errorHandler: ErrorRequestHandler = (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  err: any,
  req: Request,
  res: Response,
  _next: NextFunction
): void => {
  logger.error(`${err?.name || 'Error'}: ${err?.message || err}`, {
    method: req.method,
    url: req.originalUrl,
    stack: err?.stack,
  });

  if (err instanceof BaseError) {
    sendError(res, err.message, err.statusCode as HttpStatusCode, err.code, err.details);
    return;
  }

  if (err instanceof ZodError) {
    const validationErrors: Record<string, string> = {};
    err.issues.forEach((issue) => {
      validationErrors[issue.path.join('.')] = issue.message;
    });
    sendError(
      res,
      COMMON_MESSAGES.VALIDATION_FAILED,
      HttpStatus.BAD_REQUEST,
      'VALIDATION_ERROR',
      validationErrors
    );
    return;
  }

  const message =
    config.server.env === 'production'
      ? COMMON_MESSAGES.INTERNAL_SERVER_ERROR
      : err?.message || COMMON_MESSAGES.INTERNAL_SERVER_ERROR;

  sendError(res, message, HttpStatus.INTERNAL_ERROR, 'INTERNAL_SERVER_ERROR');
};

export default errorHandler;
