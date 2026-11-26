import { eq } from "drizzle-orm"
import { db } from "@/db"
import { users } from "@/db/schema"

export const getUsers = async () => {
  return db.query.users.findMany({
    orderBy: users.name,
  })
}

export const getUserWithBlogs = async (username: string) => {
  return db.query.users.findFirst({
    where: eq(users.username, username),
    with: { blogs: true },
  })
}

export const getUserByToken = async (token: string) => {
  return db.query.users.findFirst({
    where: eq(users.token, token),
  })
}

export const setUserToken = async (userId: number, token: string) => {
  await db.update(users).set({ token }).where(eq(users.id, userId))
}

export const createUser = async (
  username: string,
  name: string,
  passwordHash: string,
) => {
  const [user] = await db
    .insert(users)
    .values({ username, name, passwordHash })
    .returning({ id: users.id, username: users.username, name: users.name })
  return user
}
