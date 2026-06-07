'use client';

import type { BrainRegion } from '@/lib/types';
import type { RegionDisplayState } from '@/lib/atlasSelectors';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

interface BrainRegionNodeProps {
  region: BrainRegion;
  displayState: RegionDisplayState;
  isActive: boolean;
  onClick: (id: string) => void;
  showLabel?: boolean;
}

const stateStyles: Record<RegionDisplayState, { fill: string; stroke: string; opacity: number }> = {
  normal: { fill: '#334155', stroke: '#64748b', opacity: 1 },
  highlighted: { fill: '#1e40af', stroke: '#60a5fa', opacity: 1 },
  dimmed: { fill: '#1e293b', stroke: '#334155', opacity: 0.4 },
  active: { fill: '#0f172a', stroke: '#f59e0b', opacity: 1 },
};

export function BrainRegionNode({
  region,
  displayState,
  isActive,
  onClick,
  showLabel = true,
}: BrainRegionNodeProps) {
  const { cx, cy, rx = 20, ry = 14, labelOffsetX = 0, labelOffsetY = 22 } = region.svgCoordinate;

  const styles = isActive
    ? { fill: '#0f172a', stroke: '#f59e0b', opacity: 1 }
    : stateStyles[displayState];

  const glowFilter = isActive || displayState === 'highlighted' ? 'url(#regionGlow)' : undefined;

  return (
    <Tooltip>
      <TooltipTrigger>
        <g
          className="cursor-pointer"
          onClick={() => onClick(region.id)}
          role="button"
          aria-label={`Hirnareal: ${region.name}`}
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onClick(region.id)}
        >
          {/* Glow ring for active/highlighted */}
          {(isActive || displayState === 'highlighted') && (
            <ellipse
              cx={cx}
              cy={cy}
              rx={rx + 6}
              ry={ry + 5}
              fill="none"
              stroke={isActive ? '#f59e0b' : '#60a5fa'}
              strokeWidth={1.5}
              opacity={0.4}
              className="animate-pulse"
            />
          )}

          {/* Main region ellipse */}
          <ellipse
            cx={cx}
            cy={cy}
            rx={rx}
            ry={ry}
            fill={styles.fill}
            stroke={styles.stroke}
            strokeWidth={isActive ? 2 : 1.5}
            opacity={styles.opacity}
            filter={glowFilter}
            className="transition-all duration-300"
          />

          {/* Abbreviation label inside */}
          <text
            x={cx}
            y={cy + 1}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={9}
            fontWeight="600"
            fill={styles.opacity < 0.5 ? '#475569' : '#94a3b8'}
            className="select-none pointer-events-none"
          >
            {region.shortName ?? region.abbreviation ?? region.name.substring(0, 4)}
          </text>

          {/* External label */}
          {showLabel && (
            <text
              x={cx + labelOffsetX}
              y={cy + labelOffsetY}
              textAnchor="middle"
              fontSize={8}
              fill={styles.opacity < 0.5 ? '#1e293b' : '#64748b'}
              className="select-none pointer-events-none"
            >
              {region.shortName ?? region.name.split(' ')[0]}
            </text>
          )}
        </g>
      </TooltipTrigger>
      <TooltipContent
        side="top"
        className="bg-slate-800 border-slate-700 text-slate-100 max-w-[200px]"
      >
        <p className="font-semibold text-sm">{region.name}</p>
        <p className="text-xs text-slate-300 mt-0.5">{region.summary}</p>
      </TooltipContent>
    </Tooltip>
  );
}
