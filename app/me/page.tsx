import Link from "next/link"
import { redirect } from "next/navigation"
import { getCurrentUser } from "../services/session"
import { getReadingList } from "../services/readingList"
import { generateToken } from "../actions/users"
import { markAsReadAction } from "../actions/readingList"

type Entry = Awaited<ReturnType<typeof getReadingList>>[number]

const BlogLink = ({ entry }: { entry: Entry }) => (
  <div>
    <Link href={`/blogs/${entry.blog.id}`} className="link font-semibold">
      {entry.blog.title}
    </Link>
    <span className="text-sm text-gray-600"> by {entry.blog.author}</span>
  </div>
)

const MePage = async () => {
  const user = await getCurrentUser()
  if (!user) {
    redirect("/login")
  }

  const readingList = await getReadingList(user.id)
  const unread = readingList.filter((entry) => !entry.read)
  const read = readingList.filter((entry) => entry.read)

  return (
    <div className="page space-y-6">
      <section data-testid="user-profile" className="card">
        <h2 data-testid="user-name" className="text-2xl font-bold">
          {user.name}
        </h2>
        <p className="text-gray-600">
          Username: <span data-testid="user-username">{user.username}</span>
        </p>
      </section>

      <section data-testid="api-token-section" className="card space-y-3">
        <h3 className="text-xl font-semibold">API token</h3>
        {user.token ? (
          <div data-testid="token-display" className="space-y-1">
            <p className="text-sm text-gray-600">
              Use it in the header{" "}
              <code>Authorization: Bearer &lt;token&gt;</code> to call{" "}
              <code>/api/me</code>
            </p>
            <code
              data-testid="api-token"
              className="block bg-gray-100 rounded px-3 py-2 break-all"
            >
              {user.token}
            </code>
          </div>
        ) : (
          <p data-testid="no-token-message" className="text-gray-600">
            No API token has been generated yet.
          </p>
        )}
        <form action={generateToken}>
          <button
            type="submit"
            data-testid="generate-token-button"
            className="btn-primary"
          >
            {user.token ? "Generate a new token" : "Generate token"}
          </button>
        </form>
      </section>

      <section data-testid="reading-list-section" className="card space-y-4">
        <h3 className="text-xl font-semibold">Reading list</h3>
        {readingList.length === 0 ? (
          <p data-testid="empty-reading-list" className="text-gray-600">
            Your reading list is empty.
          </p>
        ) : (
          <>
            <div data-testid="unread-section">
              <h4 className="font-semibold mb-2">Unread</h4>
              {unread.length === 0 ? (
                <p data-testid="no-unread-blogs" className="text-gray-600">
                  No unread blogs.
                </p>
              ) : (
                <ul className="space-y-2">
                  {unread.map((entry) => (
                    <li
                      key={entry.id}
                      className="flex items-center justify-between gap-4 border-b pb-2"
                    >
                      <BlogLink entry={entry} />
                      <form action={markAsReadAction}>
                        <input type="hidden" name="blogId" value={entry.blogId} />
                        <button
                          type="submit"
                          data-testid={`mark-read-${entry.blogId}`}
                          className="btn-secondary text-sm py-1 whitespace-nowrap"
                        >
                          mark as read
                        </button>
                      </form>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div data-testid="read-section">
              <h4 className="font-semibold mb-2">Read</h4>
              {read.length === 0 ? (
                <p data-testid="no-read-blogs" className="text-gray-600">
                  No read blogs yet.
                </p>
              ) : (
                <ul className="space-y-2">
                  {read.map((entry) => (
                    <li key={entry.id} className="border-b pb-2">
                      <BlogLink entry={entry} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </>
        )}
      </section>
    </div>
  )
}

export default MePage
