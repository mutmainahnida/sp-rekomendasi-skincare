// Zod-validated environment per the kana skill's infra/config convention
// (see SKILL/kana-monorepo-fullstack-typescript.md §2.4) — fails fast at
// startup with every missing/invalid var listed, instead of a late
// "ECONNREFUSED" once the db client tries to connect.

import { z } from "zod"

const envSchema = z.object({
  DATABASE_URL: z.string().min(1).default("mysql://root@127.0.0.1:3306/skincare_db"),
  PORT: z.coerce.number().int().positive().default(3001),
  WEB_ORIGIN: z.string().url().default("http://localhost:5173"),
})

function loadEnv() {
  const result = envSchema.safeParse(process.env)
  if (!result.success) {
    const issues = result.error.issues.map((issue) => `  - ${issue.path.join(".")}: ${issue.message}`).join("\n")
    throw new Error(`Invalid environment configuration:\n${issues}`)
  }
  return result.data
}

export const env = loadEnv()
