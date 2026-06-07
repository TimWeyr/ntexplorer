'use client';

import { TopNav } from '@/components/navigation/TopNav';
import { BrainMap } from '@/components/atlas/BrainMap';
import { InfoPanel } from '@/components/panels/InfoPanel';
import { FilterPanel } from '@/components/panels/FilterPanel';
import { SelectionPanel } from '@/components/panels/SelectionPanel';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { useRef } from 'react';

export function AppShell() {
  const exportRef = useRef<HTMLDivElement>(null);

  return (
    <div className="h-screen flex flex-col bg-slate-950 overflow-hidden">
      {/* Top Navigation */}
      <TopNav />

      {/* Main Layout */}
      <div className="flex flex-1 min-h-0">
        {/* ── Left Sidebar ── */}
        <aside
          className="w-56 xl:w-64 border-r border-slate-800 bg-slate-950/80 flex flex-col shrink-0 hidden md:flex"
          aria-label="Auswahl und Filter"
        >
          <ScrollArea className="flex-1">
            <div className="p-3">
              <SelectionPanel />
            </div>
          </ScrollArea>

          <Separator className="bg-slate-800" />

          <div className="p-3">
            <FilterPanel />
          </div>
        </aside>

        {/* ── Center: Brain Map ── */}
        <main
          className="flex-1 min-w-0 flex flex-col relative"
          aria-label="Interaktive Gehirnkarte"
        >
          {/* Header stripe */}
          <div className="px-4 py-2 border-b border-slate-800/50 flex items-center gap-2 shrink-0">
            <div className="flex-1">
              <h1 className="text-sm font-semibold text-slate-200">
                Neurotransmitter-Atlas: Dopamin
              </h1>
              <p className="text-xs text-slate-400">
                Bahnen, Hirnareale, Funktionen, Störungen und Wirkprinzipien interaktiv verstehen.
              </p>
            </div>
          </div>

          {/* Brain Map */}
          <div
            ref={exportRef}
            id="atlas-export-target"
            className="flex-1 p-4 min-h-0"
          >
            <BrainMap />
          </div>

          {/* Legend */}
          <div className="px-4 py-2 border-t border-slate-800/50 shrink-0">
            <div className="flex items-center gap-4 flex-wrap">
              <span className="text-xs text-slate-500">Legende:</span>
              {[
                { label: 'Normal', color: '#64748b', dash: false },
                { label: 'Aktiv ↑', color: '#FFD166', dash: false },
                { label: 'Gemindert ↓', color: '#4895EF', dash: false },
                { label: 'Blockiert ⊗', color: '#E63946', dash: true },
                { label: 'Moduliert', color: '#9B5DE5', dash: true },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-1.5">
                  <div
                    className="h-0.5 w-6"
                    style={{
                      backgroundColor: item.color,
                      backgroundImage: item.dash
                        ? `repeating-linear-gradient(90deg, ${item.color} 0, ${item.color} 4px, transparent 4px, transparent 7px)`
                        : undefined,
                    }}
                  />
                  <span className="text-xs text-slate-500">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </main>

        {/* ── Right Sidebar: Info Panel ── */}
        <aside
          className="w-72 xl:w-80 border-l border-slate-800 bg-slate-950/80 flex flex-col shrink-0 hidden lg:flex"
          aria-label="Detailinformationen"
        >
          <div className="px-4 py-2.5 border-b border-slate-800 shrink-0">
            <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Details
            </h2>
          </div>
          <ScrollArea className="flex-1">
            <InfoPanel />
          </ScrollArea>
        </aside>
      </div>

      {/* Mobile: show info panel below on small screens */}
      <div className="lg:hidden border-t border-slate-800 h-48 shrink-0">
        <ScrollArea className="h-full">
          <InfoPanel />
        </ScrollArea>
      </div>
    </div>
  );
}
