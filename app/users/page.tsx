import Link from "next/link"
import { connection } from "next/server"
import { getUsers } from "../services/users"

const Users = async () => {
  // la lista sale de la base de datos en cada petición
  await connection()
  const users = await getUsers()

  return (
    <div className="page">
      <h2 className="page-title">Users</h2>
      <ul data-testid="users-list" className="space-y-2">
        {users.map((user) => (
          <li key={user.id} className="card py-3">
            <Link href={`/users/${user.username}`} className="link">
              {user.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Users
