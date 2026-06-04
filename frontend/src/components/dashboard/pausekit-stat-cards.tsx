"use client";

import {
  AlertTriangle,
  CircleDollarSign,
  Sparkles,
  Users,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useUsers } from "@/hooks/use-users";
import { trialDaysLeft } from "@/components/users/utils";
import { cn } from "@/lib/utils";

function formatMoney(n: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export function PauseKitStatCards() {
  const users = useUsers();

  const activePaying = users.filter(
    (u) => u.subscriptionStatus === "active"
  ).length;
  const trial = users.filter(
    (u) => u.subscriptionStatus === "trialing"
  ).length;
  const trialEndingSoon = users.filter((u) => {
    if (u.subscriptionStatus !== "trialing") return false;
    const days = trialDaysLeft(u.trialEndsAt);
    return days !== null && days <= 2 && days >= 0;
  }).length;
  const atRisk = users.filter(
    (u) => u.engagement === "at_risk" || u.engagement === "low"
  ).length;
  const mrr = users.reduce((sum, u) => sum + u.mrr, 0);
  const arr = mrr * 12;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Active subscribers"
        value={activePaying}
        hint={`${trial} on trial`}
        icon={Users}
        tone="emerald"
      />
      <StatCard
        title="MRR"
        value={formatMoney(mrr)}
        hint={`${formatMoney(arr)} annualized`}
        icon={CircleDollarSign}
        tone="blue"
      />
      <StatCard
        title="Trials ending soon"
        value={trialEndingSoon}
        hint={
          trialEndingSoon > 0
            ? "Within 48h — convert now"
            : "All trials have time"
        }
        icon={Sparkles}
        tone={trialEndingSoon > 0 ? "amber" : "emerald"}
      />
      <StatCard
        title="Total members"
        value={users.length}
        hint={`${activePaying} paying · ${trial} on trial`}
        icon={Users}
        tone="emerald"
      />
    </div>
  );
}

function StatCard({
  title,
  value,
  hint,
  icon: Icon,
  tone,
}: {
  title: string;
  value: number | string;
  hint: string;
  icon: React.ElementType;
  tone: "blue" | "emerald" | "amber" | "rose";
}) {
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
        <div className="text-2xl font-bold tracking-tight">{value}</div>
        <div className={cn("flex items-center mt-1 text-xs", t.hint)}>
          <span className="font-medium">{hint}</span>
        </div>
      </CardContent>
    </Card>
  );
}
