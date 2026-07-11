import dotenv from 'dotenv';
import { envSchema } from '../validators';

dotenv.config();

const parseEnv = () => {
  const result = envSchema.safeParse(process.env);

  if (!result.success) {
    console.error('❌ Invalid environment variables:');
    console.error(JSON.stringify(result.error.format(), null, 2));
    process.exit(1);
  }

  const data = result.data;
  return {
    server: {
      port: data.PORT,
      env: data.NODE_ENV,
      shutdownTimeoutMs: data.SHUTDOWN_TIMEOUT_MS,
      trustProxy: data.TRUST_PROXY,
    },
    cors: {
      origins: data.CORS_ORIGIN.split(',').map((o) => o.trim()),
    },
    rateLimit: {
      enabled: data.RATE_LIMIT_ENABLED,
      windowMs: data.RATE_LIMIT_WINDOW_MS,
      max: data.RATE_LIMIT_MAX,
    },
  };
};

export const config = parseEnv();
export default config;
