import * as AppleAuthentication from 'expo-apple-authentication';
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  OAuthProvider,
  onAuthStateChanged,
  sendEmailVerification,
  signInWithCredential,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  type Unsubscribe,
  updateProfile,
  type User,
} from 'firebase/auth';
import { Platform } from 'react-native';

import { getFirebaseAuth } from '@/core';

import type {
  AuthenticatedSession,
  SignInCredentials,
  SignUpCredentials,
} from '../types/auth';
import { AuthFlowCancelledError } from '../utils/auth-errors';
import { mapFirebaseUserToSession } from '../utils/auth-mappers';
import { createNonce, sha256 } from '../utils/nonce';

export type FirebaseAuthObserver = (user: User | null) => void;

export function subscribeToFirebaseAuth(
  observer: FirebaseAuthObserver,
): Unsubscribe {
  return onAuthStateChanged(getFirebaseAuth(), observer);
}

export async function signInWithEmail(
  credentials: SignInCredentials,
): Promise<AuthenticatedSession> {
  const result = await signInWithEmailAndPassword(
    getFirebaseAuth(),
    credentials.email,
    credentials.password,
  );

  return mapFirebaseUserToSession(result.user, 'password');
}

export async function signUpWithEmail(
  credentials: SignUpCredentials,
): Promise<AuthenticatedSession> {
  const result = await createUserWithEmailAndPassword(
    getFirebaseAuth(),
    credentials.email,
    credentials.password,
  );

  if (credentials.displayName) {
    await updateProfile(result.user, { displayName: credentials.displayName });
  }

  await sendEmailVerification(result.user);

  return mapFirebaseUserToSession(result.user, 'password');
}

export async function signInWithGoogleToken(
  idToken: string,
  accessToken?: string,
): Promise<AuthenticatedSession> {
  const credential = GoogleAuthProvider.credential(idToken, accessToken);
  const result = await signInWithCredential(getFirebaseAuth(), credential);

  return mapFirebaseUserToSession(result.user, 'google');
}

export async function signInWithApple(): Promise<AuthenticatedSession> {
  if (Platform.OS !== 'ios') {
    throw new Error('Apple sign in is only available on iOS devices.');
  }

  const rawNonce = createNonce();
  const hashedNonce = await sha256(rawNonce);
  const credential = await AppleAuthentication.signInAsync({
    nonce: hashedNonce,
    requestedScopes: [
      AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
      AppleAuthentication.AppleAuthenticationScope.EMAIL,
    ],
  });

  if (!credential.identityToken) {
    throw new AuthFlowCancelledError('Apple did not return an identity token.');
  }

  const provider = new OAuthProvider('apple.com');
  const firebaseCredential = provider.credential({
    idToken: credential.identityToken,
    rawNonce,
  });
  const result = await signInWithCredential(
    getFirebaseAuth(),
    firebaseCredential,
  );

  return mapFirebaseUserToSession(result.user, 'apple');
}

export async function refreshCurrentFirebaseSession(): Promise<AuthenticatedSession | null> {
  const user = getFirebaseAuth().currentUser;

  if (!user) {
    return null;
  }

  await user.getIdToken(true);

  return mapFirebaseUserToSession(user, 'password');
}

export async function signOutFromFirebase(): Promise<void> {
  await firebaseSignOut(getFirebaseAuth());
}
