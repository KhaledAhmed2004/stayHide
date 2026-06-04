import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import type { TicketStatus } from "@/types";

const config: Record<TicketStatus, { label: string; className: string }> = {
  open: {
    label: "Open",
    className:
      "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200 dark:border-blue-800",
  },
  in_progress: {
    label: "In progress",
    className:
      "bg-violet-100 text-violet-800 dark:bg-violet-900/30 dark:text-violet-300 border-violet-200 dark:border-violet-800",
  },
  pending: {
    label: "Pending",
    className:
      "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300 border-amber-200 dark:border-amber-800",
  },
  resolved: {
    label: "Resolved",
    className:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
  },
  closed: {
    label: "Closed",
    className:
      "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300 border-gray-200 dark:border-gray-700",
  },
};

interface TicketStatusBadgeProps {
  status: TicketStatus;
  className?: string;
}

export function TicketStatusBadge({ status, className }: TicketStatusBadgeProps) {
  const c = config[status];
  return (
    <Badge
      variant="outline"
      className={cn(
        "font-semibold px-2 py-0.5 rounded-full border whitespace-nowrap",
        c.className,
        className
      )}
    >
      <span className="mr-1.5 size-1.5 rounded-full bg-current" />
      {c.label}
    </Badge>
  );
}
