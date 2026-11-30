import { cookies } from "next/headers"
import { getUserByUsername } from "./cms"

const SESSION_COOKIE = "cpcs_cms_session"
const SESSION_MAX_AGE = 60 * 60 * 24 * 7 // 7 days

// Simple session-based auth for the CMS
// In production, replace with NextAuth.js or a proper auth provider

export interface CMSAuthUser {
  id: string
  username: string
  role: string
}

export async function getSession(): Promise<CMSAuthUser | null> {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get(SESSION_COOKIE)?.value
    if (!token) return null

    // Token format: "username:timestamp:signature" - simple validation
    const parts = token.split(":")
    if (parts.length !== 3) return null

    const username = parts[0]
    const user = await getUserByUsername(username)
    if (!user) return null

    return { id: user.id, username: user.username, role: user.role }
  } catch {
    return null
  }
}

export function createSessionToken(username: string): string {
  const timestamp = Date.now()
  // Simple signature (not cryptographically secure - for demo; use proper auth in production)
  const signature = Buffer.from(`${username}:${timestamp}`).toString("base64")
  return `${username}:${timestamp}:${signature}`
}

export function setSessionCookie(response: Response, token: string): void {
  response.headers.set(
    "Set-Cookie",
    `${SESSION_COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_MAX_AGE}`
  )
}

export function clearSessionCookie(response: Response): void {
  response.headers.set(
    "Set-Cookie",
    `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`
  )
}

export function requireAuth(user: CMSAuthUser | null): CMSAuthUser {
  if (!user) {
    throw new Error("Authentication required")
  }
  return user
}
