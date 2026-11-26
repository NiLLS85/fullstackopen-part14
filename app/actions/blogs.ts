"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { addBlog, likeBlog } from "../services/blogs"
import { getCurrentUser } from "../services/session"

export type BlogFormState = {
  success?: boolean
  errors: {
    title?: string
    author?: string
    url?: string
  }
  values?: {
    title: string
    author: string
    url: string
  }
}

const MIN_LENGTH = 5

export const createBlog = async (
  prevState: BlogFormState,
  formData: FormData,
): Promise<BlogFormState> => {
  const user = await getCurrentUser()
  if (!user) {
    redirect("/login")
  }

  const title = ((formData.get("title") as string) ?? "").trim()
  const author = ((formData.get("author") as string) ?? "").trim()
  const url = ((formData.get("url") as string) ?? "").trim()

  const errors: BlogFormState["errors"] = {}
  if (title.length < MIN_LENGTH) {
    errors.title = `Title must be at least ${MIN_LENGTH} characters long`
  }
  if (author.length < MIN_LENGTH) {
    errors.author = `Author must be at least ${MIN_LENGTH} characters long`
  }
  if (url.length < MIN_LENGTH) {
    errors.url = `URL must be at least ${MIN_LENGTH} characters long`
  }

  if (Object.keys(errors).length > 0) {
    return { errors, values: { title, author, url } }
  }

  await addBlog(title, author, url, user.id)

  revalidatePath("/blogs")
  revalidatePath("/users", "layout")
  // la navegación la hace el cliente para poder enseñar la notificación
  return { success: true, errors: {} }
}

export const likeBlogAction = async (formData: FormData) => {
  const id = Number(formData.get("id"))
  await likeBlog(id)

  revalidatePath(`/blogs/${id}`)
  revalidatePath("/blogs")
}
