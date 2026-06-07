// ============================================================
// Neurotransmitter Atlas – LocalStorage Helpers (SSR-safe)
// ============================================================

import type { AppState } from './types';
import { DEFAULT_FILTERS, LOCAL_STORAGE_KEY } from './constants';

const isBrowser = typeof window !== 'undefined';

export const defaultAppState: AppState = {
  activeMode: 'neurotransmitters',
  activeNeurotransmitterId: 'dopamine',
  activePathwayId: null,
  activeBrainRegionId: null,
  activeDisorderId: null,
  activeMedicationPrincipleId: null,
  activeAtlasStateId: null,
  filters: DEFAULT_FILTERS,
  favorites: [],
  lastUpdated: Date.now(),
};

export function loadAppState(): AppState {
  if (!isBrowser) return defaultAppState;
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return defaultAppState;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    // Merge with defaults to handle new fields added in future versions
    return {
      ...defaultAppState,
      ...parsed,
      filters: {
        ...defaultAppState.filters,
        ...(parsed.filters ?? {}),
      },
    };
  } catch {
    return defaultAppState;
  }
}

export function saveAppState(state: AppState): void {
  if (!isBrowser) return;
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify({ ...state, lastUpdated: Date.now() }));
  } catch {
    // Silently fail (storage quota exceeded, private browsing, etc.)
  }
}

export function clearAppState(): void {
  if (!isBrowser) return;
  try {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  } catch {
    // Silently fail
  }
}

export function addFavorite(state: AppState, id: string): AppState {
  if (state.favorites.includes(id)) return state;
  return { ...state, favorites: [...state.favorites, id] };
}

export function removeFavorite(state: AppState, id: string): AppState {
  return { ...state, favorites: state.favorites.filter((f) => f !== id) };
}

export function toggleFavorite(state: AppState, id: string): AppState {
  return state.favorites.includes(id) ? removeFavorite(state, id) : addFavorite(state, id);
}
