import { ERROR_CODES } from '../../constants/error-codes.constant';
import { HttpStatus } from '../../constants/http-status.constant';
import { COMMON_MESSAGES } from '../../constants/messages';
import { BaseError } from './base-error.error';

export class NotFoundError extends BaseError {
  constructor(message: string = COMMON_MESSAGES.NOT_FOUND, details?: unknown) {
    super(message, HttpStatus.NOT_FOUND, ERROR_CODES.NOT_FOUND, details);
  }
}
