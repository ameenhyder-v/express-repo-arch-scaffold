import { ERROR_CODES } from '../../constants/error-codes.constant';
import { HttpStatus } from '../../constants/http-status.constant';
import { COMMON_MESSAGES } from '../../constants/messages';
import { BaseError } from './base-error.error';

export class UnauthorizedError extends BaseError {
  constructor(message: string = COMMON_MESSAGES.UNAUTHORIZED, details?: unknown) {
    super(message, HttpStatus.UNAUTHORIZED, ERROR_CODES.UNAUTHORIZED, details);
  }
}
