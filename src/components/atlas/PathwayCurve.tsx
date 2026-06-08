'use client';

import type { Pathway } from '@/lib/types';
import type { PathwayDisplayState } from '@/lib/atlasSelectors';
import { PATHWAY_COLORS, STATE_COLORS } from '@/lib/constants';

interface PathwayCurveProps {
  pathway: Pathway;
  displayState: PathwayDisplayState;
  isActive: boolean;
  onClick: (id: string) => void;
}

function getColor(pathway: Pathway, displayState: PathwayDisplayState): string {
  const c = PATHWAY_COLORS[pathway.id];
  switch (displayState) {
    case 'increased':   return STATE_COLORS.increased;
    case 'decreased':   return STATE_COLORS.decreased;
    case 'blocked':     return STATE_COLORS.blocked;
    case 'modulated':   return STATE_COLORS.modulated;
    case 'partial':     return STATE_COLORS.partial;
    case 'highlighted': return c?.active ?? pathway.color;
    case 'dimmed':      return c?.dim   ?? pathway.color;
    default:            return c?.normal ?? pathway.color;
  }
}

function getStrokeWidth(displayState: PathwayDisplayState, isActive: boolean): number {
  if (isActive) return 3.5;
  if (displayState === 'dimmed') return 1;
  if (displayState === 'increased' || displayState === 'blocked') return 3;
  return 2;
}

function getOpacity(displayState: PathwayDisplayState): number {
  if (displayState === 'dimmed') return 0.12;
  if (displayState === 'normal') return 0.5;   // halbtransparent im Normalzustand
  return 0.92;                                  // aktiv / hervorgehoben: fast opak
}

function getDashArray(displayState: PathwayDisplayState, isActive: boolean): string | undefined {
  if (displayState === 'increased' || isActive) return '10 5';
  if (displayState === 'blocked')   return '5 3';
  if (displayState === 'modulated') return '8 4';
  return undefined;
}

function getMarker(displayState: PathwayDisplayState): string {
  if (displayState === 'blocked')   return 'url(#arrowBlocked)';
  if (displayState === 'increased') return 'url(#arrowIncreased)';
  if (displayState === 'decreased') return 'url(#arrowDecreased)';
  return 'url(#arrowNormal)';
}

export function PathwayCurve({ pathway, displayState, isActive, onClick }: PathwayCurveProps) {
  const color      = getColor(pathway, displayState);
  const strokeW    = getStrokeWidth(displayState, isActive);
  const opacity    = getOpacity(displayState);
  const dashArray  = getDashArray(displayState, isActive);
  const animated   = (displayState === 'increased' || isActive) && dashArray != null;
  const labelX     = pathway.svgPath.labelX ?? 0;
  const labelY     = pathway.svgPath.labelY ?? 0;

  return (
    <g
      className="cursor-pointer"
      onClick={() => onClick(pathway.id)}
      role="button"
      aria-label={pathway.name}
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick(pathway.id)}
    >
      <title>{pathway.name} – {pathway.summary}</title>

      {/* Fat invisible hit area */}
      <path
        d={pathway.svgPath.d}
        fill="none"
        stroke="transparent"
        strokeWidth={18}
        strokeLinecap="round"
      />

      {/* Glow under active path */}
      {(isActive || displayState === 'highlighted' || displayState === 'increased') && (
        <path
          d={pathway.svgPath.d}
          fill="none"
          stroke={color}
          strokeWidth={strokeW + 6}
          strokeLinecap="round"
          opacity={0.18}
        />
      )}

      {/* Main path */}
      <path
        d={pathway.svgPath.d}
        fill="none"
        stroke={color}
        strokeWidth={strokeW}
        strokeLinecap="round"
        strokeDasharray={dashArray}
        opacity={opacity}
        markerEnd={getMarker(displayState)}
        style={{
          transition: 'stroke 0.4s ease, opacity 0.4s ease',
          ...(animated ? { animation: 'pathwayFlow 1.8s linear infinite' } : {}),
        }}
      />

      {/* Label – only shown when active or highlighted */}
      {(isActive || displayState === 'highlighted' || displayState === 'increased' || displayState === 'blocked') && (
        <text
          x={labelX} y={labelY}
          textAnchor="middle"
          fontSize={7.5} fontWeight="700"
          fill={color} opacity={0.95}
          style={{ pointerEvents: 'none', userSelect: 'none' }}
        >
          {pathway.shortName}
        </text>
      )}
    </g>
  );
}
