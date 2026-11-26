import { desc, eq, ilike, sql } from "drizzle-orm"
import { db } from "@/db"
import { blogs, readingList } from "@/db/schema"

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

export const addBlog = async (
  title: string,
  author: string,
  url: string,
  userId: number,
) => {
  const [blog] = await db
    .insert(blogs)
    .values({ title, author, url, userId })
    .returning({ id: blogs.id })

  // el blog que añade un usuario va también a su lista de lectura
  await db.insert(readingList).values({ userId, blogId: blog.id })
  return blog
}

export const likeBlog = async (id: number) => {
  await db
    .update(blogs)
    .set({ likes: sql`${blogs.likes} + 1` })
    .where(eq(blogs.id, id))
}
