'use client';

import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { ModelStatusBadge } from './ModelStatusBadge';
import { ConfidenceBadge } from './ConfidenceBadge';
import type { KnowledgeBase } from '@/lib/types';
import { cn } from '@/lib/utils';

interface KnowledgeCardProps {
  item: KnowledgeBase;
  accentColor?: string;
  children?: React.ReactNode;
  className?: string;
  compact?: boolean;
}

export function KnowledgeCard({
  item,
  accentColor,
  children,
  className,
  compact = false,
}: KnowledgeCardProps) {
  return (
    <Card
      className={cn(
        'bg-slate-900/60 border-slate-700/50 backdrop-blur-sm',
        className
      )}
      style={accentColor ? { borderLeftColor: accentColor, borderLeftWidth: 3 } : undefined}
    >
      <CardHeader className={cn('pb-2', compact ? 'pt-3 px-3' : 'pt-4 px-4')}>
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className={cn('font-semibold text-slate-100 leading-tight', compact ? 'text-sm' : 'text-base')}>
              {item.name}
            </h3>
            {item.shortName && item.shortName !== item.name && (
              <span className="text-xs text-slate-400">{item.shortName}</span>
            )}
          </div>
          <div className="flex flex-wrap gap-1 shrink-0">
            <ModelStatusBadge status={item.modelStatus} />
          </div>
        </div>
        {!compact && (
          <div className="flex gap-1 mt-1">
            <ConfidenceBadge confidence={item.confidence} />
          </div>
        )}
      </CardHeader>

      <CardContent className={cn(compact ? 'px-3 pb-3' : 'px-4 pb-4')}>
        <p className={cn('text-slate-300 leading-relaxed', compact ? 'text-xs' : 'text-sm')}>
          {compact ? item.summary : item.description}
        </p>

        {children && <div className="mt-3">{children}</div>}

        {!compact && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-3">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700/50"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
