import { drizzle as drizzleNeon, NeonHttpDatabase } from "drizzle-orm/neon-http"
import { drizzle as drizzlePostgres } from "drizzle-orm/postgres-js"
import postgres from "postgres"
import * as schema from "./schema"

const url = process.env.DATABASE_URL ?? ""

// En Vercel (y en las pruebas de GitHub) la base de datos es Neon y se usa su
// driver por HTTP, como en el material. En local se usa un PostgreSQL normal
// (por ejemplo en Docker) con el driver postgres.
const useNeon = url.includes("neon.tech")

export const db: NeonHttpDatabase<typeof schema> = useNeon
  ? drizzleNeon(url, { schema })
  : (drizzlePostgres(postgres(url), { schema }) as unknown as NeonHttpDatabase<
      typeof schema
    >)
