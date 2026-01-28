import { z } from "zod";

const DEFAULT_JOB_TIMEOUT_MS = 300000;

export const NodeEnv = {
  production: "production",
  development: "development",
} as const;

export const validationSchema = z.object({
  NODE_ENV: z
    .enum([NodeEnv.development, NodeEnv.production])
    .default(NodeEnv.development),
  PORT: z.coerce.number().default(3000),
  SESSION_SECRET: z.string().optional(),
  DATABASE_URL: z.string().min(1),
  CORS_ORIGIN: z.string(),
  JOB_TIMEOUT_MS: z.coerce.number().default(DEFAULT_JOB_TIMEOUT_MS).optional(),

  JWT_SECRET: z.string().min(1),
  JWT_EXPIRY: z.string().min(1),
});

export type Environment = z.infer<typeof validationSchema>;
