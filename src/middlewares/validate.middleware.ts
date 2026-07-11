import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';

type RequestSource = 'body' | 'query' | 'params';

/**
 * Validates request data against a Zod schema and replaces the target with parsed data.
 */
export const validate =
  (schema: ZodSchema, source: RequestSource = 'body') =>
  (req: Request, _res: Response, next: NextFunction): void => {
    req[source] = schema.parse(req[source]);
    next();
  };

export default validate;
