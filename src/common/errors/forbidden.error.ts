import { ERROR_CODES } from '../../constants/error-codes.constant';
import { HttpStatus } from '../../constants/http-status.constant';
import { COMMON_MESSAGES } from '../../constants/messages';
import { BaseError } from './base-error.error';

export class ForbiddenError extends BaseError {
  constructor(message: string = COMMON_MESSAGES.FORBIDDEN, details?: unknown) {
    super(message, HttpStatus.FORBIDDEN, ERROR_CODES.FORBIDDEN, details);
  }
}
