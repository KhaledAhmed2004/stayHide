"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";
import { TrendingUp, TrendingDown } from "lucide-react";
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
import { cn } from "@/lib/utils";

const chartData = [
  { month: "May", revenue: 18400 },
  { month: "Jun", revenue: 22100 },
  { month: "Jul", revenue: 20800 },
  { month: "Aug", revenue: 26500 },
  { month: "Sep", revenue: 31200 },
  { month: "Oct", revenue: 29400 },
  { month: "Nov", revenue: 34800 },
  { month: "Dec", revenue: 38600 },
  { month: "Jan", revenue: 41200 },
  { month: "Feb", revenue: 44800 },
  { month: "Mar", revenue: 52100 },
  { month: "Apr", revenue: 58400 },
];

const chartConfig = {
  revenue: {
    label: "Revenue",
    color: "var(--color-chart-1)",
  },
} satisfies ChartConfig;

function formatCurrency(value: number): string {
  if (value >= 1000) return `$${(value / 1000).toFixed(1)}k`;
  return `$${value}`;
}

export function RevenueGrowthChart() {
  const latest = chartData[chartData.length - 1].revenue;
  const prev = chartData[chartData.length - 2].revenue;
  const delta = ((latest - prev) / prev) * 100;
  const total = chartData.reduce((sum, d) => sum + d.revenue, 0);
  const isUp = delta >= 0;

  return (
    <Card className="col-span-1 lg:col-span-4">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <div>
          <CardTitle>Revenue Growth</CardTitle>
          <CardDescription>Last 12 months performance</CardDescription>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold tracking-tight">
            ${(total / 1000).toFixed(1)}k
          </div>
          <div
            className={cn(
              "mt-0.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold",
              isUp
                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
            )}
          >
            {isUp ? (
              <TrendingUp className="size-3" />
            ) : (
              <TrendingDown className="size-3" />
            )}
            {isUp ? "+" : ""}
            {delta.toFixed(1)}%
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[240px] w-full">
          <AreaChart
            data={chartData}
            margin={{ left: 0, right: 0, top: 10, bottom: 0 }}
            accessibilityLayer
          >
            <defs>
              <linearGradient id="revenue-fill" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-revenue)"
                  stopOpacity={0.35}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-revenue)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              fontSize={12}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              fontSize={12}
              tickFormatter={formatCurrency}
              width={48}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  labelFormatter={(label) => `${label} 2026`}
                  formatter={(value) => [
                    `$${Number(value).toLocaleString()} `,
                    "Revenue",
                  ]}
                />
              }
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="var(--color-revenue)"
              strokeWidth={2}
              fill="url(#revenue-fill)"
              dot={false}
              activeDot={{ r: 4 }}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
