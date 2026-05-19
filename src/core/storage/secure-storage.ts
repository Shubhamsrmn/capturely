import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import type { z } from 'zod';

export async function getSecureItem<T>(
  key: string,
  schema: z.ZodType<T>,
): Promise<T | null> {
  let value: string | null = null;

  if (Platform.OS === 'web') {
    try {
      value = localStorage.getItem(key);
    } catch (e) {
      console.error('localStorage is not available:', e);
    }
  } else {
    value = await SecureStore.getItemAsync(key);
  }

  if (!value) {
    return null;
  }

  try {
    return schema.parse(JSON.parse(value));
  } catch (e) {
    console.error(`Failed to parse secure item for key ${key}:`, e);
    return null;
  }
}

export async function setSecureItem<T>(key: string, value: T): Promise<void> {
  const stringifiedValue = JSON.stringify(value);

  if (Platform.OS === 'web') {
    try {
      localStorage.setItem(key, stringifiedValue);
    } catch (e) {
      console.error('localStorage is not available:', e);
    }
  } else {
    await SecureStore.setItemAsync(key, stringifiedValue, {
      keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
    });
  }
}

export async function deleteSecureItem(key: string): Promise<void> {
  if (Platform.OS === 'web') {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.error('localStorage is not available:', e);
    }
  } else {
    await SecureStore.deleteItemAsync(key);
  }
}
