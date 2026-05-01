import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { config as loadDotenv } from 'dotenv';
import { z } from 'zod';

const moduleDir = dirname(fileURLToPath(import.meta.url));
const apiRoot = resolve(moduleDir, '..');
const workspaceRoot = resolve(apiRoot, '..', '..');

const envFiles = [
  join(apiRoot, '.env.local'),
  join(workspaceRoot, '.env.local'),
  join(apiRoot, '.env'),
  join(workspaceRoot, '.env'),
];

for (const envPath of envFiles) {
  if (!existsSync(envPath)) {
    continue;
  }

  // Do not override shell-provided environment variables.
  loadDotenv({ path: envPath, override: false });
}

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  DATABASE_URL: z.string().optional(),
  JWT_SECRET: z.string().min(16).default('development-secret-change-me'),
  GEMINI_API_KEY: z.string().optional(),
  GEMINI_API_KEYS: z.string().optional(),
  GEMINI_TIMEOUT_MS: z.coerce.number().positive().default(45000),
  GEMINI_MAX_ATTEMPTS: z.coerce.number().int().min(1).max(5).default(2),
  GEMINI_RETRY_BASE_MS: z.coerce.number().int().positive().default(300),
  GEMINI_CHUNK_CONCURRENCY: z.coerce.number().int().min(1).max(4).default(2),
  REDIS_URL: z.string().optional(),
  API_PORT: z.coerce.number().default(4000),
  WEB_ORIGIN: z.string().default('http://localhost:3000'),
});

export const env = envSchema.parse(process.env);
