import { Request, Response } from 'express';
import { inject, injectable } from 'inversify';
import { sendSuccess } from '../../common/http/api-response.util';
import { HEALTH_MESSAGES } from '../../constants/messages';
import TYPES from '../../constants/types';
import type IHealthService from '../../services/interfaces/health-service.interface';
import IHealthController from '../interfaces/health-controller.interface';

@injectable()
export default class HealthController implements IHealthController {
  constructor(@inject(TYPES.IHealthService) private readonly healthService: IHealthService) {}

  async check(_req: Request, res: Response): Promise<void> {
    const result = await this.healthService.checkHealth();
    sendSuccess(res, HEALTH_MESSAGES.HEALTH_CHECK, result);
  }
}
