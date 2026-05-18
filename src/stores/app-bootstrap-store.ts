import { create } from 'zustand';

type BootstrapStatus = 'idle' | 'hydrating' | 'ready';

type AppBootstrapState = {
  error: string | null;
  status: BootstrapStatus;
  markHydrating: () => void;
  markReady: () => void;
  setBootstrapError: (error: string) => void;
};

export const useAppBootstrapStore = create<AppBootstrapState>((set) => ({
  error: null,
  markHydrating: () => set({ error: null, status: 'hydrating' }),
  markReady: () => set({ error: null, status: 'ready' }),
  setBootstrapError: (error) => set({ error, status: 'ready' }),
  status: 'idle',
}));
