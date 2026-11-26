"use client"

import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useNotification } from "../components/NotificationContext"

export default function LoginPage() {
  const router = useRouter()
  const { showNotification } = useNotification()
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    const result = await signIn("credentials", {
      username: formData.get("username"),
      password: formData.get("password"),
      redirect: false,
    })

    if (result?.error) {
      setError("Invalid username or password")
    } else {
      showNotification("logged in successfully")
      router.push("/")
      router.refresh()
    }
  }

  return (
    <div className="page max-w-md">
      <h2 className="page-title">Login</h2>
      <form onSubmit={handleSubmit} className="card space-y-4">
        {error && (
          <p
            className="bg-red-50 text-red-700 border border-red-300 rounded px-3 py-2"
            data-testid="error-message"
          >
            {error}
          </p>
        )}
        <div>
          <label htmlFor="username" className="label">
            Username
          </label>
          <input
            id="username"
            type="text"
            name="username"
            required
            className="input"
          />
        </div>
        <div>
          <label htmlFor="password" className="label">
            Password
          </label>
          <input
            id="password"
            type="password"
            name="password"
            required
            className="input"
          />
        </div>
        <button
          type="submit"
          data-testid="login-button"
          className="btn-primary w-full"
        >
          Login
        </button>
      </form>
    </div>
  )
}
