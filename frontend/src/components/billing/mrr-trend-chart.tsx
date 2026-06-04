"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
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
import type { MrrTrendPoint } from "@/types";

interface MrrTrendChartProps {
  data: MrrTrendPoint[];
}

const chartConfig = {
  mrr: { label: "MRR", color: "var(--color-chart-1)" },
  newMrr: { label: "New MRR", color: "var(--color-chart-2)" },
  churnedMrr: { label: "Churned", color: "var(--color-chart-3)" },
} satisfies ChartConfig;

function formatMoney(n: number): string {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `$${(n / 1_000).toFixed(0)}k`;
  return `$${n}`;
}

export function MrrTrendChart({ data }: MrrTrendChartProps) {
  return (
    <Card className="col-span-1 lg:col-span-4">
      <CardHeader>
        <CardTitle>MRR Trend</CardTitle>
        <CardDescription>
          Monthly recurring revenue over the last 12 months
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[260px] w-full">
          <AreaChart
            data={data}
            margin={{ left: 0, right: 0, top: 10, bottom: 0 }}
            accessibilityLayer
          >
            <defs>
              <linearGradient id="mrr-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-mrr)" stopOpacity={0.35} />
                <stop offset="95%" stopColor="var(--color-mrr)" stopOpacity={0} />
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
              tickFormatter={formatMoney}
              fontSize={12}
              width={56}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  formatter={(value, name) => [
                    `$${Number(value).toLocaleString()} `,
                    name === "mrr"
                      ? "MRR"
                      : name === "newMrr"
                      ? "New MRR"
                      : "Churned",
                  ]}
                />
              }
            />
            <Area
              type="monotone"
              dataKey="mrr"
              stroke="var(--color-mrr)"
              strokeWidth={2}
              fill="url(#mrr-area)"
              dot={false}
              activeDot={{ r: 4 }}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
