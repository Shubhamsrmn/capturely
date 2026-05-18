import { z } from 'zod';
import { create } from 'zustand';

import { getStorageItem, setStorageItem } from '@/core';
import type { ThemeMode } from '@/shared/theme';

const THEME_MODE_KEY = 'preferences.themeMode';
const ThemeModeSchema = z.enum(['light', 'dark', 'system']);

type ThemeState = {
  mode: ThemeMode;
  hydrateThemeMode: () => void;
  setMode: (mode: ThemeMode) => void;
};

export const useThemeStore = create<ThemeState>((set) => ({
  hydrateThemeMode: () => {
    const storedMode = getStorageItem(THEME_MODE_KEY, ThemeModeSchema);

    if (storedMode) {
      set({ mode: storedMode });
    }
  },
  mode: 'system',
  setMode: (mode) => {
    setStorageItem(THEME_MODE_KEY, mode);
    set({ mode });
  },
}));
