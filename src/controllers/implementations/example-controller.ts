import { Request, Response } from 'express';
import { inject, injectable } from 'inversify';
import { sendSuccess } from '../../common/http/api-response.util';
import { EXAMPLE_MESSAGES } from '../../constants/messages';
import TYPES from '../../constants/types';
import type IExampleService from '../../services/interfaces/example-service.interface';
import IExampleController from '../interfaces/example-controller.interface';

@injectable()
export default class ExampleController implements IExampleController {
  constructor(@inject(TYPES.IExampleService) private readonly exampleService: IExampleService) {}

  async getExample(_req: Request, res: Response): Promise<void> {
    const data = await this.exampleService.getExample();
    sendSuccess(res, EXAMPLE_MESSAGES.FETCHED, data);
  }
}
