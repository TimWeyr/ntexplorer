'use client';

import { useAtlas } from '@/context/AtlasContext';
import {
  pathwaysById,
  brainRegionsById,
  disordersById,
  medicationPrinciplesById,
  neurotransmittersById,
  symptomsById,
  atlasStatesById,
  receptorsById,
} from '@/data';
import { ModelStatusBadge } from '@/components/cards/ModelStatusBadge';
import { ConfidenceBadge } from '@/components/cards/ConfidenceBadge';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Separator } from '@/components/ui/separator';
import { PATHWAY_COLORS, DISCLAIMER_TEXT } from '@/lib/constants';
import { cn } from '@/lib/utils';

// ─── Sub-components ──────────────────────────────────────────

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">{title}</h4>
      {children}
    </div>
  );
}

function ListItem({ label, sub }: { label: string; sub?: string }) {
  return (
    <div className="flex items-start gap-2 py-1">
      <span className="text-amber-500 text-xs mt-0.5">▸</span>
      <div>
        <span className="text-sm text-slate-200">{label}</span>
        {sub && <p className="text-xs text-slate-400">{sub}</p>}
      </div>
    </div>
  );
}

function EffectIndicator({
  direction,
  label,
  isRisk,
}: {
  direction: 'up' | 'down' | 'block' | 'mod';
  label: string;
  isRisk?: boolean;
}) {
  const icons = { up: '↑', down: '↓', block: '⊗', mod: '◐' };
  const colors = {
    up: isRisk ? 'text-red-400' : 'text-emerald-400',
    down: isRisk ? 'text-red-400' : 'text-blue-400',
    block: 'text-red-400',
    mod: 'text-violet-400',
  };
  return (
    <div className="flex items-start gap-2 py-1">
      <span className={cn('text-sm font-bold shrink-0', colors[direction])}>{icons[direction]}</span>
      <span className="text-sm text-slate-200">{label}</span>
    </div>
  );
}

// ─── Content renderers ───────────────────────────────────────

function NeurotransmitterInfo({ id }: { id: string }) {
  const nt = neurotransmittersById[id];
  if (!nt) return null;

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-4 h-4 rounded-full" style={{ backgroundColor: nt.color }} />
          <h3 className="text-lg font-bold text-slate-100">{nt.name}</h3>
        </div>
        <p className="text-xs text-slate-400">{nt.synonyms.join(' · ')}</p>
        <div className="flex gap-1 mt-2 flex-wrap">
          <ModelStatusBadge status={nt.modelStatus} />
          <ConfidenceBadge confidence={nt.confidence} />
        </div>
      </div>

      <p className="text-sm text-slate-300 leading-relaxed">{nt.description}</p>

      <Separator className="bg-slate-700/50" />

      <Accordion openMultiple defaultValue={['synthesis', 'receptors', 'functions', 'note']}>
        <AccordionItem value="synthesis" className="border-slate-700/50">
          <AccordionTrigger className="text-sm font-medium text-slate-200 hover:no-underline py-2">
            Synthese & Metabolismus
          </AccordionTrigger>
          <AccordionContent className="pb-3">
            <div className="flex flex-col gap-2">
              {nt.synthesis.map((step, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                  <span className="text-slate-500">{step.precursor}</span>
                  <span className="text-amber-500/60">→</span>
                  <span className="text-slate-400 italic text-[10px]">[{step.enzyme}]</span>
                  <span className="text-amber-500/60">→</span>
                  <span className="font-semibold text-amber-300">{step.product}</span>
                </div>
              ))}
              <div className="mt-2">
                <p className="text-xs text-slate-400 font-medium mb-1">Signalbeendigung:</p>
                {nt.signalTermination.map((s, i) => (
                  <ListItem key={i} label={s} />
                ))}
              </div>
              <div className="mt-1">
                <p className="text-xs text-slate-400 font-medium mb-1">Metabolite:</p>
                <div className="flex gap-1 flex-wrap">
                  {nt.metabolites.map((m) => (
                    <Badge key={m} variant="outline" className="text-xs border-slate-700 text-slate-400">
                      {m}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="receptors" className="border-slate-700/50">
          <AccordionTrigger className="text-sm font-medium text-slate-200 hover:no-underline py-2">
            Rezeptoren
          </AccordionTrigger>
          <AccordionContent className="pb-3">
            {nt.receptorIds.map((rId) => {
              const r = receptorsById[rId];
              if (!r) return null;
              return (
                <div key={rId} className="mb-2 p-2 rounded bg-slate-800/50 border border-slate-700/30">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-slate-200">{r.name}</span>
                    <Badge variant="outline" className="text-[10px] border-slate-700 text-slate-400">
                      {r.family}
                    </Badge>
                    {r.isAutoreceptor && (
                      <Badge variant="outline" className="text-[10px] border-violet-700/50 text-violet-400">
                        Autorezeptor
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    {r.signalCoupling.join('/')} → cAMP {r.cAMPEffect}
                  </p>
                  {r.clinicalRelevance && (
                    <p className="text-xs text-amber-300/80 mt-1">{r.clinicalRelevance}</p>
                  )}
                </div>
              );
            })}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="functions" className="border-slate-700/50">
          <AccordionTrigger className="text-sm font-medium text-slate-200 hover:no-underline py-2">
            Funktionen
          </AccordionTrigger>
          <AccordionContent className="pb-3">
            <div className="flex flex-col gap-0.5">
              {nt.functions.map((f) => (
                <ListItem key={f} label={f} />
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {nt.modelNote && (
          <AccordionItem value="note" className="border-slate-700/50">
            <AccordionTrigger className="text-sm font-medium text-amber-400/80 hover:no-underline py-2">
              ⚑ Modellhinweis
            </AccordionTrigger>
            <AccordionContent className="pb-3">
              <p className="text-sm text-slate-300 italic leading-relaxed">{nt.modelNote}</p>
            </AccordionContent>
          </AccordionItem>
        )}
      </Accordion>
    </div>
  );
}

function PathwayInfo({ id }: { id: string }) {
  const p = pathwaysById[id];
  if (!p) return null;
  const colors = PATHWAY_COLORS[p.id];

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-4 h-1 rounded-full" style={{ backgroundColor: colors?.normal ?? p.color }} />
          <h3 className="text-lg font-bold text-slate-100">{p.name}</h3>
        </div>
        <p className="text-xs text-slate-400">
          {p.originRegionIds.join(', ')} → {p.targetRegionIds.join(', ')}
        </p>
        <div className="flex gap-1 mt-2 flex-wrap">
          <ModelStatusBadge status={p.modelStatus} />
          <ConfidenceBadge confidence={p.confidence} />
        </div>
      </div>

      <p className="text-sm text-slate-300 leading-relaxed">{p.description}</p>

      {p.memorySentence && (
        <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
          <p className="text-sm text-amber-300 italic">{p.memorySentence}</p>
        </div>
      )}

      <Accordion openMultiple defaultValue={['functions', 'dysfunction', 'clinical']}>
        <AccordionItem value="functions" className="border-slate-700/50">
          <AccordionTrigger className="text-sm font-medium text-slate-200 hover:no-underline py-2">
            Funktionen
          </AccordionTrigger>
          <AccordionContent className="pb-3">
            {p.functions.map((f) => <ListItem key={f} label={f} />)}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="dysfunction" className="border-slate-700/50">
          <AccordionTrigger className="text-sm font-medium text-slate-200 hover:no-underline py-2">
            Über- / Unterfunktion
          </AccordionTrigger>
          <AccordionContent className="pb-3">
            <div className="mb-3">
              <p className="text-xs font-medium text-emerald-400 mb-1">↑ Überfunktion</p>
              <p className="text-sm text-slate-300">{p.overactivity.description}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-blue-400 mb-1">↓ Unterfunktion</p>
              <p className="text-sm text-slate-300">{p.underactivity.description}</p>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="clinical" className="border-slate-700/50">
          <AccordionTrigger className="text-sm font-medium text-slate-200 hover:no-underline py-2">
            Klinische Bezüge
          </AccordionTrigger>
          <AccordionContent className="pb-3">
            <div className="flex flex-col gap-1">
              {p.disorderIds.map((dId) => {
                const d = disordersById[dId];
                return d ? <ListItem key={dId} label={d.name} sub={d.shortName} /> : null;
              })}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

function BrainRegionInfo({ id }: { id: string }) {
  const r = brainRegionsById[id];
  if (!r) return null;

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="text-lg font-bold text-slate-100">{r.name}</h3>
        {r.abbreviation && (
          <p className="text-xs text-slate-400 font-mono">{r.abbreviation}</p>
        )}
        <div className="flex gap-1 mt-2 flex-wrap">
          <ModelStatusBadge status={r.modelStatus} />
          <ConfidenceBadge confidence={r.confidence} />
        </div>
      </div>

      <p className="text-sm text-slate-300 leading-relaxed">{r.description}</p>

      {r.subregions && r.subregions.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {r.subregions.map((s) => (
            <Badge key={s} variant="outline" className="text-xs border-slate-700 text-slate-400">
              {s}
            </Badge>
          ))}
        </div>
      )}

      <Accordion openMultiple defaultValue={['functions', 'pathways']}>
        <AccordionItem value="functions" className="border-slate-700/50">
          <AccordionTrigger className="text-sm font-medium text-slate-200 hover:no-underline py-2">
            Funktionen
          </AccordionTrigger>
          <AccordionContent className="pb-3">
            {r.functions.map((f) => <ListItem key={f} label={f} />)}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="pathways" className="border-slate-700/50">
          <AccordionTrigger className="text-sm font-medium text-slate-200 hover:no-underline py-2">
            Beteiligte Bahnen
          </AccordionTrigger>
          <AccordionContent className="pb-3">
            {[...r.afferentPathwayIds, ...r.efferentPathwayIds].map((pId) => {
              const pw = pathwaysById[pId];
              return pw ? (
                <ListItem key={pId} label={pw.name} sub={`Ursprung: ${pw.originRegionIds.join(', ')} → Ziel: ${pw.targetRegionIds.join(', ')}`} />
              ) : null;
            })}
          </AccordionContent>
        </AccordionItem>

        {r.disorderIds.length > 0 && (
          <AccordionItem value="disorders" className="border-slate-700/50">
            <AccordionTrigger className="text-sm font-medium text-slate-200 hover:no-underline py-2">
              Klinische Bezüge
            </AccordionTrigger>
            <AccordionContent className="pb-3">
              {r.disorderIds.map((dId) => {
                const d = disordersById[dId];
                return d ? <ListItem key={dId} label={d.name} /> : null;
              })}
            </AccordionContent>
          </AccordionItem>
        )}
      </Accordion>
    </div>
  );
}

function DisorderInfo({ id }: { id: string }) {
  const d = disordersById[id];
  if (!d) return null;

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="text-lg font-bold text-slate-100">{d.name}</h3>
        <div className="flex gap-1 mt-2 flex-wrap">
          <ModelStatusBadge status={d.modelStatus} />
          <ConfidenceBadge confidence={d.confidence} />
        </div>
      </div>

      <p className="text-sm text-slate-300 leading-relaxed">{d.description}</p>

      {d.warningNote && (
        <div className="p-3 rounded-lg bg-amber-900/30 border border-amber-700/40">
          <p className="text-xs font-semibold text-amber-400 mb-1">⚠ Klinischer Hinweis</p>
          <p className="text-sm text-amber-200/80">{d.warningNote}</p>
        </div>
      )}

      <Accordion openMultiple defaultValue={['symptoms', 'pathways', 'treatment']}>
        <AccordionItem value="symptoms" className="border-slate-700/50">
          <AccordionTrigger className="text-sm font-medium text-slate-200 hover:no-underline py-2">
            Symptome
          </AccordionTrigger>
          <AccordionContent className="pb-3">
            {d.symptomIds.map((sId) => {
              const s = symptomsById[sId];
              return s ? <ListItem key={sId} label={s.name} sub={s.summary} /> : null;
            })}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="pathways" className="border-slate-700/50">
          <AccordionTrigger className="text-sm font-medium text-slate-200 hover:no-underline py-2">
            Betroffene Bahnen
          </AccordionTrigger>
          <AccordionContent className="pb-3">
            {d.pathwayDysfunctions.map((pd) => {
              const pw = pathwaysById[pd.pathwayId];
              return pw ? (
                <div key={pd.pathwayId} className="mb-2">
                  <EffectIndicator
                    direction={pd.direction === 'overactive' ? 'up' : pd.direction === 'underactive' ? 'down' : 'mod'}
                    label={pw.name}
                    isRisk={pd.direction === 'overactive'}
                  />
                  <p className="text-xs text-slate-400 ml-5">{pd.description}</p>
                </div>
              ) : null;
            })}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="treatment" className="border-slate-700/50">
          <AccordionTrigger className="text-sm font-medium text-slate-200 hover:no-underline py-2">
            Wirkprinzipien
          </AccordionTrigger>
          <AccordionContent className="pb-3">
            {d.medicationPrincipleIds.map((mId) => {
              const m = medicationPrinciplesById[mId];
              return m ? (
                <div key={mId} className="mb-2 p-2 rounded bg-slate-800/50 border border-slate-700/30">
                  <p className="text-sm font-medium text-slate-200">{m.name}</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Beispiele: {m.exampleMedications.slice(0, 3).join(', ')}
                  </p>
                </div>
              ) : null;
            })}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

function MedicationPrincipleInfo({ id }: { id: string }) {
  const m = medicationPrinciplesById[id];
  if (!m) return null;

  const symbolMap = {
    block: '⊗',
    activate: '●',
    partial: '◐',
    inhibit_reuptake: '⤇',
    release: '↑↑',
    inhibit_enzyme: '✂',
  };

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center gap-2">
          <span className="text-2xl">{symbolMap[m.visualSymbol]}</span>
          <h3 className="text-lg font-bold text-slate-100">{m.name}</h3>
        </div>
        <div className="flex gap-1 mt-2 flex-wrap">
          <ModelStatusBadge status={m.modelStatus} />
          <ConfidenceBadge confidence={m.confidence} />
        </div>
      </div>

      <p className="text-sm text-slate-300 leading-relaxed">{m.description}</p>

      <div className="p-2 rounded bg-slate-800/50 border border-slate-700/30">
        <p className="text-xs font-medium text-slate-400 mb-1">Mechanismus</p>
        <p className="text-sm text-slate-200">{m.mechanism}</p>
      </div>

      <Accordion openMultiple defaultValue={['effects', 'examples', 'risks']}>
        <AccordionItem value="effects" className="border-slate-700/50">
          <AccordionTrigger className="text-sm font-medium text-slate-200 hover:no-underline py-2">
            Bahneffekte
          </AccordionTrigger>
          <AccordionContent className="pb-3">
            {m.pathwayEffects.map((e) => {
              const pw = pathwaysById[e.pathwayId];
              const dirIcon = e.direction === 'increase' ? '↑' : e.direction === 'decrease' ? '↓' : e.direction === 'block' ? '⊗' : '◐';
              const dirColor = e.direction === 'block' ? 'text-red-400' : e.direction === 'increase' ? 'text-emerald-400' : e.direction === 'decrease' ? 'text-blue-400' : 'text-violet-400';
              return (
                <div key={e.pathwayId} className="mb-3 border-l-2 border-slate-700 pl-3">
                  <div className="flex items-center gap-2">
                    <span className={cn('font-bold text-sm', dirColor)}>{dirIcon}</span>
                    <span className="text-sm font-medium text-slate-200">{pw?.shortName ?? e.pathwayId}</span>
                  </div>
                  <p className="text-xs text-slate-300 mt-0.5">{e.primaryEffect}</p>
                  {e.sideEffectRisk && (
                    <p className="text-xs text-red-400/80 mt-0.5">⚠ {e.sideEffectRisk}</p>
                  )}
                </div>
              );
            })}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="examples" className="border-slate-700/50">
          <AccordionTrigger className="text-sm font-medium text-slate-200 hover:no-underline py-2">
            Beispiele (Substanzebene)
          </AccordionTrigger>
          <AccordionContent className="pb-3">
            <div className="flex flex-wrap gap-1">
              {m.exampleMedications.map((med) => (
                <Badge key={med} variant="outline" className="text-xs border-slate-600 text-slate-300">
                  {med}
                </Badge>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="risks" className="border-slate-700/50">
          <AccordionTrigger className="text-sm font-medium text-slate-200 hover:no-underline py-2">
            Risiken / Nebenwirkungen
          </AccordionTrigger>
          <AccordionContent className="pb-3">
            {m.risks.map((risk) => (
              <EffectIndicator key={risk} direction="down" label={risk} isRisk />
            ))}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="use" className="border-slate-700/50">
          <AccordionTrigger className="text-sm font-medium text-slate-200 hover:no-underline py-2">
            Klinische Anwendung
          </AccordionTrigger>
          <AccordionContent className="pb-3">
            {m.clinicalUse.map((u) => <ListItem key={u} label={u} />)}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

// ─── Welcome / Default Info ───────────────────────────────────

function WelcomeInfo() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="text-lg font-bold text-slate-100">Was ist Dopamin?</h3>
        <p className="text-sm text-slate-400 mt-1">Biogenes Amin · Catecholamin</p>
      </div>

      <p className="text-sm text-slate-300 leading-relaxed">
        Dopamin (DA) ist ein Neurotransmitter mit vielfältigen Rollen im Gehirn –
        von Motivation und Belohnung über motorische Kontrolle bis zur endokrinen Regulation.
      </p>

      <Section title="Synthese">
        <div className="flex items-center gap-2 text-xs flex-wrap">
          <span className="px-2 py-1 rounded bg-slate-800 text-slate-300">Tyrosin</span>
          <span className="text-amber-500">→</span>
          <span className="px-2 py-1 rounded bg-slate-800 text-slate-300">L-DOPA</span>
          <span className="text-amber-500">→</span>
          <span className="px-2 py-1 rounded bg-amber-900/40 border border-amber-700/40 text-amber-300 font-semibold">Dopamin</span>
        </div>
      </Section>

      <Section title="Rezeptorfamilien">
        <div className="grid grid-cols-2 gap-2">
          <div className="p-2 rounded bg-slate-800/60 border border-slate-700/40">
            <p className="text-xs font-semibold text-slate-300">D1-like (D1, D5)</p>
            <p className="text-xs text-slate-400">Gs · cAMP ↑</p>
          </div>
          <div className="p-2 rounded bg-slate-800/60 border border-slate-700/40">
            <p className="text-xs font-semibold text-slate-300">D2-like (D2, D3, D4)</p>
            <p className="text-xs text-slate-400">Gi/o · cAMP ↓</p>
          </div>
        </div>
      </Section>

      <Section title="Vier klassische Hauptbahnen">
        {[
          { name: 'Mesolimbisch', color: '#F5A623', desc: 'VTA → NAc, Motivation, Belohnung' },
          { name: 'Mesokortikal', color: '#00B4D8', desc: 'VTA → PFC, Kognition, Exekutive' },
          { name: 'Nigrostriatal', color: '#38B000', desc: 'SNpc → Striatum, Motorik' },
          { name: 'Tuberoinfundibulär', color: '#C77DFF', desc: 'ARC → HVL, Prolaktinhemmung' },
        ].map((b) => (
          <div key={b.name} className="flex items-start gap-2 py-1.5">
            <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: b.color }} />
            <div>
              <span className="text-sm font-medium text-slate-200">{b.name}</span>
              <p className="text-xs text-slate-400">{b.desc}</p>
            </div>
          </div>
        ))}
      </Section>

      <div className="p-3 rounded-lg bg-amber-900/20 border border-amber-700/30">
        <p className="text-xs font-semibold text-amber-400 mb-1">Klinischer Merksatz</p>
        <p className="text-sm text-amber-200/80 italic leading-relaxed">
          „Drehst du Dopamin hoch, verbesserst du Bewegung, riskierst aber psychotische Symptome.
          Drehst du Dopamin runter, dämpfst du Psychose, riskierst aber EPS und Prolaktinanstieg."
        </p>
      </div>

      <div className="p-2 rounded bg-slate-800/40 border border-slate-700/30">
        <p className="text-xs text-slate-400">{DISCLAIMER_TEXT}</p>
      </div>
    </div>
  );
}

// ─── Main InfoPanel ───────────────────────────────────────────

export function InfoPanel() {
  const { state } = useAtlas();

  return (
    <div className="h-full overflow-y-auto">
      <div className="p-4">
        {state.activePathwayId ? (
          <PathwayInfo id={state.activePathwayId} />
        ) : state.activeBrainRegionId ? (
          <BrainRegionInfo id={state.activeBrainRegionId} />
        ) : state.activeDisorderId ? (
          <DisorderInfo id={state.activeDisorderId} />
        ) : state.activeMedicationPrincipleId ? (
          <MedicationPrincipleInfo id={state.activeMedicationPrincipleId} />
        ) : state.activeNeurotransmitterId ? (
          state.activeMode === 'neurotransmitters' ? (
            <NeurotransmitterInfo id={state.activeNeurotransmitterId} />
          ) : (
            <WelcomeInfo />
          )
        ) : (
          <WelcomeInfo />
        )}
      </div>
    </div>
  );
}
