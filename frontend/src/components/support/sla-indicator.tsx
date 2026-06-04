import { AlertTriangle, Clock, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface SlaIndicatorProps {
  slaDueAt: string | null;
  resolved?: boolean;
  className?: string;
  compact?: boolean;
}

function formatRemaining(ms: number): string {
  const abs = Math.abs(ms);
  const min = Math.floor(abs / 60000);
  const hr = Math.floor(min / 60);
  const day = Math.floor(hr / 24);
  if (min < 60) return `${min}m`;
  if (hr < 24) return `${hr}h ${min % 60}m`;
  return `${day}d ${hr % 24}h`;
}

export function SlaIndicator({
  slaDueAt,
  resolved,
  className,
  compact,
}: SlaIndicatorProps) {
  if (resolved) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400",
          className
        )}
      >
        <CheckCircle2 className="size-3" />
        {!compact && "Met"}
      </span>
    );
  }

  if (!slaDueAt) {
    return compact ? null : (
      <span className={cn("text-xs text-muted-foreground", className)}>—</span>
    );
  }

  const diff = new Date(slaDueAt).getTime() - Date.now();
  const breaching = diff < 0;
  const closing = diff > 0 && diff < 60 * 60 * 1000; // <1h

  if (breaching) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1 rounded-full bg-red-100 px-1.5 py-0.5 text-xs font-bold text-red-700 dark:bg-red-900/40 dark:text-red-300",
          className
        )}
      >
        <AlertTriangle className="size-3" />
        Breached {formatRemaining(diff)}
      </span>
    );
  }

  if (closing) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1 rounded-full bg-amber-100 px-1.5 py-0.5 text-xs font-bold text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
          className
        )}
      >
        <Clock className="size-3" />
        {formatRemaining(diff)} left
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 text-xs font-medium text-muted-foreground",
        className
      )}
    >
      <Clock className="size-3" />
      {formatRemaining(diff)} left
    </span>
  );
}
