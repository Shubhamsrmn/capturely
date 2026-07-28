import { z } from 'zod';
import { create } from 'zustand';

import { getStorageItem, setStorageItem } from '@/lib';

const CAPTURES_STORAGE_KEY = 'capturely.captures';

export const CaptureSchema = z.object({
  id: z.string(),
  imageUri: z.string(),
  content: z.string(),
  createdAt: z.string(),
});

export type Capture = z.infer<typeof CaptureSchema>;

export const CapturesListSchema = z.array(CaptureSchema);

type CaptureState = {
  captures: Capture[];
  hydrateCaptures: () => void;
  addCapture: (imageUri: string, content: string) => void;
  deleteCapture: (id: string) => void;
};

export const useCaptureStore = create<CaptureState>((set, get) => ({
  captures: [],
  hydrateCaptures: () => {
    const data = getStorageItem(CAPTURES_STORAGE_KEY, CapturesListSchema);
    if (data) {
      set({ captures: data });
    }
  },
  addCapture: (imageUri, content) => {
    const newCapture: Capture = {
      id: Math.random().toString(36).substring(2, 9),
      imageUri,
      content,
      createdAt: new Date().toISOString(),
    };
    const updated = [newCapture, ...get().captures];
    set({ captures: updated });
    setStorageItem(CAPTURES_STORAGE_KEY, updated);
  },
  deleteCapture: (id) => {
    const updated = get().captures.filter((c) => c.id !== id);
    set({ captures: updated });
    setStorageItem(CAPTURES_STORAGE_KEY, updated);
  },
}));
