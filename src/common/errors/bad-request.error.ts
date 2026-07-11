import { ERROR_CODES } from '../../constants/error-codes.constant';
import { HttpStatus } from '../../constants/http-status.constant';
import { COMMON_MESSAGES } from '../../constants/messages';
import { BaseError } from './base-error.error';

export class BadRequestError extends BaseError {
  constructor(message: string = COMMON_MESSAGES.BAD_REQUEST, details?: unknown) {
    super(message, HttpStatus.BAD_REQUEST, ERROR_CODES.BAD_REQUEST, details);
  }
}
