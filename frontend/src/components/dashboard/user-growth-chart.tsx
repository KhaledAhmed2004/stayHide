"use client";

import { useEffect, useState } from "react";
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
import { adminService, ChartMetric } from "@/services/admin.service";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";

const chartConfig = {
  newMembers: {
    label: "New Members",
    color: "var(--color-chart-2)",
  },
  activeSubscribers: {
    label: "Active Subscribers",
    color: "var(--color-chart-1)",
  },
} satisfies ChartConfig;

export function UserGrowthChart() {
  const [chartData, setChartData] = useState<ChartMetric[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchChartMetrics() {
      try {
        const response = await adminService.getChartMetrics();
        if (response.success && response.data) {
          setChartData(response.data);
        }
      } catch (error) {
        toast.error("Failed to load chart metrics");
      } finally {
        setLoading(false);
      }
    }
    fetchChartMetrics();
  }, []);

  if (loading) {
    return (
      <Card className="col-span-1 lg:col-span-3">
        <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
          <div>
            <Skeleton className="h-6 w-32 mb-1" />
            <Skeleton className="h-4 w-40" />
          </div>
          <Skeleton className="h-8 w-16" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-[240px] w-full" />
        </CardContent>
      </Card>
    );
  }

  if (chartData.length === 0) return null;

  const latestActive = chartData[chartData.length - 1].activeSubscribers || 0;
  const prevActive = chartData[chartData.length - 2]?.activeSubscribers || latestActive;
  const delta = prevActive > 0 ? ((latestActive - prevActive) / prevActive) * 100 : 0;
  const isUp = delta >= 0;

  return (
    <Card className="col-span-1 lg:col-span-3">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <div>
          <CardTitle className="flex items-center gap-2">
            <Users className="size-4 text-muted-foreground" />
            Membership Growth
          </CardTitle>
          <CardDescription>New members vs active subscribers</CardDescription>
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
                  stopColor="var(--color-activeSubscribers)"
                  stopOpacity={0.35}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-activeSubscribers)"
                  stopOpacity={0}
                />
              </linearGradient>
              <linearGradient id="new-fill" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-newMembers)"
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-newMembers)"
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
              dataKey="activeSubscribers"
              stroke="var(--color-activeSubscribers)"
              strokeWidth={2}
              fill="url(#active-fill)"
              dot={false}
              activeDot={{ r: 4 }}
            />
            <Area
              type="monotone"
              dataKey="newMembers"
              stroke="var(--color-newMembers)"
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
