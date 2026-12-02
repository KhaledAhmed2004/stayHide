"use client";

import { useEffect, useState, useId } from "react";
import { toast } from "sonner";
import {
  Activity,
  Download,
  Flame,
  Sparkles,
  TrendingUp,
  Users,
  Moon,
  BatteryLow,
  Brain,
  Frown,
  Cloud,
  Info,
} from "lucide-react";
import { Area, AreaChart } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { adminService, type AllSymptomsStatsItem } from "@/services/admin.service";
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

export default function SymptomsPage() {
  const [symptoms, setSymptoms] = useState<AllSymptomsStatsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService.getAllSymptomsStats().then((res) => {
      if (res.success) {
        setSymptoms(res.data.items);
      } else {
        toast.error("Failed to load symptoms stats");
      }
      setLoading(false);
    }).catch(() => {
      toast.error("Failed to load symptoms stats");
      setLoading(false);
    });
  }, []);

  const totalLogs = symptoms.reduce((acc, s) => acc + s.analytics.logs.total, 0);

  const handleExport = () => {
    if (symptoms.length === 0) return;
    const rows = [
      [
        "Name",
        "Tracking",
        "Commonness %",
        "Avg severity",
        "User logs",
      ],
      ...symptoms.map((s) => [
        s.name,
        s.trackingType,
        String(s.analytics.commonness.percentage),
        s.analytics.severity.average !== null ? s.analytics.severity.average.toFixed(1) : "N/A",
        String(s.analytics.logs.total),
      ]),
    ];
    const csv = rows
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `symptoms-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Exported ${symptoms.length} symptoms`);
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Symptom catalog
          </h1>
          <p className="text-muted-foreground mt-1">
            Symptoms members can track. Trigger links power the diet-symptom
            correlation engine.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={handleExport}
            className="h-10"
            disabled={symptoms.length === 0}
          >
            <Download className="mr-2 size-4" />
            Export CSV
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total user logs"
          value={totalLogs}
          hint="Symptom entries across all members"
          icon={TrendingUp}
          tone="violet"
          loading={loading}
        />
        <StatCard
          title="Engagement"
          value={
            symptoms.length > 0
              ? Math.round(totalLogs / symptoms.length)
              : 0
          }
          hint="Avg logs per symptom"
          icon={Users}
          tone="emerald"
          loading={loading}
        />
      </div>

      {/* Table */}
      <Card className="overflow-hidden p-0">
        <CardContent className="p-0">
          {loading ? (
            <Table>
              <TableHeader className="bg-muted/30">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-16 pl-6">SL</TableHead>
                  <TableHead>Symptom</TableHead>
                  <TableHead>Tracking</TableHead>
                  <TableHead>
                    <div className="flex items-center gap-1.5" title="Percentage of users experiencing this symptom">
                      Commonness <Info className="size-3.5 text-muted-foreground" />
                    </div>
                  </TableHead>
                  <TableHead>
                    <div className="flex items-center gap-1.5" title="Average severity rating out of 10 based on user logs">
                      Avg severity <Info className="size-3.5 text-muted-foreground" />
                    </div>
                  </TableHead>
                  <TableHead>User logs</TableHead>
                  <TableHead>Trend (30d)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {Array.from({ length: 5 }).map((_, i) => (
                  <SymptomRowSkeleton key={i} />
                ))}
              </TableBody>
            </Table>
          ) : symptoms.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
              <Sparkles className="size-7 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">No symptoms found.</p>
            </div>
          ) : (
            <Table>
              <TableHeader className="bg-muted/30">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-16 pl-6">SL</TableHead>
                  <TableHead>Symptom</TableHead>
                  <TableHead>Tracking</TableHead>
                  <TableHead>
                    <div className="flex items-center gap-1.5" title="Percentage of users experiencing this symptom">
                      Commonness <Info className="size-3.5 text-muted-foreground" />
                    </div>
                  </TableHead>
                  <TableHead>
                    <div className="flex items-center gap-1.5" title="Average severity rating out of 10 based on user logs">
                      Avg severity <Info className="size-3.5 text-muted-foreground" />
                    </div>
                  </TableHead>
                  <TableHead>User logs</TableHead>
                  <TableHead>Trend (30d)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {symptoms.map((s, idx) => (
                  <SymptomRow
                    key={s.name}
                    symptom={s}
                    index={idx + 1}
                  />
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function SymptomRow({
  symptom,
  index,
}: {
  symptom: AllSymptomsStatsItem;
  index: number;
}) {
  return (
    <TableRow
      className="transition-colors hover:bg-muted/40 cursor-default"
    >
      <TableCell className="pl-4">
        <RankBadge rank={index} />
      </TableCell>
      <TableCell className="max-w-md">
        <div className="flex items-start gap-3 min-w-0">
          <div className={cn("mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl", SYMPTOM_META[symptom.name]?.bg || DEFAULT_META.bg)}>
            {(() => {
              const meta = SYMPTOM_META[symptom.name] || DEFAULT_META;
              const Icon = meta.icon;
              return <Icon className={cn("size-5", meta.color)} />;
            })()}
          </div>
          <div className="min-w-0 flex-1 pt-0.5">
            <p className="text-sm font-semibold">{symptom.name}</p>
            <p className="mt-0.5 text-xs text-muted-foreground line-clamp-1" title={SYMPTOM_META[symptom.name]?.desc}>
              {SYMPTOM_META[symptom.name]?.desc || DEFAULT_META.desc}
            </p>
          </div>
        </div>
      </TableCell>

      <TableCell>
        <span className="text-sm">{symptom.trackingType}</span>
      </TableCell>
      <TableCell>
        <PrevalenceBar value={symptom.analytics.commonness.percentage} barColor={SYMPTOM_META[symptom.name]?.barColor} />
      </TableCell>
      <TableCell>
        {symptom.analytics.severity.average !== null ? (
          <div className="flex items-center gap-2">
            <div className="relative h-1.5 w-10 overflow-hidden rounded-full bg-muted">
              <div
                className={cn("absolute inset-y-0 left-0 rounded-full", SYMPTOM_META[symptom.name]?.barColor || DEFAULT_META.barColor)}
                style={{ width: `${(symptom.analytics.severity.average / 10) * 100}%` }}
              />
            </div>
            <span
              className={cn(
                "text-sm font-semibold tabular-nums",
                symptom.analytics.severity.average >= 7
                  ? "text-rose-600 dark:text-rose-400"
                  : symptom.analytics.severity.average >= 5
                    ? "text-amber-600 dark:text-amber-400"
                    : "text-emerald-600 dark:text-emerald-400"
              )}
            >
              {symptom.analytics.severity.average.toFixed(1)}
            </span>
          </div>
        ) : (
          <span className="text-sm text-muted-foreground">--</span>
        )}
      </TableCell>
      <TableCell>
        <span
          className={cn(
            "text-sm font-semibold tabular-nums",
            symptom.analytics.logs.total === 0 && "text-muted-foreground"
          )}
        >
          {symptom.analytics.logs.total.toLocaleString()}
        </span>
      </TableCell>
      <TableCell>
        <TrendSparkline
          data={symptom.analytics.trend.points}
          trendPct={symptom.analytics.trend.changePercentage}
          color={SYMPTOM_META[symptom.name]?.color || DEFAULT_META.color}
        />
      </TableCell>
    </TableRow>
  );
}

function SymptomRowSkeleton() {
  return (
    <TableRow className="hover:bg-transparent">
      <TableCell className="pl-4">
        <Skeleton className="size-8 rounded-full" />
      </TableCell>
      <TableCell className="max-w-md">
        <div className="flex items-start gap-3 min-w-0">
          <Skeleton className="size-10 shrink-0 rounded-xl" />
          <div className="min-w-0 flex-1 pt-0.5 space-y-1.5">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-48" />
          </div>
        </div>
      </TableCell>
      <TableCell>
        <Skeleton className="h-4 w-20" />
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-2">
          <Skeleton className="h-1.5 w-16 rounded-full" />
          <Skeleton className="h-3 w-6" />
        </div>
      </TableCell>
      <TableCell>
        <Skeleton className="h-4 w-12" />
      </TableCell>
      <TableCell>
        <Skeleton className="h-4 w-16" />
      </TableCell>
      <TableCell>
        <Skeleton className="h-8 w-24" />
      </TableCell>
    </TableRow>
  );
}

function PrevalenceBar({ value, barColor }: { value: number; barColor?: string }) {
  const defaultTone =
    value >= 60
      ? "bg-rose-500"
      : value >= 40
        ? "bg-amber-500"
        : value >= 20
          ? "bg-blue-500"
          : "bg-slate-400";
  return (
    <div className="flex items-center gap-2">
      <div className="relative h-1.5 w-16 overflow-hidden rounded-full bg-muted">
        <div
          className={cn("absolute inset-y-0 left-0 rounded-full", barColor || defaultTone)}
          style={{ width: `${value}%` }}
        />
      </div>
      <span className="text-xs font-medium tabular-nums text-muted-foreground">
        {value}%
      </span>
    </div>
  );
}

function StatCard({
  title,
  value,
  hint,
  icon: Icon,
  tone,
  loading,
}: {
  title: string;
  value: string | number;
  hint?: string;
  icon: any;
  tone: "blue" | "emerald" | "rose" | "amber" | "violet";
  loading?: boolean;
}) {
  const tones = {
    blue: {
      bg: "bg-blue-100 dark:bg-blue-900/30",
      icon: "text-blue-600 dark:text-blue-400",
      hint: "text-blue-600/80 dark:text-blue-400/80",
    },
    emerald: {
      bg: "bg-emerald-100 dark:bg-emerald-900/30",
      icon: "text-emerald-600 dark:text-emerald-400",
      hint: "text-emerald-600/80 dark:text-emerald-400/80",
    },
    rose: {
      bg: "bg-rose-100 dark:bg-rose-900/30",
      icon: "text-rose-600 dark:text-rose-400",
      hint: "text-rose-600/80 dark:text-rose-400/80",
    },
    amber: {
      bg: "bg-amber-100 dark:bg-amber-900/30",
      icon: "text-amber-600 dark:text-amber-400",
      hint: "text-amber-600/80 dark:text-amber-400/80",
    },
    violet: {
      bg: "bg-violet-100 dark:bg-violet-900/30",
      icon: "text-violet-600 dark:text-violet-400",
      hint: "text-violet-600/80 dark:text-violet-400/80",
    },
  };

  const t = tones[tone];
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className={cn("flex size-8 items-center justify-center rounded-lg", t.bg)}>
          <Icon className={cn("size-4", t.icon)} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold tracking-tight">
          {loading ? (
            <Skeleton className="h-8 w-20 mt-1 mb-1" />
          ) : typeof value === "number" ? (
            value.toLocaleString()
          ) : (
            value
          )}
        </div>
        <div className={cn("flex items-center mt-1 text-xs", t.hint)}>
          <span className="font-medium">{hint}</span>
        </div>
      </CardContent>
    </Card>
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

function TrendSparkline({ data, trendPct, color }: { data: number[], trendPct: number | null, color: string }) {
  const gradientId = useId();
  if (!data || data.length === 0 || trendPct === null) return <span className="text-muted-foreground text-sm">--</span>;

  const isUp = trendPct > 0;
  const isDown = trendPct < 0;
  const pillBgClass = isUp ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" : isDown ? "bg-rose-500/15 text-rose-600 dark:text-rose-400" : "bg-slate-500/15 text-slate-500";
  
  const chartData = data.map((d, i) => ({ day: i + 1, value: d }));
  
  const strokeColor = isUp ? "#10b981" : isDown ? "#f43f5e" : "#94a3b8";

  const chartConfig = {
    value: {
      label: "Value",
      color: strokeColor,
    },
  };

  return (
    <div className="flex items-center gap-4">
      <div className="w-[80px] h-[32px]">
        <ChartContainer config={chartConfig} className="w-full h-full aspect-auto [&_.recharts-responsive-container]:w-full [&_.recharts-responsive-container]:h-full min-h-[32px]">
          <AreaChart data={chartData} margin={{ top: 2, right: 2, left: 2, bottom: 2 }}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={strokeColor} stopOpacity={0.4}/>
                <stop offset="100%" stopColor={strokeColor} stopOpacity={0.0}/>
              </linearGradient>
            </defs>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel hideIndicator className="w-[80px] border-none shadow-md" />}
            />
            <Area
              type="monotone"
              dataKey="value"
              fill={`url(#${gradientId})`}
              stroke="var(--color-value)"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 3, fill: strokeColor, strokeWidth: 0 }}
            />
          </AreaChart>
        </ChartContainer>
      </div>
      <div className={cn("flex items-center gap-1 rounded-md px-2.5 py-1.5 text-[11px] font-bold tabular-nums min-w-[64px] justify-center", pillBgClass)}>
        {isUp ? <TrendingUp className="size-3.5" /> : isDown ? <TrendingUp className="size-3.5 rotate-180" /> : <TrendingUp className="size-3.5 opacity-0" />}
        <span>{Math.abs(trendPct)}%</span>
      </div>
    </div>
  );
}
