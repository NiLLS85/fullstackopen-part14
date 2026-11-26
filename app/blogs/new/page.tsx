"use client"

import { useActionState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { createBlog, BlogFormState } from "../../actions/blogs"
import { useNotification } from "../../components/NotificationContext"
import FieldError from "../../components/FieldError"

const initialState: BlogFormState = { errors: {} }

const NewBlog = () => {
  const [state, formAction, pending] = useActionState(createBlog, initialState)
  const { showNotification } = useNotification()
  const router = useRouter()

  useEffect(() => {
    if (state.success) {
      showNotification("blog created")
      router.push("/blogs")
    }
  }, [state, showNotification, router])

  return (
    <div className="page max-w-xl">
      <h2 className="page-title">Create a new blog</h2>
      <form action={formAction} className="card space-y-4">
        <div>
          <label htmlFor="title" className="label">
            Title
          </label>
          <input
            id="title"
            type="text"
            name="title"
            defaultValue={state.values?.title}
            className="input"
          />
          <FieldError field="title" message={state.errors.title} />
        </div>
        <div>
          <label htmlFor="author" className="label">
            Author
          </label>
          <input
            id="author"
            type="text"
            name="author"
            defaultValue={state.values?.author}
            className="input"
          />
          <FieldError field="author" message={state.errors.author} />
        </div>
        <div>
          <label htmlFor="url" className="label">
            URL
          </label>
          <input
            id="url"
            type="text"
            name="url"
            defaultValue={state.values?.url}
            className="input"
          />
          <FieldError field="url" message={state.errors.url} />
        </div>
        <button
          type="submit"
          data-testid="create-blog-button"
          disabled={pending}
          className="btn-primary w-full disabled:opacity-60"
        >
          Create
        </button>
      </form>
    </div>
  )
}

export default NewBlog
