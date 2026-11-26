import { createBlog } from "../../actions/blogs"

const NewBlog = () => {
  return (
    <div>
      <h2>Create a new blog</h2>
      <form action={createBlog}>
        <div>
          <label htmlFor="title">Title</label>
          <input id="title" type="text" name="title" required />
        </div>
        <div>
          <label htmlFor="author">Author</label>
          <input id="author" type="text" name="author" required />
        </div>
        <div>
          <label htmlFor="url">URL</label>
          <input id="url" type="text" name="url" required />
        </div>
        <button type="submit" data-testid="create-blog-button">
          Create
        </button>
      </form>
    </div>
  )
}

export default NewBlog
