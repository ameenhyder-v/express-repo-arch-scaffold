import { ERROR_CODES } from '../../constants/error-codes.constant';
import { HttpStatus } from '../../constants/http-status.constant';
import { COMMON_MESSAGES } from '../../constants/messages';
import { BaseError } from './base-error.error';

export class ConflictError extends BaseError {
  constructor(message: string = COMMON_MESSAGES.CONFLICT, details?: unknown) {
    super(message, HttpStatus.CONFLICT, ERROR_CODES.CONFLICT, details);
  }
}
