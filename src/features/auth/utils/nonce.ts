import type * as ExpoCrypto from 'expo-crypto';

const charset =
  '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-._';

type ExpoCryptoModule = typeof ExpoCrypto;

let expoCryptoPromise: Promise<ExpoCryptoModule | null> | null = null;

function getRandomBytes(length: number): Uint8Array {
  const bytes = new Uint8Array(length);

  globalThis.crypto?.getRandomValues?.(bytes);

  if (bytes.some((byte) => byte !== 0)) {
    return bytes;
  }

  return bytes.map(() => Math.floor(Math.random() * 256));
}

function getExpoCrypto(): Promise<ExpoCryptoModule | null> {
  expoCryptoPromise ??= import('expo-crypto').catch(() => null);

  return expoCryptoPromise;
}

function toHex(bytes: ArrayBuffer): string {
  return Array.from(new Uint8Array(bytes))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

export function createNonce(length = 32): string {
  const bytes = getRandomBytes(length);

  return Array.from(bytes)
    .map((byte) => charset[byte % charset.length])
    .join('');
}

export async function sha256(value: string): Promise<string> {
  if (globalThis.crypto?.subtle) {
    const data = new TextEncoder().encode(value);
    const hash = await globalThis.crypto.subtle.digest('SHA-256', data);

    return toHex(hash);
  }

  const crypto = await getExpoCrypto();

  if (crypto) {
    return crypto.digestStringAsync(crypto.CryptoDigestAlgorithm.SHA256, value);
  }

  throw new Error('Secure hashing is unavailable in this Expo runtime.');
}
