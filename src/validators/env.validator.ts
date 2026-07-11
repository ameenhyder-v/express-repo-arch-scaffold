import { z } from 'zod';

export const envSchema = z.object({
  PORT: z.coerce.number().default(5000),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  CORS_ORIGIN: z.string().default('*'),
  SHUTDOWN_TIMEOUT_MS: z.coerce.number().default(10000),
  TRUST_PROXY: z.coerce.number().default(0),
  RATE_LIMIT_ENABLED: z
    .string()
    .default('true')
    .transform((val) => val === 'true'),
  RATE_LIMIT_WINDOW_MS: z.coerce.number().default(60_000),
  RATE_LIMIT_MAX: z.coerce.number().default(100),
});

export type EnvSchemaType = z.infer<typeof envSchema>;
