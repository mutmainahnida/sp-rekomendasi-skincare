import { defineConfig } from "drizzle-kit"
import { env } from "./src/infrastructure/config/env"

export default defineConfig({
  dialect: "mysql",
  schema: "./src/infrastructure/db/schema.ts",
  out: "./drizzle",
  dbCredentials: { url: env.DATABASE_URL },
})
