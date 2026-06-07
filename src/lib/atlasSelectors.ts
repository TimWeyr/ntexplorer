// ============================================================
// Neurotransmitter Atlas – Atlas Selectors
// Computes which regions/pathways to highlight from active state
// ============================================================

import type { AppState, Pathway, BrainRegion } from './types';
import {
  pathways,
  pathwaysById,
  brainRegionsById,
  disordersById,
  medicationPrinciplesById,
  atlasStatesById,
} from '@/data';

export type PathwayDisplayState =
  | 'normal'
  | 'highlighted'
  | 'dimmed'
  | 'increased'
  | 'decreased'
  | 'blocked'
  | 'modulated'
  | 'partial';

export type RegionDisplayState = 'normal' | 'highlighted' | 'dimmed' | 'active';

export interface PathwayDisplay {
  pathway: Pathway;
  state: PathwayDisplayState;
  note?: string;
  intensity?: 'mild' | 'moderate' | 'strong';
}

export interface RegionDisplay {
  region: BrainRegion;
  state: RegionDisplayState;
  note?: string;
}

function mapAtlasPathwayState(state: string): PathwayDisplayState {
  switch (state) {
    case 'increased': return 'increased';
    case 'decreased': return 'decreased';
    case 'blocked': return 'blocked';
    case 'modulated': return 'modulated';
    default: return 'normal';
  }
}

function mapAtlasRegionState(state: string): RegionDisplayState {
  switch (state) {
    case 'highlighted': return 'highlighted';
    case 'dimmed': return 'dimmed';
    default: return 'normal';
  }
}

export function computePathwayDisplayStates(
  state: AppState,
  allPathways: Pathway[] = pathways
): PathwayDisplay[] {
  // If an atlas state is active, use it
  if (state.activeAtlasStateId) {
    const atlasState = atlasStatesById[state.activeAtlasStateId];
    if (atlasState) {
      const highlights = new Map(atlasState.pathwayHighlights.map((h) => [h.pathwayId, h]));
      const activePathwayIds = new Set(atlasState.pathwayHighlights.map((h) => h.pathwayId));

      return allPathways
        .filter((p) => !p.isExtensionPathway || state.filters.showExtensionRegions)
        .map((p) => {
          if (highlights.has(p.id)) {
            const h = highlights.get(p.id)!;
            return {
              pathway: p,
              state: mapAtlasPathwayState(h.state),
              note: h.note,
              intensity: h.intensity,
            };
          }
          // Dim non-active pathways when some are highlighted
          return {
            pathway: p,
            state: activePathwayIds.size > 0 ? 'dimmed' : 'normal',
          };
        });
    }
  }

  // If a specific pathway is active
  if (state.activePathwayId) {
    return allPathways
      .filter((p) => !p.isExtensionPathway || state.filters.showExtensionRegions)
      .map((p) => ({
        pathway: p,
        state: p.id === state.activePathwayId ? 'highlighted' : 'dimmed',
      }));
  }

  // If a disorder is active
  if (state.activeDisorderId) {
    const disorder = disordersById[state.activeDisorderId];
    if (disorder) {
      const highlightSet = new Set(disorder.highlightPathwayIds);
      const dysfunctionMap = new Map(disorder.pathwayDysfunctions.map((d) => [d.pathwayId, d]));
      return allPathways
        .filter((p) => !p.isExtensionPathway || state.filters.showExtensionRegions)
        .map((p) => {
          if (dysfunctionMap.has(p.id)) {
            const d = dysfunctionMap.get(p.id)!;
            return {
              pathway: p,
              state: d.direction === 'overactive' ? 'increased' : d.direction === 'underactive' ? 'decreased' : 'modulated',
              note: d.description,
            };
          }
          return {
            pathway: p,
            state: highlightSet.has(p.id) ? 'highlighted' : 'dimmed',
          };
        });
    }
  }

  // If a medication principle is active
  if (state.activeMedicationPrincipleId) {
    const mp = medicationPrinciplesById[state.activeMedicationPrincipleId];
    if (mp) {
      const effectMap = new Map(mp.pathwayEffects.map((e) => [e.pathwayId, e]));
      return allPathways
        .filter((p) => !p.isExtensionPathway || state.filters.showExtensionRegions)
        .map((p) => {
          if (effectMap.has(p.id)) {
            const e = effectMap.get(p.id)!;
            let displayState: PathwayDisplayState = 'modulated';
            if (e.visualMarker === 'blocked') displayState = 'blocked';
            else if (e.visualMarker === 'increased') displayState = 'increased';
            else if (e.visualMarker === 'decreased') displayState = 'decreased';
            else if (e.visualMarker === 'partial') displayState = 'modulated';
            return { pathway: p, state: displayState, note: e.primaryEffect };
          }
          return { pathway: p, state: 'dimmed' };
        });
    }
  }

  // Default: show all pathways normally
  return allPathways
    .filter((p) => !p.isExtensionPathway || state.filters.showExtensionRegions)
    .map((p) => ({ pathway: p, state: 'normal' }));
}

export function computeRegionDisplayStates(
  state: AppState
): RegionDisplay[] {
  const allRegions = Object.values(brainRegionsById);

  // If an atlas state is active
  if (state.activeAtlasStateId) {
    const atlasState = atlasStatesById[state.activeAtlasStateId];
    if (atlasState) {
      const highlights = new Map(atlasState.regionHighlights.map((h) => [h.regionId, h]));
      return allRegions
        .filter((r) => !r.isExtensionRegion || state.filters.showExtensionRegions)
        .map((r) => {
          if (highlights.has(r.id)) {
            const h = highlights.get(r.id)!;
            return { region: r, state: mapAtlasRegionState(h.state), note: h.note };
          }
          return { region: r, state: 'normal' };
        });
    }
  }

  // If a brain region is active
  if (state.activeBrainRegionId) {
    return allRegions
      .filter((r) => !r.isExtensionRegion || state.filters.showExtensionRegions)
      .map((r) => ({
        region: r,
        state: r.id === state.activeBrainRegionId ? 'active' : 'normal',
      }));
  }

  // If a pathway is active – highlight connected regions
  if (state.activePathwayId) {
    const pathway = pathwaysById[state.activePathwayId];
    if (pathway) {
      const connectedIds = new Set([...pathway.originRegionIds, ...pathway.targetRegionIds]);
      return allRegions
        .filter((r) => !r.isExtensionRegion || state.filters.showExtensionRegions)
        .map((r) => ({
          region: r,
          state: connectedIds.has(r.id) ? 'highlighted' : 'dimmed',
        }));
    }
  }

  // If a disorder is active
  if (state.activeDisorderId) {
    const disorder = disordersById[state.activeDisorderId];
    if (disorder) {
      const highlightSet = new Set(disorder.highlightRegionIds);
      return allRegions
        .filter((r) => !r.isExtensionRegion || state.filters.showExtensionRegions)
        .map((r) => ({
          region: r,
          state: highlightSet.has(r.id) ? 'highlighted' : 'dimmed',
        }));
    }
  }

  // If a medication principle is active
  if (state.activeMedicationPrincipleId) {
    const mp = medicationPrinciplesById[state.activeMedicationPrincipleId];
    if (mp) {
      // Derive highlighted regions from affected pathways
      const affectedPathwayIds = new Set(mp.pathwayEffects.map((e) => e.pathwayId));
      const affectedRegionIds = new Set<string>();
      affectedPathwayIds.forEach((pid) => {
        const p = pathwaysById[pid];
        if (p) {
          p.originRegionIds.forEach((id) => affectedRegionIds.add(id));
          p.targetRegionIds.forEach((id) => affectedRegionIds.add(id));
        }
      });
      return allRegions
        .filter((r) => !r.isExtensionRegion || state.filters.showExtensionRegions)
        .map((r) => ({
          region: r,
          state: affectedRegionIds.has(r.id) ? 'highlighted' : 'dimmed',
        }));
    }
  }

  // Default
  return allRegions
    .filter((r) => !r.isExtensionRegion || state.filters.showExtensionRegions)
    .map((r) => ({ region: r, state: 'normal' }));
}

export function getActiveAtlasStateForSelection(state: AppState): string | null {
  if (state.activeDisorderId) {
    const disorder = disordersById[state.activeDisorderId];
    if (disorder) {
      // Find matching atlas state
      const matchingState = Object.values(atlasStatesById).find(
        (as) => as.triggerType === 'disorder' && as.triggerId === state.activeDisorderId
      );
      return matchingState?.id ?? null;
    }
  }
  if (state.activeMedicationPrincipleId) {
    const matchingState = Object.values(atlasStatesById).find(
      (as) =>
        as.triggerType === 'medication_principle' &&
        as.triggerId === state.activeMedicationPrincipleId
    );
    return matchingState?.id ?? null;
  }
  return null;
}
