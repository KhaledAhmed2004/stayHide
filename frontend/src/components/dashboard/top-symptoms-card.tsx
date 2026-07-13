"use client";

import { useEffect, useState } from "react";

import Link from "next/link";
import {
  ArrowRight,
  Activity,
  Flame,
  Moon,
  BatteryLow,
  Brain,
  Frown,
  Cloud,
  Medal,
  Info,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { adminService, type TrackedSymptomItem } from "@/services/admin.service";
import { cn } from "@/lib/utils";

const SYMPTOM_META: Record<string, any> = {
  "Hot flashes": { icon: Flame, color: "text-rose-500", bg: "bg-rose-500/10", barColor: "bg-rose-500", desc: "Sudden feeling of heat, often with sweating" },
  "Night sweats": { icon: Moon, color: "text-indigo-400", bg: "bg-indigo-500/10", barColor: "bg-indigo-400", desc: "Hot flashes that wake you from sleep" },
  "Fatigue": { icon: BatteryLow, color: "text-amber-500", bg: "bg-amber-500/10", barColor: "bg-amber-500", desc: "Persistent tiredness despite rest" },
  "Sleep": { icon: Brain, color: "text-teal-400", bg: "bg-teal-500/10", barColor: "bg-teal-400", desc: "Difficulty falling or staying asleep" },
  "Mood swings": { icon: Frown, color: "text-sky-400", bg: "bg-sky-500/10", barColor: "bg-sky-400", desc: "Rapid shifts in mood without clear trigger" },
  "Brain fog": { icon: Cloud, color: "text-purple-400", bg: "bg-purple-500/10", barColor: "bg-purple-400", desc: "Difficulty thinking clearly, slow processing" },
  "Anxiety": { icon: Activity, color: "text-emerald-500", bg: "bg-emerald-500/10", barColor: "bg-emerald-500", desc: "New or worsening feelings of worry" },
  "Joint pain": { icon: Activity, color: "text-orange-500", bg: "bg-orange-500/10", barColor: "bg-orange-500", desc: "Aching in joints — knees, hips, hands" },
};

const DEFAULT_META = { icon: Activity, color: "text-muted-foreground", bg: "bg-muted", barColor: "bg-primary", desc: "Symptom tracked by members" };

export function TopSymptomsCard() {
  const [top, setTop] = useState<TrackedSymptomItem[]>([]);

  useEffect(() => {
    adminService.getTopTrackedSymptoms().then((res) => {
      if (res.success) {
        setTop(res.data);
      }
    });
  }, []);

  return (
    <Card className="lg:col-span-4 flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between pb-6">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-rose-500/10">
            <Activity className="size-5 text-rose-500" />
          </div>
          <div>
            <CardTitle className="text-base font-semibold">Top tracked symptoms</CardTitle>
            <p className="text-sm text-muted-foreground mt-0.5">
              Most logged by members in the last 30 days.
            </p>
          </div>
        </div>
        <Link href="/symptoms">
          <Button
            variant="outline"
            size="sm"
            className="h-9 gap-2 bg-transparent hover:bg-muted"
          >
            View all
            <ArrowRight className="size-3.5" />
          </Button>
        </Link>
      </CardHeader>
      <CardContent className="flex-1 pb-4">
        {top.length === 0 ? (
          <p className="text-sm text-muted-foreground py-6 text-center">
            No symptom data yet
          </p>
        ) : (
          <ul className="space-y-3">
            {top.map((s, idx) => (
              <SymptomRow key={s.name} symptom={s} rank={idx + 1} />
            ))}
          </ul>
        )}
        <div className="mt-6 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
          <Info className="size-3.5" />
          <span>Severity is calculated from member self-reported ratings (0-10)</span>
        </div>
      </CardContent>
    </Card>
  );
}

function SymptomRow({ symptom, rank }: { symptom: TrackedSymptomItem; rank: number }) {
  const meta = SYMPTOM_META[symptom.name] || DEFAULT_META;
  const Icon = meta.icon;
  const severity = symptom.severity ?? 0;
  const pct = (severity / 10) * 100;
  
  return (
    <li className="group flex items-center gap-4 rounded-2xl border border-border/50 bg-card/50 p-4 transition-colors hover:bg-muted/50">
      {/* Rank */}
      <RankBadge rank={rank} />

      {/* Icon */}
      <div className={cn("flex size-12 shrink-0 items-center justify-center rounded-xl", meta.bg)}>
        <Icon className={cn("size-6", meta.color)} />
      </div>

      {/* Title & Desc */}
      <div className="min-w-[140px] flex-1">
        <h4 className="text-sm font-semibold text-foreground">{symptom.name}</h4>
        <p className="mt-0.5 text-xs text-muted-foreground line-clamp-1" title={meta.desc}>
          {meta.desc}
        </p>
      </div>

      {/* Severity */}
      <div className="hidden min-w-[200px] flex-col gap-1.5 sm:flex flex-1">
        <span className="text-[10px] text-muted-foreground">Severity (avg)</span>
        <div className="flex items-center gap-3">
          <div className="relative h-2.5 flex-1 overflow-hidden rounded-full bg-muted">
            <div
              className={cn("absolute inset-y-0 left-0 rounded-full", meta.barColor)}
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className={cn("text-xs font-bold tabular-nums", meta.color)}>
            {severity.toFixed(1)}<span className="text-muted-foreground/50">/10</span>
          </span>
        </div>
      </div>

      {/* Reports */}
      <div className="min-w-[80px] text-right">
        <span className="block text-[10px] text-muted-foreground text-left">Reports</span>
        <span className="block text-sm font-bold tabular-nums text-foreground text-left mt-0.5">
          {symptom.reports.toLocaleString()}
        </span>
      </div>

      {/* Trend */}
      <div className="hidden min-w-[80px] flex-col items-end sm:flex">
        <div className={cn(
          "flex items-center gap-1 text-xs font-bold",
          symptom.trend > 0 ? "text-rose-500" : symptom.trend < 0 ? "text-emerald-500" : "text-muted-foreground"
        )}>
          {symptom.trend > 0 ? <TrendingUp className="size-3" /> : symptom.trend < 0 ? <TrendingDown className="size-3" /> : null}
          {Math.abs(symptom.trend)}%
        </div>
        <span className="mt-0.5 text-[10px] text-muted-foreground">vs last 30 days</span>
      </div>
    </li>
  );
}

function RankBadge({ rank }: { rank: number }) {
  if (rank > 3) {
    return (
      <div className="flex size-7 shrink-0 items-center justify-center rounded-full border bg-emerald-500/10 text-emerald-500 border-emerald-500/20 text-xs font-bold">
        {rank}
      </div>
    );
  }

  const themes = [
    { text: "text-[#fbc02d]", bg: "fill-[#fbc02d]/20", stroke: "stroke-[#fbc02d]" }, // Gold
    { text: "text-[#cfd8dc]", bg: "fill-[#cfd8dc]/20", stroke: "stroke-[#cfd8dc]" }, // Silver
    { text: "text-[#d84315]", bg: "fill-[#d84315]/20", stroke: "stroke-[#d84315]" }, // Bronze
  ];
  
  const theme = themes[rank - 1];

  return (
    <div className={cn("relative flex size-8 shrink-0 items-center justify-center", theme.text)}>
      <svg viewBox="0 0 24 30" className="absolute inset-0 size-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 2 h4 v3 h-4 z" className={cn(theme.bg, theme.stroke)} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M7 18 v9 l5 -3 l5 3 v-9" className={cn(theme.bg, theme.stroke)} strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="12" cy="11" r="8" className={theme.bg} />
        <circle cx="12" cy="11" r="8" className={theme.stroke} strokeWidth="1.5" />
        <circle cx="12" cy="11" r="6" className={theme.bg} />
      </svg>
      <span className="relative z-10 text-[11px] font-bold mt-[-5px]">{rank}</span>
    </div>
  );
}
