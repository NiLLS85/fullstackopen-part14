import type { Metadata } from "next"
import "./globals.css"
import AuthSessionProvider from "./components/SessionProvider"
import NavBar from "./components/NavBar"

export const metadata: Metadata = {
  title: "Blog app",
  description: "Full Stack Open, Next.js: blog app",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <AuthSessionProvider>
          <NavBar />
          <main>{children}</main>
        </AuthSessionProvider>
      </body>
    </html>
  )
}
