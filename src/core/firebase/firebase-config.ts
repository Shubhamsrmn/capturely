import type { FirebaseOptions } from 'firebase/app';

import { env } from '@/config/env';

export type FirebaseClientConfig = FirebaseOptions & {
  projectId: string;
};

export const firebaseConfig: FirebaseClientConfig = {
  apiKey: env.firebase.apiKey,
  projectId: env.firebase.projectId,
};

if (env.firebase.appId) {
  firebaseConfig.appId = env.firebase.appId;
}

if (env.firebase.authDomain) {
  firebaseConfig.authDomain = env.firebase.authDomain;
}

if (env.firebase.storageBucket) {
  firebaseConfig.storageBucket = env.firebase.storageBucket;
}

export const googleOAuthConfig = {
  androidClientId: env.firebase.googleAndroidClientId,
  iosClientId: env.firebase.googleIosClientId,
  webClientId: env.firebase.googleWebClientId,
};
