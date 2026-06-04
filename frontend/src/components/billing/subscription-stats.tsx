"use client";

import {
  DollarSign,
  TrendingDown,
  TrendingUp,
  Users,
  UserX,
  Zap,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { PlatformMetrics } from "@/types";

interface SubscriptionStatsProps {
  metrics: PlatformMetrics;
}

function formatMoney(n: number): string {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `$${(n / 1_000).toFixed(1)}k`;
  return `$${n.toFixed(0)}`;
}

export function SubscriptionStats({ metrics }: SubscriptionStatsProps) {
  const growthIsUp = metrics.growthRate >= 0;
  const churnIsGood = metrics.churnRate < 5;

  const cards = [
    {
      title: "Monthly Recurring Revenue",
      value: formatMoney(metrics.mrr),
      icon: DollarSign,
      delta: metrics.growthRate,
      deltaLabel: "vs prior 30 days",
      tone: "emerald" as const,
      trendUp: growthIsUp,
    },
    {
      title: "Annual Run Rate",
      value: formatMoney(metrics.arr),
      icon: Zap,
      delta: null,
      sub: `${metrics.newLast30d} new this month`,
      tone: "blue" as const,
      trendUp: growthIsUp,
    },
    {
      title: "Active Subscribers",
      value: metrics.activeSubscribers.toLocaleString(),
      icon: Users,
      delta: null,
      sub: `${metrics.trialingSubscribers} in trial`,
      tone: "violet" as const,
      trendUp: growthIsUp,
    },
    {
      title: "Monthly Churn",
      value: `${metrics.churnRate}%`,
      icon: UserX,
      delta: null,
      sub: `${metrics.canceledLast30d} canceled in 30d`,
      tone: churnIsGood ? ("emerald" as const) : ("amber" as const),
      trendUp: churnIsGood,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((c) => {
        const tones = toneClasses[c.tone];
        return (
          <Card
            key={c.title}
            className={cn(
              "border-none bg-linear-to-br shadow-none ring-1",
              tones.wrap
            )}
          >
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle
                className={cn("text-xs font-semibold uppercase tracking-wide", tones.title)}
              >
                {c.title}
              </CardTitle>
              <div className={cn("p-2 rounded-lg", tones.iconBg)}>
                <c.icon className={cn("size-4", tones.icon)} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold tracking-tight">{c.value}</div>
              <div className="flex items-center gap-1.5 mt-1 text-xs">
                {c.delta != null ? (
                  <>
                    <span
                      className={cn(
                        "inline-flex items-center gap-0.5 font-semibold",
                        c.trendUp
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-red-600 dark:text-red-400"
                      )}
                    >
                      {c.trendUp ? (
                        <TrendingUp className="size-3" />
                      ) : (
                        <TrendingDown className="size-3" />
                      )}
                      {c.trendUp ? "+" : ""}
                      {c.delta}%
                    </span>
                    <span className={tones.hint}>{c.deltaLabel}</span>
                  </>
                ) : (
                  <span className={cn("font-medium", tones.hint)}>{c.sub}</span>
                )}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

const toneClasses = {
  emerald: {
    wrap: "from-emerald-500/10 to-emerald-500/5 ring-emerald-500/20",
    title: "text-emerald-700 dark:text-emerald-300",
    iconBg: "bg-emerald-500/20",
    icon: "text-emerald-600 dark:text-emerald-400",
    hint: "text-emerald-600/70 dark:text-emerald-400/70",
  },
  blue: {
    wrap: "from-blue-500/10 to-blue-500/5 ring-blue-500/20",
    title: "text-blue-700 dark:text-blue-300",
    iconBg: "bg-blue-500/20",
    icon: "text-blue-600 dark:text-blue-400",
    hint: "text-blue-600/70 dark:text-blue-400/70",
  },
  violet: {
    wrap: "from-violet-500/10 to-violet-500/5 ring-violet-500/20",
    title: "text-violet-700 dark:text-violet-300",
    iconBg: "bg-violet-500/20",
    icon: "text-violet-600 dark:text-violet-400",
    hint: "text-violet-600/70 dark:text-violet-400/70",
  },
  amber: {
    wrap: "from-amber-500/10 to-amber-500/5 ring-amber-500/20",
    title: "text-amber-700 dark:text-amber-300",
    iconBg: "bg-amber-500/20",
    icon: "text-amber-600 dark:text-amber-400",
    hint: "text-amber-600/70 dark:text-amber-400/70",
  },
};
