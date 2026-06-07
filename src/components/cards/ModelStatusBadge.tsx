'use client';

import { Badge } from '@/components/ui/badge';
import type { ModelStatus } from '@/lib/types';
import { MODEL_STATUS_LABELS } from '@/lib/constants';
import { cn } from '@/lib/utils';

interface ModelStatusBadgeProps {
  status: ModelStatus;
  className?: string;
}

const statusStyles: Record<ModelStatus, string> = {
  established: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
  teaching_model: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
  simplified: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
  controversial: 'bg-red-500/20 text-red-300 border-red-500/40',
  research_model: 'bg-violet-500/20 text-violet-300 border-violet-500/40',
};

const statusIcons: Record<ModelStatus, string> = {
  established: '✓',
  teaching_model: '📚',
  simplified: '◎',
  controversial: '⚠',
  research_model: '🔬',
};

export function ModelStatusBadge({ status, className }: ModelStatusBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn(
        'text-xs font-medium border',
        statusStyles[status],
        className
      )}
    >
      <span className="mr-1">{statusIcons[status]}</span>
      {MODEL_STATUS_LABELS[status]}
    </Badge>
  );
}
