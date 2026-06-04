"use client";

import { Cell, Pie, PieChart } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import type { PlanTier } from "@/types";

interface PlanDistributionCardProps {
  data: {
    plan: PlanTier;
    name: string;
    subscribers: number;
    mrr: number;
  }[];
}

const colors: Record<PlanTier, string> = {
  free: "var(--color-chart-5)",
  starter: "var(--color-chart-3)",
  professional: "var(--color-chart-1)",
  enterprise: "var(--color-chart-4)",
};

const chartConfig = {
  subscribers: { label: "Subscribers" },
} satisfies ChartConfig;

function formatMoney(n: number): string {
  if (n >= 1000) return `$${(n / 1000).toFixed(1)}k`;
  return `$${n.toFixed(0)}`;
}

export function PlanDistributionCard({ data }: PlanDistributionCardProps) {
  const totalSubs = data.reduce((s, d) => s + d.subscribers, 0);
  const totalMrr = data.reduce((s, d) => s + d.mrr, 0);

  return (
    <Card className="col-span-1 lg:col-span-3">
      <CardHeader>
        <CardTitle>Plan distribution</CardTitle>
        <CardDescription>Active subscribers by tier</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative mx-auto h-[180px] w-full max-w-[220px]">
          <ChartContainer config={chartConfig} className="h-full w-full">
            <PieChart>
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    nameKey="name"
                    formatter={(value, name) => [`${value} subs `, String(name)]}
                  />
                }
              />
              <Pie
                data={data}
                dataKey="subscribers"
                nameKey="name"
                innerRadius={50}
                outerRadius={75}
                paddingAngle={2}
                strokeWidth={2}
              >
                {data.map((d) => (
                  <Cell key={d.plan} fill={colors[d.plan]} />
                ))}
              </Pie>
            </PieChart>
          </ChartContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold tracking-tight">
              {totalSubs}
            </span>
            <span className="text-xs text-muted-foreground">subscribers</span>
          </div>
        </div>

        <div className="space-y-2">
          {data.map((d) => {
            const pct =
              totalSubs > 0
                ? Math.round((d.subscribers / totalSubs) * 100)
                : 0;
            return (
              <div
                key={d.plan}
                className="flex items-center justify-between gap-3 text-sm"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="size-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: colors[d.plan] }}
                  />
                  <span className="truncate font-medium">{d.name}</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <span className="tabular-nums">{d.subscribers}</span>
                  <span className="text-xs">({pct}%)</span>
                  <span className="w-16 text-right font-semibold text-foreground tabular-nums">
                    {formatMoney(d.mrr)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between border-t pt-3 text-sm">
          <span className="text-muted-foreground">Total MRR</span>
          <span className="font-semibold">{formatMoney(totalMrr)}</span>
        </div>
      </CardContent>
    </Card>
  );
}
