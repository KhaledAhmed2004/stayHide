"use client";

import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useUsers } from "@/hooks/use-users";
import { cn } from "@/lib/utils";

interface FunnelStage {
  label: string;
  count: number;
  color: string;
  description: string;
}

export function SubscriberFunnelCard() {
  const users = useUsers();

  const trial = users.filter((u) => u.subscriptionStatus === "trialing").length;
  const active = users.filter((u) => u.subscriptionStatus === "active").length;
  const cancelled = users.filter(
    (u) => u.subscriptionStatus === "cancelled"
  ).length;
  const expired = users.filter(
    (u) => u.subscriptionStatus === "expired"
  ).length;
  const free = users.filter((u) => u.subscriptionStatus === "free").length;

  const total = users.length;
  const totalPaying = active;
  const conversionRate =
    trial + active === 0
      ? 0
      : Math.round((active / (trial + active)) * 100);
  const churnRate =
    active + cancelled === 0
      ? 0
      : Math.round((cancelled / (active + cancelled)) * 100);

  const stages: FunnelStage[] = [
    {
      label: "Free",
      count: free,
      color: "bg-slate-400",
      description: "Community-only access",
    },
    {
      label: "Trialing",
      count: trial,
      color: "bg-blue-500",
      description: "On 7-day free trial",
    },
    {
      label: "Active",
      count: active,
      color: "bg-emerald-500",
      description: "Paying subscribers",
    },
    {
      label: "Cancelled",
      count: cancelled + expired,
      color: "bg-rose-500",
      description: "Churned (cancelled/expired)",
    },
  ];

  const max = Math.max(...stages.map((s) => s.count), 1);

  return (
    <Card className="lg:col-span-4">
      <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0">
        <div>
          <CardTitle className="inline-flex items-center gap-2 text-base">
            <Users className="size-4 text-blue-500" />
            Subscriber funnel
          </CardTitle>
          <CardDescription>
            {total} total members · {totalPaying} paying
          </CardDescription>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 text-xs"
          nativeButton={false}
          render={<Link href="/users" />}
        >
          View all
          <ArrowRight className="ml-1 size-3" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-5">
        <ul className="space-y-3">
          {stages.map((stage) => {
            const pct = (stage.count / max) * 100;
            return (
              <li key={stage.label} className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">{stage.label}</p>
                    <p className="text-[11px] text-muted-foreground">
                      {stage.description}
                    </p>
                  </div>
                  <span className="text-base font-bold tabular-nums">
                    {stage.count}
                  </span>
                </div>
                <div className="relative h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className={cn(
                      "absolute inset-y-0 left-0 rounded-full",
                      stage.color
                    )}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>

        <div className="grid grid-cols-2 gap-3 border-t pt-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
              Trial conversion
            </p>
            <p
              className={cn(
                "mt-0.5 text-xl font-bold tabular-nums",
                conversionRate >= 30
                  ? "text-emerald-600 dark:text-emerald-400"
                  : conversionRate >= 15
                  ? "text-amber-600 dark:text-amber-400"
                  : "text-rose-600 dark:text-rose-400"
              )}
            >
              {conversionRate}%
            </p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
              Churn rate
            </p>
            <p
              className={cn(
                "mt-0.5 text-xl font-bold tabular-nums",
                churnRate <= 5
                  ? "text-emerald-600 dark:text-emerald-400"
                  : churnRate <= 10
                  ? "text-amber-600 dark:text-amber-400"
                  : "text-rose-600 dark:text-rose-400"
              )}
            >
              {churnRate}%
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
