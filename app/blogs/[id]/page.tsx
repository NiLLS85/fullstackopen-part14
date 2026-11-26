import { notFound } from "next/navigation"
import { getBlogById } from "../../services/blogs"
import { likeBlogAction } from "../../actions/blogs"

const BlogPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params
  const blog = await getBlogById(Number(id))

  if (!blog) {
    notFound()
  }

  return (
    <div className="page">
      <div data-testid="blog-detail" className="card space-y-3">
        <h2 data-testid="blog-title" className="text-2xl font-bold">
          {blog.title}
        </h2>
        <p data-testid="blog-author" className="text-gray-600">
          by {blog.author}
        </p>
        <p>
          <a href={blog.url} className="link break-all">
            {blog.url}
          </a>
        </p>
        <div className="flex items-center gap-3">
          <span>{blog.likes} likes</span>
          <form action={likeBlogAction}>
            <input type="hidden" name="id" value={blog.id} />
            <button type="submit" className="btn-secondary text-sm py-1">
              like
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default BlogPage
