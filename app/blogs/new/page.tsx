"use client"

import { useActionState } from "react"
import { createBlog, BlogFormState } from "../../actions/blogs"

const initialState: BlogFormState = { errors: {} }

const FieldError = ({ field, message }: { field: string; message?: string }) =>
  message ? (
    <p style={{ color: "red" }} data-testid={`${field}-error`}>
      {message}
    </p>
  ) : null

const NewBlog = () => {
  const [state, formAction] = useActionState(createBlog, initialState)

  return (
    <div>
      <h2>Create a new blog</h2>
      <form action={formAction}>
        <div>
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            name="title"
            defaultValue={state.values?.title}
          />
          <FieldError field="title" message={state.errors.title} />
        </div>
        <div>
          <label htmlFor="author">Author</label>
          <input
            id="author"
            type="text"
            name="author"
            defaultValue={state.values?.author}
          />
          <FieldError field="author" message={state.errors.author} />
        </div>
        <div>
          <label htmlFor="url">URL</label>
          <input
            id="url"
            type="text"
            name="url"
            defaultValue={state.values?.url}
          />
          <FieldError field="url" message={state.errors.url} />
        </div>
        <button type="submit" data-testid="create-blog-button">
          Create
        </button>
      </form>
    </div>
  )
}

export default NewBlog
