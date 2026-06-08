'use client';

import { useState, useCallback } from 'react';
import { useAtlas } from '@/context/AtlasContext';
import { computePathwayDisplayStates, computeRegionDisplayStates } from '@/lib/atlasSelectors';
import { BrainRegionNode } from './BrainRegionNode';
import { PathwayCurve } from './PathwayCurve';

// ══════════════════════════════════════════════════════════════
// MEDIALE SAGITTALANSICHT – ViewBox 0 0 560 400
// ══════════════════════════════════════════════════════════════

// ── Großhirnrinde ──────────────────────────────────────────────
const BRAIN_CORTEX = `
  M 78 194
  C 60 162, 54 124, 60 88
  C 66 52, 88 34, 120 26
  C 150 18, 198 18, 254 28
  C 316 40, 376 70, 410 118
  C 434 150, 436 194, 424 230
  C 412 264, 386 282, 356 290
  C 324 298, 290 296, 260 284
  C 234 274, 216 258, 206 240
  C 198 224, 196 210, 196 200
  C 192 190, 168 196, 140 198
  C 112 200, 88 198, 78 194 Z
`;

// ── Corpus Callosum (Balken) ────────────────────────────────────
// Nur als Kontur sichtbar, niemals dominant — die Füllung bleibt
// fast transparent, die Stroke-Linie gibt die C-Form vor.
const CORPUS_CALLOSUM = `
  M 154 172
  C 140 155, 143 128, 162 112
  C 184 94, 222 86, 260 86
  C 300 86, 340 102, 356 130
  C 366 149, 361 166, 350 172
  C 336 177, 308 178, 274 178
  C 240 178, 208 177, 184 174
  C 167 173, 154 172, 154 172 Z
`;

// ── Kleinhirn ───────────────────────────────────────────────────
const CEREBELLUM = `
  M 352 254
  C 370 238, 404 234, 432 244
  C 458 254, 468 274, 460 296
  C 452 318, 428 334, 404 338
  C 378 342, 352 334, 336 318
  C 318 301, 316 278, 328 264
  C 338 252, 344 250, 352 254 Z
`;

// Folia (Querfalten)
const FOLIA = [
  'M 340 266 C 360 263, 388 266, 418 274',
  'M 334 280 C 356 277, 388 280, 422 288',
  'M 330 294 C 354 291, 388 294, 424 302',
  'M 330 308 C 354 305, 386 308, 418 316',
  'M 334 322 C 356 319, 380 322, 404 327',
];

// ── Hirnstamm ───────────────────────────────────────────────────
// Schlanke Röhre: Mittelhirn → Pons (Wulst anterior) → Medulla
// Liegt ANTERIOR des Kleinhirns – keine Überlappung
const BRAINSTEM = `
  M 318 256
  C 344 254, 364 264, 368 288
  C 372 312, 358 340, 345 356
  C 337 366, 325 370, 315 368
  C 302 364, 296 352, 298 332
  C 301 308, 306 282, 310 266
  C 313 256, 316 254, 318 256 Z
`;

// Rückenmark
const SPINAL_CORD = `
  M 310 366 C 310 374, 309 386, 309 396 L 321 396 C 321 386, 320 374, 320 366 Z
`;

// ── Zwischenhirn-Zone: korrektes Oval um den Thalamus ──────────
// Zentral unter dem Balken – NUR für den Zonen-Layer
const DIENCEPHALON_ZONE = `
  M 222 198
  C 248 190, 283 188, 318 200
  C 352 213, 364 234, 356 258
  C 347 280, 320 292, 290 292
  C 257 292, 226 278, 208 256
  C 191 234, 196 210, 222 198 Z
`;

// ── Sulci & Gyri Textur ─────────────────────────────────────────
const SULCI = [
  'M 112 32 C 132 22, 157 18, 182 20',
  'M 192 20 C 216 16, 244 18, 270 26',
  'M 280 26 C 308 24, 336 32, 360 46',
  'M 270 28 C 263 54, 256 90, 260 130 C 263 156, 258 178, 252 200',
  'M 376 66 C 386 94, 390 122, 384 150',
  'M 154 178 C 178 162, 218 152, 262 152 C 308 152, 348 168, 360 184',
  'M 182 230 C 212 244, 246 256, 282 262',
  'M 236 28 C 230 56, 222 92, 226 128',
];

// ══════════════════════════════════════════════════════════════
// HILFSFUNKTIONEN – Label-Rendering
// ══════════════════════════════════════════════════════════════

interface ZoneLabelProps {
  x: number;
  y: number;
  anchor: 'start' | 'middle' | 'end';
  title: string;
  subtitle: string;
  color: string;
}

function ZoneLabel({ x, y, anchor, title, subtitle, color }: ZoneLabelProps) {
  return (
    <>
      <text x={x} y={y} textAnchor={anchor} fontSize={9} fontWeight="700"
        fill={color.replace(/[\d.]+\)$/, '0.92)')}
        style={{ userSelect: 'none' }}>
        {title}
      </text>
      <text x={x} y={y + 12} textAnchor={anchor} fontSize={5.5}
        fill={color.replace(/[\d.]+\)$/, '0.58)')}
        style={{ userSelect: 'none' }}>
        {subtitle}
      </text>
    </>
  );
}

export function BrainMap() {
  const { state, setPathway, setBrainRegion } = useAtlas();

  const [tooltip, setTooltip] = useState<{
    x: number; y: number; label: string; sub: string;
  } | null>(null);

  const handleRegionHover = useCallback(
    (e: React.MouseEvent, label: string, sub: string) => {
      const rect = (e.currentTarget as Element).closest('svg')?.getBoundingClientRect();
      if (!rect) return;
      setTooltip({ x: e.clientX - rect.left, y: e.clientY - rect.top, label, sub });
    }, []
  );
  const handleLeave = useCallback(() => setTooltip(null), []);

  const pathwayDisplays = computePathwayDisplayStates(state);
  const regionDisplays  = computeRegionDisplayStates(state);
  const showDivisions   = state.filters.showBrainDivisions;

  return (
    <div className="relative w-full h-full">
      <svg
        viewBox="0 0 560 400"
        className="w-full h-full"
        aria-label="Interaktive Gehirnkarte – Dopaminsystem"
        style={{ display: 'block' }}
      >
        <defs>
          {/* ── Filter ─────────────────────────── */}
          <filter id="brainGlow" x="-5%" y="-5%" width="110%" height="110%">
            <feGaussianBlur stdDeviation="2" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>

          {/* ── Gradienten ─────────────────────── */}
          <linearGradient id="cortexGrad" x1="0.3" y1="0" x2="0.7" y2="1">
            <stop offset="0%"   stopColor="#0e2346" />
            <stop offset="55%"  stopColor="#0a1a34" />
            <stop offset="100%" stopColor="#061220" />
          </linearGradient>
          <linearGradient id="cbGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%"   stopColor="#091c30" />
            <stop offset="100%" stopColor="#050e1c" />
          </linearGradient>
          {/* Hirnstamm: sehr leicht rötlich, anatomisch korrekt */}
          <linearGradient id="stemGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%"   stopColor="#1a0e0e" />
            <stop offset="100%" stopColor="#0e0808" />
          </linearGradient>

          {/* ── Pfeilspitzen ───────────────────── */}
          <marker id="arrowNormal"    markerWidth="7" markerHeight="7" refX="4" refY="2.5" orient="auto">
            <path d="M0,0 L0,5 L7,2.5z" fill="#4a7fb5" opacity="0.65" />
          </marker>
          <marker id="arrowIncreased" markerWidth="7" markerHeight="7" refX="4" refY="2.5" orient="auto">
            <path d="M0,0 L0,5 L7,2.5z" fill="#FFD166" />
          </marker>
          <marker id="arrowDecreased" markerWidth="7" markerHeight="7" refX="4" refY="2.5" orient="auto">
            <path d="M0,0 L0,5 L7,2.5z" fill="#60a5fa" />
          </marker>
          <marker id="arrowBlocked"   markerWidth="7" markerHeight="7" refX="4" refY="2.5" orient="auto">
            <path d="M0,0 L0,5 L7,2.5z" fill="#f87171" />
          </marker>

          {/* ── Animationen ────────────────────── */}
          <style>{`
            @keyframes pathwayFlow {
              from { stroke-dashoffset: 0; }
              to   { stroke-dashoffset: -30; }
            }
            @keyframes regionPulse {
              0%, 100% { opacity: 0.25; }
              50%       { opacity: 0.70; }
            }
            @keyframes zoneFade {
              from { opacity: 0; transform: none; }
              to   { opacity: 1; transform: none; }
            }
          `}</style>
        </defs>

        {/* ══════════════════════════════════════════════════
            LAYER 1 – ANATOMISCHE BASISSTRUKTUREN
            Immer sichtbar, dezent, strukturgebend
            ══════════════════════════════════════════════════ */}

        {/* Großhirnrinde (Kortex-Silhouette) */}
        <path
          d={BRAIN_CORTEX}
          fill="url(#cortexGrad)"
          stroke="#1a4e82"
          strokeWidth={1.5}
          filter="url(#brainGlow)"
        />

        {/* Thalamus: Orientierungsoval, sehr subtil */}
        {/* opacity sehr gering → kein Blob, nur Kontur-Hinweis */}
        <ellipse
          cx={286} cy={228}
          rx={68} ry={42}
          fill="rgba(10, 28, 50, 0.40)"
          stroke="#1a3852"
          strokeWidth={0.8}
          opacity={0.45}
        />

        {/* Corpus Callosum: NUR als feine Kontur, minimal gefüllt */}
        {/* ⚠ KEIN Glow-Filter → kein Blob-Effekt mehr */}
        <path
          d={CORPUS_CALLOSUM}
          fill="rgba(20, 54, 90, 0.14)"
          stroke="#2260a0"
          strokeWidth={1.3}
        />

        {/* Kleinhirn */}
        <path d={CEREBELLUM} fill="url(#cbGrad)" stroke="#1a4e82" strokeWidth={1.2} />
        {/* Folia des Kleinhirns */}
        <g fill="none" stroke="#1d4060" strokeWidth={0.6} opacity={0.42} strokeLinecap="round">
          {FOLIA.map((d, i) => <path key={i} d={d} />)}
        </g>

        {/* Hirnstamm – liegt ANTERIOR des Kleinhirns */}
        <path d={BRAINSTEM} fill="url(#stemGrad)" stroke="#281414" strokeWidth={1.2} />
        {/* Rückenmark */}
        <path d={SPINAL_CORD} fill="url(#stemGrad)" stroke="#281414" strokeWidth={0.8} opacity={0.55} />

        {/* Sulci/Gyri Textur */}
        <g fill="none" stroke="#1c558e" strokeWidth={0.72} opacity={0.32} strokeLinecap="round">
          {SULCI.map((d, i) => <path key={i} d={d} />)}
        </g>
        {/* Sylvische Furche – etwas prominenter */}
        <path
          d="M 158 200 C 180 214, 210 228, 248 242"
          fill="none" stroke="#225ea8" strokeWidth={1.4} opacity={0.48} strokeLinecap="round"
        />

        {/* ── Permanente Struktur-Labels (NUR wenn zones AUS) ── */}
        {!showDivisions && (
          <g>
            {/* Lappen-Labels – klar platziert, nicht überlappend */}
            <text x={116} y={82}  textAnchor="middle" fontSize={7} fill="#1c5a90"
              fontWeight={500} style={{ userSelect: 'none' }}>Frontal</text>
            <text x={336} y={58}  textAnchor="middle" fontSize={7} fill="#1c5a90"
              fontWeight={500} style={{ userSelect: 'none' }}>Parietal</text>
            <text x={268} y={306} textAnchor="middle" fontSize={7} fill="#1c5a90"
              fontWeight={500} style={{ userSelect: 'none' }}>Temporal</text>
            {/* Balken-Label: zentriert im CC-Bogen */}
            <text x={257} y={133} textAnchor="middle" fontSize={6}
              fill="#1e5080" opacity={0.52} style={{ userSelect: 'none' }}>Balken</text>
          </g>
        )}

        {/* ══════════════════════════════════════════════════
            LAYER 2 – HIRNABSCHNITTE
            Nur aktiv wenn showBrainDivisions = true
            Klare Trennung: jede Zone = eine Farbe, eigene Labels
            ohne Überlappung miteinander
            ══════════════════════════════════════════════════ */}
        {showDivisions && (
          <g style={{ animation: 'zoneFade 0.35s ease' }}>

            {/* ────────────────────────────────────────────────
                GROSSHIRN (Telencephalon) – Blau
                = gesamte Großhirnrinde
                Label: Oben links im freien Frontallappen-Bereich
                Lappen als schwache "Sub-Items" darunter
                ──────────────────────────────────────────────── */}
            <path
              d={BRAIN_CORTEX}
              fill="rgba(56, 130, 195, 0.09)"
              stroke="rgba(90, 162, 235, 0.22)"
              strokeWidth={1.5}
            />

            {/* Hauptlabel Großhirn */}
            <ZoneLabel
              x={114} y={56} anchor="middle"
              title="Großhirn" subtitle="Telencephalon"
              color="rgba(90,165,240,1)"
            />
            {/* Lappen als untergeordnete Sub-Labels (kleiner, gedimmt) */}
            <text x={108} y={98} textAnchor="middle" fontSize={5.5}
              fill="rgba(90,165,210,0.40)" style={{ userSelect: 'none' }}>
              – Frontallappen
            </text>
            <text x={340} y={66} textAnchor="middle" fontSize={5.5}
              fill="rgba(90,165,210,0.40)" style={{ userSelect: 'none' }}>
              – Parietallappen
            </text>
            <text x={255} y={304} textAnchor="middle" fontSize={5.5}
              fill="rgba(90,165,210,0.40)" style={{ userSelect: 'none' }}>
              – Temporallappen
            </text>

            {/* ────────────────────────────────────────────────
                ZWISCHENHIRN (Diencephalon) – Cyan
                = Oval um Thalamus + Hypothalamus
                Label: LINKS des Ovals mit Leader-Line
                (Platz: cc liegt oben, keine Überlappung)
                ──────────────────────────────────────────────── */}
            <path
              d={DIENCEPHALON_ZONE}
              fill="rgba(14, 165, 233, 0.10)"
              stroke="rgba(56, 195, 255, 0.30)"
              strokeWidth={1.2}
              strokeDasharray="5 3"
              strokeLinecap="round"
            />
            {/* Thalamus-Binnenlabel (sehr dezent, illustrativ) */}
            <text x={286} y={220} textAnchor="middle" fontSize={6}
              fill="rgba(56,195,255,0.48)" style={{ userSelect: 'none' }}>
              Thalamus
            </text>

            {/* Zwischenhirn-Hauptlabel: LINKS, mit Leader-Line zur Zonenkante */}
            {/* Zonenkante links bei y=244 ≈ x=204 */}
            <ZoneLabel
              x={156} y={238} anchor="end"
              title="Zwischenhirn" subtitle="Diencephalon"
              color="rgba(56,195,255,1)"
            />
            {/* Leader Line: vom Label-Anker bis zur Zone-Randlinie */}
            <line
              x1={158} y1={244} x2={204} y2={244}
              stroke="rgba(56,195,255,0.28)" strokeWidth={0.9}
              strokeDasharray="3 2"
            />
            {/* Punkt an der Zonenkante */}
            <circle cx={205} cy={244} r={1.5} fill="rgba(56,195,255,0.50)" />

            {/* ────────────────────────────────────────────────
                HIRNSTAMM (Mittelhirn/Pons/Medulla) – Orange-Rot
                = Exakt die Hirnstamm-Röhre, KEIN Overlap mit Kleinhirn
                Label: RECHTS der Röhre mit Leader-Line
                ──────────────────────────────────────────────── */}
            <path
              d={BRAINSTEM}
              fill="rgba(220, 85, 60, 0.16)"
              stroke="rgba(248, 128, 96, 0.42)"
              strokeWidth={1.4}
              strokeLinecap="round"
            />

            {/* Hirnstamm-Label rechts */}
            {/* Hirnstamm rechter Rand bei y=285 ≈ x=368 */}
            <ZoneLabel
              x={380} y={276} anchor="start"
              title="Hirnstamm" subtitle="Mittelhirn · Pons · Medulla"
              color="rgba(248,128,96,1)"
            />
            {/* Leader Line */}
            <line
              x1={368} y1={286} x2={378} y2={286}
              stroke="rgba(248,128,96,0.30)" strokeWidth={0.9}
              strokeDasharray="3 2"
            />
            <circle cx={368} cy={286} r={1.5} fill="rgba(248,128,96,0.55)" />

            {/* ────────────────────────────────────────────────
                KLEINHIRN (Cerebellum) – Grün
                = Die Kleinhirn-Struktur, RECHTS des Hirnstamms
                Label: INNERHALB des Kleinhirns oben
                ──────────────────────────────────────────────── */}
            <path
              d={CEREBELLUM}
              fill="rgba(22, 190, 130, 0.13)"
              stroke="rgba(52, 220, 160, 0.36)"
              strokeWidth={1.4}
              strokeLinecap="round"
            />

            {/* Label: oben im Kleinhirn (y=248 ist oberhalb der Folia und Region-Circle) */}
            <ZoneLabel
              x={400} y={252} anchor="middle"
              title="Kleinhirn" subtitle="Cerebellum"
              color="rgba(52,220,160,1)"
            />

          </g>
        )}

        {/* ══════════════════════════════════════════════════
            LAYER 3 – HIRNAREALE (Dopamin-Strukturen)
            ══════════════════════════════════════════════════ */}
        {state.filters.showBrainRegions && regionDisplays.map(({ region, state: ds }) => (
          <BrainRegionNode
            key={region.id}
            region={region}
            displayState={ds}
            isActive={state.activeBrainRegionId === region.id}
            onClick={setBrainRegion}
            onHover={handleRegionHover}
            onLeave={handleLeave}
          />
        ))}

        {/* ══════════════════════════════════════════════════
            LAYER 4 – BAHNEN (immer über allem)
            ══════════════════════════════════════════════════ */}
        {state.filters.showPathways && pathwayDisplays.map(({ pathway, state: ds }) => (
          <PathwayCurve
            key={pathway.id}
            pathway={pathway}
            displayState={ds}
            isActive={state.activePathwayId === pathway.id}
            onClick={setPathway}
          />
        ))}

        {/* Kompass */}
        <text x="16" y="17" fontSize={7}   fill="#1c5490" style={{ userSelect: 'none' }}>Anterior →</text>
        <text x="16" y="27" fontSize={5.5} fill="#10283a" style={{ userSelect: 'none' }}>(Lateralansicht)</text>
      </svg>

      {/* HTML-Tooltip */}
      {tooltip && (
        <div
          className="pointer-events-none absolute z-50 bg-slate-900/95 border border-slate-600/80
                     text-slate-100 rounded-xl px-3 py-2 text-xs shadow-2xl max-w-[220px]
                     backdrop-blur-sm"
          style={{
            left: Math.min(tooltip.x + 16, 330),
            top:  Math.max(tooltip.y - 60, 4),
          }}
        >
          <p className="font-semibold text-sm leading-tight">{tooltip.label}</p>
          {tooltip.sub && <p className="text-slate-300 mt-1 leading-snug">{tooltip.sub}</p>}
        </div>
      )}
    </div>
  );
}
