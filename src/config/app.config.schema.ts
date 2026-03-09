import { z } from 'zod';

export const AppConfigSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),
  PORT: z.coerce.number().default(3000),
  MONGO_DB: z.url(),
  PAGE_DEFAULT_LIMIT: z.coerce.number().default(5),
});
