const STORAGE_KEY = "trinetra_session";

export interface PersistedSession {
  accessToken: string | null;
  refreshToken: string | null;
}

export function saveSession(session: PersistedSession): void {
  try {
    if (typeof window !== "undefined") {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    }
  } catch {
    /* quota exceeded, ignore */
  }
}

export function loadSession(): PersistedSession | null {
  try {
    if (typeof window !== "undefined") {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as PersistedSession) : null;
    }
  } catch {
    /* corrupted, ignore */
  }
  return null;
}

export function clearSession(): void {
  try {
    if (typeof window !== "undefined") {
      sessionStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    /* ignore */
  }
}
