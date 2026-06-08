'use client';

import type { BrainRegion } from '@/lib/types';
import type { RegionDisplayState } from '@/lib/atlasSelectors';

// ══════════════════════════════════════════════════════════════
// KOHÄRENTES FARBSYSTEM – nach anatomisch-funktioneller Gruppe
//
//  🟣 Violet  = Mittelhirn-DA-Kerne (VTA, SNpc)    → die QUELLE
//  🔵 Indigo  = Kortex (PFC, ACC)                   → PLANUNG
//  🩵 Teal    = Striatum/Basalganglien (NAc, Str.)  → das TOR
//  🟡 Amber   = Limbisch (Amy, Hipp)                → EMOTION/GEDÄCHTNIS
//  🔷 Sky     = Hypothalamus / Hypophyse            → HORMONAL
//  🟢 Emerald = Kleinhirn                           → KOORDINATION
// ══════════════════════════════════════════════════════════════

type GroupColors = {
  fill: string;
  stroke: string;
  activeFill: string;
  activeStroke: string;
};

const GROUP: Record<string, GroupColors> = {
  // ── Mittelhirn-Kerne (Dopamin-Quelle) – Violet ────────────
  vta:  { fill: '#1c0f3e', stroke: '#9333ea', activeFill: '#2d185c', activeStroke: '#c084fc' },
  snpc: { fill: '#1c0f3e', stroke: '#a855f7', activeFill: '#2d185c', activeStroke: '#d8b4fe' },

  // ── Kortex – Indigo ────────────────────────────────────────
  pfc:  { fill: '#161260', stroke: '#6366f1', activeFill: '#22207a', activeStroke: '#818cf8' },
  acc:  { fill: '#161260', stroke: '#818cf8', activeFill: '#22207a', activeStroke: '#a5b4fc' },

  // ── Striatum / Basalganglien – Teal ───────────────────────
  nucleus_accumbens: { fill: '#023230', stroke: '#0d9488', activeFill: '#044040', activeStroke: '#2dd4bf' },
  dorsal_striatum:   { fill: '#023230', stroke: '#14b8a6', activeFill: '#044040', activeStroke: '#5eead4' },

  // ── Limbisches System – Amber ─────────────────────────────
  amygdala:    { fill: '#3e1c00', stroke: '#d97706', activeFill: '#572800', activeStroke: '#fbbf24' },
  hippocampus: { fill: '#3e1c00', stroke: '#f59e0b', activeFill: '#572800', activeStroke: '#fcd34d' },

  // ── Hypothalamus / Hypophyse – Sky ────────────────────────
  hypothalamus_arcuate: { fill: '#07203e', stroke: '#0284c7', activeFill: '#0a305a', activeStroke: '#38bdf8' },
  pituitary_anterior:   { fill: '#07203e', stroke: '#0ea5e9', activeFill: '#0a305a', activeStroke: '#7dd3fc' },

  // ── Kleinhirn – Emerald ────────────────────────────────────
  cerebellum: { fill: '#042016', stroke: '#059669', activeFill: '#063020', activeStroke: '#34d399' },

  // ── Erweiterungsareale (ausgeblendet, dezent) ─────────────
  retina:        { fill: '#0f172a', stroke: '#334155', activeFill: '#1e293b', activeStroke: '#475569' },
  olfactory_bulb:{ fill: '#0f172a', stroke: '#334155', activeFill: '#1e293b', activeStroke: '#475569' },
};

const DEFAULT_GROUP: GroupColors = {
  fill: '#0f1e30', stroke: '#4a7fb5', activeFill: '#152840', activeStroke: '#60a5fa',
};

interface BrainRegionNodeProps {
  region: BrainRegion;
  displayState: RegionDisplayState;
  isActive: boolean;
  onClick: (id: string) => void;
  onHover?: (e: React.MouseEvent, label: string, sub: string) => void;
  onLeave?: () => void;
}

export function BrainRegionNode({
  region, displayState, isActive, onClick, onHover, onLeave,
}: BrainRegionNodeProps) {
  const { cx, cy, rx = 20, ry = 14, labelOffsetX = 0, labelOffsetY = 22 } = region.svgCoordinate;
  const g = GROUP[region.id] ?? DEFAULT_GROUP;

  let fill    = g.fill;
  let stroke  = g.stroke;
  let sw      = 1.5;
  let opacity = 1;
  let pulse   = false;

  if (isActive) {
    fill = g.activeFill; stroke = g.activeStroke; sw = 2.5; pulse = true;
  } else {
    switch (displayState) {
      case 'highlighted':
        fill = g.activeFill; stroke = g.activeStroke; sw = 2; pulse = true;
        break;
      case 'active':
        fill = g.activeFill; stroke = g.activeStroke; sw = 2.5; pulse = true;
        break;
      case 'dimmed':
        opacity = 0.18;
        break;
    }
  }

  const abbr  = region.abbreviation ?? region.shortName ?? region.id.slice(0, 4).toUpperCase();
  const label = region.shortName ?? region.name;

  // Schriftgröße skaliert mit der Ellipsengröße
  const labelSize = Math.min(ry, 13) >= 12 ? 9 : 7.5;

  return (
    <g
      className="cursor-pointer"
      onClick={() => onClick(region.id)}
      onMouseEnter={(e) => onHover?.(e, region.name, region.summary)}
      onMouseLeave={onLeave}
      role="button"
      aria-label={region.name}
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick(region.id)}
      style={{ opacity }}
    >
      <title>{region.name}</title>

      {/* Pulsierender Glow-Ring bei aktiven/hervorgehobenen Regionen */}
      {pulse && (
        <ellipse
          cx={cx} cy={cy}
          rx={rx + 9} ry={ry + 8}
          fill="none"
          stroke={stroke}
          strokeWidth={1.5}
          style={{
            animation: 'regionPulse 2.2s ease-in-out infinite',
            filter: `drop-shadow(0 0 5px ${stroke})`,
          }}
        />
      )}

      {/* Region-Körper */}
      <ellipse
        cx={cx} cy={cy} rx={rx} ry={ry}
        fill={fill}
        stroke={stroke}
        strokeWidth={sw}
        style={{
          transition: 'fill 0.4s ease, stroke 0.4s ease, stroke-width 0.2s ease',
          filter: (isActive || displayState === 'highlighted')
            ? `drop-shadow(0 0 8px ${stroke}99)`
            : undefined,
        }}
      />

      {/* Innen-Label (Kürzel) */}
      <text
        x={cx} y={cy + 0.5}
        textAnchor="middle" dominantBaseline="middle"
        fontSize={labelSize} fontWeight="700"
        fill={displayState === 'dimmed' ? '#162030' : stroke}
        style={{ pointerEvents: 'none', userSelect: 'none' }}
      >
        {abbr}
      </text>

      {/* Außen-Label (Vollname) – nur wenn nicht gedimmt */}
      {displayState !== 'dimmed' && (
        <text
          x={cx + labelOffsetX}
          y={cy + labelOffsetY}
          textAnchor="middle"
          fontSize={6.5}
          fontWeight={isActive ? '700' : '400'}
          fill={isActive ? stroke : '#4a6a88'}
          style={{ pointerEvents: 'none', userSelect: 'none' }}
        >
          {label}
        </text>
      )}
    </g>
  );
}
