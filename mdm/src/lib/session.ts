import { auth } from './auth'

export type Session = typeof auth.$Infer.Session

export async function getSession() {
  try {
    const session = await auth.api.getSession({
      headers: new Headers(),
    })
    return session
  } catch {
    return null
  }
}

export async function requireSession() {
  const session = await getSession()
  if (!session?.user) {
    throw new Error('Unauthorized')
  }
  return session
}
