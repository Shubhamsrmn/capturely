import { MMKV } from 'react-native-mmkv';
import type { z } from 'zod';

type StorageAdapter = Pick<MMKV, 'delete' | 'getString' | 'set'>;

function createMemoryStorage(): StorageAdapter {
  const storage = new Map<string, string>();

  return {
    delete: (key) => {
      storage.delete(key);
    },
    getString: (key) => storage.get(key),
    set: (key, value) => {
      storage.set(key, String(value));
    },
  };
}

function createAppStorage(): StorageAdapter {
  try {
    return new MMKV({
      id: 'capturely.app',
    });
  } catch {
    return createMemoryStorage();
  }
}

export const appStorage = createAppStorage();

export function getStorageItem<T>(key: string, schema: z.ZodType<T>): T | null {
  const value = appStorage.getString(key);

  if (!value) {
    return null;
  }

  return schema.parse(JSON.parse(value));
}

export function setStorageItem<T>(key: string, value: T): void {
  appStorage.set(key, JSON.stringify(value));
}

export function deleteStorageItem(key: string): void {
  appStorage.delete(key);
}
