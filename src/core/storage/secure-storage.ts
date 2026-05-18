import * as SecureStore from 'expo-secure-store';
import type { z } from 'zod';

export async function getSecureItem<T>(
  key: string,
  schema: z.ZodType<T>,
): Promise<T | null> {
  const value = await SecureStore.getItemAsync(key);

  if (!value) {
    return null;
  }

  return schema.parse(JSON.parse(value));
}

export async function setSecureItem<T>(key: string, value: T): Promise<void> {
  await SecureStore.setItemAsync(key, JSON.stringify(value), {
    keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
  });
}

export async function deleteSecureItem(key: string): Promise<void> {
  await SecureStore.deleteItemAsync(key);
}
