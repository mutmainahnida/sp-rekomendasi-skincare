export type TAuthUser = { email: string; name: string }

const KEY = "skincare-auth-user"

export function getUser(): TAuthUser | null {
  const raw = localStorage.getItem(KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as TAuthUser
  } catch {
    return null
  }
}

export function setUser(user: TAuthUser) {
  localStorage.setItem(KEY, JSON.stringify(user))
}

export function clearUser() {
  localStorage.removeItem(KEY)
}
