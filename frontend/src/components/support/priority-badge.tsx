import {
  ArrowDown,
  ArrowUp,
  Equal,
  Flame,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { TicketPriority } from "@/types";

const config: Record<
  TicketPriority,
  { label: string; icon: React.ElementType; className: string }
> = {
  low: {
    label: "Low",
    icon: ArrowDown,
    className: "text-slate-500 dark:text-slate-400",
  },
  medium: {
    label: "Medium",
    icon: Equal,
    className: "text-blue-600 dark:text-blue-400",
  },
  high: {
    label: "High",
    icon: ArrowUp,
    className: "text-amber-600 dark:text-amber-400",
  },
  urgent: {
    label: "Urgent",
    icon: Flame,
    className: "text-red-600 dark:text-red-400",
  },
};

interface PriorityBadgeProps {
  priority: TicketPriority;
  className?: string;
  showLabel?: boolean;
}

export function PriorityBadge({
  priority,
  className,
  showLabel = true,
}: PriorityBadgeProps) {
  const c = config[priority];
  const Icon = c.icon;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 text-xs font-semibold",
        c.className,
        className
      )}
    >
      <Icon className="size-3.5" />
      {showLabel && <span>{c.label}</span>}
    </span>
  );
}
