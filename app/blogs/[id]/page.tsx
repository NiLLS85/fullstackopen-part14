import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getBlogById } from "../../services/blogs"
import { getCurrentUser } from "../../services/session"
import { isInReadingList } from "../../services/readingList"
import { likeBlogAction } from "../../actions/blogs"
import { addToReadingListAction } from "../../actions/readingList"

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> => {
  const { id } = await params
  const blog = await getBlogById(Number(id))
  return { title: blog ? blog.title : "Blog not found" }
}

const BlogPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params
  const blog = await getBlogById(Number(id))

  if (!blog) {
    notFound()
  }

  const user = await getCurrentUser()
  const ownBlog = user?.id === blog.userId
  const inReadingList = user ? await isInReadingList(user.id, blog.id) : false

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
        <div className="flex flex-wrap items-center gap-3">
          <span>{blog.likes} likes</span>
          <form action={likeBlogAction}>
            <input type="hidden" name="id" value={blog.id} />
            <button type="submit" className="btn-secondary text-sm py-1">
              like
            </button>
          </form>
          {user && !ownBlog && !inReadingList && (
            <form action={addToReadingListAction}>
              <input type="hidden" name="blogId" value={blog.id} />
              <button
                type="submit"
                data-testid="add-to-reading-list-button"
                className="btn-primary text-sm py-1"
              >
                add to reading list
              </button>
            </form>
          )}
          {user && inReadingList && (
            <span className="text-sm text-green-700">
              in your reading list
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default BlogPage
