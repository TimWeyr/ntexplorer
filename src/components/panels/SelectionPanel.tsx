'use client';

import { useAtlas } from '@/context/AtlasContext';
import {
  neurotransmitters,
  pathways,
  disorders,
  medicationPrinciples,
} from '@/data';
import { PATHWAY_COLORS } from '@/lib/constants';
import { cn } from '@/lib/utils';

interface SelectionButtonProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
  color?: string;
  shortName?: string;
}

function SelectionButton({ label, isActive, onClick, color, shortName }: SelectionButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full text-left px-3 py-2 rounded-lg text-sm transition-all duration-200',
        'border focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-offset-slate-900',
        isActive
          ? 'bg-slate-700 border-amber-500/70 text-slate-100 shadow-md'
          : 'bg-slate-800/50 border-slate-700/50 text-slate-300 hover:bg-slate-700/50 hover:border-slate-600',
      )}
      style={
        isActive && color
          ? { borderLeftColor: color, borderLeftWidth: 3, borderColor: undefined }
          : undefined
      }
    >
      <div className="flex items-center gap-2">
        {color && (
          <div
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: color }}
          />
        )}
        <span className="truncate">{shortName ?? label}</span>
        {isActive && <span className="ml-auto text-amber-400 text-xs">●</span>}
      </div>
    </button>
  );
}

export function SelectionPanel() {
  const { state, setPathway, setDisorder, setMedicationPrinciple, resetSelection } = useAtlas();

  const activeNT = neurotransmitters.find((n) => n.id === state.activeNeurotransmitterId);

  return (
    <div className="flex flex-col gap-4">
      {/* Neurotransmitter info */}
      {activeNT && (
        <div className="px-1">
          <div className="flex items-center gap-2 mb-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: activeNT.color }}
            />
            <span className="text-sm font-semibold text-slate-200">{activeNT.name}</span>
          </div>
          <p className="text-xs text-slate-400">{activeNT.class.join(', ')}</p>
        </div>
      )}

      {/* Pathways section */}
      {state.activeMode === 'neurotransmitters' && (
        <div>
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Bahnen
          </h3>
          <div className="flex flex-col gap-1">
            {pathways
              .filter((p) => !p.isExtensionPathway)
              .map((p) => {
                const colors = PATHWAY_COLORS[p.id];
                return (
                  <SelectionButton
                    key={p.id}
                    label={p.name}
                    shortName={p.shortName}
                    isActive={state.activePathwayId === p.id}
                    color={colors?.normal ?? p.color}
                    onClick={() =>
                      state.activePathwayId === p.id
                        ? setPathway(null)
                        : setPathway(p.id)
                    }
                  />
                );
              })}
            {state.filters.showExtensionRegions && (
              <>
                <div className="text-xs text-slate-500 mt-1 px-1">Erweiterungsbahnen</div>
                {pathways
                  .filter((p) => p.isExtensionPathway)
                  .map((p) => (
                    <SelectionButton
                      key={p.id}
                      label={p.name}
                      shortName={p.shortName}
                      isActive={state.activePathwayId === p.id}
                      color={p.color}
                      onClick={() =>
                        state.activePathwayId === p.id
                          ? setPathway(null)
                          : setPathway(p.id)
                      }
                    />
                  ))}
              </>
            )}
          </div>
        </div>
      )}

      {/* Disorders section */}
      {state.activeMode === 'disorders' && (
        <div>
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Störungen & Syndrome
          </h3>
          <div className="flex flex-col gap-1">
            {disorders.map((d) => (
              <SelectionButton
                key={d.id}
                label={d.name}
                shortName={d.shortName}
                isActive={state.activeDisorderId === d.id}
                onClick={() =>
                  state.activeDisorderId === d.id
                    ? resetSelection()
                    : setDisorder(d.id)
                }
              />
            ))}
          </div>
        </div>
      )}

      {/* Medication principles section */}
      {state.activeMode === 'medicationPrinciples' && (
        <div>
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Wirkprinzipien
          </h3>
          <div className="flex flex-col gap-1">
            {medicationPrinciples.map((m) => (
              <SelectionButton
                key={m.id}
                label={m.name}
                shortName={m.shortName}
                isActive={state.activeMedicationPrincipleId === m.id}
                onClick={() =>
                  state.activeMedicationPrincipleId === m.id
                    ? resetSelection()
                    : setMedicationPrinciple(m.id)
                }
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
