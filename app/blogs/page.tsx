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
    <div className="page">
      <h2 className="page-title">Blogs</h2>
      <form action="/blogs" className="flex gap-2 mb-6">
        <input
          type="text"
          name="filter"
          aria-label="Filter"
          placeholder="Search by title"
          defaultValue={filter}
          data-testid="filter-input"
          className="input"
        />
        <button
          type="submit"
          data-testid="search-button"
          className="btn-primary"
        >
          search
        </button>
      </form>
      {blogs.length === 0 && <p className="text-gray-500">No blogs found.</p>}
      <ul data-testid="blogs-list" className="space-y-3">
        {blogs.map((blog) => (
          <li
            key={blog.id}
            className="card flex items-center justify-between gap-4 hover:bg-gray-50"
          >
            <div>
              <Link
                href={`/blogs/${blog.id}`}
                className="link text-lg font-semibold"
              >
                {blog.title}
              </Link>
              <p className="text-sm text-gray-600">by {blog.author}</p>
            </div>
            <span className="text-sm text-gray-700 whitespace-nowrap">
              {blog.likes} likes
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Blogs
