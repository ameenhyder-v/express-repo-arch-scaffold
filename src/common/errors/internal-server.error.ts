import { ERROR_CODES } from '../../constants/error-codes.constant';
import { HttpStatus } from '../../constants/http-status.constant';
import { COMMON_MESSAGES } from '../../constants/messages';
import { BaseError } from './base-error.error';

export class InternalServerError extends BaseError {
  constructor(message: string = COMMON_MESSAGES.INTERNAL_SERVER_ERROR, details?: unknown) {
    super(message, HttpStatus.INTERNAL_ERROR, ERROR_CODES.INTERNAL_ERROR, details);
  }
}
