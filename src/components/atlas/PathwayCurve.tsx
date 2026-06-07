'use client';

import type { Pathway } from '@/lib/types';
import type { PathwayDisplayState } from '@/lib/atlasSelectors';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { PATHWAY_COLORS, STATE_COLORS } from '@/lib/constants';

interface PathwayCurveProps {
  pathway: Pathway;
  displayState: PathwayDisplayState;
  isActive: boolean;
  onClick: (id: string) => void;
}

function getPathwayColor(pathway: Pathway, displayState: PathwayDisplayState): string {
  const colors = PATHWAY_COLORS[pathway.id];
  if (!colors) return pathway.color;

  switch (displayState) {
    case 'increased': return STATE_COLORS.increased;
    case 'decreased': return STATE_COLORS.decreased;
    case 'blocked': return STATE_COLORS.blocked;
    case 'modulated': return STATE_COLORS.modulated;
    case 'partial': return STATE_COLORS.partial;
    case 'highlighted': return colors.active;
    case 'dimmed': return colors.dim;
    default: return colors.normal;
  }
}

function getStrokeWidth(displayState: PathwayDisplayState, isActive: boolean): number {
  if (isActive) return 3.5;
  switch (displayState) {
    case 'dimmed': return 1.5;
    case 'increased': return 3;
    case 'blocked': return 3;
    case 'highlighted': return 3;
    default: return 2;
  }
}

function getOpacity(displayState: PathwayDisplayState): number {
  switch (displayState) {
    case 'dimmed': return 0.2;
    case 'normal': return 0.65;
    default: return 1;
  }
}

function getDashArray(displayState: PathwayDisplayState): string | undefined {
  switch (displayState) {
    case 'blocked': return '6 3';
    case 'modulated': return '10 4';
    case 'partial': return '8 3 2 3';
    default: return undefined;
  }
}

function getArrowMarker(displayState: PathwayDisplayState): string {
  switch (displayState) {
    case 'blocked': return 'url(#arrowBlocked)';
    case 'increased': return 'url(#arrowIncreased)';
    case 'decreased': return 'url(#arrowDecreased)';
    default: return 'url(#arrowNormal)';
  }
}

export function PathwayCurve({ pathway, displayState, isActive, onClick }: PathwayCurveProps) {
  const color = getPathwayColor(pathway, displayState);
  const strokeWidth = getStrokeWidth(displayState, isActive);
  const opacity = getOpacity(displayState);
  const dashArray = getDashArray(displayState);
  const animated = displayState === 'increased' || isActive;

  const labelX = pathway.svgPath.labelX ?? 0;
  const labelY = pathway.svgPath.labelY ?? 0;

  return (
    <Tooltip>
      <TooltipTrigger>
        <g
          className="cursor-pointer"
          onClick={() => onClick(pathway.id)}
          role="button"
          aria-label={`Bahn: ${pathway.name}`}
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onClick(pathway.id)}
        >
          {/* Invisible thick hit area */}
          <path
            d={pathway.svgPath.d}
            fill="none"
            stroke="transparent"
            strokeWidth={16}
            strokeLinecap="round"
          />

          {/* Glow effect for active/highlighted/increased pathways */}
          {(isActive || displayState === 'highlighted' || displayState === 'increased') && (
            <path
              d={pathway.svgPath.d}
              fill="none"
              stroke={color}
              strokeWidth={strokeWidth + 4}
              strokeLinecap="round"
              opacity={0.2}
              filter="url(#pathwayGlow)"
            />
          )}

          {/* Main pathway line */}
          <path
            d={pathway.svgPath.d}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={dashArray}
            opacity={opacity}
            markerEnd={getArrowMarker(displayState)}
            className="transition-all duration-500"
            style={
              animated
                ? {
                    animation: 'pathwayFlow 2s linear infinite',
                    strokeDasharray: '12 6',
                    strokeDashoffset: 0,
                  }
                : undefined
            }
          />

          {/* Label */}
          {(isActive || displayState === 'highlighted' || displayState === 'increased' || displayState === 'blocked') && (
            <text
              x={labelX}
              y={labelY}
              textAnchor="middle"
              fontSize={8}
              fontWeight="600"
              fill={color}
              opacity={0.9}
              className="select-none pointer-events-none"
            >
              {pathway.shortName}
            </text>
          )}
        </g>
      </TooltipTrigger>
      <TooltipContent
        side="top"
        className="bg-slate-800 border-slate-700 text-slate-100 max-w-[220px]"
      >
        <div className="flex items-center gap-2 mb-1">
          <div className="w-3 h-1 rounded-full" style={{ backgroundColor: color }} />
          <p className="font-semibold text-sm">{pathway.name}</p>
        </div>
        <p className="text-xs text-slate-300">{pathway.summary}</p>
        {displayState !== 'normal' && displayState !== 'dimmed' && (
          <p className="text-xs text-amber-400 mt-1 font-medium capitalize">{displayState}</p>
        )}
      </TooltipContent>
    </Tooltip>
  );
}
