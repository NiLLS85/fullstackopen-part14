import Link from "next/link"
import { getBlogs } from "../services/blogs"

const Blogs = async ({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>
}) => {
  const { filter } = await searchParams
  const blogs = await getBlogs(filter)

  return (
    <div>
      <h2>Blogs</h2>
      <form action="/blogs">
        <input
          type="text"
          name="filter"
          aria-label="Filter"
          defaultValue={filter}
          data-testid="filter-input"
        />
        <button type="submit" data-testid="search-button">
          search
        </button>
      </form>
      <ul data-testid="blogs-list">
        {blogs.map((blog) => (
          <li key={blog.id}>
            <Link href={`/blogs/${blog.id}`}>{blog.title}</Link> by{" "}
            {blog.author}, {blog.likes} likes
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Blogs
