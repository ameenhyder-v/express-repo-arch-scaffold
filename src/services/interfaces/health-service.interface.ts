export interface HealthCheckResult {
  healthy: boolean;
  timestamp: string;
  uptime: number;
}

export default interface IHealthService {
  checkHealth(): Promise<HealthCheckResult>;
}
