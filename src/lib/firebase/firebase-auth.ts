import type { Auth } from 'firebase/auth';
import {
  browserLocalPersistence,
  getAuth,
  initializeAuth,
} from 'firebase/auth';
import { Platform } from 'react-native';

import { getFirebaseApp } from './firebase-app';

let firebaseAuth: Auth | null = null;

export function getFirebaseAuth(): Auth {
  if (firebaseAuth) {
    return firebaseAuth;
  }

  const app = getFirebaseApp();

  try {
    firebaseAuth =
      Platform.OS === 'web'
        ? initializeAuth(app, { persistence: browserLocalPersistence })
        : initializeAuth(app);
  } catch {
    firebaseAuth = getAuth(app);
  }

  return firebaseAuth;
}
