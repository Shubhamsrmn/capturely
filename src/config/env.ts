import { z } from 'zod';

const EnvSchema = z.object({
  apiBaseUrl: z.string().url(),
  appEnv: z.enum(['development', 'staging', 'production']),
  enableReactQueryDevtools: z.boolean(),
  firebase: z.object({
    apiKey: z.string().min(1),
    appId: z.string().optional(),
    authDomain: z.string().optional(),
    googleAndroidClientId: z.string().optional(),
    googleIosClientId: z.string().optional(),
    googleWebClientId: z.string().optional(),
    projectId: z.string().min(1),
    storageBucket: z.string().optional(),
  }),
});

const rawEnv = {
  apiBaseUrl:
    process.env.EXPO_PUBLIC_API_BASE_URL ?? 'https://api.capturely.local',
  appEnv: process.env.EXPO_PUBLIC_APP_ENV ?? 'development',
  enableReactQueryDevtools:
    process.env.EXPO_PUBLIC_ENABLE_QUERY_DEVTOOLS === 'true',
  firebase: {
    apiKey:
      process.env.EXPO_PUBLIC_FIREBASE_API_KEY ??
      'AIzaSyDiNj6L9KnGi_WjtdlXgNiqmzfZogq800s',
    appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
    authDomain:
      process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN ??
      'capturely-e0a3f.firebaseapp.com',
    googleAndroidClientId: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID,
    googleIosClientId:
      process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID ??
      '209383161083-q8et3jfqnlhb8toimnt7fcbsk6e9d3ss.apps.googleusercontent.com',
    googleWebClientId:
      process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID ??
      '209383161083-cqe5ql2vfl3l8hjghsu76bn7qe00uh0d.apps.googleusercontent.com',
    projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID ?? 'capturely-e0a3f',
    storageBucket:
      process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET ??
      'capturely-e0a3f.firebasestorage.app',
  },
};

export const env = EnvSchema.parse(rawEnv);

export type AppEnv = typeof env;
