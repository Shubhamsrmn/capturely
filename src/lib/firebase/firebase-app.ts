import { type FirebaseApp, getApp, getApps, initializeApp } from 'firebase/app';

import { firebaseConfig } from './firebase-config';

let firebaseApp: FirebaseApp | null = null;

export function getFirebaseApp(): FirebaseApp {
  if (firebaseApp) {
    return firebaseApp;
  }

  firebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig);

  return firebaseApp;
}
