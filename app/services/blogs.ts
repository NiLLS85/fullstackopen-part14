import { desc, eq, ilike, sql } from "drizzle-orm"
import { db } from "../../db"
import { blogs } from "../../db/schema"

export const getBlogs = async (filter?: string) => {
  return db.query.blogs.findMany({
    where: filter ? ilike(blogs.title, `%${filter}%`) : undefined,
    orderBy: [desc(blogs.likes), blogs.id],
  })
}

export const getBlogById = async (id: number) => {
  return db.query.blogs.findFirst({
    where: eq(blogs.id, id),
  })
}

export const addBlog = async (title: string, author: string, url: string) => {
  // hasta que haya login, el blog se asigna a un usuario cualquiera
  const user = await db.query.users.findFirst({
    orderBy: sql`RANDOM()`,
  })
  if (!user) {
    throw new Error("There are no users in the database")
  }

  await db.insert(blogs).values({ title, author, url, userId: user.id })
}

export const likeBlog = async (id: number) => {
  await db
    .update(blogs)
    .set({ likes: sql`${blogs.likes} + 1` })
    .where(eq(blogs.id, id))
}
