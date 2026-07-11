import { injectable } from 'inversify';
import IHealthService, { HealthCheckResult } from '../interfaces/health-service.interface';

@injectable()
export default class HealthService implements IHealthService {
  async checkHealth(): Promise<HealthCheckResult> {
    return {
      healthy: true,
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    };
  }
}
