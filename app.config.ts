import type { ExpoConfig } from 'expo/config';

const config = {
  name: 'Capturely',

  slug: 'capturely',

  scheme: 'shubhamsrmn',

  version: '1.0.0',

  orientation: 'portrait',

  icon: './assets/icon.png',

  userInterfaceStyle: 'automatic',

  experiments: {
    typedRoutes: true,
  },

  extra: {
    eas: {
      projectId: process.env.EXPO_PUBLIC_EAS_PROJECT_ID,
    },

    apiUrl: process.env.EXPO_PUBLIC_API_BASE_URL,
  },

  ios: {
    bundleIdentifier: 'online.shubhamsrmn.capturely',

    developmentTeam: '979DH3C495',

    supportsTablet: true,

    googleServicesFile: './GoogleService-Info.plist',

    associatedDomains: ['applinks:shubhamsrmn.online'],
  },

  android: {
    package: 'online.shubhamsrmn.capturely',

    googleServicesFile: './google-services.json',

    adaptiveIcon: {
      foregroundImage: './assets/adaptive-icon.png',
      backgroundColor: '#ffffff',
    },

    predictiveBackGestureEnabled: false,

    intentFilters: [
      {
        action: 'VIEW',
        autoVerify: true,
        category: ['BROWSABLE', 'DEFAULT'],
        data: [
          {
            scheme: 'https',
            host: 'shubhamsrmn.online',
          },
        ],
      },
    ],
  },

  web: {
    bundler: 'metro',

    favicon: './assets/favicon.png',
  },

  plugins: [
    'expo-router',
    'expo-font',
    'expo-asset',
    'expo-secure-store',
    'expo-apple-authentication',
    'expo-web-browser',
    [
      'expo-build-properties',
      {
        ios: {
          deploymentTarget: '16.4',
        },
      },
    ],
    [
      'expo-splash-screen',
      {
        image: './assets/splash-icon.png',

        imageWidth: 180,

        backgroundColor: '#F8FAFC',

        dark: {
          backgroundColor: '#020617',
        },
      },
    ],
  ],
};

export default config as ExpoConfig;
