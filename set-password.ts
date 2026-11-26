// Utilidad de desarrollo: pone contraseña a un usuario que ya existe.
// Uso: npx tsx set-password.ts <username> <password>
import { config } from "dotenv"
config({ path: ".env.local", quiet: true })
import bcrypt from "bcryptjs"
import { eq } from "drizzle-orm"

async function setPassword(username: string, password: string) {
  const { db } = await import("./db")
  const { users } = await import("./db/schema")
  const hash = await bcrypt.hash(password, 10)
  await db
    .update(users)
    .set({ passwordHash: hash })
    .where(eq(users.username, username))
  console.log(`Password set for user: ${username}`)
}

const username = process.argv[2]
const password = process.argv[3]

if (!username || !password) {
  console.log("Usage: npx tsx set-password.ts <username> <password>")
  process.exit(1)
}

setPassword(username, password).then(() => process.exit(0))
