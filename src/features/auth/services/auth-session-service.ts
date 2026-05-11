import { AuthSession } from '../types/auth';

let inMemorySession: AuthSession | null = null;

export async function getStoredAuthSession(): Promise<AuthSession | null> {
  return inMemorySession;
}

export async function storeAuthSession(session: AuthSession): Promise<void> {
  inMemorySession = session;
}

export async function clearStoredAuthSession(): Promise<void> {
  inMemorySession = null;
}
