import { Request, Response } from 'express';

export default interface IHealthController {
  check(req: Request, res: Response): Promise<void>;
}
