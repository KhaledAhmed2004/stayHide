"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";
import { TrendingUp, TrendingDown, Users } from "lucide-react";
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
  { month: "May", newUsers: 12, activeUsers: 48 },
  { month: "Jun", newUsers: 18, activeUsers: 62 },
  { month: "Jul", newUsers: 15, activeUsers: 71 },
  { month: "Aug", newUsers: 24, activeUsers: 89 },
  { month: "Sep", newUsers: 30, activeUsers: 108 },
  { month: "Oct", newUsers: 22, activeUsers: 125 },
  { month: "Nov", newUsers: 35, activeUsers: 152 },
  { month: "Dec", newUsers: 28, activeUsers: 170 },
  { month: "Jan", newUsers: 41, activeUsers: 198 },
  { month: "Feb", newUsers: 38, activeUsers: 221 },
  { month: "Mar", newUsers: 52, activeUsers: 258 },
  { month: "Apr", newUsers: 47, activeUsers: 289 },
];

const chartConfig = {
  newUsers: {
    label: "New users",
    color: "var(--color-chart-2)",
  },
  activeUsers: {
    label: "Active users",
    color: "var(--color-chart-1)",
  },
} satisfies ChartConfig;

export function UserGrowthChart() {
  const latestActive = chartData[chartData.length - 1].activeUsers;
  const prevActive = chartData[chartData.length - 2].activeUsers;
  const delta = ((latestActive - prevActive) / prevActive) * 100;
  const isUp = delta >= 0;

  return (
    <Card className="col-span-1 lg:col-span-3">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <div>
          <CardTitle className="flex items-center gap-2">
            <Users className="size-4 text-muted-foreground" />
            User Growth
          </CardTitle>
          <CardDescription>New vs active users</CardDescription>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold tracking-tight">
            {latestActive}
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
              <linearGradient id="active-fill" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-activeUsers)"
                  stopOpacity={0.35}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-activeUsers)"
                  stopOpacity={0}
                />
              </linearGradient>
              <linearGradient id="new-fill" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-newUsers)"
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-newUsers)"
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
              width={30}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area
              type="monotone"
              dataKey="activeUsers"
              stroke="var(--color-activeUsers)"
              strokeWidth={2}
              fill="url(#active-fill)"
              dot={false}
              activeDot={{ r: 4 }}
            />
            <Area
              type="monotone"
              dataKey="newUsers"
              stroke="var(--color-newUsers)"
              strokeWidth={2}
              fill="url(#new-fill)"
              dot={false}
              activeDot={{ r: 4 }}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
