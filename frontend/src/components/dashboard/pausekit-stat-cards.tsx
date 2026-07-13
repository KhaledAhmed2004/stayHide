"use client";

import {
  AlertTriangle,
  CircleDollarSign,
  Sparkles,
  Users,
  Loader2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { adminService, GrowthMetrics } from "@/services/admin.service";
import { toast } from "sonner";
import { useCountUp } from "@/hooks/use-count-up";
import { Skeleton } from "@/components/ui/skeleton";

function formatMoney(n: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export function PauseKitStatCards() {
  const [metrics, setMetrics] = useState<GrowthMetrics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMetrics() {
      try {
        const response = await adminService.getGrowthMetrics();
        if (response.success && response.data) {
          setMetrics(response.data);
        }
      } catch (error) {
        toast.error("Failed to load growth metrics");
      } finally {
        setLoading(false);
      }
    }
    fetchMetrics();
  }, []);

  if (loading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonStatCard key={i} />
        ))}
      </div>
    );
  }

  if (!metrics) {
    return null;
  }

  const { activeSubscribers, mrr, trialsEndingSoon, totalMembers } = metrics;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Active subscribers"
        value={activeSubscribers.value}
        hint={`${activeSubscribers.trialCount} on trial`}
        icon={Users}
        tone="emerald"
      />
      <StatCard
        title="MRR"
        value={mrr.value}
        formatValue={(v) => formatMoney(v)}
        hint={`${mrr.annualizedFormatted} annualized`}
        icon={CircleDollarSign}
        tone="blue"
      />
      <StatCard
        title="Trials ending soon"
        value={trialsEndingSoon.value}
        hint={
          trialsEndingSoon.value > 0
            ? `Within ${trialsEndingSoon.windowHours}h — convert now`
            : "All trials have time"
        }
        icon={Sparkles}
        tone={trialsEndingSoon.value > 0 ? "amber" : "emerald"}
      />
      <StatCard
        title="Total members"
        value={totalMembers.value}
        hint={`${totalMembers.payingCount} paying · ${totalMembers.trialCount} on trial`}
        icon={Users}
        tone="emerald"
      />
    </div>
  );
}

function StatCard({
  title,
  value,
  formatValue,
  hint,
  icon: Icon,
  tone,
}: {
  title: string;
  value: number;
  formatValue?: (val: number) => string;
  hint: string;
  icon: React.ElementType;
  tone: "blue" | "emerald" | "amber" | "rose";
}) {
  const animatedValue = useCountUp(value, 1500, 100);
  const displayValue = formatValue ? formatValue(animatedValue) : animatedValue;
  const tones = {
    blue: {
      wrap: "from-blue-500/10 to-blue-500/5 ring-blue-500/20",
      title: "text-blue-700 dark:text-blue-300",
      iconBg: "bg-blue-500/20",
      icon: "text-blue-600 dark:text-blue-400",
      hint: "text-blue-600/70 dark:text-blue-400/70",
    },
    emerald: {
      wrap: "from-emerald-500/10 to-emerald-500/5 ring-emerald-500/20",
      title: "text-emerald-700 dark:text-emerald-300",
      iconBg: "bg-emerald-500/20",
      icon: "text-emerald-600 dark:text-emerald-400",
      hint: "text-emerald-600/70 dark:text-emerald-400/70",
    },
    amber: {
      wrap: "from-amber-500/10 to-amber-500/5 ring-amber-500/20",
      title: "text-amber-700 dark:text-amber-300",
      iconBg: "bg-amber-500/20",
      icon: "text-amber-600 dark:text-amber-400",
      hint: "text-amber-600/70 dark:text-amber-400/70",
    },
    rose: {
      wrap: "from-rose-500/10 to-rose-500/5 ring-rose-500/20",
      title: "text-rose-700 dark:text-rose-300",
      iconBg: "bg-rose-500/20",
      icon: "text-rose-600 dark:text-rose-400",
      hint: "text-rose-600/70 dark:text-rose-400/70",
    },
  } as const;
  const t = tones[tone];

  return (
    <Card
      className={cn("border-none bg-linear-to-br shadow-none ring-1", t.wrap)}
    >
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <CardTitle
          className={cn(
            "text-xs font-semibold uppercase tracking-wide",
            t.title
          )}
        >
          {title}
        </CardTitle>
        <div className={cn("p-2 rounded-lg", t.iconBg)}>
          <Icon className={cn("size-4", t.icon)} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold tracking-tight">{displayValue}</div>
        <div className={cn("flex items-center mt-1 text-xs", t.hint)}>
          <span className="font-medium">{hint}</span>
        </div>
      </CardContent>
    </Card>
  );
}

function SkeletonStatCard() {
  return (
    <Card className="border-none bg-muted/20 shadow-none ring-1 ring-border/50">
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="size-8 rounded-lg" />
      </CardHeader>
      <CardContent>
        <Skeleton className="h-8 w-16 mb-2" />
        <Skeleton className="h-3 w-32" />
      </CardContent>
    </Card>
  );
}
