import { Response } from 'express';
import { HttpStatus, HttpStatusCode } from '../../constants/http-status.constant';

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  meta?: Record<string, unknown>;
}

export function sendSuccess<T>(
  res: Response,
  message: string,
  data?: T,
  statusCode: HttpStatusCode = HttpStatus.OK,
  meta?: Record<string, unknown>
): void {
  const response: ApiResponse<T> = {
    success: true,
    message,
    ...(data !== undefined && { data }),
    ...(meta !== undefined && { meta }),
  };

  res.status(statusCode).json(response);
}

export function sendError(
  res: Response,
  message: string,
  statusCode: HttpStatusCode = HttpStatus.INTERNAL_ERROR,
  code?: string,
  details?: unknown
): void {
  res.status(statusCode).json({
    success: false,
    error: {
      message,
      code: code ?? 'INTERNAL_SERVER_ERROR',
      details: details ?? null,
    },
  });
}
