"use client";

import { Activity, ArrowUpRight, Coins, Wallet } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { PlatformMetrics } from "@/types";

interface AdvancedMetricsProps {
  metrics: PlatformMetrics;
}

function formatMoney(n: number): string {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `$${(n / 1_000).toFixed(1)}k`;
  return `$${n.toFixed(2)}`;
}

export function AdvancedMetrics({ metrics }: AdvancedMetricsProps) {
  const nrrIsHealthy = metrics.nrr >= 100;

  const items = [
    {
      title: "ARPU",
      tooltip: "Average Revenue Per User",
      value: formatMoney(metrics.arpu),
      sub: "/ active subscriber",
      icon: Coins,
    },
    {
      title: "LTV",
      tooltip: "Customer Lifetime Value (ARPU / Churn)",
      value: formatMoney(metrics.ltv),
      sub: "projected lifetime",
      icon: Wallet,
    },
    {
      title: "NRR",
      tooltip: "Net Revenue Retention — >100% means expansion exceeds churn",
      value: `${metrics.nrr.toFixed(1)}%`,
      sub: nrrIsHealthy ? "expansion-positive" : "needs attention",
      icon: ArrowUpRight,
      tone: nrrIsHealthy ? "emerald" : "amber",
    },
  ];

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <div>
          <CardTitle className="flex items-center gap-2 text-sm font-semibold">
            <Activity className="size-4 text-muted-foreground" />
            Advanced metrics
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 divide-x">
          {items.map((item, idx) => (
            <div
              key={item.title}
              className={cn(
                "flex flex-col gap-1 px-4",
                idx === 0 && "pl-0",
                idx === items.length - 1 && "pr-0"
              )}
            >
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <item.icon className="size-3" />
                <span title={item.tooltip}>{item.title}</span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span
                  className={cn(
                    "text-2xl font-bold tracking-tight tabular-nums",
                    item.tone === "emerald" &&
                      "text-emerald-600 dark:text-emerald-400",
                    item.tone === "amber" &&
                      "text-amber-600 dark:text-amber-400"
                  )}
                >
                  {item.value}
                </span>
              </div>
              <span className="text-xs text-muted-foreground">{item.sub}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
