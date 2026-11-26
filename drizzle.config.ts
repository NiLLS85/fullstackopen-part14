import { defineConfig } from "drizzle-kit"
import * as dotenv from "dotenv"

// Load .env.test in test environment, otherwise .env.local
// (also in CI: in GitHub Actions NODE_ENV is not set when drizzle-kit push runs,
// so without process.env.CI the database URL from .env.test would not be found)
const envFile =
  process.env.NODE_ENV === "test" || process.env.CI ? ".env.test" : ".env.local"
dotenv.config({ path: envFile })

export default defineConfig({
  schema: "./db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
})
