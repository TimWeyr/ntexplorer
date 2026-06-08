'use client';

import { useAtlas } from '@/context/AtlasContext';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { LAYER_NAMES } from '@/lib/constants';
import type { FilterState } from '@/lib/types';

interface FilterRowProps {
  label: string;
  checked: boolean;
  onCheckedChange: (v: boolean) => void;
  id: string;
}

function FilterRow({ label, checked, onCheckedChange, id }: FilterRowProps) {
  return (
    <div className="flex items-center justify-between py-1.5">
      <label htmlFor={id} className="text-sm text-slate-300 cursor-pointer select-none">
        {label}
      </label>
      <Switch
        id={id}
        checked={checked}
        onCheckedChange={onCheckedChange}
        className="data-[state=checked]:bg-amber-500"
      />
    </div>
  );
}

export function FilterPanel() {
  const { state, updateFilter } = useAtlas();
  const f = state.filters;

  const update = (key: keyof FilterState) => (value: boolean) =>
    updateFilter({ [key]: value });

  return (
    <div className="flex flex-col gap-1">
      <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
        Anzeigeebenen
      </h3>

      <FilterRow
        id="filter-pathways"
        label={LAYER_NAMES.pathways}
        checked={f.showPathways}
        onCheckedChange={update('showPathways')}
      />
      <FilterRow
        id="filter-regions"
        label={LAYER_NAMES.brainRegions}
        checked={f.showBrainRegions}
        onCheckedChange={update('showBrainRegions')}
      />
      <FilterRow
        id="filter-divisions"
        label={LAYER_NAMES.brainDivisions}
        checked={f.showBrainDivisions}
        onCheckedChange={update('showBrainDivisions')}
      />
      <FilterRow
        id="filter-extension"
        label={LAYER_NAMES.extensionRegions}
        checked={f.showExtensionRegions}
        onCheckedChange={update('showExtensionRegions')}
      />

      <Separator className="my-2 bg-slate-700/50" />

      <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
        Informationsebenen
      </h3>

      <FilterRow
        id="filter-overactivity"
        label={LAYER_NAMES.overactivity}
        checked={f.showOveractivity}
        onCheckedChange={update('showOveractivity')}
      />
      <FilterRow
        id="filter-underactivity"
        label={LAYER_NAMES.underactivity}
        checked={f.showUnderactivity}
        onCheckedChange={update('showUnderactivity')}
      />
      <FilterRow
        id="filter-model-status"
        label={LAYER_NAMES.modelStatus}
        checked={f.showModelStatus}
        onCheckedChange={update('showModelStatus')}
      />
    </div>
  );
}
