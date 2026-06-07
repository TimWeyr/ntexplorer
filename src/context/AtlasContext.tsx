'use client';

// ============================================================
// Neurotransmitter Atlas – Atlas Context
// ============================================================

import React, {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useCallback,
} from 'react';
import type { AppState, ActiveMode, FilterState } from '@/lib/types';
import { defaultAppState, loadAppState, saveAppState, toggleFavorite } from '@/lib/localStorage';
import { getActiveAtlasStateForSelection } from '@/lib/atlasSelectors';

// ─── Action Types ────────────────────────────────────────────

type AtlasAction =
  | { type: 'SET_MODE'; payload: ActiveMode }
  | { type: 'SET_NEUROTRANSMITTER'; payload: string }
  | { type: 'SET_PATHWAY'; payload: string | null }
  | { type: 'SET_BRAIN_REGION'; payload: string | null }
  | { type: 'SET_DISORDER'; payload: string | null }
  | { type: 'SET_MEDICATION_PRINCIPLE'; payload: string | null }
  | { type: 'SET_ATLAS_STATE'; payload: string | null }
  | { type: 'UPDATE_FILTER'; payload: Partial<FilterState> }
  | { type: 'RESET_SELECTION' }
  | { type: 'TOGGLE_FAVORITE'; payload: string }
  | { type: 'LOAD_STATE'; payload: AppState };

// ─── Reducer ─────────────────────────────────────────────────

function atlasReducer(state: AppState, action: AtlasAction): AppState {
  switch (action.type) {
    case 'LOAD_STATE':
      return action.payload;

    case 'SET_MODE':
      return {
        ...state,
        activeMode: action.payload,
        activePathwayId: null,
        activeBrainRegionId: null,
        activeDisorderId: null,
        activeMedicationPrincipleId: null,
        activeAtlasStateId: null,
      };

    case 'SET_NEUROTRANSMITTER':
      return {
        ...state,
        activeNeurotransmitterId: action.payload,
        activePathwayId: null,
        activeBrainRegionId: null,
        activeDisorderId: null,
        activeMedicationPrincipleId: null,
        activeAtlasStateId: null,
      };

    case 'SET_PATHWAY': {
      const next = {
        ...state,
        activePathwayId: action.payload,
        activeBrainRegionId: null,
        activeDisorderId: null,
        activeMedicationPrincipleId: null,
        activeAtlasStateId: null,
      };
      return next;
    }

    case 'SET_BRAIN_REGION':
      return {
        ...state,
        activeBrainRegionId: action.payload,
        activePathwayId: null,
        activeDisorderId: null,
        activeMedicationPrincipleId: null,
        activeAtlasStateId: null,
      };

    case 'SET_DISORDER': {
      const nextState = {
        ...state,
        activeDisorderId: action.payload,
        activePathwayId: null,
        activeBrainRegionId: null,
        activeMedicationPrincipleId: null,
        activeAtlasStateId: null,
        activeMode: 'disorders' as ActiveMode,
      };
      // Auto-load matching atlas state
      const atlasStateId = getActiveAtlasStateForSelection(nextState);
      return { ...nextState, activeAtlasStateId: atlasStateId };
    }

    case 'SET_MEDICATION_PRINCIPLE': {
      const nextState = {
        ...state,
        activeMedicationPrincipleId: action.payload,
        activePathwayId: null,
        activeBrainRegionId: null,
        activeDisorderId: null,
        activeAtlasStateId: null,
        activeMode: 'medicationPrinciples' as ActiveMode,
      };
      const atlasStateId = getActiveAtlasStateForSelection(nextState);
      return { ...nextState, activeAtlasStateId: atlasStateId };
    }

    case 'SET_ATLAS_STATE':
      return { ...state, activeAtlasStateId: action.payload };

    case 'UPDATE_FILTER':
      return {
        ...state,
        filters: { ...state.filters, ...action.payload },
      };

    case 'RESET_SELECTION':
      return {
        ...state,
        activePathwayId: null,
        activeBrainRegionId: null,
        activeDisorderId: null,
        activeMedicationPrincipleId: null,
        activeAtlasStateId: null,
      };

    case 'TOGGLE_FAVORITE':
      return toggleFavorite(state, action.payload);

    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────

interface AtlasContextValue {
  state: AppState;
  setMode: (mode: ActiveMode) => void;
  setNeurotransmitter: (id: string) => void;
  setPathway: (id: string | null) => void;
  setBrainRegion: (id: string | null) => void;
  setDisorder: (id: string | null) => void;
  setMedicationPrinciple: (id: string | null) => void;
  setAtlasState: (id: string | null) => void;
  updateFilter: (filter: Partial<FilterState>) => void;
  resetSelection: () => void;
  toggleFavoriteItem: (id: string) => void;
}

const AtlasContext = createContext<AtlasContextValue | null>(null);

// ─── Provider ────────────────────────────────────────────────

export function AtlasProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(atlasReducer, defaultAppState);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = loadAppState();
    dispatch({ type: 'LOAD_STATE', payload: saved });
  }, []);

  // Save to localStorage on every state change
  useEffect(() => {
    saveAppState(state);
  }, [state]);

  const setMode = useCallback((mode: ActiveMode) => dispatch({ type: 'SET_MODE', payload: mode }), []);
  const setNeurotransmitter = useCallback((id: string) => dispatch({ type: 'SET_NEUROTRANSMITTER', payload: id }), []);
  const setPathway = useCallback((id: string | null) => dispatch({ type: 'SET_PATHWAY', payload: id }), []);
  const setBrainRegion = useCallback((id: string | null) => dispatch({ type: 'SET_BRAIN_REGION', payload: id }), []);
  const setDisorder = useCallback((id: string | null) => dispatch({ type: 'SET_DISORDER', payload: id }), []);
  const setMedicationPrinciple = useCallback(
    (id: string | null) => dispatch({ type: 'SET_MEDICATION_PRINCIPLE', payload: id }),
    []
  );
  const setAtlasState = useCallback((id: string | null) => dispatch({ type: 'SET_ATLAS_STATE', payload: id }), []);
  const updateFilter = useCallback(
    (filter: Partial<FilterState>) => dispatch({ type: 'UPDATE_FILTER', payload: filter }),
    []
  );
  const resetSelection = useCallback(() => dispatch({ type: 'RESET_SELECTION' }), []);
  const toggleFavoriteItem = useCallback(
    (id: string) => dispatch({ type: 'TOGGLE_FAVORITE', payload: id }),
    []
  );

  return (
    <AtlasContext.Provider
      value={{
        state,
        setMode,
        setNeurotransmitter,
        setPathway,
        setBrainRegion,
        setDisorder,
        setMedicationPrinciple,
        setAtlasState,
        updateFilter,
        resetSelection,
        toggleFavoriteItem,
      }}
    >
      {children}
    </AtlasContext.Provider>
  );
}

// ─── Hook ────────────────────────────────────────────────────

export function useAtlas(): AtlasContextValue {
  const ctx = useContext(AtlasContext);
  if (!ctx) throw new Error('useAtlas must be used within AtlasProvider');
  return ctx;
}
