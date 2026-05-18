import '@testing-library/jest-native/extend-expect';

jest.mock('expo-secure-store', () => ({
  deleteItemAsync: jest.fn(),
  getItemAsync: jest.fn(),
  setItemAsync: jest.fn(),
  WHEN_UNLOCKED_THIS_DEVICE_ONLY: 'WHEN_UNLOCKED_THIS_DEVICE_ONLY',
}));

jest.mock('react-native-mmkv', () => {
  class MMKV {
    private store = new Map<string, string>();

    delete(key: string) {
      this.store.delete(key);
    }

    getString(key: string) {
      return this.store.get(key);
    }

    set(key: string, value: string) {
      this.store.set(key, value);
    }
  }

  return { MMKV };
});

jest.mock('@react-native-community/netinfo', () => ({
  addEventListener: jest.fn(() => jest.fn()),
  fetch: jest.fn(async () => ({ isConnected: true })),
}));

jest.mock('firebase/auth', () => ({
  AppleAuthProvider: { credential: jest.fn() },
  GoogleAuthProvider: { credential: jest.fn() },
  browserLocalPersistence: {},
  createUserWithEmailAndPassword: jest.fn(),
  getAuth: jest.fn(() => ({ currentUser: null })),
  getReactNativePersistence: jest.fn(() => ({})),
  initializeAuth: jest.fn(() => ({ currentUser: null })),
  onAuthStateChanged: jest.fn(() => jest.fn()),
  sendEmailVerification: jest.fn(),
  signInWithCredential: jest.fn(),
  signInWithEmailAndPassword: jest.fn(),
  signOut: jest.fn(),
  updateProfile: jest.fn(),
}));

jest.mock('firebase/app', () => ({
  FirebaseError: class FirebaseError extends Error {
    code: string;

    constructor(code: string, message: string) {
      super(message);
      this.code = code;
    }
  },
  getApp: jest.fn(() => ({})),
  getApps: jest.fn(() => [{}]),
  initializeApp: jest.fn(() => ({})),
}));

jest.mock('expo-apple-authentication', () => ({
  AppleAuthenticationScope: {
    EMAIL: 'EMAIL',
    FULL_NAME: 'FULL_NAME',
  },
  isAvailableAsync: jest.fn(async () => false),
  signInAsync: jest.fn(),
}));

jest.mock('expo-crypto', () => ({
  CryptoDigestAlgorithm: { SHA256: 'SHA256' },
  digestStringAsync: jest.fn(
    async (_algorithm: string, value: string) => value,
  ),
  getRandomBytes: jest.fn((length: number) => new Uint8Array(length).fill(1)),
  randomUUID: jest.fn(() => 'test-uuid'),
}));

jest.mock('nativewind', () => ({
  vars: (tokens: Record<string, string>) => tokens,
}));
