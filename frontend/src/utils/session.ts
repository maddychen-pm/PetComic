export const SESSION_STORAGE_KEY = 'petcomic_session_id'

export function getOrCreateSessionId(): string {
  let sessionId = localStorage.getItem(SESSION_STORAGE_KEY)
  if (!sessionId) {
    sessionId = crypto.randomUUID()
    localStorage.setItem(SESSION_STORAGE_KEY, sessionId)
  }
  return sessionId
}

export function getSessionId(): string | null {
  return localStorage.getItem(SESSION_STORAGE_KEY)
}
