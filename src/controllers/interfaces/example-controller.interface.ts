import { Request, Response } from 'express';

export default interface IExampleController {
  getExample(req: Request, res: Response): Promise<void>;
}
