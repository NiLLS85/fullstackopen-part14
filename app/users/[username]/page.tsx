import Link from "next/link"
import { notFound } from "next/navigation"
import { getUserWithBlogs } from "../../services/users"

const UserPage = async ({
  params,
}: {
  params: Promise<{ username: string }>
}) => {
  const { username } = await params
  const user = await getUserWithBlogs(username)

  if (!user) {
    notFound()
  }

  return (
    <div className="page">
      <h2 className="page-title">{user.name}</h2>
      <p className="text-gray-600 mb-4">Username: {user.username}</p>
      <h3 className="text-xl font-semibold mb-2">Added blogs</h3>
      {user.blogs.length === 0 && (
        <p className="text-gray-500">No blogs added yet.</p>
      )}
      <ul className="space-y-2">
        {user.blogs.map((blog) => (
          <li key={blog.id} className="card py-3">
            <Link href={`/blogs/${blog.id}`} className="link">
              {blog.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default UserPage
