'use client';

import { Badge } from '@/components/ui/badge';
import type { Confidence } from '@/lib/types';
import { CONFIDENCE_LABELS } from '@/lib/constants';
import { cn } from '@/lib/utils';

interface ConfidenceBadgeProps {
  confidence: Confidence;
  className?: string;
}

const confidenceStyles: Record<Confidence, string> = {
  high: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  medium: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  low: 'bg-slate-500/15 text-slate-400 border-slate-500/30',
};

const confidenceDots: Record<Confidence, string[]> = {
  high: ['●', '●', '●'],
  medium: ['●', '●', '○'],
  low: ['●', '○', '○'],
};

export function ConfidenceBadge({ confidence, className }: ConfidenceBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn(
        'text-xs font-medium border gap-0.5',
        confidenceStyles[confidence],
        className
      )}
    >
      <span className="mr-1 tracking-tighter text-[10px]">
        {confidenceDots[confidence].join('')}
      </span>
      {CONFIDENCE_LABELS[confidence]}
    </Badge>
  );
}
