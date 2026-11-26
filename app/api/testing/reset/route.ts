import { NextResponse } from "next/server"
import { revalidatePath } from "next/cache"
import { db } from "@/db"
import { blogs, readingList, users } from "@/db/schema"

export const DELETE = async () => {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { error: "This endpoint is not available in production" },
      { status: 403 },
    )
  }

  // primero las tablas que apuntan a otras
  await db.delete(readingList)
  await db.delete(blogs)
  await db.delete(users)

  revalidatePath("/", "layout")
  return new NextResponse(null, { status: 204 })
}
