"use client";

import {
  Ban,
  Check,
  Clock,
  CreditCard,
  Mail,
  Pause,
  Pencil,
  Play,
  Receipt,
  RotateCcw,
  Tag,
  XCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { ActivityLog as ActivityLogEntry, ActivityLogType } from "@/types";

interface ActivityLogProps {
  entries: ActivityLogEntry[];
}

const config: Record<
  ActivityLogType,
  { icon: React.ElementType; iconClass: string; bgClass: string }
> = {
  subscription_created: {
    icon: Check,
    iconClass: "text-emerald-600 dark:text-emerald-400",
    bgClass: "bg-emerald-500/10",
  },
  subscription_updated: {
    icon: Pencil,
    iconClass: "text-blue-600 dark:text-blue-400",
    bgClass: "bg-blue-500/10",
  },
  subscription_canceled: {
    icon: Ban,
    iconClass: "text-red-600 dark:text-red-400",
    bgClass: "bg-red-500/10",
  },
  subscription_resumed: {
    icon: Play,
    iconClass: "text-emerald-600 dark:text-emerald-400",
    bgClass: "bg-emerald-500/10",
  },
  subscription_paused: {
    icon: Pause,
    iconClass: "text-amber-600 dark:text-amber-400",
    bgClass: "bg-amber-500/10",
  },
  plan_changed: {
    icon: Pencil,
    iconClass: "text-violet-600 dark:text-violet-400",
    bgClass: "bg-violet-500/10",
  },
  payment_succeeded: {
    icon: CreditCard,
    iconClass: "text-emerald-600 dark:text-emerald-400",
    bgClass: "bg-emerald-500/10",
  },
  payment_failed: {
    icon: XCircle,
    iconClass: "text-red-600 dark:text-red-400",
    bgClass: "bg-red-500/10",
  },
  payment_retried: {
    icon: RotateCcw,
    iconClass: "text-blue-600 dark:text-blue-400",
    bgClass: "bg-blue-500/10",
  },
  trial_extended: {
    icon: Clock,
    iconClass: "text-amber-600 dark:text-amber-400",
    bgClass: "bg-amber-500/10",
  },
  refund_issued: {
    icon: Receipt,
    iconClass: "text-pink-600 dark:text-pink-400",
    bgClass: "bg-pink-500/10",
  },
  coupon_applied: {
    icon: Tag,
    iconClass: "text-violet-600 dark:text-violet-400",
    bgClass: "bg-violet-500/10",
  },
  email_sent: {
    icon: Mail,
    iconClass: "text-slate-600 dark:text-slate-400",
    bgClass: "bg-slate-500/10",
  },
};

function formatRelativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const min = Math.floor(diff / 60000);
  const hr = Math.floor(min / 60);
  const day = Math.floor(hr / 24);
  if (min < 1) return "Just now";
  if (min < 60) return `${min}m ago`;
  if (hr < 24) return `${hr}h ago`;
  if (day < 30) return `${day}d ago`;
  const mo = Math.floor(day / 30);
  return `${mo}mo ago`;
}

export function ActivityLog({ entries }: ActivityLogProps) {
  if (entries.length === 0) {
    return (
      <div className="py-6 text-center text-sm text-muted-foreground">
        No activity recorded yet.
      </div>
    );
  }

  return (
    <ol className="relative space-y-3 pl-1">
      {entries.map((entry, idx) => {
        const cfg = config[entry.type];
        const Icon = cfg.icon;
        const isLast = idx === entries.length - 1;
        return (
          <li key={entry.id} className="relative flex gap-3">
            {!isLast && (
              <span
                aria-hidden
                className="absolute left-3 top-7 -bottom-3 w-px bg-border"
              />
            )}
            <div
              className={cn(
                "relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full ring-4 ring-background",
                cfg.bgClass
              )}
            >
              <Icon className={cn("size-3", cfg.iconClass)} />
            </div>
            <div className="min-w-0 flex-1 pb-1">
              <p className="text-sm font-medium leading-snug">
                {entry.description}
              </p>
              <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
                <span>{entry.actor}</span>
                <span>&middot;</span>
                <span>{formatRelativeTime(entry.createdAt)}</span>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
