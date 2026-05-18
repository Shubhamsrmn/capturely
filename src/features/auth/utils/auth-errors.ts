import { FirebaseError } from 'firebase/app';

export class AuthFlowCancelledError extends Error {
  constructor(message = 'Sign in was cancelled.') {
    super(message);
    this.name = 'AuthFlowCancelledError';
  }
}

const firebaseErrorMessages: Record<string, string> = {
  'auth/account-exists-with-different-credential':
    'An account already exists with a different sign-in method.',
  'auth/email-already-in-use': 'An account already exists for this email.',
  'auth/invalid-credential': 'The email or password is incorrect.',
  'auth/invalid-email': 'Enter a valid email address.',
  'auth/network-request-failed':
    'Network connection failed. Check your connection and try again.',
  'auth/operation-not-allowed':
    'This sign-in method is not enabled for the project.',
  'auth/popup-closed-by-user': 'Sign in was cancelled.',
  'auth/too-many-requests': 'Too many attempts. Please try again later.',
  'auth/user-disabled': 'This account has been disabled.',
  'auth/user-not-found': 'The email or password is incorrect.',
  'auth/wrong-password': 'The email or password is incorrect.',
};

export function normalizeAuthError(error: unknown): string {
  if (error instanceof AuthFlowCancelledError) {
    return error.message;
  }

  if (error instanceof FirebaseError) {
    return firebaseErrorMessages[error.code] ?? 'Authentication failed.';
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'Authentication failed.';
}

export function isCancellationError(error: unknown): boolean {
  return (
    error instanceof AuthFlowCancelledError ||
    (error instanceof FirebaseError &&
      error.code === 'auth/popup-closed-by-user')
  );
}
