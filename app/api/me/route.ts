import { NextRequest, NextResponse } from "next/server"
import { getUserByToken } from "../../services/users"

export const GET = async (req: NextRequest) => {
  const authorization = req.headers.get("authorization")
  const token = authorization?.toLowerCase().startsWith("bearer ")
    ? authorization.substring(7).trim()
    : null

  const user = token ? await getUserByToken(token) : null
  if (!user) {
    return NextResponse.json({ error: "Invalid or missing token" }, { status: 401 })
  }

  return NextResponse.json({
    id: user.id,
    username: user.username,
    name: user.name,
  })
}
