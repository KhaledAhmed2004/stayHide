"use client";

import Link from "next/link";
import { ArrowRight, Activity } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useSymptoms } from "@/hooks/use-symptoms";
import { cn } from "@/lib/utils";
import type { Symptom } from "@/types";

export function TopSymptomsCard() {
  const symptoms = useSymptoms();
  const top = symptoms
    .filter((s) => s.status === "published")
    .sort((a, b) => b.totalUserLogs - a.totalUserLogs)
    .slice(0, 6);

  const max = top[0]?.totalUserLogs ?? 1;

  return (
    <Card className="lg:col-span-4">
      <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0">
        <div>
          <CardTitle className="inline-flex items-center gap-2 text-base">
            <Activity className="size-4 text-rose-500" />
            Top tracked symptoms
          </CardTitle>
          <CardDescription>
            Most logged by members in the last 30 days.
          </CardDescription>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 text-xs"
          nativeButton={false}
          render={<Link href="/symptoms" />}
        >
          View all
          <ArrowRight className="ml-1 size-3" />
        </Button>
      </CardHeader>
      <CardContent>
        {top.length === 0 ? (
          <p className="text-sm text-muted-foreground py-6 text-center">
            No symptom data yet
          </p>
        ) : (
          <ul className="space-y-3">
            {top.map((s) => (
              <SymptomBar key={s.id} symptom={s} max={max} />
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}

function SymptomBar({ symptom, max }: { symptom: Symptom; max: number }) {
  const pct = (symptom.totalUserLogs / max) * 100;
  const severity = symptom.averageSeverity;

  return (
    <li className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <p className="truncate text-sm font-medium">{symptom.name}</p>
        <div className="flex items-center gap-3 shrink-0 text-xs">
          {severity !== null && (
            <span
              className={cn(
                "tabular-nums font-semibold",
                severity >= 7
                  ? "text-rose-600 dark:text-rose-400"
                  : severity >= 5
                  ? "text-amber-600 dark:text-amber-400"
                  : "text-emerald-600 dark:text-emerald-400"
              )}
            >
              {severity.toFixed(1)}/10
            </span>
          )}
          <span className="font-semibold tabular-nums text-muted-foreground">
            {symptom.totalUserLogs.toLocaleString()}
          </span>
        </div>
      </div>
      <div className="relative h-1.5 overflow-hidden rounded-full bg-muted">
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-rose-500/70"
          style={{ width: `${pct}%` }}
        />
      </div>
    </li>
  );
}
