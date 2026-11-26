"use client"

import { useNotification } from "./NotificationContext"

export default function Notification() {
  const { message, type } = useNotification()

  if (!message) return null

  const colors =
    type === "success"
      ? "bg-green-50 border-green-500 text-green-800"
      : "bg-red-50 border-red-500 text-red-800"

  return (
    <div className="max-w-3xl mx-auto px-6 pt-4">
      <div
        data-testid="notification"
        role="status"
        className={`border-l-4 rounded px-4 py-3 shadow-sm ${colors}`}
      >
        {message}
      </div>
    </div>
  )
}
