'use client';

import { useAtlas } from '@/context/AtlasContext';
import type { ActiveMode } from '@/lib/types';
import { cn } from '@/lib/utils';
import { APP_NAME } from '@/lib/constants';
import { ExportControls } from '@/components/export/ExportControls';

const tabs: { id: ActiveMode; label: string; icon: string }[] = [
  { id: 'neurotransmitters', label: 'Neurotransmitter', icon: '⬡' },
  { id: 'disorders', label: 'Störungen & Symptome', icon: '⚕' },
  { id: 'medicationPrinciples', label: 'Wirkprinzipien', icon: '⊕' },
];

export function TopNav() {
  const { state, setMode } = useAtlas();

  return (
    <header className="h-14 border-b border-slate-800 bg-slate-950/95 backdrop-blur-sm flex items-center px-4 gap-4 shrink-0">
      {/* Logo / Title */}
      <div className="flex items-center gap-2 shrink-0">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-900 font-bold text-sm">
          N
        </div>
        <span className="font-semibold text-slate-200 text-sm hidden sm:block leading-tight">
          {APP_NAME}
        </span>
      </div>

      {/* Tab Navigation */}
      <nav className="flex items-center gap-1 flex-1" aria-label="Hauptnavigation">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={`nav-tab-${tab.id}`}
            onClick={() => setMode(tab.id)}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200',
              'focus:outline-none focus:ring-2 focus:ring-amber-500/50',
              state.activeMode === tab.id
                ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            )}
            aria-current={state.activeMode === tab.id ? 'page' : undefined}
          >
            <span className="text-base leading-none">{tab.icon}</span>
            <span className="hidden md:block">{tab.label}</span>
          </button>
        ))}
      </nav>

      {/* Export controls */}
      <ExportControls />
    </header>
  );
}
