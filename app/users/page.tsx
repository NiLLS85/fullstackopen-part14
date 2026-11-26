import Link from "next/link"
import { connection } from "next/server"
import { getUsers } from "../services/users"

const Users = async () => {
  // la lista sale de la base de datos en cada petición
  await connection()
  const users = await getUsers()

  return (
    <div>
      <h2>Users</h2>
      <ul data-testid="users-list">
        {users.map((user) => (
          <li key={user.id}>
            <Link href={`/users/${user.username}`}>{user.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Users
