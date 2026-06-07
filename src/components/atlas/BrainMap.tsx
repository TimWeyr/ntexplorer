'use client';

import { useAtlas } from '@/context/AtlasContext';
import { computePathwayDisplayStates, computeRegionDisplayStates } from '@/lib/atlasSelectors';
import { BrainRegionNode } from './BrainRegionNode';
import { PathwayCurve } from './PathwayCurve';
import { SVG_VIEWBOX } from '@/lib/constants';

// Brain silhouette SVG path (stylized, didactically stable lateral view)
const BRAIN_SILHOUETTE = `
  M 95 200
  C 80 180, 72 155, 78 130
  C 84 105, 98 90, 118 82
  C 138 74, 162 72, 185 73
  C 215 74, 240 80, 262 88
  C 290 98, 316 112, 335 130
  C 358 150, 370 174, 372 200
  C 374 226, 368 248, 358 265
  C 375 270, 395 274, 408 268
  C 425 260, 432 245, 428 228
  C 424 210, 412 198, 400 195
  C 393 185, 387 172, 382 165
  C 370 148, 352 135, 335 125
  C 340 148, 345 172, 342 195
  C 358 200, 370 210, 374 225
  C 378 244, 368 262, 352 272
  C 335 282, 310 290, 285 295
  C 268 298, 250 300, 232 298
  C 218 296, 205 292, 192 285
  C 175 276, 160 262, 148 248
  C 138 236, 130 222, 124 208
  C 112 205, 100 202, 95 200 Z
`;

// Brain stem / medulla suggestion
const BRAINSTEM = `M 290 295 C 295 310, 300 325, 298 340 C 296 350, 290 355, 285 352 C 280 349, 277 342, 278 332 C 279 320, 283 308, 290 295 Z`;

// Cerebellum shape  
const CEREBELLUM_SHAPE = `M 355 262 C 370 255, 390 252, 408 258 C 422 262, 428 272, 422 282 C 416 292, 402 296, 388 294 C 372 292, 358 284, 352 275 C 349 270, 350 265, 355 262 Z`;

export function BrainMap() {
  const { state, setPathway, setBrainRegion } = useAtlas();

  const pathwayDisplays = computePathwayDisplayStates(state);
  const regionDisplays = computeRegionDisplayStates(state);

  const regionDisplayMap = new Map(regionDisplays.map((rd) => [rd.region.id, rd]));

  return (
    <div className="w-full h-full flex items-center justify-center">
      <svg
        viewBox={`${SVG_VIEWBOX.minX} ${SVG_VIEWBOX.minY} ${SVG_VIEWBOX.width} ${SVG_VIEWBOX.height}`}
        className="w-full h-full"
        aria-label="Interaktive Gehirnkarte"
        role="img"
        style={{ maxHeight: '100%', maxWidth: '100%' }}
      >
        <defs>
          {/* Glow filters */}
          <filter id="regionGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="pathwayGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="brainGlow" x="-5%" y="-5%" width="110%" height="110%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Arrow markers */}
          <marker id="arrowNormal" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto">
            <path d="M0,0 L0,6 L8,3 z" fill="#64748b" opacity="0.8" />
          </marker>
          <marker id="arrowIncreased" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto">
            <path d="M0,0 L0,6 L8,3 z" fill="#FFD166" />
          </marker>
          <marker id="arrowDecreased" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto">
            <path d="M0,0 L0,6 L8,3 z" fill="#4895EF" />
          </marker>
          <marker id="arrowBlocked" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto">
            <path d="M0,0 L0,6 L8,3 z" fill="#E63946" />
          </marker>

          {/* Gradient for brain silhouette */}
          <linearGradient id="brainGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>

          {/* Keyframe animations via CSS in SVG */}
          <style>{`
            @keyframes pathwayFlow {
              from { stroke-dashoffset: 0; }
              to { stroke-dashoffset: -36; }
            }
            @keyframes regionPulse {
              0%, 100% { opacity: 0.4; }
              50% { opacity: 0.8; }
            }
          `}</style>
        </defs>

        {/* ── Brain background silhouette ── */}
        <path
          d={BRAIN_SILHOUETTE}
          fill="url(#brainGrad)"
          stroke="#1e3a5f"
          strokeWidth={1.5}
          opacity={0.9}
          filter="url(#brainGlow)"
        />

        {/* Cerebellum */}
        <path
          d={CEREBELLUM_SHAPE}
          fill="#0f1f35"
          stroke="#1e3a5f"
          strokeWidth={1}
          opacity={0.85}
        />

        {/* Brainstem */}
        <path
          d={BRAINSTEM}
          fill="#0a1628"
          stroke="#1e3a5f"
          strokeWidth={1}
          opacity={0.7}
        />

        {/* Subtle cortical fold lines */}
        <g opacity={0.12} stroke="#4a7fb5" strokeWidth={0.8} fill="none">
          <path d="M 130 95 C 145 88, 165 85, 185 87" />
          <path d="M 200 80 C 220 77, 245 80, 265 88" />
          <path d="M 280 95 C 305 105, 325 118, 338 133" />
          <path d="M 110 130 C 118 115, 128 105, 142 98" />
          <path d="M 100 165 C 105 152, 112 140, 123 132" />
          <path d="M 108 200 C 106 185, 108 170, 114 158" />
        </g>

        {/* ── Region labels overlay ── */}
        {/* PFC label */}
        <text x="108" y="108" textAnchor="middle" fontSize={7} fill="#334155" opacity={0.6} className="select-none">
          Frontal
        </text>

        {/* Temporal label */}
        <text x="270" y="330" textAnchor="middle" fontSize={7} fill="#334155" opacity={0.6} className="select-none">
          Temporal
        </text>

        {/* Occipital label */}
        <text x="390" y="310" textAnchor="middle" fontSize={7} fill="#334155" opacity={0.6} className="select-none">
          Okzipital
        </text>

        {state.filters.showPathways &&
          pathwayDisplays.map(({ pathway, state: displayState }) => (
            <PathwayCurve
              key={pathway.id}
              pathway={pathway}
              displayState={displayState}
              isActive={state.activePathwayId === pathway.id}
              onClick={setPathway}
            />
          ))}

        {/* ── Brain Regions ── */}
        {state.filters.showBrainRegions &&
          regionDisplays.map(({ region, state: displayState }) => (
            <BrainRegionNode
              key={region.id}
              region={region}
              displayState={displayState}
              isActive={state.activeBrainRegionId === region.id}
              onClick={setBrainRegion}
            />
          ))}

        {/* ── Compass / Scale indicator ── */}
        <g opacity={0.3}>
          <text x="22" y="22" fontSize={8} fill="#64748b" className="select-none">
            Anterior →
          </text>
          <text x="22" y="34" fontSize={7} fill="#475569" className="select-none">
            (lateral view)
          </text>
        </g>
      </svg>
    </div>
  );
}
